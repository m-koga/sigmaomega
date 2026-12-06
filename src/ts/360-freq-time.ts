// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Frequency response and transient response: the relations of the standard second-order loop ================= */
import { secondStep } from './300-second-order.ts';

/* The standard loop L(s) = ωn²/(s(s + 2ζωn)) has the closed loop ωn²/(s² + 2ζωn s + ωn²); for it
     ωgc = ωn √(√(1 + 4ζ⁴) − 2ζ²),  PM = atan(2ζ/√(√(1 + 4ζ⁴) − 2ζ²)),
     ωBW = ωn √(1 − 2ζ² + √(4ζ⁴ − 4ζ² + 2)),  overshoot 100 e^(−πζ/√(1−ζ²)) %,  settling time (2 %) ≈ 4/(ζωn). */
/** ωgc/ωn of the standard loop */
export const wgcRatio = (z: number) => Math.sqrt(Math.sqrt(1 + 4 * z ** 4) - 2 * z * z);
/** Phase margin [deg] of the standard loop */
export const pmOfZeta = (z: number) => (Math.atan2(2 * z, wgcRatio(z)) * 180) / Math.PI;
/** ωBW/ωn of the closed loop (−3 dB) */
export const bwRatio = (z: number) => Math.sqrt(1 - 2 * z * z + Math.sqrt(4 * z ** 4 - 4 * z * z + 2));
/** Overshoot [%] of the closed loop (0 for ζ ≥ 1) */
export const osOfZeta = (z: number) => (z >= 1 ? 0 : 100 * Math.exp((-Math.PI * z) / Math.sqrt(1 - z * z)));
/** The damping ratio of the standard loop with phase margin pm [deg] (0 < pm < 90; bisection); null outside */
export function zetaOfPm(pm: number): number | null {
  if (!(pm > 0 && pm < 90)) return null;
  let lo = 0,
    hi = 20;
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2;
    if (pmOfZeta(m) < pm) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}
/** The 10–90 % rise time of the closed loop times ωn (from its step response) */
function riseTimesWn(z: number): number {
  const dt = 0.0005;
  let t10: number | null = null;
  for (let t = 0; t < 200; t += dt) {
    const y = secondStep(z, 1, t);
    if (t10 === null && y >= 0.1) t10 = t;
    if (y >= 0.9) return t - (t10 ?? 0);
  }
  return NaN;
}
/** Predictions for a loop with phase margin pm [deg], gain crossover wgc and closed-loop bandwidth wbw, as if it
 *  were the standard second-order loop: ζ from the phase margin, ωn from ωgc, the overshoot, the settling time
 *  4/(ζωn), and the rise time from ωBW (with ωn = ωBW/(ωBW/ωn)); null without a phase margin in (0°, 90°) */
export function freqTimePrediction(pm: number | null, wgc: number | null, wbw: number | null) {
  const z = pm === null ? null : zetaOfPm(pm);
  if (z === null) return null;
  const wn = wgc ? wgc / wgcRatio(z) : null,
    r = riseTimesWn(z);
  return {
    zeta: z,
    os: osOfZeta(z),
    wn,
    ts: wn ? 4 / (z * wn) : null,
    rise: wbw ? (r * bwRatio(z)) / wbw : null,
    // the products that hardly depend on the speed: ωgc·ts and ωBW·tr of the standard loop
    wgcTs: (4 / z) * wgcRatio(z),
    bwRise: r * bwRatio(z),
  };
}
/** Step metrics relative to the final value of the output (not of the reference, so that a steady-state error does
 *  not change them): overshoot [%], settling time (2 % of the final value) and 10–90 % rise time, from t0; null
 *  when the final value is zero or the response has not settled at the end */
export function finalValueMetrics(T: number[], Y: number[], t0: number) {
  const n = Y.length,
    yf = Y[n - 1];
  if (!isFinite(yf) || Math.abs(yf) < 1e-9) return null;
  // the end must be steady: the last tenth of the time within 0.5 % of the final value
  const tEnd = T[n - 1];
  for (let i = n - 1; i >= 0 && T[i] >= tEnd - 0.1 * (tEnd - t0); i--) if (Math.abs(Y[i] / yf - 1) > 0.005) return null;
  let mx = -Infinity,
    t10: number | null = null,
    t90: number | null = null,
    lastOut = -1;
  for (let i = 0; i < n; i++) {
    if (T[i] < t0) continue;
    const y = Y[i] / yf;
    if (y > mx) mx = y;
    if (t10 === null && y >= 0.1) t10 = T[i] - t0;
    if (t90 === null && y >= 0.9) t90 = T[i] - t0;
    if (Math.abs(y - 1) > 0.02) lastOut = i;
  }
  return {
    os: Math.max(0, (mx - 1) * 100),
    ts: lastOut < 0 ? 0 : lastOut < n - 1 ? T[lastOut + 1] - t0 : null,
    rise: t10 !== null && t90 !== null ? t90 - t10 : null,
  };
}
