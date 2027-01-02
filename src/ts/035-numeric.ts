// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Matrices and the roots of a function =================
   The matrix exponential of the simulation (scaling and squaring with the Taylor series), the product of matrices,
   and a root of a function in an interval: the measures of a response and the stability margins are found first on
   the points of a grid, then exactly between two of them (the time the step response reaches a level, or its
   derivative is zero at the peak; the frequency where the gain of the loop is 1 or its phase −180°). */

// the product of two matrices
function matMul(A: number[][], B: number[][]): number[][] {
  const n = A.length,
    m = B[0].length,
    q = B.length,
    C: number[][] = [];
  for (let i = 0; i < n; i++) {
    const r = new Array(m).fill(0);
    for (let k = 0; k < q; k++) {
      const a = A[i][k];
      if (a === 0) continue;
      for (let j = 0; j < m; j++) r[j] += a * B[k][j];
    }
    C.push(r);
  }
  return C;
}
/** The matrix exponential e^M: M scaled by a power of 2 to a norm below 1, the Taylor series to 16 terms, and the
 *  result squared back */
export function expm(M: number[][]): number[][] {
  let nrm = 0;
  M.forEach(r => {
    nrm = Math.max(
      nrm,
      r.reduce((s, v) => s + Math.abs(v), 0),
    );
  });
  const sq = Math.max(0, Math.ceil(Math.log2(nrm || 1)) + 1),
    sc = Math.pow(2, -sq);
  const A = M.map(r => r.map(v => v * sc));
  let E: number[][] = A.map((r, i) => r.map((_, j) => (i === j ? 1 : 0))),
    T: number[][] = E.map(r => r.slice());
  for (let k = 1; k <= 16; k++) {
    T = matMul(T, A).map(r => r.map(v => v / k));
    E = E.map((r, i) => r.map((v, j) => v + T[i][j]));
  }
  for (let i = 0; i < sq; i++) E = matMul(E, E);
  return E;
}

/** A root of f in [a, b], where f(a) and f(b) have opposite signs (or one is 0); NaN if they have the same sign. The
 *  Illinois method (regula falsi that halves the value kept at an end twice in a row): it converges superlinearly and
 *  never leaves the interval, to a relative width of 1e-13 or within 100 evaluations. */
export function rootIn(f: (x: number) => number, a: number, b: number): number {
  let fa = f(a),
    fb = f(b);
  if (fa === 0) return a;
  if (fb === 0) return b;
  if (!(Math.sign(fa) !== Math.sign(fb))) return NaN;
  let side = 0;
  for (let k = 0; k < 100 && Math.abs(b - a) > 1e-13 * Math.max(Math.abs(a), Math.abs(b), 1e-300); k++) {
    const c = (a * fb - b * fa) / (fb - fa),
      fc = f(c);
    if (fc === 0) return c;
    if (Math.sign(fc) === Math.sign(fb)) {
      b = c;
      fb = fc;
      // the end a kept twice in a row: its value halved (Illinois)
      if (side === -1) fa /= 2;
      side = -1;
    } else {
      a = c;
      fa = fc;
      if (side === 1) fb /= 2;
      side = 1;
    }
  }
  return (a * fb - b * fa) / (fb - fa);
}
