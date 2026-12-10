// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises card: the plots of the exercise (Bode, Nyquist, poles and zeros, step responses) ================= */
import { T } from './020-i18n.ts';
import { polyval } from './030-math.ts';
import { S } from './130-state.ts';
import { rootLocus } from './170-loop.ts';
import { secondPoles, secondStep } from './300-second-order.ts';
import { quizAnswers, quizBode, quizLoop, quizState } from './320-quiz.ts';
import type { QuizKind } from './320-quiz.ts';
import type { QuizLoop } from './315-quiz-problems.ts';
import { $ } from './400-dom.ts';
import { COLORS } from './410-view.ts';
import { cardShown } from './420-layout.ts';
import { plot } from './450-plot.ts';

// The frequencies drawn for the margins: whole decades around the crossovers
function quizRange(q: QuizLoop): [number, number] {
  const a = quizAnswers('margins', q)
    .map(x => x.v as number | null)
    .filter((v): v is number => v !== null && v > 0);
  const lo = Math.min(...a) / 30,
    hi = Math.max(...a) * 30;
  return [10 ** Math.floor(Math.log10(lo)), 10 ** Math.ceil(Math.log10(hi))];
}
/** The plots of each kind of exercise (null: none): what draws them, and whether they use the second canvas too */
const QUIZ_PLOTS: Record<QuizKind, { draw: (q: QuizLoop) => void; two: boolean } | null> = {
  margins: { draw: q => drawQuizBode(q), two: true },
  routh: null,
  locus: { draw: q => drawQuizPZ(q), two: false },
  sse: null,
  second: null,
  nyquist: { draw: q => drawQuizNyquist(q), two: false },
  poles: { draw: q => drawQuizPoles(q), two: true },
  blocks: null,
  physical: null,
  asym: null,
  sine: null,
  rlgain: { draw: q => drawQuizRL(q), two: false },
  pfrac: null,
};
/** The plots of the exercise while its card is shown (the canvases of a kind without plots hidden) */
export function drawQuiz() {
  if (!cardShown('quiz')) return;
  const p = QUIZ_PLOTS[S.quiz.kind];
  $('cvQz').style.display = p ? '' : 'none';
  $('cvQz2').style.display = p?.two ? '' : 'none';
  p?.draw(quizLoop(S.quiz.kind, S.quiz.n));
}
// The Nyquist plot of the loop: ω > 0 solid with arrows, ω < 0 dashed, −1 marked
function drawQuizNyquist(q: QuizLoop) {
  const W = Array.from({ length: 600 }, (_, i) => 1e-3 * 1e6 ** (i / 599)),
    pts = W.map(w => {
      const z = polyval(q.num, [0, w]),
        p = polyval(q.den, [0, w]),
        d = p[0] ** 2 + p[1] ** 2;
      return [(z[0] * p[0] + z[1] * p[1]) / d, (z[1] * p[0] - z[0] * p[1]) / d];
    }),
    xs = pts.map(p => p[0]),
    ys = pts.map(p => p[1]),
    r = Math.max(1.2, ...xs.map(Math.abs), ...ys.map(Math.abs)) * 1.1;
  const cv = $('cvQz');
  plot(cv, {
    series: [
      { x: xs, y: ys.map(y => -y), color: COLORS.negativeFreq, width: 1.6, dash: [5, 4] },
      { x: xs, y: ys, color: COLORS.output, width: 2.2 },
    ],
    xmin: -r,
    xmax: r,
    ymin: -r * 0.75,
    ymax: r * 0.75,
    xlabel: T('Real axis Re'),
    ylabel: T('Imaginary axis Im'),
    hlines: [{ v: 0, color: COLORS.zeroLine }],
    vlines: [{ v: 0, color: COLORS.zeroLine, dash: [] }],
  });
  const tf = cv._tf,
    g = cv.getContext('2d');
  if (!tf || !g) return;
  const X = (x: number) => tf.m.l + ((x - tf.xmin) / (tf.xmax - tf.xmin)) * tf.pw,
    Y = (y: number) => tf.m.t + ((tf.ymax - y) / (tf.ymax - tf.ymin)) * tf.ph;
  g.save();
  // −1
  g.fillStyle = COLORS.sensitivity;
  g.beginPath();
  g.arc(X(-1), Y(0), 4, 0, 2 * Math.PI);
  g.fill();
  g.font = '12px sans-serif';
  g.fillText('−1', X(-1) - 8, Y(0) - 8);
  // arrows along ω > 0 (and the reverse direction along ω < 0) where the curve is long enough on the screen
  const arrow = (i: number, sign: number) => {
    const [x0, y0] = [X(xs[i]), Y(sign * ys[i])],
      [x1, y1] = [X(xs[i + sign]), Y(sign * ys[i + sign])],
      a = Math.atan2(y1 - y0, x1 - x0);
    if (!isFinite(a) || Math.hypot(x1 - x0, y1 - y0) < 0.5) return;
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x0 - 9 * Math.cos(a - 0.45), y0 - 9 * Math.sin(a - 0.45));
    g.lineTo(x0 - 9 * Math.cos(a + 0.45), y0 - 9 * Math.sin(a + 0.45));
    g.closePath();
    g.fill();
  };
  // screen length along the curve, arrows at a quarter, a half and three quarters
  let len = 0;
  const cum = [0];
  for (let i = 1; i < xs.length; i++) {
    len += Math.hypot(X(xs[i]) - X(xs[i - 1]), Y(ys[i]) - Y(ys[i - 1]));
    cum.push(len);
  }
  [0.25, 0.5, 0.75].forEach(f => {
    const i = Math.min(
      xs.length - 2,
      Math.max(
        1,
        cum.findIndex(c => c >= f * len),
      ),
    );
    g.fillStyle = COLORS.output;
    arrow(i, 1);
  });
  g.restore();
}
// The poles of the target system (upper plot) and the four candidate step responses (lower plot)
function drawQuizPoles(q: QuizLoop) {
  const cands = q.cands ?? [],
    { zeta, wn } = cands[q.target ?? 0],
    p = secondPoles(zeta, wn),
    cv = $('cvQz');
  // the same range for every exercise (it holds the poles of the whole pool), so that distances can be compared
  plot(cv, {
    series: [],
    xmin: -9,
    xmax: 2,
    ymin: -4,
    ymax: 4,
    xlabel: T('Real axis Re'),
    ylabel: T('Imaginary axis Im'),
    hlines: [{ v: 0, color: COLORS.axisPZ }],
    vlines: [{ v: 0, color: COLORS.axisPZ, dash: [] }],
  });
  const tf = cv._tf,
    g = cv.getContext('2d');
  if (tf && g) {
    const X = (x: number) => tf.m.l + ((x - tf.xmin) / (tf.xmax - tf.xmin)) * tf.pw,
      Y = (y: number) => tf.m.t + ((tf.ymax - y) / (tf.ymax - tf.ymin)) * tf.ph;
    g.save();
    g.strokeStyle = COLORS.output;
    g.lineWidth = 2;
    p.forEach(([x, y]) => {
      g.beginPath();
      g.moveTo(X(x) - 6, Y(y) - 6);
      g.lineTo(X(x) + 6, Y(y) + 6);
      g.moveTo(X(x) - 6, Y(y) + 6);
      g.lineTo(X(x) + 6, Y(y) - 6);
      g.stroke();
    });
    g.restore();
  }
  const ts = Array.from({ length: 401 }, (_, i) => (15 * i) / 400),
    colors = [COLORS.output, COLORS.input, COLORS.plant, COLORS.sensitivity];
  plot($('cvQz2'), {
    series: cands.map((c, i) => ({
      x: ts,
      y: ts.map(t => secondStep(c.zeta, c.wn, t)),
      color: colors[i],
      width: 2,
      dash: [[], [7, 3], [2, 3], [9, 3, 2, 3]][i],
      name: String(i + 1),
    })),
    xmin: 0,
    xmax: 15,
    ymin: 0,
    ymax: 1.8,
    xlabel: T('Time t [s]'),
    ylabel: 'y',
  });
}
// The gain (0 dB line) and phase (−180° line) of the hidden loop
function drawQuizBode(q: QuizLoop) {
  const [lo, hi] = quizRange(q),
    W = Array.from({ length: 401 }, (_, i) => lo * (hi / lo) ** (i / 400)),
    r = quizBode(q, W);
  (['db', 'ph'] as const).forEach(k => {
    const y = r[k],
      ymin = Math.min(...y),
      ymax = Math.max(...y);
    plot(k === 'db' ? $('cvQz') : $('cvQz2'), {
      series: [{ x: W, y, color: COLORS.output, width: 2.2 }],
      xmin: lo,
      xmax: hi,
      ymin: Math.min(ymin, k === 'db' ? -20 : -200),
      ymax: Math.max(ymax, k === 'db' ? 10 : -60),
      xlog: true,
      xlabel: T('Frequency ω [rad/s]'),
      ylabel: T(k === 'db' ? 'Gain [dB]' : 'Phase [deg]'),
      hlines: [{ v: k === 'db' ? 0 : -180, color: COLORS.zeroDb }],
    });
  });
}
// The poles (×) and zeros (○) of L(s) in the complex plane
function drawQuizPZ(q: QuizLoop) {
  const cv = $('cvQz'),
    p = [...polyRootsReal(q.den)],
    z = [...polyRootsReal(q.num)],
    lo = Math.min(-1, ...p, ...z) * 1.3;
  plot(cv, {
    series: [{ x: [lo, 1], y: [0, 0], color: COLORS.axisPZ, width: 1 }],
    xmin: lo,
    xmax: Math.max(1, -lo * 0.3),
    ymin: lo * 0.5,
    ymax: -lo * 0.5,
    xlabel: T('Real axis Re'),
    ylabel: T('Imaginary axis Im'),
    vlines: [{ v: 0, color: COLORS.axisPZ, dash: [] }],
  });
  markRealRoots(cv, p, z);
}
// Real poles (×) and zeros (○) on the real axis of a plot drawn on cv; returns the map from Re to the canvas, or
// null when the plot has not been drawn
function markRealRoots(cv: HTMLCanvasElement, poles: number[], zeros: number[] = []) {
  const tf = cv._tf,
    g = cv.getContext('2d');
  if (!tf || !g) return null;
  const X = (x: number) => tf.m.l + ((x - tf.xmin) / (tf.xmax - tf.xmin)) * tf.pw,
    Y = tf.m.t + (tf.ymax / (tf.ymax - tf.ymin)) * tf.ph;
  g.save();
  g.strokeStyle = COLORS.output;
  g.lineWidth = 2;
  poles.forEach(x => {
    g.beginPath();
    g.moveTo(X(x) - 6, Y - 6);
    g.lineTo(X(x) + 6, Y + 6);
    g.moveTo(X(x) - 6, Y + 6);
    g.lineTo(X(x) + 6, Y - 6);
    g.stroke();
  });
  zeros.forEach(x => {
    g.beginPath();
    g.arc(X(x), Y, 6, 0, 2 * Math.PI);
    g.stroke();
  });
  g.restore();
  return { tf, g, X };
}
// The root locus of L(s) (K from 0 to ∞) with its poles (×) and the line of the damping ratio ζ from the origin
function drawQuizRL(q: QuizLoop) {
  const ks = Array.from({ length: 500 }, (_, i) => 1e-3 * 1e7 ** (i / 499)),
    pts = rootLocus(ks, quizState(q)),
    p = polyRootsReal(q.den),
    lo = Math.min(...p) - 2,
    h = (1 - lo) * 0.45,
    zeta = q.zeta ?? 0.5,
    r = Math.hypot(lo, h) * 2,
    branch = (j: number) => ({
      x: pts.map(t => t.r[j]?.[0] ?? NaN),
      y: pts.map(t => t.r[j]?.[1] ?? NaN),
      color: COLORS.output,
      width: 2,
    }),
    cv = $('cvQz');
  plot(cv, {
    series: [
      ...p.map((_, j) => branch(j)),
      {
        x: [0, -zeta * r],
        y: [0, Math.sqrt(1 - zeta * zeta) * r],
        color: COLORS.sensitivity,
        width: 1.5,
        dash: [6, 4],
      },
      {
        x: [0, -zeta * r],
        y: [0, -Math.sqrt(1 - zeta * zeta) * r],
        color: COLORS.sensitivity,
        width: 1.5,
        dash: [6, 4],
      },
    ],
    xmin: lo,
    xmax: 1,
    ymin: -h,
    ymax: h,
    xlabel: T('Real axis Re'),
    ylabel: T('Imaginary axis Im'),
    hlines: [{ v: 0, color: COLORS.axisPZ }],
    vlines: [{ v: 0, color: COLORS.axisPZ, dash: [] }],
  });
  const m = markRealRoots(cv, p);
  if (!m) return;
  const { tf, g, X } = m;
  g.save();
  g.font = '12px sans-serif';
  g.fillStyle = COLORS.sensitivity;
  g.fillText(`ζ = ${zeta}`, X((-zeta / Math.sqrt(1 - zeta * zeta)) * h * 0.9) + 6, tf.m.t + 14);
  g.restore();
}
// The roots of a polynomial whose roots are whole numbers on the real axis (the problems are made so)
function polyRootsReal(p: Poly): number[] {
  const out: number[] = [];
  for (let a = 0; a <= 12 && out.length < p.length - 1; a++) {
    const v = p.reduce((s, c) => s * -a + c, 0);
    if (Math.abs(v) < 1e-9) out.push(-a);
  }
  return out;
}
