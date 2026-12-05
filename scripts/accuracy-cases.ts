// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Numerical accuracy (scripts/accuracy.ts): the time and frequency responses, the roots, the discretization,
// the Padé approximation and sine inputs, each case against its reference.
import { fresh } from '../tests/harness.ts';
import {
  type C,
  type Settings,
  pAdd,
  pMul,
  refStep,
  refDeadPID,
  refMetrics,
  refFreq,
  app,
} from './accuracy-reference.ts';

/** Time response without dead time against the exact closed loop */
export const TIME_CASES: [string, Settings][] = [
  ['1st-order lag + P', { plant: 'first', K: 1, T: 1, mode: 'P', Kp: 2, Tsim: 5 }],
  ['1st-order lag + PI', { plant: 'first', K: 1, T: 1, mode: 'PI', Kp: 1, Ki: 1, Tsim: 10 }],
  ['1st-order lag + PID', { plant: 'first', K: 1, T: 1, mode: 'PID', Kp: 2, Ki: 1, Kd: 1, N: 20, Tsim: 20 }],
  ['2nd-order (ζ = 0.2) + P', { plant: 'second', K: 1, zeta: 0.2, wn: 1, mode: 'P', Kp: 1, Tsim: 30 }],
  ['3rd-order lag + PID', { plant: 'third', K: 1, T: 1, mode: 'PID', Kp: 2, Ki: 0.5, Kd: 1, N: 20, Tsim: 30 }],
  [
    '3rd-order lag + PID, N = 100',
    { plant: 'third', K: 1, T: 1, mode: 'PID', Kp: 2, Ki: 0.5, Kd: 1, N: 100, Tsim: 30 },
  ],
  ['3rd-order lag + PID, fast', { plant: 'third', K: 1, T: 1, mode: 'PID', Kp: 4, Ki: 1, Kd: 4, N: 10, Tsim: 20 }],
  ['Integrator + 1st-order lag + PD', { plant: 'integ', K: 1, T: 1, mode: 'PD', Kp: 1, Kd: 0.5, N: 20, Tsim: 20 }],
  ['3rd-order lag + lead', { plant: 'third', K: 1, T: 1, mode: 'lead', Tsim: 30 }],
];
/** Lightly damped loops: K/(s(Ts + 1)) with P control, a pure second-order closed loop (ζ = 1/(2√(K Kp T))), and a
 *  second-order plant with PI. The controller sees y once per time step, which acts like a delay of half a step and
 *  lowers the damping a little; with little damping this shows over the many periods of the response */
export const LIGHT_CASES: [string, number, Settings][] = [
  ['Integrator + 1st-order lag + P, ζ = 0.35', 0.354, { plant: 'integ', K: 1, T: 1, mode: 'P', Kp: 2, Tsim: 30 }],
  ['Integrator + 1st-order lag + P, ζ = 0.16', 0.158, { plant: 'integ', K: 1, T: 1, mode: 'P', Kp: 10, Tsim: 30 }],
  [
    'Integrator + 1st-order lag + P, ζ = 0.16, 100 s',
    0.158,
    { plant: 'integ', K: 1, T: 1, mode: 'P', Kp: 10, Tsim: 100 },
  ],
  ['Integrator + 1st-order lag + P, ζ = 0.10', 0.1, { plant: 'integ', K: 1, T: 1, mode: 'P', Kp: 25, Tsim: 30 }],
  ['Integrator + 1st-order lag + P, ζ = 0.05', 0.05, { plant: 'integ', K: 1, T: 1, mode: 'P', Kp: 100, Tsim: 30 }],
  ['2nd-order (ζ = 0.2) + PI', 0.2, { plant: 'second', K: 1, zeta: 0.2, wn: 1, mode: 'PI', Kp: 1, Ki: 0.3, Tsim: 60 }],
];
export function timeCase(set: Settings) {
  const a = app(set),
    sim = a.simulate(),
    { num, den } = a.loopRational();
  const yr = refStep(num, pAdd(den, num), sim.T);
  const ymax = Math.max(...yr.map(Math.abs));
  const err = Math.max(...sim.Y.map((y: number, i: number) => Math.abs(y - yr[i])));
  const N = 100000,
    Tf = Array.from({ length: N + 1 }, (_, i) => (a.S.Tsim * i) / N);
  return {
    m: sim.substeps,
    h: (sim.T[1] - sim.T[0]) / sim.substeps,
    err,
    rel: err / ymax,
    got: a.stepMetrics(sim),
    ref: refMetrics(Tf, refStep(num, pAdd(den, num), Tf)),
  };
}
/** Time response with dead time against the continuous reference with the exact delay */
export const DEAD_CASES: [string, Settings][] = [
  ['L = 0.5 (a whole number of substeps), P', { plant: 'dead', K: 1, T: 1, L: 0.5, mode: 'P', Kp: 0.8, Tsim: 20 }],
  ['L = 0.537 (not a whole number), P', { plant: 'dead', K: 1, T: 1, L: 0.537, mode: 'P', Kp: 0.8, Tsim: 20 }],
  ['Exercise 2: L = 1, T = 2, PI', { plant: 'dead', K: 1, T: 2, L: 1, mode: 'PI', Kp: 0.7, Ki: 0.4, Tsim: 40 }],
  [
    'Exercise 3: L = 0.5, PID',
    { plant: 'dead', K: 1, T: 1, L: 0.5, mode: 'PID', Kp: 1.9, Ki: 1.583, Kd: 0.399, N: 20, Tsim: 15 },
  ],
];
export function deadCase(set: Settings) {
  const a = app(set),
    sim = a.simulate(),
    H = 1e-4,
    Y = refDeadPID(a, a.S.Tsim, H);
  const err = Math.max(...sim.T.map((t: number, i: number) => Math.abs(sim.Y[i] - Y[Math.round(t / H)])));
  const Tf = Y.map((_, i) => i * H);
  return { h: (sim.T[1] - sim.T[0]) / sim.substeps, err, got: a.stepMetrics(sim), ref: refMetrics(Tf, Y) };
}
export const FREQ_CASES: [string, Settings][] = [
  ['1st-order lag + PID', { plant: 'first', K: 1, T: 1, mode: 'PID', Kp: 2, Ki: 1, Kd: 1, N: 20 }],
  ['3rd-order lag + PID', { plant: 'third', K: 1, T: 1, mode: 'PID', Kp: 2, Ki: 0.5, Kd: 1, N: 20 }],
  ['1st-order lag + dead time (L = 1) + PI', { plant: 'dead', K: 1, T: 1, L: 1, mode: 'PI', Kp: 0.5, Ki: 0.4 }],
  ['2nd-order (ζ = 0.05) + P', { plant: 'second', K: 1, zeta: 0.05, wn: 1, mode: 'P', Kp: 0.5 }],
  ['3rd-order lag + P, near instability', { plant: 'third', K: 1, T: 1, mode: 'P', Kp: 7.5 }],
];
export function freqCase(set: Settings) {
  const a = app(set);
  return { got: a.freqResp(), ref: refFreq(a) };
}
/** Error of the computed roots: the largest distance from a computed root to the nearest exact root, or from an exact
 *  root to the nearest computed one (both ways, so that every one of repeated roots counts) */
export function rootError(poly: number[], exact: C[]) {
  const r: C[] = fresh().polyRoots(poly),
    d = (p: C, q: C) => Math.hypot(p[0] - q[0], p[1] - q[1]),
    far = (a: C[], b: C[]) => Math.max(...a.map(z => Math.min(...b.map(q => d(z, q)))));
  return Math.max(far(r, exact), far(exact, r));
}
/** Largest error of the open-loop step response of 1/(s+1)^n by the app's exact discretization (h = 0.01, 30 s) */
export function discretizationError(n: number) {
  const a = fresh();
  let den = [1];
  for (let i = 0; i < n; i++) den = pMul(den, [1, 1]);
  const ss = a.discretize(a.makeSS([1], den), 0.01);
  let x = new Array(n).fill(0),
    e = 0;
  for (let k = 1; k <= 3000; k++) {
    x = a.ssStepD(ss, x, 1);
    const t = k * 0.01;
    let s = 0,
      term = 1;
    for (let j = 0; j < n; j++) {
      s += term;
      term *= t / (j + 1);
    }
    e = Math.max(e, Math.abs(a.ssOut(ss, x, 0) - (1 - Math.exp(-t) * s)));
  }
  return e;
}
/** Dominant closed-loop pole of K e^{-Ls}/(Ts+1) with P control: Padé (the app) and exact (Newton on s+1+Kp e^{-Ls}) */
export function padeCase(L: number, Kp: number) {
  const a = app({ plant: 'dead', K: 1, T: 1, L, mode: 'P', Kp });
  const dom = (a.computePZ().cl as C[]).slice().sort((p, q) => q[0] - p[0])[0];
  let s: C = [dom[0], Math.abs(dom[1])];
  for (let i = 0; i < 100; i++) {
    const e = Math.exp(-L * s[0]),
      ex: C = [e * Math.cos(L * s[1]), -e * Math.sin(L * s[1])];
    const F: C = [s[0] + 1 + Kp * ex[0], s[1] + Kp * ex[1]],
      dF: C = [1 - L * Kp * ex[0], -L * Kp * ex[1]];
    const q = dF[0] ** 2 + dF[1] ** 2;
    s = [s[0] - (F[0] * dF[0] + F[1] * dF[1]) / q, s[1] - (F[1] * dF[0] - F[0] * dF[1]) / q];
  }
  return { pade: [dom[0], Math.abs(dom[1])] as C, exact: s, err: Math.hypot(dom[0] - s[0], Math.abs(dom[1]) - s[1]) };
}
export function sineCase(Tp: number, Tsim: number) {
  const a = app({
    plant: 'first',
    K: 1,
    T: 1,
    mode: 'PID',
    Kp: 2,
    Ki: 1,
    Kd: 1,
    N: 20,
    refType: 'sine',
    rPer: Tp,
    Tsim,
  });
  const sm = a.sineMetrics(a.simulate());
  if (!sm || sm.ratio === undefined || sm.phase === undefined) throw new Error('sine metrics not available');
  return { ratio: sm.ratio / sm.ratioT - 1, phase: sm.phase - sm.phT };
}
