// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Numerical accuracy (scripts/accuracy.ts): the analyses added since version 1.74 (closed loop, stable gains,
// steady-state errors, Nyquist, asymptotes, root locus rules), each case against its reference.

// ---------- the analyses added since version 1.74 ----------
import { type C, type App, type Settings, pAdd, app } from './accuracy-reference.ts';
export const cmulC = (p: C, q: C): C => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]];
export const cdivC = (p: C, q: C): C => {
  const d = q[0] * q[0] + q[1] * q[1];
  return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d];
};
/** P(jω) and L(jω) of the settings, with the exact dead time */
export function loopFns(a: App) {
  const tf = a.PLANTS[a.S.plant].tf(a.S),
    delay = (w: number): C => [Math.cos(-w * tf.L), Math.sin(-w * tf.L)];
  return {
    P: (w: number) => cmulC(a.evalPr(w, tf), delay(w)),
    L: (w: number) => cmulC(a.evalCP(w, tf, a.S), delay(w)),
    dead: tf.L > 0,
  };
}
/** Largest value of f on a dense log grid over 1e-4 … 1e4 rad/s, refined by golden-section search in log ω */
export function refPeak(f: (w: number) => number): number {
  const M = 40000,
    x = Array.from({ length: M + 1 }, (_, i) => -4 + (8 * i) / M),
    v = x.map(t => f(Math.pow(10, t)));
  let i = 0;
  v.forEach((y, j) => {
    if (y > v[i]) i = j;
  });
  let lo = x[Math.max(0, i - 1)],
    hi = x[Math.min(M, i + 1)];
  const g = (Math.sqrt(5) - 1) / 2;
  for (let k = 0; k < 200; k++) {
    const m1 = hi - g * (hi - lo),
      m2 = lo + g * (hi - lo);
    if (f(Math.pow(10, m1)) > f(Math.pow(10, m2))) hi = m2;
    else lo = m1;
  }
  return Math.max(v[i], f(Math.pow(10, (lo + hi) / 2)));
}
/** Peak of |T| (Mt), the closed-loop bandwidth (|T| 3 dB below its value at low frequencies) and the peak of
 *  |Gyd| = |P/(1 + L)|, from the exact frequency responses */
export function refClosedLoop(a: App) {
  const { P, L } = loopFns(a),
    T = (w: number) => {
      const z = L(w);
      return Math.hypot(z[0], z[1]) / Math.hypot(1 + z[0], z[1]);
    },
    D = (w: number) => {
      const z = cdivC(P(w), [1 + L(w)[0], L(w)[1]]);
      return Math.hypot(z[0], z[1]);
    };
  const db = (v: number) => 20 * Math.log10(v),
    lim = db(T(Math.pow(10, a.freqResp().w0))) - 3; // (w0: the exponent of the lowest frequency)
  let wbw: number | null = null;
  for (let i = 1, M = 40000; i <= M && wbw === null; i++) {
    const w0 = Math.pow(10, -4 + (8 * (i - 1)) / M),
      w1 = Math.pow(10, -4 + (8 * i) / M);
    if (db(T(w0)) >= lim && db(T(w1)) < lim) {
      let lo = w0,
        hi = w1;
      for (let k = 0; k < 200; k++) {
        const m = Math.sqrt(lo * hi);
        if (db(T(m)) < lim) hi = m;
        else lo = m;
      }
      wbw = Math.sqrt(lo * hi);
    }
  }
  return { mt: refPeak(T), wbw, dmax: refPeak(D) };
}
export const CLOSED_CASES: [string, Settings][] = [
  ['3rd-order lag + PID', { plant: 'third', K: 1, T: 1, mode: 'PID', Kp: 2, Ki: 0.5, Kd: 1, N: 20 }],
  ['2nd-order (ζ = 0.05) + P', { plant: 'second', K: 1, zeta: 0.05, wn: 1, mode: 'P', Kp: 0.5 }],
  ['1st-order lag + dead time (L = 1) + PI', { plant: 'dead', K: 1, T: 1, L: 1, mode: 'PI', Kp: 0.5, Ki: 0.4 }],
  ['Integrator + 1st-order lag + PD', { plant: 'integ', K: 1, T: 1, mode: 'PD', Kp: 1, Kd: 0.5, N: 20 }],
];
export function closedLoopCase(set: Settings) {
  const a = app(set);
  return { got: a.freqResp(), ref: refClosedLoop(a) };
}

/** Whether every root of p (descending powers) is in the open left half-plane: a plain Routh table of our own
 *  (used only away from the boundaries, where no special case occurs) */
export function routhStable(p: number[]): boolean {
  const n = p.length - 1,
    rows: number[][] = [p.filter((_, i) => i % 2 === 0), p.filter((_, i) => i % 2 === 1)];
  for (let k = 1; k <= n; k++) {
    const a = rows[k - 1],
      b = rows[k];
    if (!b.length || b[0] === 0) return false;
    rows.push(a.slice(1).map((v, i) => (b[0] * v - a[0] * (b[i + 1] ?? 0)) / b[0]));
  }
  const first = rows.slice(0, n + 1).map(r => r[0]);
  return first.every(v => v > 0) || first.every(v => v < 0);
}
/** The gains k > 0 where a closed-loop pole crosses the imaginary axis, found independently of the app: 1 + kL(jω) = 0
 *  where L(jω) is real and negative (a dense scan of Im L over 0 … 1e6 rad/s, refined by bisection), and at ω = 0
 *  when L(0) is finite and negative. The stable ranges between them: our own Routh table at the midpoints
 *  (rational L), or below the first boundary (with a dead time, the plants used being stable for small k) */
export function refStableK(a: App): [number, number][] {
  const { L, dead } = loopFns(a),
    cuts: number[] = [],
    M = 120000,
    ws = [0, ...Array.from({ length: M + 1 }, (_, i) => Math.pow(10, -6 + (12 * i) / M))];
  const z0 = L(1e-12);
  if (Math.abs(z0[0]) < 1e9 && z0[0] < 0) cuts.push(-1 / z0[0]);
  for (let i = 2; i < ws.length; i++) {
    const a1 = L(ws[i - 1])[1],
      b1 = L(ws[i])[1];
    if (a1 === 0 || Math.sign(a1) === Math.sign(b1)) continue;
    let lo = ws[i - 1],
      hi = ws[i];
    for (let k = 0; k < 200; k++) {
      const m = (lo + hi) / 2;
      if (Math.sign(L(m)[1]) === Math.sign(a1)) lo = m;
      else hi = m;
    }
    const re = L((lo + hi) / 2)[0];
    if (re < 0) cuts.push(-1 / re);
  }
  cuts.sort((x, y) => x - y);
  if (dead) return [[0, cuts[0]]];
  const { num, den } = a.loopRational(),
    edges = [0, ...cuts, Infinity],
    out: [number, number][] = [];
  for (let i = 0; i + 1 < edges.length; i++) {
    const lo = edges[i],
      hi = edges[i + 1],
      k = hi === Infinity ? lo * 2 + 1 : (lo + hi) / 2;
    if (
      routhStable(
        pAdd(
          den,
          num.map((v: number) => v * k),
        ),
      )
    ) {
      const last = out[out.length - 1];
      if (last && last[1] === lo) last[1] = hi;
      else out.push([lo, hi]);
    }
  }
  return out;
}
export const STABLE_K_CASES: [string, Settings][] = [
  ['3rd-order lag + P (exact: 0 < k < 8)', { plant: 'third', K: 1, T: 1, mode: 'P', Kp: 1 }],
  ['3rd-order lag + PID', { plant: 'third', K: 1, T: 1, mode: 'PID', Kp: 2, Ki: 0.5, Kd: 1, N: 20 }],
  ['Unstable 1st-order + P (exact: k > 2)', { plant: 'unstable', K: 1, T: 1, mode: 'P', Kp: 0.5 }],
  ['1/(s(s+1)(s+2)) + PD', { plant: 'custom', cNum: [1], cDen: [1, 3, 2, 0], L: 0, mode: 'PD', Kp: 1, Kd: 0.5, N: 20 }],
  ['1st-order lag + dead time (L = 1) + P', { plant: 'dead', K: 1, T: 1, L: 1, mode: 'P', Kp: 1 }],
];
export function stableKCase(set: Settings) {
  const a = app(set),
    { D, N, approx } = a.charPolyK();
  return {
    routh: a.positiveKRanges([[D[0]], ...a.hurwitzK(D, N)]) as [number, number][],
    locus: a.stableRanges() as [number, number][],
    ref: refStableK(a),
    approx,
  };
}
/** Largest relative difference between two lists of ranges (Infinity when they differ in number) */
export function rangeError(x: [number, number][], y: [number, number][]) {
  if (x.length !== y.length) return Infinity;
  let e = 0;
  x.forEach((r, i) =>
    r.forEach((v, j) => {
      const u = y[i][j];
      if (v === u) return;
      if (!isFinite(v) || !isFinite(u)) {
        // the root locus stops at 1e4 and 1e-4: a range ending there stands for ∞ or 0
        e = Math.max(e, (v >= 1e4 && u === Infinity) || (u >= 1e4 && v === Infinity) ? 0 : Infinity);
        return;
      }
      e = Math.max(e, u === 0 ? (Math.abs(v) <= 1e-4 ? 0 : Infinity) : Math.abs(v - u) / Math.abs(u));
    }),
  );
  return e;
}

/** Steady-state errors and error constants against their exact values (worked out by hand from L(s)) */
export const STEADY_CASES: [string, Settings, { type: number; K: number; e: number; dist: number }][] = [
  [
    '1st-order lag + P (K_p = 2)',
    { plant: 'first', K: 1, T: 1, mode: 'P', Kp: 2 },
    { type: 0, K: 2, e: 1 / 3, dist: -1 / 3 },
  ],
  [
    '3rd-order lag + PI (K_v = 0.5)',
    { plant: 'third', K: 1, T: 1, mode: 'PI', Kp: 1, Ki: 0.5 },
    { type: 1, K: 0.5, e: 2, dist: 0 },
  ],
  [
    'Integrator + 1st-order lag + PI (K_a = 0.5)',
    { plant: 'integ', K: 1, T: 1, mode: 'PI', Kp: 1, Ki: 0.5 },
    { type: 2, K: 0.5, e: 2, dist: 0 },
  ],
  [
    '1st-order lag + dead time (L = 1) + PI (K_v = 0.4)',
    { plant: 'dead', K: 1, T: 1, L: 1, mode: 'PI', Kp: 0.5, Ki: 0.4 },
    { type: 1, K: 0.4, e: 2.5, dist: 0 },
  ],
];
export function steadyCase(set: Settings) {
  const a = app(set),
    c = a.errorConstants(),
    e = a.steadyErrors()!;
  return { type: c.type, K: [c.Kp, c.Kv, c.Ka][c.type], e: e.ref[c.type], dist: e.dist };
}

/** Nyquist criterion: Z = N + P against the number of closed-loop poles in the right half-plane, counted from the
 *  roots of the characteristic polynomial, over every combination of a plant, a controller and a gain */
export const NYQ_PLANTS: [string, Settings][] = [
  ['1st-order lag', { plant: 'first', K: 1, T: 1 }],
  ['2nd-order (ζ = 0.2)', { plant: 'second', K: 1, zeta: 0.2, wn: 1 }],
  ['3rd-order lag', { plant: 'third', K: 1, T: 1 }],
  ['Integrator + 1st-order lag', { plant: 'integ', K: 1, T: 1 }],
  ['Unstable 1st-order', { plant: 'unstable', K: 1, T: 1 }],
  ['1/(s(s+1)(s+2))', { plant: 'custom', cNum: [1], cDen: [1, 3, 2, 0], L: 0 }],
  ['(s+2)/((s−1)(s+3))', { plant: 'custom', cNum: [1, 2], cDen: [1, 2, -3], L: 0, cUnstable: true }],
  ['(1−s)/((s+1)(0.1s+1))', { plant: 'custom', cNum: [-1, 1], cDen: [0.1, 1.1, 1], L: 0 }],
];
export function nyquistAgreement(plant: Settings) {
  let cases = 0,
    agree = 0,
    skipped = 0;
  for (const mode of ['P', 'PI', 'PD', 'PID'])
    for (const Kp of [0.1, 0.3, 1, 3, 10, 30]) {
      const a = app({ ...plant, mode, Kp, Ki: Kp * 0.5, Kd: Kp * 0.3, N: 20 }),
        nq = a.nyquistCount(),
        cl = a.computePZ().cl as C[];
      if (!nq || nq.through || cl.some(z => Math.abs(z[0]) < 1e-6)) {
        skipped++;
        continue;
      }
      cases++;
      if (nq.Z === cl.filter(z => z[0] > 0).length) agree++;
    }
  return { cases, agree, skipped };
}

/** Straight-line approximation of the Bode plot: the break frequencies against the exact |roots|, and the asymptotes
 *  against our own construction from the exact poles and zeros (gain and phase, on 1e-3 … 1e3 rad/s) */
export interface Factor {
  w: number;
  mult: number;
  zeta: number; // 1 for a real root, |cos| of the angle for a complex pair (counted once)
  zero: boolean;
  rhp: boolean;
}
export const ASYM_CASES: [string, Settings, { K: number; q: number; f: Factor[] }][] = [
  [
    '3rd-order lag + P: a triple pole at 1',
    { plant: 'third', K: 1, T: 1, mode: 'P', Kp: 1 },
    { K: 1, q: 0, f: [{ w: 1, mult: 3, zeta: 1, zero: false, rhp: false }] },
  ],
  [
    '2nd-order (ζ = 0.2, ωn = 2) + P',
    { plant: 'second', K: 1, zeta: 0.2, wn: 2, mode: 'P', Kp: 1 },
    { K: 1, q: 0, f: [{ w: 2, mult: 1, zeta: 0.2, zero: false, rhp: false }] },
  ],
  [
    '1st-order lag (T = 0.5) + PI: zero 0.5, pole 2, integrator',
    { plant: 'first', K: 1, T: 0.5, mode: 'PI', Kp: 1, Ki: 0.5 },
    {
      K: 0.5,
      q: 1,
      f: [
        { w: 0.5, mult: 1, zeta: 1, zero: true, rhp: false },
        { w: 2, mult: 1, zeta: 1, zero: false, rhp: false },
      ],
    },
  ],
  [
    '(1−s)/((s+1)(0.1s+1)) + P: a zero in the right half-plane',
    { plant: 'custom', cNum: [-1, 1], cDen: [0.1, 1.1, 1], L: 0, mode: 'P', Kp: 1 },
    {
      K: 1,
      q: 0,
      f: [
        { w: 1, mult: 1, zeta: 1, zero: true, rhp: true },
        { w: 1, mult: 1, zeta: 1, zero: false, rhp: false },
        { w: 10, mult: 1, zeta: 1, zero: false, rhp: false },
      ],
    },
  ],
];
export function asymptoteCase(set: Settings, ex: { K: number; q: number; f: Factor[] }) {
  const a = app(set),
    as = a.bodeAsymptote()!;
  const lg = Math.log10,
    clip = (x: number) => Math.min(1, Math.max(0, x));
  const gain = (w: number) =>
    20 * lg(Math.abs(ex.K)) -
    20 * ex.q * lg(w) +
    ex.f.reduce((s, f) => s + (f.zero ? 1 : -1) * 20 * f.mult * (f.zeta < 1 ? 2 : 1) * Math.max(0, lg(w / f.w)), 0);
  const phase = (w: number) =>
    -90 * ex.q +
    (ex.K < 0 ? 180 : 0) +
    ex.f.reduce((s, f) => {
      const sgn = (f.zero ? 1 : -1) * (f.rhp ? -1 : 1);
      return f.zeta < 1
        ? s + sgn * 180 * f.mult * clip((lg(w) - (lg(f.w) - f.zeta)) / (2 * f.zeta))
        : s + sgn * 90 * f.mult * clip((lg(w) - lg(f.w / 10)) / 2);
    }, 0);
  const brk = [...new Set(ex.f.map(f => f.w))].sort((x, y) => x - y);
  let eg = 0,
    ep = 0;
  for (let i = 0; i <= 600; i++) {
    const w = Math.pow(10, -3 + i / 100);
    eg = Math.max(eg, Math.abs(as.gain(w) - gain(w)));
    const d = ((((as.phase(w) - phase(w)) % 360) + 540) % 360) - 180;
    ep = Math.max(ep, Math.abs(d));
  }
  const got = as.breaks.map((b: { w: number }) => b.w);
  const eb =
    got.length === brk.length
      ? Math.max(...got.map((w: number, i: number) => Math.abs(w - brk[i]) / brk[i]))
      : Infinity;
  return { breaks: got, eb, eg, ep };
}

/** Construction rules of the root locus against their exact values (worked out by hand from L(s)) */
export const RULE_CASES: [
  string,
  Settings,
  { centroid: number | null; breakaway: [number, number][]; crossings: [number, number][]; departure: number | null },
][] = [
  [
    '1/(s(s+1)(s+2))',
    { plant: 'custom', cNum: [1], cDen: [1, 3, 2, 0], L: 0, mode: 'P', Kp: 1 },
    {
      centroid: -1,
      breakaway: [[-1 + 1 / Math.sqrt(3), (2 / 3) * (1 / Math.sqrt(3))]],
      crossings: [[Math.SQRT2, 6]],
      departure: null,
    },
  ],
  [
    '1/(s(s²+2s+2)): departure from −1 + j',
    { plant: 'custom', cNum: [1], cDen: [1, 2, 2, 0], L: 0, mode: 'P', Kp: 1 },
    { centroid: -2 / 3, breakaway: [], crossings: [[Math.SQRT2, 4]], departure: -45 },
  ],
  [
    '(s+3)/(s(s+1)): breakaway and break-in',
    { plant: 'custom', cNum: [1, 3], cDen: [1, 1, 0], L: 0, mode: 'P', Kp: 1 },
    {
      centroid: null,
      breakaway: [
        [-3 + Math.sqrt(6), 5 - 2 * Math.sqrt(6)],
        [-3 - Math.sqrt(6), 5 + 2 * Math.sqrt(6)],
      ],
      crossings: [],
      departure: null,
    },
  ],
];
export function rulesCase(set: Settings) {
  const a = app(set),
    r = a.locusRules()!;
  const dep = r.departures.find((d: { at: C }) => d.at[1] > 0.5);
  return {
    centroid: r.asymAngles.length > 1 ? r.centroid : null,
    breakaway: r.breakaway
      .filter((b: { s: C }) => Math.abs(b.s[1]) < 1e-9)
      .map((b: { s: C; k: number }) => [b.s[0], b.k] as [number, number])
      .sort((x: [number, number], y: [number, number]) => y[0] - x[0]),
    crossings: r.crossings.map((c: { w: number; k: number }) => [c.w, c.k] as [number, number]),
    departure: dep ? dep.angles[0] : null,
  };
}
/** Largest difference between the rules found and the exact ones (Infinity when an item is missing or extra) */
export function rulesError(
  got: ReturnType<typeof rulesCase>,
  ex: {
    centroid: number | null;
    breakaway: [number, number][];
    crossings: [number, number][];
    departure: number | null;
  },
) {
  const one = (x: number | null, y: number | null) =>
    x === null || y === null ? (x === y ? 0 : Infinity) : Math.abs(x - y);
  const many = (x: [number, number][], y: [number, number][]) =>
    x.length !== y.length
      ? Infinity
      : Math.max(
          0,
          ...x.flatMap((p, i) => [Math.abs(p[0] - y[i][0]), Math.abs(p[1] - y[i][1]) / Math.max(1, Math.abs(y[i][1]))]),
        );
  const ex2 = { ...ex, breakaway: ex.breakaway.slice().sort((x, y) => y[0] - x[0]) };
  return Math.max(
    one(got.centroid, ex2.centroid),
    many(got.breakaway, ex2.breakaway),
    many(got.crossings, ex2.crossings),
    one(got.departure, ex2.departure),
  );
}
