// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises card: the task, its plots, the inputs, checking and the answer ================= */
import { LANG, T } from './02-i18n.ts';
import { numStr, polyTeX, polyval } from './03-math.ts';
import { S } from './11-state.ts';
import { parsePoly } from './04-parser.ts';
import {
  QUIZ_KINDS,
  polyText,
  quizAnswers,
  quizBode,
  quizLoop,
  quizOk,
  sameRational,
  secondPoles,
  secondStep,
} from './32-quiz.ts';
import type { QuizAnswer, QuizKind, QuizLoop } from './32-quiz.ts';
import { quizSteps } from './33-quiz-steps.ts';
import { $, byId } from './40-dom.ts';
import { COLORS, layout } from './41-view.ts';
import { plot } from './45-plot.ts';
import { renderTeX } from './55-formulas.ts';
import { AFTER_UPDATE, update } from './62-update.ts';
import { blockQuizSVG } from './66-block-svg.ts';
import { buildPlant } from './70-controls.ts';
import { buildCtrlCustom } from './71-controller-input.ts';
import { CARD_SHOWN } from './79-layout.ts';

// whether the answer is shown (the plant can then be used), and the exercise the card shows (kind:number)
let qzShown = false,
  qzStepN = 0, // the number of solution steps shown
  qzOn = '',
  qzLang = '';
const qzLoop = (): QuizLoop => quizLoop(S.quiz.kind, S.quiz.n);
const QZ_SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** The texts of each kind: the hint, and the label of each input (the Routh table: one per row of the first column) */
const QZ_TEXT: Record<QuizKind, { hint: () => string; labels: (q: QuizLoop) => string[] }> = {
  margins: {
    hint: () =>
      T(
        'Read the stability margins of a hidden loop L(s) from its Bode plot: the gain margin with the phase crossover frequency, and the phase margin with the gain crossover frequency. Move the mouse over the plots to read ω, the gain and the phase. Right within 1 dB, 3° and 10 %.',
      ),
    labels: () => [
      T('Gain margin [dB]'),
      T('Phase crossover frequency ωpc [rad/s]'),
      T('Phase margin [°]'),
      T('Gain crossover frequency ωgc [rad/s]'),
    ],
  },
  routh: {
    hint: () =>
      T(
        'Make the Routh table of the characteristic equation below. Enter its first column for the given K, the number of its sign changes (the closed-loop poles in the right half-plane), and the largest K for which the closed loop is stable. Right within 1 % (2 % for K).',
      ),
    labels: q => [
      ...Array.from({ length: q.den.length }, (_, i) =>
        T('First column, row s{p}', { p: QZ_SUP[q.den.length - 1 - i] }),
      ),
      T('Number of sign changes'),
      T('Stable for 0 < K <'),
    ],
  },
  locus: {
    hint: () =>
      T(
        'Apply the construction rules to the root locus of L(s) below (K from 0 to ∞): the centroid and the angles of the asymptotes, the breakaway and break-in points on the real axis, and where the locus crosses the imaginary axis (leave ω and K empty when it does not). Several values are separated by commas.',
      ),
    labels: () => [
      T('Centroid of the asymptotes σ'),
      T('Angles of the asymptotes [°]'),
      T('Breakaway and break-in points'),
      T('Imaginary-axis crossing ω [rad/s]'),
      T('Gain K at the crossing'),
    ],
  },
  sse: {
    hint: () =>
      T(
        'For the loop L(s) below with unity feedback (the closed loop is stable), find the type of the system and the steady-state errors e = r − y to a unit step, a unit ramp and a unit parabola of the reference. Enter ∞ for an error that grows without bound. Right within 2 %.',
      ),
    labels: () => [
      T('System type'),
      T('Steady-state error to a unit step'),
      T('Steady-state error to a unit ramp'),
      T('Steady-state error to a unit parabola'),
    ],
  },
  second: {
    hint: () =>
      T(
        'The closed loop T(s) below is a second-order system ωn²/(s² + 2ζωn s + ωn²). Find ζ and ωn, then the maximum overshoot, the peak time and the settling time estimated as 4/(ζωn) of its unit step response. Right within 2 % (0.5 points for the overshoot).',
      ),
    labels: () => [
      T('Damping ratio ζ'),
      T('Natural frequency ωn [rad/s]'),
      T('Maximum overshoot [%]'),
      T('Peak time [s]'),
      T('Settling time 4/(ζωn) [s]'),
    ],
  },
  nyquist: {
    hint: () =>
      T(
        'Apply the Nyquist stability criterion to the loop L(s) below with unity feedback: the number P of its poles in the right half-plane, the number N of clockwise encirclements of −1 by the Nyquist plot (counterclockwise ones count as negative), and the number Z = N + P of closed-loop poles in the right half-plane. The plot shows ω > 0 (solid, with arrows) and ω < 0 (dashed).',
      ),
    labels: () => [
      T('Open-loop poles in the right half-plane P'),
      T('Clockwise encirclements of −1 N'),
      T('Closed-loop poles in the right half-plane Z'),
    ],
  },
  poles: {
    hint: () =>
      T(
        'The upper plot shows the poles of a second-order system ωn²/(s² + 2ζωn s + ωn²). Which of the four unit step responses below is its response? Enter its number.',
      ),
    labels: () => [T('Number of the matching step response')],
  },
  blocks: {
    hint: () =>
      T(
        'Reduce the block diagram below to a single block: find the transfer function Y(s)/R(s) from r to y with the rules for series, parallel and feedback connections. Enter its numerator and denominator as polynomials in s, such as (s+1)(s+2)+3 or [1 3 5]. Any equivalent form is right.',
      ),
    labels: () => [T('Numerator of Y(s)/R(s)'), T('Denominator of Y(s)/R(s)')],
  },
};
// A transfer function in TeX: N(s)/D(s), or N(s) when D is a constant 1
function qzRatTeX(num: Poly, den: Poly): string {
  return den.length === 1 && den[0] === 1 ? polyTeX(num) : `\\dfrac{${polyTeX(num)}}{${polyTeX(den)}}`;
}
// The task: nothing for the margins (the loop is hidden), the characteristic equation, or L(s)
function taskTeX(q: QuizLoop): string {
  if (S.quiz.kind === 'margins' || S.quiz.kind === 'poles') return '';
  // the blocks side by side, wrapped in a narrow card
  if (S.quiz.kind === 'blocks')
    return `<div class="qz-blocks">${(q.blocks ?? [])
      .map(b => `<span>\\(\\displaystyle ${b.name[0]}_${b.name.slice(1)}(s)=${qzRatTeX(b.num, b.den)}\\)</span>`)
      .join('')}</div>`;
  if (S.quiz.kind === 'second') {
    const w2 = (q.wn ?? 1) ** 2;
    return `\\[T(s)=\\dfrac{${numStr(w2, true)}}{${polyTeX([1, q.den[1], w2])}}\\]`;
  }
  if (S.quiz.kind === 'routh') {
    const chr = q.den.map((v, i) => (i === q.den.length - 1 ? v + (q.k0 ?? 0) : v));
    return `\\[1+\\dfrac{K}{D(s)}=0\\]\\[D(s)=${q.tex}\\]\\[K=${numStr(q.k0 ?? 0, true)}:\\quad ${polyTeX(chr)}=0\\]`;
  }
  return `\\[${q.tex}\\]`;
}
// The inputs of the current exercise, emptied, with their labels
function buildInputs(q: QuizLoop) {
  const box = $('qzInputs');
  box.innerHTML = QZ_TEXT[S.quiz.kind]
    .labels(q)
    .map(
      (l, i) =>
        `<label for="qzIn${i}">${l}</label><input type="text" id="qzIn${i}" inputmode="${S.quiz.kind === 'blocks' ? 'text' : 'decimal'}" spellcheck="false">`,
    )
    .join('');
}
/** A new or another exercise: its texts, inputs and plot; the result cleared */
export function resetQuiz() {
  const q = qzLoop();
  qzShown = false;
  qzOn = `${S.quiz.kind}:${S.quiz.n}`;
  $('qzKind').value = S.quiz.kind;
  document.querySelectorAll<HTMLElement>('#qzTitle [data-k]').forEach(e => (e.hidden = e.dataset.k !== S.quiz.kind));
  $('qzN').value = String(S.quiz.n);
  $('qzHint').textContent = QZ_TEXT[S.quiz.kind].hint();
  qzLang = LANG;
  $('qzTask').innerHTML = taskTeX(q);
  $('qzDiag').innerHTML = S.quiz.kind === 'blocks' ? blockQuizSVG(q.tpl ?? 0) : '';
  buildInputs(q);
  $('qzOut').innerHTML = '';
  $('qzRead').textContent = '';
  $('qzUse').disabled = true;
  // the reduced Y(s)/R(s) is not a plant to put in a loop
  $('qzUse').hidden = S.quiz.kind === 'blocks';
  qzStepN = 0;
  renderSteps();
  drawQuiz();
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([$('qzTask')]).catch(() => {});
}
// Another language: the hint, the labels and the result in it, the entries kept
function relabelQuiz() {
  const q = qzLoop();
  qzLang = LANG;
  $('qzHint').textContent = QZ_TEXT[S.quiz.kind].hint();
  if (S.quiz.kind === 'blocks') $('qzDiag').innerHTML = blockQuizSVG(q.tpl ?? 0);
  QZ_TEXT[S.quiz.kind].labels(q).forEach((l, i) => {
    const el = document.querySelector(`label[for="qzIn${i}"]`);
    if (el) el.textContent = l;
  });
  if (qzShown) showQuizAnswer();
  else if ($('qzOut').innerHTML) checkQuiz();
  renderSteps();
  drawQuiz();
}
// The solution steps shown so far (one more at each click of the button), and the button: "Show the steps", then
// "Next step" while some remain; with the whole solution shown, the plant can be used
function renderSteps() {
  const steps = quizSteps(S.quiz.kind, qzLoop()),
    box = $('qzSteps'),
    btn = $('qzStepsBtn');
  box.innerHTML = steps
    .slice(0, qzStepN)
    .map(s => `<li>${T(s.t, s.v)}${s.tex ? `<div class="qz-tex">\\[${s.tex}\\]</div>` : ''}</li>`)
    .join('');
  btn.textContent = T(qzStepN === 0 ? 'Show the steps' : 'Next step');
  btn.disabled = qzStepN >= steps.length;
  if (qzStepN && window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([box]).catch(() => {});
}
function nextStep() {
  const all = quizSteps(S.quiz.kind, qzLoop()).length;
  qzStepN = Math.min(all, qzStepN + 1);
  if (qzStepN === all) $('qzUse').disabled = false;
  renderSteps();
}
// The frequencies drawn for the margins: whole decades around the crossovers
function quizRange(q: QuizLoop): [number, number] {
  const a = quizAnswers('margins', q)
    .map(x => x.v as number | null)
    .filter((v): v is number => v !== null && v > 0);
  const lo = Math.min(...a) / 30,
    hi = Math.max(...a) * 30;
  return [10 ** Math.floor(Math.log10(lo)), 10 ** Math.ceil(Math.log10(hi))];
}
/** The plot of the exercise while its card is shown: the Bode plot of the hidden loop, or its poles and zeros */
export function drawQuiz() {
  if (layout.scard !== 'quiz') return;
  const q = qzLoop(),
    kind = S.quiz.kind;
  $('cvQz').style.display = ['margins', 'locus', 'nyquist', 'poles'].includes(kind) ? '' : 'none';
  $('cvQz2').style.display = kind === 'margins' || kind === 'poles' ? '' : 'none';
  if (kind === 'margins') drawQuizBode(q);
  if (kind === 'locus') drawQuizPZ(q);
  if (kind === 'nyquist') drawQuizNyquist(q);
  if (kind === 'poles') drawQuizPoles(q);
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
  const tf = cv._tf,
    g = cv.getContext('2d');
  if (!tf || !g) return;
  const X = (x: number) => tf.m.l + ((x - tf.xmin) / (tf.xmax - tf.xmin)) * tf.pw,
    Y = tf.m.t + (tf.ymax / (tf.ymax - tf.ymin)) * tf.ph;
  g.save();
  g.strokeStyle = COLORS.output;
  g.lineWidth = 2;
  p.forEach(x => {
    g.beginPath();
    g.moveTo(X(x) - 6, Y - 6);
    g.lineTo(X(x) + 6, Y + 6);
    g.moveTo(X(x) - 6, Y + 6);
    g.lineTo(X(x) + 6, Y - 6);
    g.stroke();
  });
  z.forEach(x => {
    g.beginPath();
    g.arc(X(x), Y, 6, 0, 2 * Math.PI);
    g.stroke();
  });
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
// An entry as numbers: empty → none; several separated by commas or spaces; ∞ for an unbounded K
function parseEntry(s: string): number[] | null {
  const t = s.trim();
  if (!t) return [];
  const v = t
    .split(/[,，、\s]+/)
    .filter(Boolean)
    .map(x => (/^(∞|inf)/i.test(x) ? Infinity : Number(x.replace(/[−–]/g, '-'))));
  return v.every(x => !Number.isNaN(x)) ? v : null;
}
// The true value of an answer as text
const answerText = (a: QuizAnswer) =>
  a.key === 'num' || a.key === 'den'
    ? polyText(a.v as Poly)
    : a.v === null || (Array.isArray(a.v) && !a.v.length)
      ? T('none')
      : Array.isArray(a.v)
        ? a.v.map(x => numStr(x)).join(', ')
        : numStr(a.v);
// "Check" of the block diagram reduction: the entered N(s)/D(s) against Y(s)/R(s) (any equivalent form)
function checkBlocks() {
  const q = qzLoop(),
    poly = (i: number) => {
      try {
        return parsePoly(byId<HTMLInputElement>(`qzIn${i}`).value);
      } catch {
        return null;
      }
    },
    n = poly(0),
    d = poly(1),
    ok = n !== null && d !== null && sameRational(n, d, q.num, q.den);
  $('qzOut').innerHTML =
    (n === null || d === null ? `${T('Enter the numerator and the denominator as polynomials in s.')}<br>` : '') +
    (qzShown ? `Y(s)/R(s) = (${polyText(q.num)}) / (${polyText(q.den)})<br>` : '') +
    `<b>${ok ? T('All right: well done!') : T('Not equal to Y(s)/R(s).')}</b>`;
}
// "Check": each entry against the answer
function checkQuiz() {
  if (S.quiz.kind === 'blocks') return checkBlocks();
  const q = qzLoop(),
    ans = quizAnswers(S.quiz.kind, q),
    labels = QZ_TEXT[S.quiz.kind].labels(q);
  const rows = ans.map((a, i) => {
    const e = parseEntry(byId<HTMLInputElement>(`qzIn${i}`).value);
    return { ok: e !== null && quizOk(a, e), label: labels[i], a };
  });
  const n = rows.filter(r => r.ok).length;
  $('qzOut').innerHTML =
    rows.map(r => `${r.ok ? '✓' : '✗'} ${r.label}${qzShown ? `${T(': ')}${answerText(r.a)}` : ''}`).join('<br>') +
    `<br><b>${n === rows.length ? T('All right: well done!') : T('{n} of {m} right.', { n, m: rows.length })}</b>`;
}
// "Show the answer": every true value
function showQuizAnswer() {
  const q = qzLoop(),
    labels = QZ_TEXT[S.quiz.kind].labels(q);
  qzShown = true;
  $('qzUse').disabled = false;
  $('qzOut').innerHTML =
    `<b>${T('Answer')}</b><br>` +
    quizAnswers(S.quiz.kind, q)
      .map((a, i) => `${labels[i]}${T(': ')}${answerText(a)}`)
      .join('<br>');
}
// "Use this plant": the loop of the exercise as the plant, with P control (K_P = 1, or the K of the Routh table)
function useQuizPlant() {
  const q = qzLoop();
  S.plant = 'custom';
  S.cNum = q.num;
  S.cDen = q.den;
  S.cNumStr = '[' + q.num.map(v => numStr(v)).join(' ') + ']';
  S.cDenStr = '[' + q.den.map(v => numStr(v)).join(' ') + ']';
  S.cUnstable = false;
  S.L_custom = 0;
  S.L = 0;
  S.mode = 'P';
  S.Kp = S.quiz.kind === 'routh' ? (q.k0 ?? 1) : 1;
  buildPlant();
  buildCtrlCustom();
  $('mode').value = 'P';
  renderTeX();
  update();
}
// The gain and phase under the mouse on the Bode plot of the margins
function readQuiz(cv: HTMLCanvasElement, e: MouseEvent) {
  const t = cv._tf;
  if (!t || S.quiz.kind !== 'margins') return;
  const f = (e.offsetX - t.m.l) / t.pw;
  if (f < 0 || f > 1) {
    $('qzRead').textContent = '';
    return;
  }
  // the phase continued from the lowest frequency drawn, as in the plot
  const w = t.xmin * (t.xmax / t.xmin) ** f,
    W = Array.from({ length: 201 }, (_, i) => t.xmin * (w / t.xmin) ** (i / 200)),
    r = quizBode(qzLoop(), W);
  $('qzRead').textContent = `ω = ${numStr(w)} rad/s,  ${numStr(r.db[200])} dB,  ${numStr(r.ph[200])}°`;
}
export function buildQuiz() {
  $('qzKind').onchange = () => {
    const k = $('qzKind').value as QuizKind;
    S.quiz.kind = (QUIZ_KINDS as readonly string[]).includes(k) ? k : 'margins';
    resetQuiz();
  };
  $('qzN').onchange = () => {
    const v = Math.floor(parseFloat($('qzN').value));
    if (isFinite(v) && v >= 1) S.quiz.n = v;
    resetQuiz();
  };
  $('qzNew').onclick = () => {
    S.quiz.n = 1 + Math.floor(Math.random() * 9999);
    resetQuiz();
  };
  $('qzCheck').onclick = checkQuiz;
  $('qzShow').onclick = showQuizAnswer;
  $('qzStepsBtn').onclick = nextStep;
  $('qzUse').onclick = useQuizPlant;
  (['cvQz', 'cvQz2'] as const).forEach(id => {
    const cv = $(id);
    cv.onmousemove = e => readQuiz(cv, e);
    cv.onmouseleave = () => ($('qzRead').textContent = '');
  });
  resetQuiz();
}
buildQuiz();
CARD_SHOWN.quiz = drawQuiz;
// a scenario that was loaded may hold another exercise
AFTER_UPDATE.push(() => {
  if (qzOn !== `${S.quiz.kind}:${S.quiz.n}`) resetQuiz();
  else if (qzLang !== LANG) relabelQuiz();
});
