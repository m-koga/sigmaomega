// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Definitions: the numeric parameters (plant, controller, reference, inputs, disturbance, 2-DOF, saturation) ================= */
import { PHYSICAL_PARAMS } from './090-physical-models.ts';
// Entries of a set of setting definitions, with the keys typed as numeric settings of State

export const entriesOf = (defs: ParamDefs) => Object.entries(defs) as [NumKey, ParamDef][];
// Typed values may go beyond the slider range up to the limits hard of each parameter (physically meaningful limits)
export const BIG = 1e6;
export const PARAMS = {
  K: { label: 'Gain \\(K\\)', min: 0.1, max: 5, step: 0.1, val: 1, hard: [-BIG, BIG] },
  T: { label: 'Time constant \\(T\\) [s]', min: 0.1, max: 10, step: 0.1, val: 1, hard: [1e-6, BIG] },
  zeta: {
    label: 'Damping ratio \\(\\zeta\\)',
    min: 0,
    max: 2,
    step: 0.01,
    val: 0.3,
    hard: [0, 100],
    sym: 'ζ',
    sweep: [0.1, 0.3, 0.7, 1],
  },
  wn: {
    label: 'Natural frequency \\(\\omega_n\\) [rad/s]',
    min: 0.1,
    max: 10,
    step: 0.1,
    val: 1,
    hard: [1e-6, BIG],
    sym: 'ωn',
  },
  L: { label: 'Dead time \\(L\\) [s]', min: 0, max: 5, step: 0.05, val: 0.5, hard: [0, 1e4] },
  ...PHYSICAL_PARAMS,
} satisfies ParamDefs;
export const CTRL = {
  Kp: { label: 'Proportional gain \\(K_P\\)', min: 0, max: 20, step: 0.05, val: 2, hard: [-BIG, BIG], sym: 'KP' },
  Ki: { label: 'Integral gain \\(K_I\\)', min: 0, max: 10, step: 0.05, val: 1, hard: [-BIG, BIG], sym: 'KI' },
  Kd: { label: 'Derivative gain \\(K_D\\)', min: 0, max: 5, step: 0.01, val: 0.2, hard: [-BIG, BIG], sym: 'KD' },
  N: { label: 'Derivative filter coefficient \\(N\\)', min: 1, max: 100, step: 1, val: 20, hard: [1e-3, BIG] },
  Kc: { label: 'Gain \\(K_c\\)', min: 0.05, max: 50, step: 0.05, val: 2, hard: [-BIG, BIG] },
  T1: { label: 'Lead time constant \\(T_1\\) [s]', min: 0.01, max: 10, step: 0.01, val: 1, hard: [1e-6, BIG] },
  alpha: {
    label: 'Lead ratio \\(\\alpha\\) (\\(0<\\alpha<1\\))',
    min: 0.02,
    max: 0.99,
    step: 0.01,
    val: 0.1,
    hard: [1e-6, 0.999999],
    sym: 'α',
    sweep: [0.05, 0.1, 0.2, 0.4],
  },
  T2: { label: 'Lag time constant \\(T_2\\) [s]', min: 0.1, max: 100, step: 0.1, val: 10, hard: [1e-6, BIG] },
  beta: {
    label: 'Lag ratio \\(\\beta\\) (\\(\\beta>1\\))',
    min: 1.01,
    max: 50,
    step: 0.01,
    val: 10,
    hard: [1.000001, BIG],
    sym: 'β',
    sweep: [2, 5, 10, 20],
  },
} satisfies ParamDefs;
export const REFP = {
  R: { label: '', min: -2, max: 2, step: 0.1, val: 1, hard: [-BIG, BIG] },
  rT0: { label: 'Start time \\(t_0\\) [s]', min: 0, max: 100, step: 0.5, val: 0, hard: [0, 1e5] },
  rPer: { label: 'Period \\(T_p\\) [s]', min: 0.2, max: 50, step: 0.1, val: 5, hard: [1e-6, 1e5] },
  rW: { label: '', min: 0.1, max: 50, step: 0.1, val: 2, hard: [1e-6, 1e5] },
} satisfies ParamDefs;
export const INPUTS = {
  noise: {
    label: 'Measurement noise std. dev. \\(\\sigma_n\\)',
    min: 0,
    max: 0.2,
    step: 0.005,
    val: 0.02, // added when the noise is turned on (nOn)
    hard: [0, 1e3],
  },
} satisfies ParamDefs;
export const DIST = {
  d: { label: 'Disturbance magnitude \\(d\\)', min: -2, max: 2, step: 0.05, val: 0.5, hard: [-BIG, BIG] },
  td: { label: 'Disturbance time [s]', min: 0, max: 100, step: 0.5, val: 10, hard: [0, 1e5] },
} satisfies ParamDefs;
export const TDOF = {
  bw: {
    label: 'Set-point weight on P \\(b\\)',
    min: 0,
    max: 1,
    step: 0.05,
    val: 1,
    hard: [0, 10],
    sym: 'b',
    sweep: [0, 0.25, 0.5, 1],
  },
  cw: {
    label: 'Set-point weight on D \\(c\\)',
    min: 0,
    max: 1,
    step: 0.05,
    val: 0,
    hard: [0, 10],
    sym: 'c',
    sweep: [0, 0.25, 0.5, 1],
  },
} satisfies ParamDefs;
export const SAT = {
  umax: { label: 'Saturation limit \\(|u|\\le u_{\\max}\\)', min: 0.2, max: 20, step: 0.1, val: 3, hard: [1e-6, BIG] },
} satisfies ParamDefs;
// Every numeric setting with an input, by key: a new parameter goes into one of the tables above, with its label,
// slider range (min, max, step), initial value val, typed-value limits hard, and optionally its short symbol sym and
// the values the parameter sweep offers (sweep)
/** Every parameter with a slider: its keys are the numeric parameters of State (ParamValues in types.d.ts) */
export const ALL_PARAMS = { ...PARAMS, ...CTRL, ...REFP, ...INPUTS, ...DIST, ...TDOF, ...SAT } satisfies ParamDefs;
// the same, looked up by any name
const PARAM_TABLE: ParamDefs = ALL_PARAMS;
export const paramDef = (k: string): ParamDef => PARAM_TABLE[k];
export const paramSym = (k: string): string => PARAM_TABLE[k]?.sym ?? k;
// Limits of a typed value of setting k (other numeric settings, such as the simulation time: [-fallback, fallback])
export function hardRange(k: string, fallback = BIG): readonly [number, number] {
  return PARAM_TABLE[k]?.hard ?? [-fallback, fallback];
}
