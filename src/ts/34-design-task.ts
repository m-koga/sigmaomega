// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Design tasks: a plant and specifications that a reference design is known to meet, and the grading ================= */
import { on } from './05-hooks.ts';
import { pMul } from './03-math.ts';
import { SPECS } from './10-definitions.ts';
import { S } from './11-state.ts';
import { freqResp } from './15-frequency.ts';
import { mulberry32, simulate, stepMetrics } from './16-simulation.ts';
import { computePZ } from './17-loop.ts';
import { tuneGains, tuneRule } from './24-tuning.ts';
import { evalSpecs } from './27-specs.ts';

/** The kinds of design task: specifications of the step response (PID), or stability margins with a settling time (PI) */
export const DESIGN_KINDS = ['time', 'margins'] as const;
export type DesignKind = (typeof DESIGN_KINDS)[number];
/** The specifications of each kind, in the order shown */
export const DESIGN_SPECS: Record<DesignKind, SpecKey[]> = {
  time: ['os', 'ts', 'sse'],
  margins: ['pm', 'gm', 'ts'],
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
  ref: { mode: 'PID' | 'PI'; Kp: number; Ki: number; Kd: number };
}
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
/** The settings of a task with a controller: the plant as an entered transfer function, a unit step reference, no
 *  disturbance, noise or saturation */
export function taskState(
  t: Pick<DesignTask, 'num' | 'den' | 'L' | 'Tsim'>,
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
    noise: 0,
    ...ctrl,
  };
}
// a limit rounded so that it is easy to read: up for a maximum, down for a minimum
const roundUp = (x: number) => (x < 1 ? Math.ceil(x * 20) / 20 : x < 10 ? Math.ceil(x * 2) / 2 : Math.ceil(x));
const roundDown = (x: number, step: number) => Math.floor(x / step) * step;
/** Design task n of a kind (the same number always gives the same task); null in the rare case that no reference
 *  design was found */
export function designTask(kind: DesignKind, n: number, st: State = S): DesignTask | null {
  const r = mulberry32(Math.floor(Math.abs(n)) * (kind === 'time' ? 2654435769 : 2246822507) + 11);
  for (let tries = 0; tries < 8; tries++) {
    const p0 = taskPlant(r),
      // a simulation time of about 8 times the sum of the time constants and the dead time
      span = 8 * (p0.den[p0.den.length - 2] + p0.L),
      p = { ...p0, Tsim: [10, 20, 30, 50, 100, 200].find(x => x >= span) ?? 200 },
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
  return st.plant === 'custom' && eq(st.cNum, t.num) && eq(st.cDen, t.den) && Math.abs(st.L - t.L) < 1e-9;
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
