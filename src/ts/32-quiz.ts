// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises: the problems (stability margins, Routh table, root-locus rules), their answers and the checking ================= */
import { pMul, polyval } from './03-math.ts';
import { S } from './11-state.ts';
import { freqResp } from './15-frequency.ts';
import { mulberry32 } from './16-simulation.ts';
import { hurwitzK, positiveKRanges, routhArray } from './18-routh.ts';
import { locusRules } from './21-root-locus-rules.ts';

/** The kinds of self-check exercise */
export const QUIZ_KINDS = ['margins', 'routh', 'locus'] as const;
export type QuizKind = (typeof QUIZ_KINDS)[number];
/** A loop L(s) = num/den (no dead time) as the problem of an exercise; k0: the gain of the Routh exercise */
export interface QuizLoop {
  num: Poly;
  den: Poly;
  k0?: number;
  /** the problem as TeX: D(s) factored (Routh), or L(s) factored (root locus) */
  tex?: string;
}
/** One answer: its key, the true value (a list for the angles and the breakaway points; null: there is none) and how
 *  close an entry must be (abs: in its own unit, rel: relative) */
export interface QuizAnswer {
  key: string;
  v: number | number[] | null;
  abs?: number;
  rel?: number;
}
const qzSig2 = (x: number) => Number(x.toPrecision(2));
// distinct whole numbers from 1 to 6, at random
function distinct(r: () => number, n: number): number[] {
  const out: number[] = [];
  while (out.length < n) {
    const v = 1 + Math.floor(6 * r());
    if (!out.includes(v)) out.push(v);
  }
  return out.sort((a, b) => a - b);
}
const prod = (fs: Poly[]) => fs.reduce<Poly>((p, f) => pMul(p, f), [1]);
// The factors s + a as TeX (a = 0: s): s(s+1)(s+3)
const facTeX = (as: number[]) => as.map(a => (a === 0 ? 's' : `(s+${a})`)).join('');
// The polynomial with these roots −a (a = 0: s)
const fromFactors = (as: number[]) => prod(as.map(a => [1, a]));
// A copy of the settings with this loop as the plant and P control with K_P = 1
export function quizState(q: QuizLoop, st: State = S): State {
  return {
    ...st,
    plant: 'custom',
    cNum: q.num,
    cDen: q.den,
    cNumStr: '',
    cDenStr: '',
    L: 0,
    mode: 'P',
    Kp: 1,
    tdof: false,
    sat: false,
    dOn: false,
    noise: 0,
  };
}
/** The loop of exercise n of a kind (the same number always gives the same problem) */
export function quizLoop(kind: QuizKind, n: number): QuizLoop {
  const r = mulberry32(
    Math.floor(Math.abs(n)) * (kind === 'margins' ? 3266489917 : kind === 'routh' ? 668265263 : 374761393) + 7,
  );
  if (kind === 'margins') return marginsLoop(r);
  if (kind === 'routh') return routhLoop(r);
  return locusLoop(r);
}
// Stability margins: K/(s(T1 s + 1)(T2 s + 1)), K/(Ts + 1)³ or K/((T1 s + 1)(T2 s + 1)(T3 s + 1)), with K chosen for a
// gain margin of 4 … 16 dB (from the ultimate gain: the Routh condition bc > a(1 + K) of as³ + bs² + cs + 1 + K)
function marginsLoop(r: () => number): QuizLoop {
  const type = Math.floor(3 * r()),
    gm = 4 + Math.round(24 * r()) / 2,
    T1 = Math.round((0.5 + 4.5 * r()) * 10) / 10,
    T2 = qzSig2(T1 / (2 + 8 * r())),
    T3 = qzSig2(T2 / (1.5 + 3 * r()));
  const den =
    type === 0
      ? pMul([T1, 1, 0], [T2, 1])
      : type === 1
        ? prod([
            [T1, 1],
            [T1, 1],
            [T1, 1],
          ])
        : prod([
            [T1, 1],
            [T2, 1],
            [T3, 1],
          ]);
  // the ultimate gain: s(T1 s + 1)(T2 s + 1) + K: (T1 + T2)/(T1 T2); a cubic a s³ + b s² + c s + d + K: bc/a − d
  const [a, b, c, d] = den,
    ku = type === 0 ? (T1 + T2) / (T1 * T2) : (b * c) / a - d;
  return { num: [qzSig2(ku / 10 ** (gm / 20))], den };
}
// Routh table: D(s) + K = 0 with D(s) = s(s + a)(s + b), (s + a)(s + b)(s + c) or s(s + a)(s + b)(s + c); K0 between
// 0.4 and 2 times the limit of stability (not near it)
function routhLoop(r: () => number): QuizLoop {
  const type = Math.floor(3 * r()),
    [a, b, c] = distinct(r, 3),
    fs = type === 0 ? [0, a, b] : type === 1 ? [a, b, c] : [0, a, b, c],
    den = fromFactors(fs);
  const kmax = routhStableK(den),
    f = r() < 0.5 ? 0.4 + 0.4 * r() : 1.25 + 0.75 * r();
  return { num: [1], den, k0: qzSig2(f * kmax), tex: facTeX(fs) };
}
// Root-locus rules: 1/(s(s + a)(s + b)), 1/(s(s + a)(s + b)(s + c)) or (s + z)/(s(s + a)(s + b)) with the zero
// beyond the poles
function locusLoop(r: () => number): QuizLoop {
  const type = Math.floor(3 * r()),
    [a, b, c] = distinct(r, 3),
    fs = type === 1 ? [0, a, b, c] : [0, a, b],
    z = type === 2 ? b + 1 + Math.floor(3 * r()) : 0;
  return {
    num: z ? [1, z] : [1],
    den: fromFactors(fs),
    tex: `L(s)=\\dfrac{K${z ? `(s+${z})` : ''}}{${facTeX(fs)}}`,
  };
}
// The largest K > 0 for which D(s) + K is stable (from the Hurwitz determinants), or Infinity
function routhStableK(den: Poly): number {
  const N = den.map((_, i) => (i === den.length - 1 ? 1 : 0)),
    rs = positiveKRanges([[den[0]], ...hurwitzK(den, N)]);
  const first = rs.find(([lo]) => lo <= 1e-12);
  return first ? first[1] : 0;
}
/** The first column of the Routh table of D(s) + K0, the number of its sign changes and the stable range 0 < K < Kmax */
export function routhAnswers(q: QuizLoop): { col: number[]; changes: number; kmax: number } {
  const chr = q.den.map((v, i) => (i === q.den.length - 1 ? v + (q.k0 ?? 0) : v)),
    t = routhArray(chr);
  return { col: t.rows.map(row => row[0]), changes: t.changes, kmax: routhStableK(q.den) };
}
/** The answers of an exercise, in the order of its inputs */
export function quizAnswers(kind: QuizKind, q: QuizLoop, st: State = S): QuizAnswer[] {
  if (kind === 'margins') {
    const fr = freqResp(quizState(q, st));
    return [
      { key: 'gm', v: fr.gm, abs: 1 },
      { key: 'wpc', v: fr.wpc, rel: 0.1 },
      { key: 'pm', v: fr.pm, abs: 3 },
      { key: 'wgc', v: fr.wgc, rel: 0.1 },
    ];
  }
  if (kind === 'routh') {
    const a = routhAnswers(q);
    return [
      ...a.col.map((v, i) => ({ key: `col${i}`, v, rel: 0.01, abs: 0.01 })),
      { key: 'changes', v: a.changes, abs: 0 },
      { key: 'kmax', v: a.kmax, rel: 0.02 },
    ];
  }
  const rl = locusRules(quizState(q, st));
  const real = (rl?.breakaway ?? []).filter(b => Math.abs(b.s[1]) < 1e-9).map(b => b.s[0]),
    cross = (rl?.crossings ?? []).filter(c => c.w > 1e-9)[0];
  return [
    { key: 'centroid', v: rl?.centroid ?? null, abs: 0.02, rel: 0.02 },
    { key: 'angles', v: rl?.asymAngles ?? [], abs: 1 },
    { key: 'breakaway', v: real, abs: 0.02, rel: 0.02 },
    { key: 'cw', v: cross ? cross.w : null, rel: 0.03 },
    { key: 'ck', v: cross ? cross.k : null, rel: 0.03 },
  ];
}
// An entry close to the true value
const close = (e: number, v: number, a: QuizAnswer) =>
  Math.abs(e - v) <= Math.max(a.abs ?? 0, (a.rel ?? 0) * Math.abs(v)) + 1e-12;
/** Whether an entry is right: a number; a list (angles in degrees as a set, wrapped to (−180°, 180°]; points as a set);
 *  for an answer that does not exist (null or an empty list), the entry must be empty */
export function quizOk(a: QuizAnswer, entry: number[]): boolean {
  if (a.v === null || (Array.isArray(a.v) && !a.v.length)) return entry.length === 0;
  if (!Array.isArray(a.v)) return entry.length === 1 && close(entry[0], a.v, a);
  const wrap = (x: number) => (a.key === 'angles' ? ((((x + 180) % 360) + 360) % 360) - 180 : x);
  const want = a.v.map(wrap).sort((x, y) => x - y),
    got = entry.map(wrap).sort((x, y) => x - y);
  return (
    want.length === got.length &&
    want.every(
      (v, i) => close(got[i], v, a) || (a.key === 'angles' && Math.abs(Math.abs(got[i] - v) - 360) <= (a.abs ?? 0)),
    )
  );
}
/** The gain [dB] and phase [deg] of a loop at each ω of W (rising), the phase unwrapped from the lowest frequency */
export function quizBode(q: QuizLoop, W: number[]): { db: number[]; ph: number[] } {
  const db: number[] = [],
    ph: number[] = [];
  let prev = 0;
  W.forEach((w, i) => {
    const z = polyval(q.num, [0, w]),
      p = polyval(q.den, [0, w]),
      d = p[0] ** 2 + p[1] ** 2,
      re = (z[0] * p[0] + z[1] * p[1]) / d,
      im = (z[1] * p[0] - z[0] * p[1]) / d;
    let a = (Math.atan2(im, re) * 180) / Math.PI;
    if (i > 0) a -= 360 * Math.round((a - prev) / 360);
    prev = a;
    db.push(20 * Math.log10(Math.hypot(re, im)));
    ph.push(a);
  });
  return { db, ph };
}
