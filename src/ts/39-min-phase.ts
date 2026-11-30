// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Gain and phase: the minimum-phase system with the same gain, and Bode's gain-phase relation ================= */
import { polyRoots, trimPoly } from './03-math.ts';
import { PLANTS } from './10-definitions.ts';
import { S } from './11-state.ts';
import { bodeSeries } from './15-frequency.ts';
import { loopTFs } from './17-loop.ts';

/* G(s) = K Π(s − zi)/Π(s − pi) e^{−Ls}. Each factor s − a keeps its gain |jω − a| when a is reflected into the left
   half-plane (a → −ā), so the system with every zero and pole in the closed left half-plane, a positive gain and no
   dead time has the same gain as G and the least phase lag of all such systems: its phase is fixed by its gain
   (Bode's gain-phase relation), and near ω where the gain falls with a constant slope of n·20 dB/dec it is about
   n·90°. The rest of the phase of G (the right half-plane zeros and poles, the dead time, a negative gain) is the
   phase of an all-pass factor, with a gain of 1. */

/** The systems of the tab: the plant P(s) or the open loop L(s) */
export type GainPhaseSystem = 'P' | 'L';
// A root is in the right half-plane when its real part is above this, relative to its size
const RHP_TOL = 1e-9;
const inRHP = (z: Complex) => z[0] > RHP_TOL * Math.max(1, Math.hypot(z[0], z[1]));
/** The gain-phase relation of num(s)/den(s)·e^{−Ls} over the frequencies W: the gain [dB] (the same for both
 *  systems), the phase of the system and of the minimum-phase system [deg], the phase n·90° from the slope n·20 dB/dec
 *  of the gain, and what makes the system non-minimum-phase; null without a numerator */
export function gainPhase(num: Poly, den: Poly, L: number, W: number[]) {
  num = trimPoly(num);
  den = trimPoly(den);
  if (!num.length || num.every(v => Math.abs(v) < 1e-14) || !W.length) return null;
  const K = num[0] / den[0],
    zeros = num.length > 1 ? polyRoots(num) : [],
    poles = den.length > 1 ? polyRoots(den) : [];
  const reflect = (z: Complex): Complex => (inRHP(z) ? [-z[0], z[1]] : z);
  // K Π(jω − zi)/Π(jω − pi) with the given roots
  const evalAt = (k: number, zs: Complex[], ps: Complex[]) => (w: number) => {
    let re = k,
      im = 0;
    const mul = (a: number, b: number) => {
      [re, im] = [re * a - im * b, re * b + im * a];
    };
    zs.forEach(z => mul(-z[0], w - z[1]));
    ps.forEach(p => {
      const a = -p[0],
        b = w - p[1],
        d = a * a + b * b;
      mul(a / d, -b / d);
    });
    return [re, im] as Complex;
  };
  const rhpZeros = zeros.filter(inRHP),
    rhpPoles = poles.filter(inRHP),
    /* the sign of the static gain (the roots at s = 0 aside), as in G = K0 Π(1 − s/zi)/Π(1 − s/pi): each real root
       in the right half-plane changes it, so a negative gain is a negative K0, and a factor 1 − s/a (a > 0) has the
       gain of 1 + s/a and the phase −arctan(ω/a) instead of +arctan(ω/a) */
    realRHP = [...rhpZeros, ...rhpPoles].filter(z => Math.abs(z[1]) <= 1e-6 * Math.max(1, Math.abs(z[0]))).length,
    negGain = K < 0 !== (realRHP % 2 === 1),
    delay = L > 0 ? L : 0;
  const real = bodeSeries(W, evalAt(K, zeros, poles), L > 0 ? L : 0),
    min = bodeSeries(W, evalAt(Math.abs(K), zeros.map(reflect), poles.map(reflect)), 0);
  // n·90° from the slope of the gain (central differences on log10 ω)
  const slope = W.map((_, i) => {
    const a = Math.max(0, i - 1),
      b = Math.min(W.length - 1, i + 1);
    return b > a ? (min.mag[b] - min.mag[a]) / (Math.log10(W[b]) - Math.log10(W[a])) / 20 : 0;
  });
  return {
    W,
    mag: min.mag,
    ph: real.ph,
    phMin: min.ph,
    phSlope: slope.map(n => 90 * n),
    rhpZeros,
    rhpPoles,
    delay,
    negGain,
    minimum: !rhpZeros.length && !rhpPoles.length && !delay && !negGain,
  };
}
export type GainPhase = NonNullable<ReturnType<typeof gainPhase>>;
/** The transfer function num/den with its dead time L of the plant or of the open loop */
export function gainPhaseTF(sys: GainPhaseSystem, st: State = S): { num: Poly; den: Poly; L: number } {
  if (sys === 'P') {
    const tf = PLANTS[st.plant].tf(st);
    return { num: tf.num, den: tf.den, L: tf.L };
  }
  const l = loopTFs(st).L;
  return { num: l.num, den: l.den0, L: l.delay ? l.L : 0 };
}
/** The phase of the system minus that of the minimum-phase system at ω (by linear interpolation in log ω) */
export function extraLag(g: GainPhase, w: number): number | null {
  const { W } = g;
  if (!(w >= W[0] && w <= W[W.length - 1])) return null;
  let i = 1;
  while (i < W.length - 1 && W[i] < w) i++;
  const a = W.length > 1 ? (Math.log10(w) - Math.log10(W[i - 1])) / (Math.log10(W[i]) - Math.log10(W[i - 1])) : 0,
    d = (k: number) => g.ph[k] - g.phMin[k];
  return W.length > 1 ? d(i - 1) + a * (d(i) - d(i - 1)) : d(0);
}
