// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises: the steps of the solution of each problem, with its numbers ================= */
import { nT, numStr, polyRoots, polyTeX, trimPoly } from './030-math.ts';
import { S } from './130-state.ts';
import { freqResp } from './150-frequency.ts';
import { routhArray } from './180-routh.ts';
import { nyquistCount } from './200-nyquist-criterion.ts';
import { locusRules } from './210-root-locus-rules.ts';
import { errorConstants } from './220-steady-state-error.ts';
import { secondPoles } from './300-second-order.ts';
import { PHYSICAL_PLANTS } from './090-physical-models.ts';
import { BLOCK_TEMPLATES, quizAnswers, quizState, routhAnswers } from './320-quiz.ts';
import { pfracCoefs, sineGain } from './315-quiz-problems.ts';
import type { Rat } from './060-rational.ts';
import type { QuizKind } from './320-quiz.ts';
import type { QuizLoop } from './315-quiz-problems.ts';

/** One step: a sentence (an English key of the dictionary, with its values) and, if any, a formula as TeX */
interface QuizStep {
  t: string;
  v?: Record<string, string>;
  tex?: string;
}
// numbers as text: one value (∞ and none included), or a list
const stN = (x: number | null | undefined) =>
  x === null || x === undefined || Number.isNaN(x) ? '—' : isFinite(x) ? numStr(x) : '∞';
const stList = (xs: number[]) => (xs.length ? xs.map(stN).join(', ') : '—');
// a complex number as text: −1, −1 ± j2 (one of a conjugate pair)
const stC = (z: Complex) =>
  Math.abs(z[1]) < 1e-9 ? stN(z[0]) : `${Math.abs(z[0]) < 1e-9 ? '' : stN(z[0]) + ' '}± j${stN(Math.abs(z[1]))}`;
// the roots of a polynomial, one of each conjugate pair, rising real parts
const stRoots = (p: Poly) => {
  const r = p.length > 1 ? polyRoots(p).filter(z => z[1] >= -1e-9) : [];
  return r.length
    ? r
        .sort((a, b) => a[0] - b[0])
        .map(stC)
        .join(', ')
    : '—';
};

/** The steps of the solution of an exercise */
export function quizSteps(kind: QuizKind, q: QuizLoop, st: State = S): QuizStep[] {
  return STEPS[kind](q, st);
}
const STEPS: Record<QuizKind, (q: QuizLoop, st: State) => QuizStep[]> = {
  margins: (q, st): QuizStep[] => {
    const fr = freqResp(quizState(q, st));
    return [
      { t: 'Find the gain crossover frequency, where the gain is 0 dB: ωgc = {w} rad/s.', v: { w: stN(fr.wgc) } },
      {
        t: 'The phase there is {p}°, so the phase margin is 180° + ({p}°) = {pm}°.',
        v: { p: stN(fr.pm === null ? null : fr.pm - 180), pm: stN(fr.pm) },
      },
      { t: 'Find the phase crossover frequency, where the phase is −180°: ωpc = {w} rad/s.', v: { w: stN(fr.wpc) } },
      {
        t: 'The gain there is {g} dB, so the gain margin is 0 dB − ({g} dB) = {gm} dB.',
        v: { g: stN(fr.gm === null ? null : -fr.gm), gm: stN(fr.gm) },
      },
    ];
  },
  routh: (q): QuizStep[] => {
    const chr = q.den.map((v, i) => (i === q.den.length - 1 ? v + (q.k0 ?? 0) : v)),
      t = routhArray(chr),
      a = routhAnswers(q),
      deg = chr.length - 1,
      rows = t.rows
        .map((r, i) => `s^{${deg - i}} & ${r.map(x => (Math.abs(x) < 1e-12 ? '0' : nT(x))).join(' & ')}`)
        .join('\\\\');
    return [
      { t: 'The characteristic equation with K = {k}:', v: { k: stN(q.k0) }, tex: `${polyTeX(chr)}=0` },
      {
        t: 'The first two rows are its coefficients taken alternately; each further entry is made from the two rows above it.',
        tex: `b_1=\\dfrac{a_1a_2-a_0a_3}{a_1},\\quad b_2=\\dfrac{a_1a_4-a_0a_5}{a_1},\\ \\ldots`,
      },
      { t: 'The Routh table:', tex: `\\begin{array}{l|${'r'.repeat(t.rows[0].length)}}${rows}\\end{array}` },
      {
        t: 'The first column is {c}: it changes sign {k} times, so {k} closed-loop poles are in the right half-plane.',
        v: { c: stList(a.col), k: String(a.changes) },
      },
      {
        t: 'With K as a variable, the first column stays positive only for 0 < K < {m}; at K = {m} a row becomes zero and the closed loop has poles on the imaginary axis.',
        v: { m: stN(a.kmax) },
      },
    ];
  },
  locus: (q, st): QuizStep[] => {
    const rl = locusRules(quizState(q, st)),
      ans = quizAnswers('locus', q, st),
      d = q.den.length - q.num.length,
      sp = q.den.length > 1 ? polyRoots(q.den).reduce((s, z) => s + z[0], 0) : 0,
      sz = q.num.length > 1 ? polyRoots(q.num).reduce((s, z) => s + z[0], 0) : 0,
      bk = ans[2].v as number[],
      cw = ans[3].v as number | null;
    return [
      {
        t: 'Poles: {p}; zeros: {z}. With n − m = {d}, the locus has {d} asymptotes.',
        v: { p: stRoots(q.den), z: stRoots(q.num), d: String(d) },
      },
      {
        t: 'The centroid of the asymptotes is (sum of the poles − sum of the zeros)/(n − m):',
        tex: `\\sigma=\\dfrac{${nT(sp)}-(${nT(sz)})}{${d}}=${nT(rl?.centroid ?? 0)}`,
      },
      { t: 'The angles of the asymptotes are (2k + 1)·180°/(n − m): {a}°.', v: { a: stList(rl?.asymAngles ?? []) } },
      {
        t: 'Breakaway and break-in points: the roots of dK/ds = 0 with K(s) = −D(s)/N(s) that lie on the locus of the real axis: {b}.',
        v: { b: stList(bk) },
      },
      cw === null
        ? { t: 'The locus does not cross the imaginary axis.' }
        : {
            t: 'Put s = jω into D(s) + K N(s) = 0 (or use the row of zeros of the Routh table): the real and imaginary parts vanish at ω = {w} rad/s with K = {k}.',
            v: { w: stN(cw), k: stN(ans[4].v as number) },
          },
    ];
  },
  sse: (q, st): QuizStep[] => {
    const qs = quizState(q, st),
      c = errorConstants(qs),
      e = quizAnswers('sse', q, st)
        .slice(1)
        .map(a => a.v as number);
    return [
      {
        t: 'L(s) has {t} pole(s) at the origin, so the system is of type {t}.',
        v: { t: String(c.type) },
        tex: `L(s)=${q.tex?.replace(/^L\(s\)=/, '') ?? ''}`,
      },
      {
        t: 'The error constants:',
        tex: `K_p=\\lim_{s\\to0}L(s)=${stTx(c.Kp)},\\quad K_v=\\lim_{s\\to0}sL(s)=${stTx(c.Kv)},\\quad K_a=\\lim_{s\\to0}s^2L(s)=${stTx(c.Ka)}`,
      },
      {
        t: 'The steady-state errors:',
        tex: `e_{\\rm step}=\\dfrac{1}{1+K_p}=${stTx(e[0])},\\quad e_{\\rm ramp}=\\dfrac{1}{K_v}=${stTx(e[1])},\\quad e_{\\rm parabola}=\\dfrac{1}{K_a}=${stTx(e[2])}`,
      },
    ];
  },
  second: (q): QuizStep[] => {
    const z = q.zeta ?? 0,
      w = q.wn ?? 0,
      ans = quizAnswers('second', q).map(a => a.v as number);
    return [
      {
        t: 'Compare the denominator with s² + 2ζωn s + ωn²:',
        tex: `\\omega_n^2=${nT(w * w)}\\ \\Rightarrow\\ \\omega_n=${nT(w)},\\qquad 2\\zeta\\omega_n=${nT(2 * z * w)}\\ \\Rightarrow\\ \\zeta=${nT(z)}`,
      },
      {
        t: 'The maximum overshoot:',
        tex: `100\\,e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}=${nT(ans[2])}\\ \\%`,
      },
      { t: 'The peak time:', tex: `t_p=\\dfrac{\\pi}{\\omega_n\\sqrt{1-\\zeta^2}}=${nT(ans[3])}\\ {\\rm s}` },
      { t: 'The settling time (2 %):', tex: `t_s\\approx\\dfrac{4}{\\zeta\\omega_n}=${nT(ans[4])}\\ {\\rm s}` },
    ];
  },
  nyquist: (q, st): QuizStep[] => {
    const c = nyquistCount(quizState(q, st)),
      l0 = q.num[q.num.length - 1] / q.den[q.den.length - 1],
      left = (c?.crossings ?? []).filter(x => x.w > 1e-9 && x.x < 0).map(x => x.x);
    return [
      {
        t: 'The poles of L(s) are {p}: P = {P} of them are in the right half-plane.',
        v: { p: stRoots(q.den), P: String(c?.P ?? '—') },
      },
      left.length
        ? {
            t: 'The plot starts at L(j0) = {l0} and crosses the negative real axis at {x}; compare these points with −1.',
            v: { l0: stN(l0), x: stList(left) },
          }
        : {
            t: 'The plot starts at L(j0) = {l0} and does not cross the negative real axis anywhere else; compare this point with −1.',
            v: { l0: stN(l0) },
          },
      {
        t: 'Following the plot from ω = −∞ to ∞, it goes around −1 N = {N} times clockwise (a negative number: counterclockwise).',
        v: { N: String(c?.N ?? '—') },
      },
      {
        t: c?.Z === 0 ? 'Z = N + P = {Z}: the closed loop is stable.' : 'Z = N + P = {Z}: the closed loop is unstable.',
        v: { Z: String(c?.Z ?? '—') },
      },
    ];
  },
  poles: (q): QuizStep[] => {
    const c = q.cands ?? [],
      { zeta, wn } = c[q.target ?? 0],
      p = secondPoles(zeta, wn),
      mp = zeta < 1 ? 100 * Math.exp((-Math.PI * zeta) / Math.sqrt(1 - zeta * zeta)) : 0;
    return [
      zeta < 1
        ? {
            t: 'The poles are {p}: their distance from the origin is ωn = {w} and cos θ = ζ = {z} (θ from the negative real axis).',
            v: { p: stC(p[0]), w: stN(wn), z: stN(zeta) },
          }
        : {
            t: 'The poles are real, {p}: the response is overdamped (ζ = {z} > 1), without overshoot or oscillation.',
            v: { p: `${stN(p[0][0])}, ${stN(p[1][0])}`, z: stN(zeta) },
          },
      {
        t: 'The overshoot is {mp} %, and the response settles in about 4/(ζωn) = {ts} s.',
        v: { mp: stN(mp), ts: stN(4 / (zeta * wn)) },
      },
      { t: 'Response {k} has this overshoot and speed.', v: { k: String((q.target ?? 0) + 1) } },
    ];
  },
  blocks: (q): QuizStep[] => {
    const b: Record<string, Rat> = {};
    (q.blocks ?? []).forEach(x => (b[x.name] = [x.num, x.den]));
    const raw = BLOCK_TEMPLATES[q.tpl ?? 0].tf(b).map(p => trimPoly(p)) as Rat;
    return [
      ...(BLOCK_STEPS[q.tpl ?? 0] ?? []).map(([t, tex]) => ({ t, tex })),
      { t: 'Substitute the blocks and clear the fractions inside:', tex: `\\dfrac{Y(s)}{R(s)}=${stRat(raw)}` },
      {
        t: 'Cancel the common factors, if any (also a common factor of all the coefficients):',
        tex: `\\dfrac{Y(s)}{R(s)}=${stRat([q.num, q.den])}`,
      },
    ];
  },
  physical: (q, st): QuizStep[] => {
    const { model, params } = q.phys!,
      pl = PHYSICAL_PLANTS[model],
      a = quizAnswers('physical', q).map(x => nT(x.v as number)),
      p = (k: NumKey) => nT(params[k] ?? NaN);
    const read: Record<typeof model, string> = {
      msd: `K=\\dfrac{1}{k}=${a[0]},\\quad \\omega_n=\\sqrt{\\dfrac{k}{m}}=${a[1]},\\quad \\zeta=\\dfrac{c}{2\\sqrt{mk}}=${a[2]}`,
      rlc: `K=${a[0]},\\quad \\omega_n=\\dfrac{1}{\\sqrt{LC}}=${a[1]},\\quad \\zeta=\\dfrac{R}{2}\\sqrt{\\dfrac{C}{L}}=${a[2]}`,
      tanks: `K=R_2=${a[0]},\\quad T_1=A_1R_1=${p('tankA1')}\\cdot${p('tankR1')}=${a[1]},\\quad T_2=A_2R_2=${p('tankA2')}\\cdot${p('tankR2')}=${a[2]}`,
      motorW: `a_2=JL_a=${a[0]},\\quad a_1=JR_a+bL_a=${a[1]},\\quad a_0=bR_a+K_m^2=${a[2]},\\quad K=\\dfrac{K_m}{a_0}=${a[3]}`,
    };
    return [
      {
        t: 'Transfer function from the equations (Laplace transform with zero initial values):',
        tex: `\\begin{gathered}${(pl.tfTeX ?? []).join('\\\\')}\\end{gathered}`,
      },
      { t: 'With the values of the parameters:', tex: `P(s)=${pl.texNum?.({ ...st, ...params }) ?? ''}` },
      { t: 'Read the quantities asked from the transfer function:', tex: read[model] },
    ];
  },
  asym: (q): QuizStep[] => {
    const { K, m, zeros, poles } = q.asy!,
      ans = quizAnswers('asym', q),
      ev = [...zeros.map(w => ({ w, d: 20 })), ...poles.map(w => ({ w, d: -20 }))].sort((x, y) => x.w - y.w);
    let slope = -20 * m;
    const after = ev.map(e => `\\omega=${nT(e.w)}:\\ ${(slope += e.d)}`).join(',\\quad ');
    return [
      {
        t: 'Write each factor as (s/ωb + 1) = (Ts + 1) with T = 1/ωb: the break frequencies are {b} rad/s.',
        v: { b: stList(ans[2].v as number[]) },
        tex: q.tex,
      },
      {
        t: 'Below the lowest break frequency, L(jω) ≈ K/(jω)^m: the asymptote falls by 20m = {s} dB/dec and passes 20 log₁₀ K = {g} dB at ω = 1 rad/s.',
        v: { s: String(20 * m), g: stN(20 * Math.log10(K)) },
      },
      {
        t: 'At each break frequency the slope changes by −20 dB/dec for a pole and by +20 dB/dec for a zero. The slope after each [dB/dec]:',
        tex: after,
      },
      { t: 'Above the highest break frequency the slope is {s} dB/dec.', v: { s: stN(ans[3].v as number) } },
    ];
  },
  rlgain: (q): QuizStep[] => {
    const ans = quizAnswers('rlgain', q),
      [sg, wd, K] = ans.map(x => x.v as number),
      zeta = q.zeta!,
      ps = polyRoots(q.den)
        .map(z => -z[0])
        .sort((x, y) => x - y),
      fac = (a: number) => (Math.abs(a) < 1e-9 ? 's' : `(s+${nT(a)})`),
      ang = ps.map(a => (Math.atan2(wd, sg + a) * 180) / Math.PI),
      dist = ps.map(a => Math.hypot(sg + a, wd));
    return [
      {
        t: 'The poles with damping ratio ζ lie on the line from the origin at the angle θ = arccos ζ = {t}° from the negative real axis:',
        v: { t: stN(+((Math.acos(zeta) * 180) / Math.PI).toFixed(1)) },
        tex: `s=r\\left(-${nT(zeta)}+j\\,${nT(Math.sqrt(1 - zeta * zeta))}\\right),\\quad r>0`,
      },
      {
        t: 'The angle condition: the angles from the poles of L(s) to s add up to 180°. Moving along the line, it holds at s = {s}:',
        v: { s: `${stN(sg)} + j${stN(wd)}` },
        tex: `\\begin{gathered}${ps.map(a => `\\angle ${fac(a)}`).join('+')}\\\\=${ang.map(x => nT(+x.toFixed(1)) + '^\\circ').join('+')}=${nT(+ang.reduce((x, y) => x + y, 0).toFixed(1))}^\\circ\\end{gathered}`,
      },
      {
        t: 'The magnitude condition |L(s)| = 1: K is the product of the distances from the poles to s.',
        tex: `\\begin{gathered}K=${ps.map(a => `|${fac(a)}|`).join('')}\\\\=${dist.map(d => nT(d)).join('\\cdot')}=${nT(K)}\\end{gathered}`,
      },
    ];
  },
  pfrac: (q): QuizStep[] => {
    const [a, b] = q.pf!,
      A = pfracCoefs(q),
      N = polyTeX(q.num),
      y1 = quizAnswers('pfrac', q)[3].v as number,
      // ± c e^{−pt}, the coefficient 1 and the rate 1 left out
      term = (c: number, p: number, t = 't') =>
        `${c < 0 ? '-' : '+'}${Math.abs(Math.abs(c) - 1) < 1e-12 ? '' : nT(Math.abs(c))}e^{-${p === 1 && t ? '' : p}${t}}`;
    return [
      {
        t: 'The step response is Y(s) = G(s)/s; expand it in partial fractions:',
        tex: `\\begin{aligned}Y(s)&=\\dfrac{${N}}{s(s+${a})(s+${b})}\\\\&=\\dfrac{A_0}{s}+\\dfrac{A_1}{s+${a}}+\\dfrac{A_2}{s+${b}}\\end{aligned}`,
      },
      {
        t: 'Each coefficient: multiply Y(s) by its factor and put s at that pole (the cover-up rule).',
        tex: `\\begin{aligned}A_0&=\\left.\\dfrac{${N}}{(s+${a})(s+${b})}\\right|_{s=0}=${nT(A[0])}\\\\A_1&=\\left.\\dfrac{${N}}{s(s+${b})}\\right|_{s=-${a}}=${nT(A[1])}\\\\A_2&=\\left.\\dfrac{${N}}{s(s+${a})}\\right|_{s=-${b}}=${nT(A[2])}\\end{aligned}`,
      },
      {
        t: 'The inverse Laplace transform of each term (1/s → 1, 1/(s + a) → e^(−at)):',
        tex: `y(t)=${nT(A[0])}${term(A[1], a)}${term(A[2], b)}`,
      },
      { t: 'At t = 1 s:', tex: `y(1)=${nT(A[0])}${term(A[1], a, '')}${term(A[2], b, '')}=${nT(y1)}` },
    ];
  },
  sine: (q): QuizStep[] => {
    const { w, A, breaks } = q.sine!,
      g = sineGain(q),
      mag = breaks
        ? `\\dfrac{${nT(q.num[0])}}{${breaks.map(b => `\\sqrt{1+(${nT(w)}/${nT(b)})^2}`).join('')}}`
        : `\\dfrac{${nT(q.num[0])}}{\\sqrt{(${nT(q.wn! ** 2)}-${nT(w)}^2)^2+(${nT(2 * q.zeta! * q.wn!)}\\cdot${nT(w)})^2}}`,
      ph = breaks
        ? breaks.map(b => `-\\arctan\\dfrac{${nT(w)}}{${nT(b)}}`).join('')
        : `-\\angle\\left(${nT(q.wn! ** 2)}-${nT(w)}^2+j\\,${nT(2 * q.zeta! * q.wn!)}\\cdot${nT(w)}\\right)`;
    return [
      {
        t: 'In the steady state the output of a stable system is a sine of the same frequency, scaled by |G(jω)| and shifted by ∠G(jω):',
        tex: 'y(t)=A\\,|G(j\\omega)|\\sin\\bigl(\\omega t+\\angle G(j\\omega)\\bigr)',
      },
      { t: 'Put s = jω with ω = {w} rad/s:', v: { w: stN(w) }, tex: `|G(j\\omega)|=${mag}=${nT(g.mag)}` },
      { t: 'The phase:', tex: `\\angle G(j\\omega)=${ph}=${nT(g.ph)}^\\circ` },
      {
        t: 'The output:',
        tex: `y(t)=${nT(A)}\\cdot${nT(g.mag)}\\,\\sin(${nT(w)}t${g.ph < 0 ? '' : '+'}${nT((g.ph * Math.PI) / 180)})=${nT(A * g.mag)}\\sin(${nT(w)}t${g.ph < 0 ? '' : '+'}${nT((g.ph * Math.PI) / 180)})`,
      },
    ];
  },
};
// N/D in TeX (N alone when D = 1)
const stRat = ([n, d]: Rat) => (d.length === 1 && d[0] === 1 ? polyTeX(n) : `\\dfrac{${polyTeX(n)}}{${polyTeX(d)}}`);
// the reduction of each arrangement of the block diagram exercise (BLOCK_TEMPLATES), as [sentence, formula]
const BLOCK_STEPS: [string, string][][] = [
  [
    ['Combine the blocks in series by multiplying them:', 'G_1G_2'],
    ['Close the loop with the feedback rule G/(1 + GH):', '\\dfrac{Y(s)}{R(s)}=\\dfrac{G_1G_2}{1+G_1G_2H_1}'],
  ],
  [
    ['Combine the blocks in parallel by adding them:', 'G_1+G_2'],
    ['Close the loop with the feedback rule G/(1 + GH):', '\\dfrac{Y(s)}{R(s)}=\\dfrac{G_1+G_2}{1+(G_1+G_2)H_1}'],
  ],
  [
    ['Reduce the inner loop with the feedback rule G/(1 + GH):', '\\dfrac{G_2}{1+G_2H_1}'],
    [
      'Multiply by G1 in series and close the outer loop with unity feedback (H = 1):',
      '\\dfrac{Y(s)}{R(s)}=\\dfrac{G_1G_2}{1+G_2H_1+G_1G_2}',
    ],
  ],
  [
    ['Reduce each loop with the feedback rule G/(1 + GH):', '\\dfrac{G_1}{1+G_1H_1},\\quad \\dfrac{G_2}{1+G_2H_2}'],
    ['Multiply the two reduced blocks in series:', '\\dfrac{Y(s)}{R(s)}=\\dfrac{G_1G_2}{(1+G_1H_1)(1+G_2H_2)}'],
  ],
  [
    [
      'Move the summing point of G3 back to the input of G1 (G3 becomes G3/G1). Two summing points can be swapped, so r passes through 1 + G3/G1 before the loop:',
      '\\dfrac{Y(s)}{R(s)}=\\left(1+\\dfrac{G_3}{G_1}\\right)\\dfrac{G_1G_2}{1+G_1G_2H_1}',
    ],
    ['Multiply out:', '\\dfrac{Y(s)}{R(s)}=\\dfrac{(G_1+G_3)G_2}{1+G_1G_2H_1}'],
  ],
];
// a number in a formula (∞ as \infty)
const stTx = (x: number) => (isFinite(x) ? nT(x) : '\\infty');
