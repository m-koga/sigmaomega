// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises: the problems of each kind, their answers and the checking ================= */
import { on } from './050-hooks.ts';
import { pMul, polyval, trimPoly } from './030-math.ts';
import { S } from './130-state.ts';
import { freqResp } from './150-frequency.ts';
import { mulberry32 } from './160-simulation.ts';
import { hurwitzK, positiveKRanges, routhArray } from './180-routh.ts';
import { nyquistCount } from './200-nyquist-criterion.ts';
import { locusRules } from './210-root-locus-rules.ts';
import { errorConstants, steadyErrors } from './220-steady-state-error.ts';
import { ONE, cancelWhole, rAdd, rDiv, rFb, rMul } from './060-rational.ts';
import type { Rat } from './060-rational.ts';
import {
  asymAnswers,
  asymLoop,
  distinct,
  facTeX,
  fromFactors,
  pfracAnswers,
  pfracLoop,
  physAnswers,
  physicalLoop,
  prod,
  qzSig2,
  rlgainAnswers,
  rlgainLoop,
  sineAnswers,
  sineLoop,
} from './315-quiz-problems.ts';
import type { QuizAnswer, QuizLoop } from './315-quiz-problems.ts';

/** The kinds of self-check exercise */
/** A kind of exercise (a key of QUIZ_DEFS) */
export type QuizKind = keyof typeof QUIZ_DEFS;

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
    nOn: false,
  };
}
/** The loop of exercise n of a kind (the same number always gives the same problem) */
export function quizLoop(kind: QuizKind, n: number): QuizLoop {
  const r = mulberry32(Math.floor(Math.abs(n)) * QUIZ_DEFS[kind].seed + 7);
  return QUIZ_DEFS[kind].make(r);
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
// Steady-state error: type 0, K/((s + a)(s + b)) with K_p = 1 … 9; type 1, K/(s(s + a)(s + b)) with K at 10 … 60 % of
// the limit of stability ab(a + b); type 2, K(s + z)/(s²(s + a)) with a > z (stable for every K > 0)
function sseLoop(r: () => number): QuizLoop {
  const type = Math.floor(3 * r());
  if (type === 0) {
    const [a, b] = distinct(r, 2),
      K = (1 + Math.floor(9 * r())) * a * b;
    return { num: [K], den: fromFactors([a, b]), tex: `L(s)=\\dfrac{${K}}{${facTeX([a, b])}}` };
  }
  if (type === 1) {
    const [a, b] = distinct(r, 2),
      K = Math.max(1, Math.round((0.1 + 0.5 * r()) * a * b * (a + b)));
    return { num: [K], den: fromFactors([0, a, b]), tex: `L(s)=\\dfrac{${K}}{${facTeX([0, a, b])}}` };
  }
  const z = 1 + Math.floor(3 * r()),
    a = z + 1 + Math.floor(4 * r()),
    K = 1 + Math.floor(20 * r());
  return { num: [K, K * z], den: [1, a, 0, 0], tex: `L(s)=\\dfrac{${K}(s+${z})}{s^2(s+${a})}` };
}
// Second-order transient response: ζ = 0.1 … 0.8 (steps of 0.05), ωn = 1 … 10 rad/s (whole numbers)
function secondLoop(r: () => number): QuizLoop {
  const zeta = Math.round((0.1 + 0.7 * r()) * 20) / 20,
    wn = 1 + Math.floor(10 * r());
  return { num: [wn * wn], den: [1, 2 * zeta * wn, 0], zeta, wn };
}
// Nyquist criterion: K/((s + a)(s + b)(s + c)) (P = 0) or K/((s − a)(s + b)) with a < b (P = 1); K at 30 … 70 % or at
// 1.4 … 2.5 times the limit of stability (never near it)
function nyquistLoop(r: () => number): QuizLoop {
  const type = Math.floor(2 * r()),
    f = r() < 0.5 ? 0.3 + 0.4 * r() : 1.4 + 1.1 * r();
  if (type === 0) {
    const fs = distinct(r, 3),
      den = fromFactors(fs),
      K = qzSig2(f * routhStableK(den));
    return { num: [K], den, tex: `L(s)=\\dfrac{${numTeX(K)}}{${facTeX(fs)}}` };
  }
  const [a, b] = distinct(r, 2),
    K = qzSig2(f * a * b);
  return { num: [K], den: [1, b - a, -a * b], tex: `L(s)=\\dfrac{${numTeX(K)}}{(s-${a})(s+${b})}` };
}
const numTeX = (x: number) => String(x);
/** The pool of second-order systems of the exercise "poles and step responses" */
const POLE_ZETAS = [0.15, 0.4, 0.7, 1.5],
  POLE_WNS = [1, 3];
// Poles and step responses: four different systems of the pool; the poles of one of them are drawn
function polesLoop(r: () => number): QuizLoop {
  const pool = POLE_ZETAS.flatMap(zeta => POLE_WNS.map(wn => ({ zeta, wn }))),
    cands: { zeta: number; wn: number }[] = [];
  while (cands.length < 4) {
    const c = pool[Math.floor(pool.length * r())];
    if (!cands.includes(c)) cands.push(c);
  }
  const target = Math.min(3, Math.floor(4 * r())),
    { zeta, wn } = cands[target];
  return { num: [wn * wn], den: [1, 2 * zeta * wn, 0], cands, target };
}
/** The arrangements of the blocks and Y/R of each (the blocks they use, in order):
 *  0 series in a loop G1G2/(1 + G1G2H1); 1 parallel in a loop (G1 + G2)/(1 + (G1 + G2)H1);
 *  2 a minor loop inside a unity loop: G1·[G2/(1 + G2H1)] with unity feedback; 3 two loops in series
 *  G1/(1 + G1H1)·G2/(1 + G2H2); 4 a loop with a feedforward G3 from r to the input of G2: (G1 + G3)G2/(1 + G1G2H1) */
export const BLOCK_TEMPLATES: { blocks: string[]; tf: (b: Record<string, Rat>) => Rat }[] = [
  { blocks: ['G1', 'G2', 'H1'], tf: b => rFb(rMul(b.G1, b.G2), b.H1) },
  { blocks: ['G1', 'G2', 'H1'], tf: b => rFb(rAdd(b.G1, b.G2), b.H1) },
  { blocks: ['G1', 'G2', 'H1'], tf: b => rFb(rMul(b.G1, rFb(b.G2, b.H1)), ONE) },
  { blocks: ['G1', 'H1', 'G2', 'H2'], tf: b => rMul(rFb(b.G1, b.H1), rFb(b.G2, b.H2)) },
  {
    blocks: ['G1', 'G2', 'G3', 'H1'],
    tf: b => rDiv(rMul(rAdd(b.G1, b.G3), b.G2), rAdd(ONE, rMul(rMul(b.G1, b.G2), b.H1))),
  },
];
// a forward block: K/(s + a), K/s or K; a feedback block: 1, K or 1/(s + a) (whole numbers 1 to 5)
function blockOf(r: () => number, fwd: boolean): Rat {
  const K = 1 + Math.floor(5 * r()),
    a = 1 + Math.floor(5 * r()),
    u = r();
  if (fwd) return u < 0.6 ? [[K], [1, a]] : u < 0.8 ? [[K], [1, 0]] : [[K], [1]];
  return u < 0.4 ? [[1], [1]] : u < 0.7 ? [[K], [1]] : [[1], [1, a]];
}
// Block diagram reduction: an arrangement and its blocks at random; num/den is Y/R in whole coefficients
function blocksLoop(r: () => number): QuizLoop {
  const tpl = Math.min(BLOCK_TEMPLATES.length - 1, Math.floor(BLOCK_TEMPLATES.length * r())),
    t = BLOCK_TEMPLATES[tpl],
    b: Record<string, Rat> = {};
  t.blocks.forEach(n => (b[n] = blockOf(r, n[0] === 'G')));
  // the feedforward of arrangement 4 is a constant, so that the diagram stays readable
  if (tpl === 4) b.G3 = [[1 + Math.floor(3 * r())], [1]];
  const [num, den] = cancelWhole(t.tf(b).map(p => trimPoly(p)) as Rat),
    // whole coefficients without a common factor, the leading one of the denominator positive
    gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : Math.abs(x)),
    g = [...num, ...den].reduce(gcd, 0) * Math.sign(den[0]);
  return {
    num: num.map(v => v / g),
    den: den.map(v => v / g),
    tpl,
    blocks: t.blocks.map(name => ({ name, num: b[name][0], den: b[name][1] })),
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
export const quizAnswers = (kind: QuizKind, q: QuizLoop, st: State = S): QuizAnswer[] => QUIZ_DEFS[kind].answers(q, st);
const marginsAnswers = (q: QuizLoop, st: State): QuizAnswer[] => {
  const fr = freqResp(quizState(q, st));
  return [
    { key: 'gm', v: fr.gm, abs: 1 },
    { key: 'wpc', v: fr.wpc, rel: 0.1 },
    { key: 'pm', v: fr.pm, abs: 3 },
    { key: 'wgc', v: fr.wgc, rel: 0.1 },
  ];
};
const routhQuizAnswers = (q: QuizLoop): QuizAnswer[] => {
  const a = routhAnswers(q);
  return [
    ...a.col.map((v, i) => ({ key: `col${i}`, v, rel: 0.01, abs: 0.01 })),
    { key: 'changes', v: a.changes, abs: 0 },
    { key: 'kmax', v: a.kmax, rel: 0.02 },
  ];
};
const sseAnswers = (q: QuizLoop, st: State): QuizAnswer[] => {
  const qs = quizState(q, st),
    e = steadyErrors(qs);
  return [
    { key: 'type', v: errorConstants(qs).type, abs: 0 },
    ...(e?.ref ?? [NaN, NaN, NaN]).map((v, i) => ({ key: `e${i}`, v, rel: 0.02, abs: 0.002 })),
  ];
};
const secondAnswers = (q: QuizLoop): QuizAnswer[] => {
  const zeta = q.zeta!,
    wn = q.wn!,
    b = Math.sqrt(1 - zeta * zeta);
  return [
    { key: 'zeta', v: zeta, rel: 0.02, abs: 0.01 },
    { key: 'wn', v: wn, rel: 0.02 },
    { key: 'mp', v: 100 * Math.exp((-Math.PI * zeta) / b), abs: 0.5 },
    { key: 'tp', v: Math.PI / (wn * b), rel: 0.02 },
    { key: 'ts', v: 4 / (zeta * wn), rel: 0.02 },
  ];
};
const nyquistAnswers = (q: QuizLoop, st: State): QuizAnswer[] => {
  const c = nyquistCount(quizState(q, st));
  return [
    { key: 'P', v: c?.P ?? null, abs: 0 },
    { key: 'N', v: c?.N ?? null, abs: 0 },
    { key: 'Z', v: c?.Z ?? null, abs: 0 },
  ];
};
const locusAnswers = (q: QuizLoop, st: State): QuizAnswer[] => {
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
};
/** A kind of self-check exercise: its name in the menu (English; translated), a multiplier of the exercise number
 *  (so that the kinds differ for the same number), the maker of its problem from a random source, and its answers in
 *  the order of its inputs */
interface QuizDef {
  title: string;
  seed: number;
  make: (r: () => number) => QuizLoop;
  answers: (q: QuizLoop, st: State) => QuizAnswer[];
}
/* ---- The kinds of self-check exercise ----
   To add a kind, add an entry here and to its topic in EXER_TOPICS (820-menubar.ts); the menu "Exercises", the title of the card, the type QuizKind and the saved
   scenarios follow. The compiler then asks for its texts (QZ_TEXT, 920-quiz-card.ts), its steps (STEPS,
   330-quiz-steps.ts) and its plots (QUIZ_PLOTS, 870-quiz-plots.ts, null for none); the tests ask for the
   translations of its texts and run every kind. */
export const QUIZ_DEFS = {
  margins: {
    title: 'Stability margins from the Bode plot',
    seed: 3266489917,
    make: marginsLoop,
    answers: marginsAnswers,
  },
  routh: { title: 'Routh table', seed: 668265263, make: routhLoop, answers: routhQuizAnswers },
  locus: { title: 'Construction rules of the root locus', seed: 374761393, make: locusLoop, answers: locusAnswers },
  sse: { title: 'Steady-state error', seed: 2654435761, make: sseLoop, answers: sseAnswers },
  second: {
    title: 'Transient response of a second-order system',
    seed: 2246822519,
    make: secondLoop,
    answers: secondAnswers,
  },
  nyquist: { title: 'Nyquist stability criterion', seed: 3266489909, make: nyquistLoop, answers: nyquistAnswers },
  poles: {
    title: 'Poles and step responses',
    seed: 1597334677,
    make: polesLoop,
    answers: (q: QuizLoop): QuizAnswer[] => [{ key: 'match', v: q.target! + 1, abs: 0 }],
  },
  physical: {
    title: 'Transfer function of a physical model',
    seed: 2971215073,
    make: physicalLoop,
    answers: physAnswers,
  },
  asym: { title: 'Asymptotes of the Bode plot', seed: 433494437, make: asymLoop, answers: asymAnswers },
  sine: { title: 'Steady-state response to a sine input', seed: 1836311903, make: sineLoop, answers: sineAnswers },
  rlgain: { title: 'Gain on the root locus', seed: 1640531527, make: rlgainLoop, answers: rlgainAnswers },
  pfrac: { title: 'Partial fractions and the step response', seed: 2862933555, make: pfracLoop, answers: pfracAnswers },
  blocks: {
    title: 'Block diagram reduction',
    seed: 2654435789,
    make: blocksLoop,
    answers: (q: QuizLoop): QuizAnswer[] => [
      { key: 'num', v: q.num },
      { key: 'den', v: q.den },
    ],
  },
} satisfies Record<string, QuizDef>;
/** The kinds of exercise, in the order of the menu */
export const QUIZ_KINDS = Object.keys(QUIZ_DEFS) as QuizKind[];
// An entry close to the true value
const close = (e: number, v: number, a: QuizAnswer) =>
  Math.abs(e - v) <= Math.max(a.abs ?? 0, (a.rel ?? 0) * Math.abs(v)) + 1e-12;
/** Whether an entry is right: a number; a list (angles in degrees as a set, wrapped to (−180°, 180°]; points as a set);
 *  for an answer that does not exist (null or an empty list), the entry must be empty */
export function quizOk(a: QuizAnswer, entry: number[]): boolean {
  if (a.v === null || (Array.isArray(a.v) && !a.v.length)) return entry.length === 0;
  if (!Array.isArray(a.v)) return entry.length === 1 && (isFinite(a.v) ? close(entry[0], a.v, a) : entry[0] === a.v);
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
// a scenario holds a known kind of exercise and a number from 1
on('settingsLoaded', st => {
  st.quiz.n = Math.max(1, Math.floor(st.quiz.n));
  if (!(QUIZ_KINDS as readonly string[]).includes(st.quiz.kind)) st.quiz.kind = 'margins';
});
