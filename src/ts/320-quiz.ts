// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises: the problems of each kind, their answers and the checking ================= */
import { on } from './050-hooks.ts';
import { pMul, polyval, trimPoly } from './030-math.ts';
import { PHYSICAL_PLANTS } from './090-physical-models.ts';
import { S } from './130-state.ts';
import { freqResp } from './150-frequency.ts';
import { mulberry32 } from './160-simulation.ts';
import { hurwitzK, positiveKRanges, routhArray } from './180-routh.ts';
import { nyquistCount } from './200-nyquist-criterion.ts';
import { locusAtZeta, locusRules } from './210-root-locus-rules.ts';
import { errorConstants, steadyErrors } from './220-steady-state-error.ts';
import { ONE, cancelWhole, rAdd, rDiv, rFb, rMul } from './060-rational.ts';
import type { Rat } from './060-rational.ts';

/** The kinds of self-check exercise */
/** A kind of exercise (a key of QUIZ_DEFS) */
export type QuizKind = keyof typeof QUIZ_DEFS;

/** A loop L(s) = num/den (no dead time) as the problem of an exercise; k0: the gain of the Routh exercise */
export interface QuizLoop {
  num: Poly;
  den: Poly;
  k0?: number;
  /** the problem as TeX: D(s) factored (Routh), L(s) (root locus, steady-state error, Nyquist) or T(s) (second order) */
  tex?: string;
  /** second order: the closed loop ωn²/(s² + 2ζωn s + ωn²) of the loop ωn²/(s(s + 2ζωn)) */
  zeta?: number;
  wn?: number;
  /** poles and step responses: the candidate second-order systems and the one whose poles are drawn */
  cands?: { zeta: number; wn: number }[];
  target?: number;
  /** block diagram reduction: the arrangement (BLOCK_TEMPLATES) and its blocks; num/den is then Y(s)/R(s) */
  tpl?: number;
  blocks?: QuizBlock[];
  /** transfer function of a physical model: the model (a key of PHYSICAL_PLANTS) and its parameters */
  phys?: { model: PhysQuizModel; params: Partial<Record<NumKey, number>> };
  /** Bode asymptotes: the gain K, the poles at the origin and the break frequencies of the zeros and of the poles */
  asy?: { K: number; m: number; zeros: number[]; poles: number[] };
  /** partial fractions: the poles −a, −b of G(s), the step response y = A0 + A1 e^{−at} + A2 e^{−bt} */
  pf?: number[];
  /** steady-state sine response: the angular frequency and the amplitude of the input u = A sin ωt */
  sine?: { w: number; A: number; breaks?: number[] };
}
/** The physical models of the exercise on their transfer functions */
type PhysQuizModel = 'msd' | 'rlc' | 'tanks' | 'motorW';
/** A block of a block-diagram exercise: G1, G2, G3, H1 or H2 and its transfer function */
interface QuizBlock {
  name: string;
  num: Poly;
  den: Poly;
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
/* ---- Transfer functions of physical models, Bode asymptotes, the steady-state response to a sine ---- */
const pick = <V>(r: () => number, xs: readonly V[]): V => xs[Math.min(xs.length - 1, Math.floor(xs.length * r()))];
// a physical model with parameters at random (a damping ratio of 0.1 … 1 for the second-order ones)
function physicalLoop(r: () => number): QuizLoop {
  const model = pick(r, ['msd', 'rlc', 'tanks', 'motorW'] as const),
    zeta = Math.round((0.1 + 0.9 * r()) * 20) / 20;
  let params: Partial<Record<NumKey, number>>;
  if (model === 'msd') {
    const mass = pick(r, [0.5, 1, 2, 4]),
      spring = pick(r, [1, 2, 4, 8, 10]);
    params = { mass, spring, damp: Math.max(0.1, qzSig2(2 * zeta * Math.sqrt(mass * spring))) };
  } else if (model === 'rlc') {
    const indL = pick(r, [0.1, 0.2, 0.5, 1]),
      capC = pick(r, [0.01, 0.02, 0.05, 0.1]);
    params = { indL, capC, resR: Math.max(0.1, qzSig2(2 * zeta * Math.sqrt(indL / capC))) };
  } else if (model === 'tanks')
    params = {
      tankA1: pick(r, [0.5, 1, 2, 4]),
      tankA2: pick(r, [0.5, 1, 2, 4]),
      tankR1: pick(r, [0.5, 1, 2]),
      tankR2: pick(r, [0.5, 1, 2]),
    };
  else
    params = {
      motJ: pick(r, [0.01, 0.02, 0.05, 0.1]),
      motB: pick(r, [0.01, 0.02, 0.05, 0.1]),
      motK: pick(r, [0.1, 0.2, 0.5, 1]),
      motR: pick(r, [0.5, 1, 2, 5]),
      motL: pick(r, [0.01, 0.05, 0.1, 0.5]),
    };
  const tf = PHYSICAL_PLANTS[model].tf({ ...S, ...params });
  return { num: tf.num, den: tf.den, phys: { model, params } };
}
const physAnswers = (q: QuizLoop): QuizAnswer[] => {
  const { model, params: p } = q.phys!,
    v = (k: NumKey) => p[k] ?? NaN,
    rel = { rel: 0.02, abs: 1e-6 };
  if (model === 'msd' || model === 'rlc') {
    const [K, wn, zeta] =
      model === 'msd'
        ? [1 / v('spring'), Math.sqrt(v('spring') / v('mass')), v('damp') / (2 * Math.sqrt(v('mass') * v('spring')))]
        : [1, 1 / Math.sqrt(v('indL') * v('capC')), (v('resR') / 2) * Math.sqrt(v('capC') / v('indL'))];
    return [
      { key: 'K', v: K, ...rel },
      { key: 'wn', v: wn, ...rel },
      { key: 'zeta', v: zeta, rel: 0.02, abs: 0.01 },
    ];
  }
  if (model === 'tanks')
    return [
      { key: 'K', v: v('tankR2'), ...rel },
      { key: 'T1', v: v('tankA1') * v('tankR1'), ...rel },
      { key: 'T2', v: v('tankA2') * v('tankR2'), ...rel },
    ];
  const [J, b, Km, Ra, La] = (['motJ', 'motB', 'motK', 'motR', 'motL'] as const).map(v);
  return [
    { key: 'a2', v: J * La, ...rel },
    { key: 'a1', v: J * Ra + b * La, ...rel },
    { key: 'a0', v: b * Ra + Km * Km, ...rel },
    { key: 'K', v: Km / (b * Ra + Km * Km), ...rel },
  ];
};
const BREAKS = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50];
/** The factor (s/ωb + 1) as (Ts + 1) with T = 1/ωb, in TeX */
const lagTeX = (wb: number) => `(${wb === 1 ? '' : Number((1 / wb).toPrecision(3))}s+1)`;
// Bode asymptotes: K(s/z + 1)/(s^m (s/p1 + 1)(s/p2 + 1)) (the zero half of the time), the break frequencies distinct
function asymLoop(r: () => number): QuizLoop {
  const m = Math.floor(2 * r()),
    K = pick(r, [1, 2, 5, 10, 20, 50, 100]),
    used: number[] = [],
    next = () => {
      let w = pick(r, BREAKS);
      while (used.includes(w)) w = pick(r, BREAKS);
      used.push(w);
      return w;
    },
    poles = [next(), next()].sort((a, b) => a - b),
    zeros = r() < 0.5 ? [next()] : [];
  const num = zeros.reduce<Poly>((p, z) => pMul(p, [1 / z, 1]), [K]),
    den = poles.reduce<Poly>((p, w) => pMul(p, [1 / w, 1]), m ? [1, 0] : [1]);
  const tex = `L(s)=\\dfrac{${K === 1 && zeros.length ? '' : K}${zeros.map(lagTeX).join('')}}{${m ? 's' : ''}${poles.map(lagTeX).join('')}}`;
  return { num, den, tex, asy: { K, m, zeros, poles } };
}
const asymAnswers = (q: QuizLoop): QuizAnswer[] => {
  const { K, m, zeros, poles } = q.asy!;
  return [
    { key: 'slope0', v: -20 * m, abs: 0 },
    { key: 'g1', v: 20 * Math.log10(K), abs: 0.5 },
    { key: 'breaks', v: [...zeros, ...poles].sort((a, b) => a - b), rel: 0.02 },
    { key: 'slope1', v: -20 * (m + poles.length - zeros.length), abs: 0 },
  ];
};
// The steady-state response to A sin ωt: K/(Ts + 1), K/((T1 s + 1)(T2 s + 1)) or K ωn²/(s² + 2ζωn s + ωn²)
function sineLoop(r: () => number): QuizLoop {
  const type = Math.floor(3 * r()),
    K = pick(r, [1, 2, 5, 10]),
    A = pick(r, [0.5, 1, 2]);
  if (type === 2) {
    const wn = pick(r, [1, 2, 5, 10]),
      zeta = pick(r, [0.2, 0.3, 0.5, 0.7]),
      w = qzSig2(wn * pick(r, [0.5, 1, 2]));
    return {
      num: [K * wn * wn],
      den: [1, 2 * zeta * wn, wn * wn],
      tex: `G(s)=\\dfrac{${K * wn * wn}}{s^2+${Number((2 * zeta * wn).toPrecision(3))}s+${wn * wn}}`,
      sine: { w, A },
      zeta,
      wn,
    };
  }
  const ws = type === 0 ? [pick(r, [0.5, 1, 2, 5])] : [pick(r, [0.2, 0.5, 1]), pick(r, [2, 5, 10])],
    w = qzSig2(ws[0] * pick(r, [0.5, 1, 2, 5]));
  return {
    num: [K],
    den: ws.reduce<Poly>((p, b) => pMul(p, [1 / b, 1]), [1]),
    tex: `G(s)=\\dfrac{${K}}{${ws.map(lagTeX).join('')}}`,
    sine: { w, A, breaks: ws },
  };
}
/** The gain and the phase [deg] of G(jω) of the sine exercise (the phase continuous from 0 at ω = 0) */
export function sineGain(q: QuizLoop): { mag: number; ph: number } {
  const { w, breaks } = q.sine!,
    z = polyval(q.num, [0, w]),
    p = polyval(q.den, [0, w]),
    ph = breaks
      ? -breaks.reduce((a, b) => a + Math.atan(w / b), 0)
      : -Math.atan2(2 * q.zeta! * q.wn! * w, q.wn! ** 2 - w * w);
  return { mag: Math.hypot(z[0], z[1]) / Math.hypot(p[0], p[1]), ph: (ph * 180) / Math.PI };
}
const sineAnswers = (q: QuizLoop): QuizAnswer[] => {
  const g = sineGain(q);
  return [
    { key: 'mag', v: g.mag, rel: 0.02 },
    { key: 'amp', v: q.sine!.A * g.mag, rel: 0.02 },
    { key: 'ph', v: g.ph, abs: 2 },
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
// Gain on the root locus: K/(s(s + a)(s + b)) or K/(s(s + a)(s + b)(s + c)) and a damping ratio ζ; k0: the K there
function rlgainLoop(r: () => number): QuizLoop {
  for (;;) {
    const as = [0, ...distinct(r, r() < 0.6 ? 2 : 3)],
      zeta = pick(r, [0.4, 0.5, 0.6, 0.707]),
      den = fromFactors(as),
      p = locusAtZeta([1], den, zeta);
    if (p) return { num: [1], den, zeta, k0: qzSig2(p.k), tex: `L(s)=\\dfrac{K}{${facTeX(as)}}` };
  }
}
const rlgainAnswers = (q: QuizLoop): QuizAnswer[] => {
  const p = locusAtZeta(q.num, q.den, q.zeta!)!;
  return [
    { key: 'sigma', v: p.s[0], rel: 0.03 },
    { key: 'wd', v: p.s[1], rel: 0.03 },
    { key: 'K', v: p.k, rel: 0.03 },
  ];
};
// Partial fractions: the unit step response of K/((s + a)(s + b)) or K(s + z)/((s + a)(s + b)) (a < b, z apart)
function pfracLoop(r: () => number): QuizLoop {
  const ab = distinct(r, 2),
    z = r() < 0.5 ? [1, 2, 3, 4, 5, 6].filter(v => !ab.includes(v))[Math.floor(4 * r())] : 0,
    K = pick(r, [1, 2, 3, 4, 5, 6, 8, 10, 12]),
    num = z ? [K, K * z] : [K];
  return { num, den: fromFactors(ab), pf: ab, tex: `G(s)=\\dfrac{${K}${z ? `(s+${z})` : ''}}{${facTeX(ab)}}` };
}
/** The coefficients A0, A1, A2 of y(t) = A0 + A1 e^{−at} + A2 e^{−bt}, the step response of a partial-fraction exercise */
export function pfracCoefs(q: QuizLoop): number[] {
  const [a, b] = q.pf!,
    N = (s: number) => q.num.reduce((v, c) => v * s + c, 0);
  return [N(0) / (a * b), N(-a) / (-a * (b - a)), N(-b) / (-b * (a - b))];
}
const pfracAnswers = (q: QuizLoop): QuizAnswer[] => {
  const A = pfracCoefs(q),
    [a, b] = q.pf!;
  return [
    ...A.map((v, i) => ({ key: `A${i}`, v, abs: 0.005, rel: 0.02 })),
    { key: 'y1', v: A[0] + A[1] * Math.exp(-a) + A[2] * Math.exp(-b), abs: 0.005, rel: 0.02 },
  ];
};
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
