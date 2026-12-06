// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Design tasks: a plant and specifications that a reference design is known to meet, and the grading ================= */
import { on } from './050-hooks.ts';
import { nT, pMul, polyTeX } from './030-math.ts';
import { PLANTS, SPECS } from './110-kinds.ts';
import { S } from './130-state.ts';
import { distMetrics, freqResp } from './150-frequency.ts';
import { mulberry32, simulate, stepMetrics } from './160-simulation.ts';
import { computePZ } from './170-loop.ts';
import { errorConstants } from './220-steady-state-error.ts';
import { tuneGains, tuneRule } from './240-tuning.ts';
import { compDesign } from './250-compensator.ts';
import { evalSpecs } from './270-specs.ts';

/** The kinds of design task: specifications of the step response (PID), stability margins with a settling time (PI),
 *  a velocity error constant with a phase margin (a lead compensator), the rejection of a step disturbance (PID), an
 *  unstable physical model to stabilize (PID), 2-DOF weights for the reference response of a PID tuned for
 *  disturbances, and a saturated input (PI with anti-windup) */
export const DESIGN_KINDS = ['time', 'margins', 'comp', 'dist', 'unstable', 'tdof', 'sat'] as const;
export type DesignKind = (typeof DESIGN_KINDS)[number];
/** The specifications of each kind, in the order shown */
export const DESIGN_SPECS: Record<DesignKind, SpecKey[]> = {
  time: ['os', 'ts', 'sse'],
  margins: ['pm', 'gm', 'ts'],
  comp: ['pm'],
  dist: ['pm'],
  unstable: ['os', 'ts', 'pm'],
  tdof: ['os'],
  sat: ['os', 'ts'],
};
/** A design task: the plant num/den with dead time L (TeX of P(s)), the limits of its specifications, and the
 *  reference design (a PID or PI controller from the IMC rule) that meets them */
export interface DesignTask {
  num: Poly;
  den: Poly;
  L: number;
  tex: string;
  /** the simulation time [s] of the task (long enough for the settling and the steady-state error) */
  Tsim: number;
  specs: Partial<Record<SpecKey, number>>;
  /** the smallest velocity error constant Kv (the steady-state error to a unit ramp is 1/Kv), for a compensator */
  kv?: number;
  /** the settings of the task besides the plant and the unit step reference: a step disturbance at the plant input, a
   *  saturation, the 2-DOF weights to start from */
  setup?: Partial<State>;
  /** the largest deviation of y after the disturbance and the time it takes to come back within 2 % of r */
  dist?: { dev: number; rec: number };
  /** a physical model as the plant, with its parameters (num/den: its transfer function) */
  phys?: { model: string; params: Partial<Record<NumKey, number>> };
  ref: {
    mode: 'PID' | 'PI' | 'lead';
    Kp: number;
    Ki: number;
    Kd: number;
    Kc?: number;
    T1?: number;
    alpha?: number;
    N?: number;
    bw?: number;
    cw?: number;
    aw?: boolean;
  };
}
/** The settings that the student may change after "Set up the task" besides the controller: the 2-DOF weights and the
 *  anti-windup */
const FREE_KEYS = ['tdof', 'bw', 'cw', 'aw'];
const dtSig2 = (x: number) => Number(x.toPrecision(2));
const lag = (T: number) => (T === 1 ? '(s+1)' : `(${T}s+1)`);
// The plant of a task: K e^{−Ls}/(Ts + 1), K/((T1 s + 1)(T2 s + 1)) or K/((T1 s + 1)(T2 s + 1)(T3 s + 1))
function taskPlant(r: () => number): { num: Poly; den: Poly; L: number; tex: string } {
  const type = Math.floor(3 * r()),
    K = 1 + Math.floor(3 * r()),
    T1 = 1 + Math.floor(5 * r());
  if (type === 0) {
    const L = Math.round((0.1 + 0.4 * r()) * T1 * 10) / 10 || 0.1;
    return { num: [K], den: [T1, 1], L, tex: `\\dfrac{${K}}{${lag(T1).slice(1, -1)}}e^{-${L}s}` };
  }
  const T2 = dtSig2(T1 / (2 + 3 * r())),
    T3 = dtSig2(T2 / (1.5 + 2 * r())),
    Ts = type === 1 ? [T1, T2] : [T1, T2, T3];
  return {
    num: [K],
    den: Ts.reduce<Poly>((p, T) => pMul(p, [T, 1]), [1]),
    L: 0,
    tex: `\\dfrac{${K}}{${Ts.map(lag).join('')}}`,
  };
}
// A compensator task: K/(s(Ts + 1)) or K/(s(T1 s + 1)(T2 s + 1)); the gain Kc = Kv/K for the velocity error, and the
// phase margin that Kc P lacks added by a lead (the reference design, 250-compensator.ts)
function compTask(r: () => number, st: State): DesignTask | null {
  const K = [1, 2, 5][Math.floor(3 * r())],
    T1 = [0.1, 0.2, 0.5, 1][Math.floor(4 * r())],
    Ts = r() < 0.5 ? [T1] : [T1, dtSig2(T1 / (5 + 5 * r()))],
    pm = r() < 0.5 ? 45 : 50,
    kv = [5, 10, 20, 50][Math.floor(4 * r())],
    num = [K],
    den = Ts.reduce<Poly>((p, T) => pMul(p, [T, 1]), [1, 0]),
    tex = `\\dfrac{${K}}{s${Ts.map(lag).join('')}}`,
    Tsim = [10, 20, 30].find(x => x >= 20 * Ts[0]) ?? 30;
  const base = taskState({ num, den, L: 0, Tsim }, { mode: 'P', Kp: 1 }, st),
    d = compDesign({ method: 'lead', pm, kc: kv / K, theta: 10, wc: null }, base);
  if (d.err || d.T1 === undefined || d.alpha === undefined || d.pm === null || d.pm < pm) return null;
  const ref = { mode: 'lead', Kp: 1, Ki: 0, Kd: 0, Kc: kv / K, T1: dtSig2(d.T1), alpha: dtSig2(d.alpha) } as const,
    ts = taskState({ num, den, L: 0, Tsim }, { mode: 'lead', Kc: ref.Kc, T1: ref.T1, alpha: ref.alpha }, st),
    fr = freqResp(ts);
  if (fr.pm === null || fr.pm < pm || !computePZ(ts).cl.every(z => z[0] < 0) || errorConstants(ts).Kv < kv - 1e-9)
    return null;
  return { num, den, L: 0, tex, Tsim, specs: { pm }, kv, ref };
}
const pickOf = <V>(r: () => number, xs: readonly V[]): V => xs[Math.min(xs.length - 1, Math.floor(xs.length * r()))];
// a simulation time of about 8 times the sum of the time constants and the dead time of a plant of taskPlant
const plantTsim = (p: { den: Poly; L: number }) =>
  [10, 20, 30, 50, 100, 200].find(x => x >= 8 * (p.den[p.den.length - 2] + p.L)) ?? 200;
/** The grading of a controller on a task, from its own simulation: whether the closed loop is stable, every
 *  specification, the deviation and recovery after the disturbance and the velocity error constant are met */
export function gradeDesign(t: DesignTask, ctrl: Partial<State>, st: State = S) {
  const ts = taskState(t, ctrl, st),
    sim = simulate(ts),
    fr = freqResp(ts),
    pz = computePZ(ts),
    stable = pz.cl.every(z => z[0] < 0),
    ev = evalSpecs(sim, fr, pz, { ...ts, spec: taskSpecs(t, ts) }),
    dm = ts.dOn && !sim.diverged ? distMetrics(sim, ts) : null,
    ok =
      stable &&
      (Object.keys(t.specs) as SpecKey[]).every(k => ev[k].ok) &&
      (!t.dist || (!!dm && dm.dev <= t.dist.dev && dm.rec !== null && dm.rec <= t.dist.rec)) &&
      (t.kv === undefined || errorConstants(ts).Kv >= t.kv - 1e-9);
  return { ok, stable, sim, fr, ev, dm, mt: sim.diverged ? null : stepMetrics(sim, ts) };
}
// The rejection of a step disturbance d = 0.5 at the plant input at t_d (after the reference step has settled), the
// reference design a PID by the CHR rule for disturbances; with tdof the overshoot to the reference is also limited,
// below that of the PID, and the reference design adds the weights b (the best of 0 … 0.9) and c = 0
function distTask(r: () => number, st: State, tdof: boolean): DesignTask | null {
  const p0 = taskPlant(r),
    T0 = plantTsim(p0),
    setup: Partial<State> = { dOn: true, d: 0.5, td: T0, ...(tdof ? { tdof: true, bw: 1, cw: 1 } : {}) },
    p = { ...p0, Tsim: 2 * T0, setup },
    tr = tuneRule('chr-ld0', 'PID', null, taskState(p, { mode: 'PID' }, st));
  if (tr.err !== undefined) return null;
  const g = tuneGains(tr),
    pid = { mode: 'PID', Kp: dtSig2(g.Kp), Ki: dtSig2(g.Ki), Kd: dtSig2(g.Kd), N: 10 } as const,
    g0 = gradeDesign({ ...p, specs: {}, ref: pid }, pid, st);
  if (!g0.stable || !g0.dm || g0.dm.rec === null || g0.fr.pm === null || !g0.mt) return null;
  const dist = { dev: roundUp(g0.dm.dev * 1.2), rec: roundUp(g0.dm.rec * 1.3) };
  let task: DesignTask = {
    ...p,
    specs: { pm: Math.max(20, roundDown(g0.fr.pm - 5, 5)) },
    dist,
    ref: pid,
  };
  if (tdof) {
    // the weight b with the smallest overshoot (c = 0: no derivative of the reference)
    const tries = [0, 0.2, 0.4, 0.6, 0.8].map(bw => {
        const ref = { ...pid, bw, cw: 0 };
        return { ref, os: gradeDesign({ ...p, specs: {}, ref }, ref, st).mt?.os ?? Infinity };
      }),
      best = tries.reduce((x, y) => (y.os < x.os ? y : x)),
      os = roundUp(Math.max(5, best.os * 1.3 + 2));
    if (!(g0.mt.os > os + 5)) return null;
    task = { ...p, specs: { os }, dist, ref: best.ref };
  }
  return gradeDesign(task, task.ref, st).ok ? task : null;
}
// An unstable physical model, magnetic levitation or the inverted pendulum, b/(s² − a²); the reference PID places the
// three closed-loop poles at −2a (with the derivative filter N = 10 · 2a), and its zeros, which make the step response
// overshoot, are kept out of the path of the reference by the 2-DOF weights: c = 0 and the b of 0 … 0.8 with the
// shortest settling time among those with an overshoot of 5 % or less (else the smallest overshoot). The task starts
// from b = c = 1, whose overshoot is more than 5 points above the limit
function unstableTask(r: () => number, st: State): DesignTask | null {
  const model = r() < 0.5 ? 'maglev' : 'pendulum',
    params: Partial<Record<NumKey, number>> =
      model === 'maglev'
        ? { magY0: pickOf(r, [0.01, 0.015, 0.02, 0.03]), magI0: pickOf(r, [0.5, 1, 2]) }
        : { cartM: pickOf(r, [0.5, 1, 2]), pendM: pickOf(r, [0.1, 0.2, 0.5]), pendL: pickOf(r, [0.3, 0.5, 1]) },
    tf = PLANTS[model].tf({ ...st, ...params }),
    b = tf.num[tf.num.length - 1] / tf.den[0],
    a = Math.sqrt(-tf.den[2] / tf.den[0]),
    w = 2 * a,
    pid = {
      mode: 'PID',
      Kp: dtSig2((3 * w * w + a * a) / b),
      Ki: dtSig2((w * w * w) / b),
      Kd: dtSig2((3 * w) / b),
      N: dtSig2(10 * w),
    } as const,
    Tsim = [0.2, 0.5, 1, 2, 5, 10].find(x => x >= 10 / w) ?? 10,
    p = { num: tf.num, den: tf.den, L: 0, Tsim, phys: { model, params }, setup: { tdof: true, bw: 1, cw: 1 } },
    tex = `\\dfrac{${nT(tf.num[tf.num.length - 1])}}{${polyTeX(tf.den)}}`,
    g0 = gradeDesign({ ...p, tex, specs: {}, ref: pid }, pid, st);
  if (!g0.stable || !g0.mt || g0.fr.pm === null) return null;
  const tries = [0, 0.2, 0.4, 0.6, 0.8]
      .map(bw => {
        const ref = { ...pid, bw, cw: 0 },
          mt = gradeDesign({ ...p, tex, specs: {}, ref }, ref, st).mt;
        return { ref, os: mt?.os ?? Infinity, ts: mt?.ts ?? Infinity };
      })
      .filter(x => isFinite(x.os) && x.ts !== null && isFinite(x.ts)),
    low = tries.filter(x => x.os <= 5),
    best = low.length
      ? low.reduce((x, y) => (y.ts < x.ts ? y : x))
      : tries.reduce((x, y) => (y.os < x.os ? y : x), tries[0]);
  if (!best) return null;
  const os = roundUp(Math.max(5, best.os * 1.3 + 2));
  if (!(g0.mt.os > os + 5)) return null;
  const task: DesignTask = {
    ...p,
    tex,
    specs: { os, ts: roundUp(best.ts * 1.3), pm: Math.max(20, roundDown(g0.fr.pm - 5, 5)) },
    ref: best.ref,
  };
  return gradeDesign(task, task.ref, st).ok ? task : null;
}
// A saturated input |u| ≤ umax (1.2 times the steady input 1/K): the reference PI of the IMC rule with the anti-windup
// meets the specifications, and the same PI without it does not
function satTask(r: () => number, st: State): DesignTask | null {
  const p0 = taskPlant(r),
    T0 = plantTsim(p0),
    umax = dtSig2(1.2 / p0.num[0]),
    p = { ...p0, Tsim: 2 * T0, setup: { sat: true, umax, aw: false } },
    tr = tuneRule('imc', 'PI', null, taskState(p, { mode: 'PI', sat: false }, st));
  if (tr.err !== undefined) return null;
  const g = tuneGains(tr),
    ref = { mode: 'PI', Kp: dtSig2(g.Kp), Ki: dtSig2(g.Ki), Kd: 0, aw: true } as const,
    g0 = gradeDesign({ ...p, specs: {}, ref }, ref, st);
  if (!g0.stable || !g0.mt || g0.mt.ts === null || !isFinite(g0.mt.ts)) return null;
  const task: DesignTask = {
    ...p,
    specs: { os: roundUp(Math.max(5, g0.mt.os * 1.3 + 2)), ts: roundUp(g0.mt.ts * 1.3) },
    ref,
  };
  return gradeDesign(task, ref, st).ok && !gradeDesign(task, { ...ref, aw: false }, st).ok ? task : null;
}
/** The settings of a task with a controller: the plant as an entered transfer function, a unit step reference, no
 *  disturbance, noise or saturation */
export function taskState(
  t: Pick<DesignTask, 'num' | 'den' | 'L' | 'Tsim'> & Partial<Pick<DesignTask, 'setup' | 'phys'>>,
  ctrl: Partial<State>,
  st: State = S,
): State {
  return {
    ...st,
    plant: 'custom',
    cNum: t.num,
    cDen: t.den,
    cNumStr: '',
    cDenStr: '',
    L: t.L,
    Tsim: t.Tsim,
    refType: 'step',
    R: 1,
    rT0: 0,
    tdof: false,
    sat: false,
    dOn: false,
    nOn: false,
    ...(t.phys ? { plant: t.phys.model, ...t.phys.params } : {}),
    ...t.setup,
    ...ctrl,
  };
}
// a limit rounded so that it is easy to read: up for a maximum, down for a minimum
const roundUp = (x: number) => (x < 1 ? Math.ceil(x * 20) / 20 : x < 10 ? Math.ceil(x * 2) / 2 : Math.ceil(x));
const roundDown = (x: number, step: number) => Math.floor(x / step) * step;
// the multiplier of the task number of each kind, and the makers of the kinds other than time and margins
const TASK_SEEDS: Record<DesignKind, number> = {
  time: 2654435769,
  margins: 2246822507,
  comp: 3266489917,
  dist: 374761393,
  unstable: 668265263,
  tdof: 1597334677,
  sat: 3812015801,
};
const TASK_MAKERS: Partial<Record<DesignKind, (r: () => number, st: State) => DesignTask | null>> = {
  comp: compTask,
  dist: (r, st) => distTask(r, st, false),
  unstable: unstableTask,
  tdof: (r, st) => distTask(r, st, true),
  sat: satTask,
};
/** Design task n of a kind (the same number always gives the same task); null in the rare case that no reference
 *  design was found */
export function designTask(kind: DesignKind, n: number, st: State = S): DesignTask | null {
  const r = mulberry32(Math.floor(Math.abs(n)) * TASK_SEEDS[kind] + 11),
    make = TASK_MAKERS[kind as keyof typeof TASK_MAKERS];
  if (make) {
    for (let tries = 0; tries < 12; tries++) {
      const t = make(r, st);
      if (t) return t;
    }
    return null;
  }
  for (let tries = 0; tries < 8; tries++) {
    const p0 = taskPlant(r),
      p = { ...p0, Tsim: plantTsim(p0) },
      mode = kind === 'time' ? 'PID' : 'PI',
      base = taskState(p, { mode }, st),
      tr = tuneRule('imc', mode, null, base);
    if (tr.err !== undefined) continue;
    const g = tuneGains(tr),
      ref = { mode, Kp: dtSig2(g.Kp), Ki: dtSig2(g.Ki), Kd: mode === 'PID' ? dtSig2(g.Kd) : 0 } as DesignTask['ref'],
      ts = taskState(p, { ...ref, N: 10 }, st),
      sim = simulate(ts),
      mt = sim.diverged ? null : stepMetrics(sim, ts),
      fr = freqResp(ts);
    if (!mt || mt.ts === null || !isFinite(mt.ts)) continue;
    const specs: DesignTask['specs'] =
      kind === 'time'
        ? { os: roundUp(Math.max(5, mt.os * 1.3 + 2)), ts: roundUp(mt.ts * 1.3), sse: 0.01 }
        : fr.pm === null || fr.gm === null
          ? {}
          : {
              pm: Math.max(30, roundDown(fr.pm - 5, 5)),
              gm: Math.max(3, roundDown(fr.gm - 2, 1)),
              ts: roundUp(mt.ts * 1.5),
            };
    if (!Object.keys(specs).length) continue;
    // the reference design must pass the grading itself (the same evaluation as the card)
    const task = { ...p, specs, ref },
      pz = computePZ(ts),
      ev = evalSpecs(sim, fr, pz, { ...ts, spec: taskSpecs(task, ts) });
    if (!pz.cl.every(z => z[0] < 0) || !(Object.keys(specs) as SpecKey[]).every(k => ev[k].ok)) continue;
    return task;
  }
  return null;
}
/** Whether the settings hold the plant of the task (the same transfer function and dead time) */
export function samePlant(t: DesignTask, st: State = S): boolean {
  const eq = (a: Poly, b: Poly) =>
    a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= 1e-9 * (1 + Math.abs(v)));
  if (t.phys)
    return (
      st.plant === t.phys.model &&
      Object.entries(t.phys.params).every(([k, v]) => Math.abs(st[k as NumKey] - v) <= 1e-9 * (1 + Math.abs(v)))
    );
  return st.plant === 'custom' && eq(st.cNum, t.num) && eq(st.cDen, t.den) && Math.abs(st.L - t.L) < 1e-9;
}
/** Whether the settings are those of the task (its plant, the unit step reference, the simulation time, the
 *  disturbance and the saturation of the task and no noise); the controller, the 2-DOF weights and the anti-windup
 *  may differ */
export function taskConditions(t: DesignTask, st: State = S): boolean {
  const want = taskState(t, {}, st) as unknown as Record<string, unknown>,
    have = st as unknown as Record<string, unknown>,
    keys = ['Tsim', 'refType', 'R', 'rT0', 'sat', 'dOn', 'nOn', ...Object.keys(t.setup ?? {})].filter(
      k => !FREE_KEYS.includes(k) && (k !== 'umax' || !!t.setup?.sat) && (!['d', 'td'].includes(k) || !!t.setup?.dOn),
    );
  return samePlant(t, st) && keys.every(k => have[k] === want[k]);
}
/** The specifications of a task as the settings of the card "Design specifications" (only those of the task on) */
export function taskSpecs(t: DesignTask, st: State = S): Specs {
  const out = { ...st.spec } as Specs;
  (Object.keys(SPECS) as SpecKey[]).forEach(k => {
    const v = t.specs[k];
    out[k] = v === undefined ? { ...st.spec[k], on: false } : { on: true, v };
  });
  return out;
}
// a scenario holds a known kind of design task and a number from 1
on('settingsLoaded', st => {
  st.task.n = Math.max(1, Math.floor(st.task.n));
  if (!(DESIGN_KINDS as readonly string[]).includes(st.task.kind)) st.task.kind = 'time';
});
