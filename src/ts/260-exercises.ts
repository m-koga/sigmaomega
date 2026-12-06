// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Estimation exercises: hidden plants, their responses and the checking of the estimates ================= */
import { on } from './050-hooks.ts';
import { mulberry32 } from './160-simulation.ts';
/* ---- Estimation exercise: a hidden first-order lag + dead time plant ---- */
/** The hidden plant K e^{−Ls}/(Ts + 1) of exercise number n (the same number always gives the same plant):
 *  K in 0.5 … 3 (2 decimals), T in 0.5 … 5 s (1 decimal), L in 0.1 … min(2, T) s (steps of 0.05) */
export function exercisePlant(n: number): { K: number; T: number; L: number } {
  const r = mulberry32(Math.floor(Math.abs(n)) * 2654435761 + 97),
    K = Math.round((0.5 + 2.5 * r()) * 100) / 100,
    T = Math.round((0.5 + 4.5 * r()) * 10) / 10,
    L = Math.round((0.1 + (Math.min(2, T) - 0.1) * r()) * 20) / 20;
  return { K, T, L };
}
/** Unit step response of K e^{−Ls}/(Ts + 1) at time t */
export const fopdtStep = (p: { K: number; T: number; L: number }, t: number) =>
  t <= p.L ? 0 : p.K * (1 - Math.exp(-(t - p.L) / p.T));
/** Relative errors of the estimates (|estimate − true|/true) and whether each is within tol */
export function exerciseCheck(
  p: { K: number; T: number; L: number },
  e: { K: number; T: number; L: number },
  tol = 0.1,
) {
  const err = (k: 'K' | 'T' | 'L') => Math.abs(e[k] - p[k]) / p[k];
  const r = { K: err('K'), T: err('T'), L: err('L') };
  return { err: r, ok: { K: r.K <= tol, T: r.T <= tol, L: r.L <= tol } };
}

/* ---- Estimation exercise from the frequency response: one of three hidden plants ---- */
const sig2 = (x: number) => Number(x.toPrecision(2));
const FREQ_EX_DEG = 180 / Math.PI;
// Gain [dB] of a first-order lag 1/(Ts + 1) at w
const freqExLagDb = (w: number, T: number) => 10 * Math.log10(1 + (w * T) ** 2);
/** A kind of hidden plant of the frequency-response exercise */
interface FreqExDef {
  /** the three values estimated, in their order */
  keys: readonly [string, string, string];
  /** the three values of a plant, drawn with the random numbers r (2 significant digits or rounded steps) */
  make: (r: () => number) => [number, number, number];
  /** gain [dB] and phase [deg] (continuous) at angular frequency w */
  response: (v: [number, number, number], w: number) => { db: number; ph: number };
  /** the lowest and the highest frequency of interest [rad/s] (the plot spans whole decades around them) */
  corners: (v: [number, number, number]) => [number, number];
  /** the second and the third value may be given in either order */
  unordered?: boolean;
}
/** The kinds of hidden plant of the frequency-response exercise, each equally likely:
 *  lags: K/((T1 s + 1)(T2 s + 1)); dead: K e^{−Ls}/(Ts + 1); second: K ωn²/(s² + 2ζωn s + ωn²) */
const FREQ_EX = {
  // K in 0.5 … 5, T1 in 1 … 10 s, T2 = T1/(5 … 20)
  lags: {
    keys: ['K', 'T1', 'T2'],
    make: r => {
      const K = Math.round((0.5 + 4.5 * r()) * 100) / 100,
        T1 = Math.round((1 + 9 * r()) * 10) / 10;
      return [K, T1, sig2(T1 / (5 + 15 * r()))];
    },
    response: ([K, a, b], w) => ({
      db: 20 * Math.log10(K) - freqExLagDb(w, a) - freqExLagDb(w, b),
      ph: -(Math.atan(w * a) + Math.atan(w * b)) * FREQ_EX_DEG,
    }),
    corners: ([, a, b]) => [0.1 / a, 10 / b],
    unordered: true,
  },
  // the ranges of the step-response exercise
  dead: {
    keys: ['K', 'T', 'L'],
    make: r => {
      const K = Math.round((0.5 + 2.5 * r()) * 100) / 100,
        T = Math.round((0.5 + 4.5 * r()) * 10) / 10,
        L = Math.round((0.1 + (Math.min(2, T) - 0.1) * r()) * 20) / 20;
      return [K, T, L];
    },
    response: ([K, a, b], w) => ({
      db: 20 * Math.log10(K) - freqExLagDb(w, a),
      ph: -(Math.atan(w * a) + w * b) * FREQ_EX_DEG,
    }),
    corners: ([, a]) => [0.1 / a, 10 / a],
  },
  // K in 0.5 … 3, ωn in 0.5 … 10 rad/s (log-uniform), ζ in 0.1 … 0.7 (steps of 0.05)
  second: {
    keys: ['K', 'wn', 'zeta'],
    make: r => {
      const K = Math.round((0.5 + 2.5 * r()) * 100) / 100,
        wn = sig2(0.5 * 20 ** r()),
        zeta = Math.round((0.1 + 0.6 * r()) * 20) / 20;
      return [K, wn, zeta];
    },
    response: ([K, a, b], w) => {
      const u = w / a;
      return {
        db: 20 * Math.log10(K) - 10 * Math.log10((1 - u * u) ** 2 + (2 * b * u) ** 2),
        ph: -Math.atan2(2 * b * u, 1 - u * u) * FREQ_EX_DEG,
      };
    },
    corners: ([, a]) => [a / 100, a * 100],
  },
} satisfies Record<string, FreqExDef>;
type FreqExKind = keyof typeof FREQ_EX;
/** The kinds of hidden plant, in the order the random number chooses them */
const FREQ_EX_KINDS = Object.keys(FREQ_EX) as FreqExKind[];
interface FreqExPlant {
  kind: FreqExKind;
  /** the three values, in the order of FREQ_EX[kind].keys */
  v: [number, number, number];
}
/** The hidden plant of frequency-response exercise number n (the same number always gives the same plant): the
 *  kind at random, then its values */
export function freqExercisePlant(n: number): FreqExPlant {
  const r = mulberry32(Math.floor(Math.abs(n)) * 2246822519 + 31),
    m = FREQ_EX_KINDS.length,
    kind = FREQ_EX_KINDS[Math.min(m - 1, Math.floor(m * r()))];
  return { kind, v: FREQ_EX[kind].make(r) };
}
/** Gain [dB] and phase [deg] (continuous) of the plant at angular frequency w */
export const freqExResponse = (p: FreqExPlant, w: number) => FREQ_EX[p.kind].response(p.v, w);
/** Frequency range drawn [rad/s]: whole decades from a decade below the lowest corner to beyond the highest */
export function freqExRange(p: FreqExPlant): [number, number] {
  const [lo, hi] = FREQ_EX[p.kind].corners(p.v);
  return [10 ** Math.floor(Math.log10(lo) + 1e-9), 10 ** Math.ceil(Math.log10(hi) - 1e-9)];
}
/** Relative errors of the estimates and whether each is within tol; T1 and T2 may be given in either order */
export function freqExCheck(p: FreqExPlant, e: [number, number, number], tol = 0.1) {
  let est = e;
  if ((FREQ_EX[p.kind] as FreqExDef).unordered && (e[1] - e[2]) * (p.v[1] - p.v[2]) < 0) est = [e[0], e[2], e[1]];
  const err = p.v.map((x, i) => Math.abs(est[i] - x) / x) as [number, number, number];
  return { est, err, ok: err.map(x => x <= tol) as [boolean, boolean, boolean] };
}
// a scenario holds a known kind of exercise (step or Bode) and a number from 1
on('settingsLoaded', st => {
  st.ex.n = Math.max(1, Math.floor(st.ex.n));
  if (st.ex.kind !== 'bode') st.ex.kind = 'step';
});
