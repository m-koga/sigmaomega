// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises: the problem and its answers, and the kinds on physical models and frequency response ================= */
import { pMul, polyval } from './030-math.ts';
import { PHYSICAL_PLANTS } from './090-physical-models.ts';
import { S } from './130-state.ts';
import { locusAtZeta } from './210-root-locus-rules.ts';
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
export const qzSig2 = (x: number) => Number(x.toPrecision(2));
// distinct whole numbers from 1 to 6, at random
export function distinct(r: () => number, n: number): number[] {
  const out: number[] = [];
  while (out.length < n) {
    const v = 1 + Math.floor(6 * r());
    if (!out.includes(v)) out.push(v);
  }
  return out.sort((a, b) => a - b);
}
export const prod = (fs: Poly[]) => fs.reduce<Poly>((p, f) => pMul(p, f), [1]);
// The factors s + a as TeX (a = 0: s): s(s+1)(s+3)
export const facTeX = (as: number[]) => as.map(a => (a === 0 ? 's' : `(s+${a})`)).join('');
// The polynomial with these roots −a (a = 0: s)
export const fromFactors = (as: number[]) => prod(as.map(a => [1, a]));
/* ---- Transfer functions of physical models, Bode asymptotes, the steady-state response to a sine ---- */
export const pick = <V>(r: () => number, xs: readonly V[]): V =>
  xs[Math.min(xs.length - 1, Math.floor(xs.length * r()))];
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
/** A kind of self-check exercise: its name in the menu (English; translated), a multiplier of the exercise number
 *  (so that the kinds differ for the same number), the maker of its problem from a random source, and its answers in
 *  the order of its inputs */
export interface QuizDef {
  title: string;
  seed: number;
  make: (r: () => number) => QuizLoop;
  answers: (q: QuizLoop, st: State) => QuizAnswer[];
}
/** The kinds on physical models, the frequency response, the gain on the root locus and partial fractions, in the
 *  order of the menu (QUIZ_DEFS, 320-quiz.ts, puts them after the poles and step responses) */
export const MORE_QUIZ_DEFS = {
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
} satisfies Record<string, QuizDef>;
