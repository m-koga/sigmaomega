// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Rational functions of s as [numerator, denominator]: products, sums, feedback, cancelling, comparing, as text ================= */
import { numStr, pAddDesc, pMul, trimPoly } from './030-math.ts';

export type Rat = [Poly, Poly];
export const rMul = (a: Rat, b: Rat): Rat => [pMul(a[0], b[0]), pMul(a[1], b[1])];
export const rAdd = (a: Rat, b: Rat): Rat => [pAddDesc(pMul(a[0], b[1]), pMul(b[0], a[1])), pMul(a[1], b[1])];
export const rDiv = (a: Rat, b: Rat): Rat => [pMul(a[0], b[1]), pMul(a[1], b[0])];
export const ONE: Rat = [[1], [1]];
/** Negative feedback of G with H in the feedback path: G/(1 + GH) */
export const rFb = (g: Rat, h: Rat): Rat => [pMul(g[0], h[1]), pAddDesc(pMul(g[1], h[1]), pMul(g[0], h[0]))];
// p divided by (s + a), or null when it does not divide exactly (whole coefficients: synthetic division)
function divLinear(p: Poly, a: number): Poly | null {
  const q: number[] = [];
  let r = 0;
  for (const c of p) {
    r = c - a * r;
    q.push(r);
  }
  return Math.abs(q.pop() ?? 1) < 1e-9 ? q : null;
}
/** N/D with the common factors (s + a) cancelled: the poles of the blocks are whole a from 0 to 5, so are these */
export function cancelWhole([n, d]: Rat): Rat {
  for (let a = 0; a <= 12; a++)
    for (;;) {
      const qn = n.length > 1 ? divLinear(n, a) : null,
        qd = qn && d.length > 1 ? divLinear(d, a) : null;
      if (!qn || !qd) break;
      [n, d] = [qn, qd];
    }
  return [n, d];
}
/** Whether n1/d1 and n2/d2 are the same rational function (n1 d2 = n2 d1 within a relative tolerance) */
export function sameRational(n1: Poly, d1: Poly, n2: Poly, d2: Poly, tol = 1e-6): boolean {
  if (d1.every(v => Math.abs(v) < 1e-14) || d2.every(v => Math.abs(v) < 1e-14)) return false;
  const a = pMul(n1, d2),
    c = pMul(n2, d1),
    diff = pAddDesc(
      a,
      c.map(v => -v),
    ),
    scale = Math.max(1e-14, ...a.map(Math.abs), ...c.map(Math.abs));
  return diff.every(v => Math.abs(v) <= tol * scale);
}
/** A polynomial as plain text: 2s^2 + 3s + 1 */
export function polyText(p: Poly): string {
  const t = trimPoly(p),
    n = t.length - 1,
    parts: string[] = [];
  t.forEach((c, i) => {
    const k = n - i;
    if (Math.abs(c) < 1e-12) return;
    const mag = Math.abs(c),
      coef = k > 0 && Math.abs(mag - 1) < 1e-12 ? '' : numStr(mag),
      term = coef + (k === 0 ? '' : k === 1 ? 's' : `s^${k}`);
    parts.push((c < 0 ? (parts.length ? ' − ' : '−') : parts.length ? ' + ' : '') + term);
  });
  return parts.join('') || '0';
}
