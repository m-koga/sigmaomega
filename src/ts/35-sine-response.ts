// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Sine input: the steady-state sine of the output against P(jω) (plant alone) or Gyr(jω) (feedback system) ================= */
import { polyRoots } from './03-math.ts';
import { PLANTS } from './10-definitions.ts';
import { S } from './11-state.ts';
import { evalPr, evalT } from './15-frequency.ts';

/** A sine fitted to y over [t1, t2]: y ≈ M sin(ω(t − t0) + φ) + c (least squares); null with too few points */
export function fitSine(T: number[], Y: number[], w: number, t0: number, t1: number, t2: number) {
  // the normal equations of the basis sin, cos, 1
  const G = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ],
    b = [0, 0, 0];
  let n = 0;
  for (let i = 0; i < T.length; i++) {
    if (T[i] < t1 - 1e-12 || T[i] > t2 + 1e-12 || !isFinite(Y[i])) continue;
    const x = [Math.sin(w * (T[i] - t0)), Math.cos(w * (T[i] - t0)), 1];
    for (let r = 0; r < 3; r++) {
      b[r] += x[r] * Y[i];
      for (let c = 0; c < 3; c++) G[r][c] += x[r] * x[c];
    }
    n++;
  }
  if (n < 12) return null;
  // Gaussian elimination
  for (let k = 0; k < 3; k++) {
    let p = k;
    for (let r = k + 1; r < 3; r++) if (Math.abs(G[r][k]) > Math.abs(G[p][k])) p = r;
    [G[k], G[p]] = [G[p], G[k]];
    [b[k], b[p]] = [b[p], b[k]];
    if (Math.abs(G[k][k]) < 1e-14) return null;
    for (let r = k + 1; r < 3; r++) {
      const f = G[r][k] / G[k][k];
      for (let c = k; c < 3; c++) G[r][c] -= f * G[k][c];
      b[r] -= f * b[k];
    }
  }
  const s = [0, 0, 0];
  for (let k = 2; k >= 0; k--) s[k] = (b[k] - G[k].slice(k + 1).reduce((a, g, j) => a + g * s[k + 1 + j], 0)) / G[k][k];
  return { M: Math.hypot(s[0], s[1]), phi: Math.atan2(s[1], s[0]), c: s[2] };
}
/** Whether the plant alone settles to a sine: 'stable' (all its poles in the left half-plane), 'marginal' (a pole on
 *  the imaginary axis, such as an integrator) or 'unstable' */
export function plantStability(st: State = S): 'stable' | 'marginal' | 'unstable' {
  const re = polyRoots(PLANTS[st.plant].tf(st).den).map(z => z[0]),
    tol = 1e-9 * (1 + Math.max(0, ...re.map(Math.abs)));
  return re.some(x => x > tol) ? 'unstable' : re.some(x => x >= -tol) ? 'marginal' : 'stable';
}
/** The plant alone (simulatePlant, sys 'plant') or the feedback system (simulate, sys 'loop') driven by a sine
 *  r = A sin(ω(t − t0)): the sine fitted to the last whole period of its output, the amplitude ratio, phase shift and
 *  time delay against the input, the same from P(jω) (with its dead time) or Gyr(jω), and
 *  whether the response has settled (the amplitude and mean level of the last period agree with the one before
 *  within 1 % of the amplitude, its phase within 1°); null without a sine reference or a result. short:
 *  fewer than two periods after t0 within the simulation time */
export function sineResponse(
  sim: { T: number[]; Y: number[]; diverged?: boolean } | null,
  sys: 'plant' | 'loop' = 'plant',
  st: State = S,
) {
  if (st.refType !== 'sine' || !sim || !st.R) return null;
  const w = (2 * Math.PI) / st.rPer,
    tf = PLANTS[st.plant].tf(st),
    // P(jω) with its dead time, or Gyr(jω) of the feedback system
    g = sys === 'plant' ? evalPr(w, tf) : evalT(w, st),
    theory = {
      db: 20 * Math.log10(Math.hypot(g[0], g[1])),
      ph: ((Math.atan2(g[1], g[0]) - (sys === 'plant' ? w * tf.L : 0)) * 180) / Math.PI,
    },
    // the disturbance, the noise and the saturation act only on the feedback system
    base = { w, A: st.R, theory, sys, others: sys === 'loop' && (st.dOn || st.noise > 0 || st.sat) };
  const tEnd = sim.T[sim.T.length - 1],
    P = st.rPer;
  if (sim.diverged || tEnd - st.rT0 < 2 * P) return { ...base, short: true as const, measured: null, settled: false };
  const a = fitSine(sim.T, sim.Y, w, st.rT0, tEnd - P, tEnd),
    p = fitSine(sim.T, sim.Y, w, st.rT0, tEnd - 2 * P, tEnd - P);
  if (!a) return { ...base, short: true as const, measured: null, settled: false };
  const ratio = a.M / Math.abs(st.R),
    // the phase of y against r (a negative amplitude A turns the reference by 180°), near the theory
    raw = ((a.phi + (st.R < 0 ? Math.PI : 0)) * 180) / Math.PI,
    ph = raw - 360 * Math.round((raw - theory.ph) / 360),
    dphi = p ? Math.abs(((((a.phi - p.phi) * 180) / Math.PI + 540) % 360) - 180) : 180,
    scale = Math.max(a.M, 1e-9 + 1e-6 * Math.abs(st.R)),
    // the amplitude, the phase and the mean level of the last period as those of the period before
    settled = !!p && Math.abs(a.M - p.M) <= 0.01 * scale && Math.abs(a.c - p.c) <= 0.01 * scale && dphi <= 1;
  return {
    ...base,
    short: false as const,
    // the time by which y lags the input within one period: the phase shift as a part of the period, in [0, Tp)
    measured: { ratio, db: 20 * Math.log10(ratio), ph, delay: ((((-ph / 360) % 1) + 1) % 1) * P, offset: a.c },
    settled,
  };
}
export type SineResponse = NonNullable<ReturnType<typeof sineResponse>>;
/** The next ω up (dir 1) or down (dir −1) on the steps 1, 2, …, 9 of each decade: 0.1 steps between 0.1 and 1,
 *  0.01 steps between 0.01 and 0.1, 1 steps between 1 and 10, … (a value between two steps goes to the nearer
 *  one in that direction); the result rounded to the digits of its step */
export function sineStep(w: number, dir: 1 | -1): number {
  if (!(w > 0) || !isFinite(w)) return 1;
  const eps = 1e-9,
    // the step: that of the decade of w, the one below at a power of ten going down
    d = 10 ** Math.floor(Math.log10(w) + (dir > 0 ? eps : -eps)),
    k = w / d,
    n = dir > 0 ? Math.floor(k + eps) + 1 : Math.ceil(k - eps) - 1,
    digits = Math.max(0, -Math.round(Math.log10(d)));
  return +(n * d).toFixed(Math.min(20, digits));
}
