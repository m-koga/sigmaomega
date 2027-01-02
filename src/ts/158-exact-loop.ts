// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= The closed loop as one linear system =================
   With no dead time, no saturation and no noise, the loop of the settings is linear and time-invariant between two
   events (the start t0 of the reference and the start td of the disturbance), and its response is found exactly:
   the plant, the controller (the PID with its set-point weights and the filter N of the derivative, or the controller
   entered as a transfer function), a generator of the reference (the realization of its Laplace transform, which is
   rational and strictly proper for a step, a ramp, a parabola and a sine: r(t0 + τ) = C_r e^{A_r τ} B_r) and the
   disturbance (a constant state) are the states of one autonomous system dX/dt = F X, whose output y = H_y X and
   input u = H_u X (the algebraic loop of a plant with D ≠ 0 solved). From one state to the next, X(t + τ) = e^{Fτ} X(t):
   no truncation error, only the rounding. The reference starts at t0 (X_r = B_r) and the disturbance at td (X_d = d). */
import { expm } from './035-numeric.ts';
import { hasTerm, refKind } from './110-kinds.ts';
import { ctrlRational, isTFMode, noiseOn } from './130-state.ts';
import { spWeights } from './150-frequency.ts';

/** A realization of a proper num/den (descending powers) in controllable canonical form: A, B, C, D */
function canon(num: Poly, den: Poly) {
  const n = den.length - 1,
    a0 = den[0],
    dn = den.map(v => v / a0),
    nm = new Array<number>(n + 1).fill(0);
  num.forEach((v, i) => (nm[n + 1 - num.length + i] = v / a0));
  const D = nm[0],
    A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j): number => (i + 1 === j ? 1 : 0))),
    B = Array.from({ length: n }, (_, i): number => (i === n - 1 ? 1 : 0)),
    C = Array.from({ length: n }, (_, k) => nm[n - k] - D * dn[n - k]);
  if (n) for (let k = 0; k < n; k++) A[n - 1][k] = -dn[n - k];
  return { n, A, B, C, D };
}

/** The loop as one linear system (see the head of the file) */
export interface ExactLoop {
  n: number;
  F: number[][];
  /** y = Hy X, u = Hu X */
  Hy: number[];
  Hu: number[];
  /** the state when the reference starts (added at t0) and when the disturbance starts (added at td) */
  ref: number[];
  dist: number[];
}

/** The loop of the settings as one linear system, or null when it is not linear (a dead time, saturation or noise)
 *  or its reference has no strictly proper rational transform (an impulse, a trapezoid, a pulse, a square wave) */
export function exactLoop(st: State, tf: TF): ExactLoop | null {
  const kind = refKind(st),
    tr = kind.transform?.(st);
  if (tf.L > 0 || st.sat || noiseOn(st) || !tr || tr[0].length >= tr[1].length) return null;
  if (tf.den.length < tf.num.length) return null;
  const p = canon(tf.num, tf.den),
    g = canon(tr[0], tr[1]),
    cr = isTFMode(st) ? ctrlRational(st) : null,
    c = cr ? canon(cr.num, cr.den) : null,
    useD = !cr && hasTerm(st, 'D'),
    nc = c ? c.n : 1 + (useD ? 1 : 0),
    n = p.n + nc + g.n + 1;
  // indices: plant 0…np−1, controller np…np+nc−1, generator next, disturbance last
  const ic = p.n,
    ig = p.n + nc,
    id = n - 1,
    row = () => new Array<number>(n).fill(0),
    // r = C_r X_r
    rRow = row();
  g.C.forEach((v, k) => (rRow[ig + k] = v));
  // the controller: u = ux X − k y, and its states: ẋc_i = cx_i X + cy_i y
  const ux = row(),
    cx: number[][] = [],
    cy: number[] = [];
  let k: number;
  if (c) {
    c.C.forEach((v, j) => (ux[ic + j] = v));
    rRow.forEach((v, j) => (ux[j] += c.D * v));
    k = c.D;
    for (let i = 0; i < c.n; i++) {
      const r = row();
      c.A[i].forEach((v, j) => (r[ic + j] = v));
      rRow.forEach((v, j) => (r[j] += c.B[i] * v));
      cx.push(r);
      cy.push(-c.B[i]);
    }
  } else k = pidParts(st, useD, rRow, ux, cx, cy, ic);
  // the plant: y = Cp xp + Dp (u + d) with u = ux X − k y
  const yx = row();
  p.C.forEach((v, j) => (yx[j] = v));
  yx[id] += p.D;
  const den = 1 + p.D * k;
  if (Math.abs(den) < 1e-12) return null;
  const Hy = yx.map((v, j) => (v + p.D * ux[j]) / den),
    Hu = ux.map((v, j) => v - k * Hy[j]),
    F = Array.from({ length: n }, row);
  // ẋp = Ap xp + Bp (u + d)
  for (let i = 0; i < p.n; i++) {
    p.A[i].forEach((v, j) => (F[i][j] = v));
    for (let j = 0; j < n; j++) F[i][j] += p.B[i] * (Hu[j] + (j === id ? 1 : 0));
  }
  cx.forEach((r, i) => r.forEach((v, j) => (F[ic + i][j] = v + cy[i] * Hy[j])));
  for (let i = 0; i < g.n; i++) g.A[i].forEach((v, j) => (F[ig + i][ig + j] = v));
  const ref = row(),
    dist = row();
  g.B.forEach((v, j) => (ref[ig + j] = v));
  dist[id] = st.dOn ? st.d : 0;
  return { n, F, Hy, Hu, ref, dist };
}

// the PID: u = kp (b r − y) + ki xi + kd N (c r − y − xf), ẋi = r − y, ẋf = N (c r − y − xf); returns k (u = … − k y)
function pidParts(
  st: State,
  useD: boolean,
  rRow: number[],
  ux: number[],
  cx: number[][],
  cy: number[],
  ic: number,
): number {
  const kp = hasTerm(st, 'P') ? st.Kp : 0,
    ki = hasTerm(st, 'I') ? st.Ki : 0,
    kdN = useD ? st.Kd * st.N : 0,
    { b, c } = spWeights(st),
    n = rRow.length;
  rRow.forEach((v, j) => (ux[j] += (kp * b + kdN * c) * v));
  ux[ic] += ki;
  // ẋi = r − y
  cx.push(rRow.slice());
  cy.push(-1);
  if (useD) {
    ux[ic + 1] -= kdN;
    const r = new Array<number>(n).fill(0);
    rRow.forEach((v, j) => (r[j] = st.N * c * v));
    r[ic + 1] -= st.N;
    cx.push(r);
    cy.push(-st.N);
  }
  return kp + kdN;
}

/** The state after a time τ: e^{Fτ} X (the exponential of a step kept for the next call with the same τ) */
export function stepper(loop: ExactLoop) {
  const cache = new Map<number, number[][]>();
  return (X: number[], tau: number): number[] => {
    if (tau <= 0) return X;
    let E = cache.get(tau);
    if (!E) {
      E = expm(loop.F.map(r => r.map(v => v * tau)));
      if (cache.size > 8) cache.clear();
      cache.set(tau, E);
    }
    return E.map(r => r.reduce((s, v, j) => s + v * X[j], 0));
  };
}
