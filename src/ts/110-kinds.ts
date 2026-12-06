// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Definitions: the kinds of controller, reference and plant, and the design specifications ================= */
import { cT, nT, pMul, pScale, ratTeX } from './030-math.ts';
import { PHYSICAL_PLANTS } from './090-physical-models.ts';
import { CTRL } from './100-parameters.ts';
/* ---- Kinds of controller ----
   To add a kind of controller, add an entry to CONTROLLERS (and its new parameters to CTRL, with their limits hard).
   The menu, the parameter inputs, simulation, frequency response, pole-zero map, root locus and scenario
   files all follow from the entry; give the menu label and the short name translations in i18n.json. */
interface CtrlType {
  /** name in the menu (English; translated) */
  label: string;
  /** short name, as in 'Convert from PID settings' */
  name: string;
  /** 'pid': KP + KI/s + KD s/(s/N+1) with the terms whose gains are in p (2-DOF, derivative on y and anti-windup
      apply); 'tf': the transfer function given by rational */
  kind: 'pid' | 'tf';
  /** parameters shown as inputs */
  p: NumKey[];
  /** parameters multiplied when the loop gain is changed (root locus); none: the numerator is scaled */
  gain: NumKey[];
  /** transfer function C(s) */
  rational: (st: State) => Rational;
  /** right-hand side of C(s)= with the numbers substituted (for 'tf'; PID formulas are built from the terms) */
  texNum?: (st: State) => string;
  /** the controller alone is unstable (counts in the Nyquist criterion) */
  unstable?: (st: State) => boolean;
  /** initial values of its parameters that differ from those in CTRL (the parameters are shared by the kinds) */
  defaults?: Partial<Record<NumKey, number>>;
  /** for 'pid': the kind that gives the same C(s) when K_D = 0, without the pole of the filter (C(s) of the loop) */
  withoutD?: string;
}
// First-order lead and lag parts of the compensators: (T1 s + 1)/(α T1 s + 1), (T2 s + 1)/(β T2 s + 1)
const leadPart = (st: State) => ({ num: [st.T1, 1], den: [st.alpha * st.T1, 1] }),
  lagPart = (st: State) => ({ num: [st.T2, 1], den: [st.beta * st.T2, 1] }),
  partTeX = (r: Rational) => `\\dfrac{${cT(r.num[0])}s+1}{${cT(r.den[0])}s+1}`;
export const CONTROLLERS: Record<string, CtrlType> = {
  P: {
    label: 'P control',
    name: 'P',
    kind: 'pid',
    p: ['Kp'],
    gain: ['Kp'],
    rational: st => ({ num: [st.Kp], den: [1] }),
    defaults: { Kp: 1 },
  },
  PI: {
    label: 'PI control',
    name: 'PI',
    kind: 'pid',
    p: ['Kp', 'Ki'],
    gain: ['Kp', 'Ki'],
    rational: st => ({ num: [st.Kp, st.Ki], den: [1, 0] }),
  },
  PD: {
    label: 'PD control',
    name: 'PD',
    kind: 'pid',
    p: ['Kp', 'Kd', 'N'],
    gain: ['Kp', 'Kd'],
    rational: st => ({ num: [st.Kp + st.Kd * st.N, st.Kp * st.N], den: [1, st.N] }),

    withoutD: 'P',
  },
  PID: {
    label: 'PID control',
    name: 'PID',
    kind: 'pid',
    p: ['Kp', 'Ki', 'Kd', 'N'],
    gain: ['Kp', 'Ki', 'Kd'],
    rational: st => ({
      num: [st.Kp + st.Kd * st.N, st.Kp * st.N + st.Ki, st.Ki * st.N],
      den: [1, st.N, 0],
    }),

    withoutD: 'PI',
  },
  lead: {
    label: 'Lead compensator',
    name: 'Lead',
    kind: 'tf',
    p: ['Kc', 'T1', 'alpha'],
    gain: ['Kc'],
    rational: st => {
      const l = leadPart(st);
      return { num: pScale(l.num, st.Kc), den: l.den };
    },
    texNum: st => `${nT(st.Kc)}${partTeX(leadPart(st))}`,
  },
  lag: {
    label: 'Lag compensator',
    name: 'Lag',
    kind: 'tf',
    p: ['Kc', 'T2', 'beta'],
    gain: ['Kc'],
    rational: st => {
      const l = lagPart(st);
      return { num: pScale(l.num, st.Kc), den: l.den };
    },
    texNum: st => `${nT(st.Kc)}${partTeX(lagPart(st))}`,
  },
  leadlag: {
    label: 'Lead-lag compensator',
    name: 'Lead-lag',
    kind: 'tf',
    p: ['Kc', 'T1', 'alpha', 'T2', 'beta'],
    gain: ['Kc'],
    rational: st => {
      const a = leadPart(st),
        b = lagPart(st);
      return { num: pScale(pMul(a.num, b.num), st.Kc), den: pMul(a.den, b.den) };
    },
    texNum: st => `${nT(st.Kc)}${partTeX(leadPart(st))}\\cdot${partTeX(lagPart(st))}`,
  },
  custom: {
    label: 'Enter transfer function',
    name: 'Transfer function',
    kind: 'tf',
    p: [],
    gain: [],
    rational: st => ({ num: st.ccNum, den: st.ccDen }),
    texNum: st => ratTeX(st.ccNum, st.ccDen),
    unstable: st => !!st.ccUnstable,
  },
};
const ctrlKeys = Object.keys(CONTROLLERS);
// Groups and tables derived from CONTROLLERS
export const PID_MODES: string[] = ctrlKeys.filter(k => CONTROLLERS[k].kind === 'pid'),
  COMP_MODES: string[] = ctrlKeys.filter(k => CONTROLLERS[k].kind === 'tf' && k !== 'custom'); // lead/lag type
export const MODE_PARAMS: Record<string, NumKey[]> = Object.fromEntries(ctrlKeys.map(k => [k, CONTROLLERS[k].p]));
export const MODE_NAMES: Record<string, string> = Object.fromEntries(ctrlKeys.map(k => [k, CONTROLLERS[k].name]));
// Whether a PID-type controller has the P, I or D term
const TERM_GAIN = { P: 'Kp', I: 'Ki', D: 'Kd' } as const;
export const hasTerm = (st: State, t: 'P' | 'I' | 'D') =>
  CONTROLLERS[st.mode].kind === 'pid' && CONTROLLERS[st.mode].p.includes(TERM_GAIN[t]);
// Initial value of parameter k for controller kind m
export const ctrlDefault = (m: string, k: NumKey): number =>
  CONTROLLERS[m]?.defaults?.[k] ?? (CTRL as ParamDefs)[k].val;
/** Kind of reference, with everything the program needs to know of it, so that a new kind is one entry of REF_TYPES
 *  (and its words in src/i18n.json): name, label of its amplitude R, label of its width W, extra parameters,
 *  formula, its value, its Laplace transform, and the metrics shown for the time response */
interface RefType {
  name: string;
  R: string;
  W?: string;
  p: NumKey[];
  tex: string;
  /** r(t0 + tau) for tau ≥ 0 (r = 0 before t0) */
  value: (tau: number, st: State) => number;
  /** the Laplace transform of r(t0 + tau) as [numerator, denominator] (descending powers), when it is rational:
   *  the modes of the response (310-modes.ts) are found from it */
  transform?: (st: State) => [Poly, Poly];
  /** the metrics of the time response: of a step (rise and settling time, overshoot), of the error to a ramp or a
   *  parabola, of an impulse, of a sine (amplitude ratio and phase), or the error only */
  metrics: 'step' | 'ramp' | 'parab' | 'impulse' | 'sine' | 'error';
  /** periodic, with the period rPer: the time step of the simulation follows its frequency */
  periodic?: boolean;
}
export const REF_TYPES: Record<string, RefType> = {
  step: {
    name: 'Step',
    R: 'amplitude \\(r_0\\)',
    p: ['rT0'],
    tex: 'r(t)=r_0\\quad(t\\ge t_0)',
    value: (_, st) => st.R,
    transform: st => [[st.R], [1, 0]],
    metrics: 'step',
  },
  ramp: {
    name: 'Ramp (constant velocity)',
    R: 'slope \\(v\\) [1/s]',
    p: ['rT0'],
    tex: 'r(t)=v\\,(t-t_0)\\quad(t\\ge t_0)',
    value: (tau, st) => st.R * tau,
    transform: st => [[st.R], [1, 0, 0]],
    metrics: 'ramp',
  },
  parab: {
    name: 'Parabola (constant acceleration)',
    R: 'acceleration \\(a\\) [1/s\\(^2\\)]',
    p: ['rT0'],
    tex: 'r(t)=\\tfrac{a}{2}(t-t_0)^2\\quad(t\\ge t_0)',
    value: (tau, st) => 0.5 * st.R * tau * tau,
    transform: st => [[st.R], [1, 0, 0, 0]],
    metrics: 'parab',
  },
  trap: {
    name: 'Trapezoid (ramp, then hold)',
    R: 'final value \\(r_0\\)',
    W: 'Ramp time \\(T_w\\) [s]',
    p: ['rT0', 'rW'],
    tex: 'r(t)=r_0\\min\\{(t-t_0)/T_w,\\,1\\}\\quad(t\\ge t_0)',
    value: (tau, st) => st.R * Math.min(tau / st.rW, 1),
    metrics: 'step',
  },
  pulse: {
    name: 'Pulse (single)',
    R: 'height \\(r_0\\)',
    W: 'Width \\(T_w\\) [s]',
    p: ['rT0', 'rW'],
    tex: 'r(t)=r_0\\quad(t_0\\le t<t_0+T_w)',
    value: (tau, st) => (tau < st.rW ? st.R : 0),
    metrics: 'error',
  },
  square: {
    name: 'Square wave',
    R: 'amplitude \\(r_0\\) (alternates between 0 and \\(r_0\\))',
    p: ['rT0', 'rPer'],
    tex: 'r(t)=\\begin{cases}r_0&(0\\le\\tau<T_p/2)\\\\0&(T_p/2\\le\\tau<T_p)\\end{cases},\\ \\tau=(t-t_0)\\bmod T_p',
    value: (tau, st) => (tau % st.rPer < st.rPer / 2 ? st.R : 0),
    metrics: 'error',
    periodic: true,
  },
  impulse: {
    name: 'Impulse',
    R: 'area \\(A\\)',
    p: ['rT0'],
    tex: 'r(t)=A\\,\\delta(t-t_0)',
    // the impulse itself is applied by the simulation (160-simulation.ts): r is 0 as a signal
    value: () => 0,
    transform: st => [[st.R], [1]],
    metrics: 'impulse',
  },
  sine: {
    name: 'Sine wave',
    R: 'amplitude \\(A\\)',
    p: ['rT0', 'rPer'],
    tex: 'r(t)=A\\sin\\dfrac{2\\pi(t-t_0)}{T_p}\\quad(t\\ge t_0)',
    value: (tau, st) => st.R * Math.sin((2 * Math.PI * tau) / st.rPer),
    transform: st => {
      const w = (2 * Math.PI) / st.rPer;
      return [[st.R * w], [1, 0, w * w]];
    },
    metrics: 'sine',
    periodic: true,
  },
};
/** The kind of the reference of a state (a step for an unknown name, as in a saved scenario of a later version) */
export const refKind = (st: State): RefType => REF_TYPES[st.refType] ?? REF_TYPES.step;
/** Whether the time response has the metrics of a step (rise and settling time, overshoot): a step or a trapezoid */
export const stepLike = (st: State) => refKind(st).metrics === 'step';

/* ---- Design specifications ----
   In the order of the card "Design specifications". To add one, add an entry here and its measurement to
   SPEC_MEASURES (270-specs.ts); the row of the card, the default, the check, the sweep table and the saved scenarios
   follow. Its label needs translations in src/i18n.json; a line on a plot is drawn in 460-time-plot.ts (specMarks).
     label: text before the limit; unit: unit of the limit and of the measured value; low: smallest limit that can
     be typed; bound: 'max' when the measured value must be ≤ the limit, 'min' when ≥; on, v: default */
export const SPECS = {
  os: { label: 'Max overshoot ≤', unit: '%', low: 0, bound: 'max', on: true, v: 10 },
  ts: { label: 'Settling time (±2%) ≤', unit: 's', low: 0, bound: 'max', on: true, v: 10 },
  tr: { label: 'Rise time (10–90%) ≤', unit: 's', low: 0, bound: 'max', on: false, v: 2 },
  sse: { label: 'Steady-state error |e| ≤', unit: '', low: 0, bound: 'max', on: false, v: 0.01 },
  pm: { label: 'Phase margin ≥', unit: '°', low: 0, bound: 'min', on: true, v: 45 },
  gm: { label: 'Gain margin ≥', unit: 'dB', low: 0, bound: 'min', on: true, v: 6 },
  ms: { label: 'Peak sensitivity Ms ≤', unit: '', low: 1, bound: 'max', on: false, v: 2 },
  zeta: { label: 'Damping ratio ζ of the closed-loop poles ≥', unit: '', low: 0, bound: 'min', on: false, v: 0.5 },
} as const satisfies Record<string, SpecDef>;
export const SPEC_KEYS = Object.keys(SPECS) as (keyof typeof SPECS)[];
// The default specifications (S.spec)
export const specDefaults = (): Specs => ({
  ...(Object.fromEntries(SPEC_KEYS.map(k => [k, { on: SPECS[k].on, v: SPECS[k].v }])) as Record<SpecKey, SpecItem>),
  show: false,
});

/* ---- Kinds of plant ----
   To add a kind of plant, add an entry to PLANTS (and its new parameters to PARAMS, with their limits hard). The menu, the
   sliders, the formulas, simulation, frequency response, tuning rules and scenario files all follow from the
   entry; give the menu label's translations in i18n.json. */
const deadTeX = (L: number) => (L > 0 ? `\\,e^{-${nT(L)}s}` : ''); // e^{-Ls}
const secondTF = (p: State): TF => ({ num: [p.K * p.wn * p.wn], den: [1, 2 * p.zeta * p.wn, p.wn * p.wn], L: 0 });
export const PLANTS: Record<string, PlantType> = {
  first: {
    name: 'First-order lag',
    p: ['K', 'T'],
    tex: 'P(s)=\\dfrac{K}{Ts+1}',
    texNum: p => `\\dfrac{${nT(p.K)}}{${cT(p.T)}s+1}`,
    tf: p => ({ num: [p.K], den: [p.T, 1], L: 0 }),
  },
  second: {
    name: 'Second-order system',
    p: ['K', 'zeta', 'wn'],
    tex: 'P(s)=\\dfrac{K\\omega_n^2}{s^2+2\\zeta\\omega_n s+\\omega_n^2}',
    texNum: p => {
      const tf = secondTF(p);
      return ratTeX(tf.num, tf.den);
    },
    tf: secondTF,
  },
  third: {
    name: 'Third-order lag (equal time constants)',
    p: ['K', 'T'],
    tex: 'P(s)=\\dfrac{K}{(Ts+1)^3}',
    texNum: p => `\\dfrac{${nT(p.K)}}{(${cT(p.T)}s+1)^3}`,
    tf: p => ({ num: [p.K], den: [p.T ** 3, 3 * p.T ** 2, 3 * p.T, 1], L: 0 }),
  },
  dead: {
    name: 'First-order lag + dead time',
    p: ['K', 'T', 'L'],
    tex: 'P(s)=\\dfrac{K}{Ts+1}e^{-Ls}',
    texNum: p => `\\dfrac{${nT(p.K)}}{${cT(p.T)}s+1}${deadTeX(p.L)}`,
    tf: p => ({ num: [p.K], den: [p.T, 1], L: p.L }),
  },
  integ: {
    name: 'Integrator + first-order lag',
    p: ['K', 'T'],
    tex: 'P(s)=\\dfrac{K}{s(Ts+1)}',
    texNum: p => `\\dfrac{${nT(p.K)}}{s(${cT(p.T)}s+1)}`,
    tf: p => ({ num: [p.K], den: [p.T, 1, 0], L: 0 }),
  },
  unstable: {
    name: 'Unstable first-order',
    p: ['K', 'T'],
    tex: 'P(s)=\\dfrac{K}{Ts-1}',
    texNum: p => `\\dfrac{${nT(p.K)}}{${cT(p.T)}s-1}`,
    tf: p => ({ num: [p.K], den: [p.T, -1], L: 0 }),
    unstable: () => true,
  },
  ...PHYSICAL_PLANTS,
  // Entered as a transfer function; its inputs are built by buildPlant
  custom: {
    name: 'Enter transfer function',
    p: ['L'],
    tex: null,
    texNum: p => `${ratTeX(p.cNum, p.cDen)}${deadTeX(p.L)}`,
    tf: p => ({ num: p.cNum, den: p.cDen, L: p.L }),
    unstable: p => !!p.cUnstable,
  },
};
export const EXAMPLES: { label: string; n: string; d: string }[] = [
  { label: 'Third-order', n: '1', d: '(s+1)(0.5s+1)(0.2s+1)' },
  { label: 'Lightly damped', n: '4', d: 's^2 + 0.2s + 4' },
  { label: 'Non-minimum phase', n: '-0.5s + 1', d: '(s+1)^2' },
  { label: 'Type 1 (integrator)', n: 's + 2', d: 's(s+1)(s+3)' },
  { label: 'Coefficient vector', n: '[2 1]', d: '[1 4 6 4 1]' },
];
