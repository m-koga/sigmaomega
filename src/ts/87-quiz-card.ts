// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises card: stability margins from a Bode plot, a Routh table, the rules of a root locus ================= */
import { LANG, T } from './02-i18n.ts';
import { numStr, polyTeX } from './03-math.ts';
import { S } from './11-state.ts';
import { QUIZ_KINDS, quizAnswers, quizBode, quizLoop, quizOk } from './32-quiz.ts';
import type { QuizAnswer, QuizKind, QuizLoop } from './32-quiz.ts';
import { $, byId } from './40-dom.ts';
import { COLORS, layout } from './41-view.ts';
import { plot } from './45-plot.ts';
import { renderTeX } from './55-formulas.ts';
import { AFTER_UPDATE, update } from './62-update.ts';
import { buildPlant } from './70-controls.ts';
import { buildCtrlCustom } from './71-controller-input.ts';
import { CARD_SHOWN } from './79-layout.ts';

// whether the answer is shown (the plant can then be used), and the exercise the card shows (kind:number)
let qzShown = false,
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
};
// The task: nothing for the margins (the loop is hidden), the characteristic equation, or L(s)
function taskTeX(q: QuizLoop): string {
  if (S.quiz.kind === 'margins') return '';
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
        `<label for="qzIn${i}">${l}</label><input type="text" id="qzIn${i}" inputmode="decimal" spellcheck="false">`,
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
  buildInputs(q);
  $('qzOut').innerHTML = '';
  $('qzRead').textContent = '';
  $('qzUse').disabled = true;
  drawQuiz();
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([$('qzTask')]).catch(() => {});
}
// Another language: the hint, the labels and the result in it, the entries kept
function relabelQuiz() {
  const q = qzLoop();
  qzLang = LANG;
  $('qzHint').textContent = QZ_TEXT[S.quiz.kind].hint();
  QZ_TEXT[S.quiz.kind].labels(q).forEach((l, i) => {
    const el = document.querySelector(`label[for="qzIn${i}"]`);
    if (el) el.textContent = l;
  });
  if (qzShown) showQuizAnswer();
  else if ($('qzOut').innerHTML) checkQuiz();
  drawQuiz();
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
  $('cvQz').style.display = kind === 'routh' ? 'none' : '';
  $('cvQz2').style.display = kind === 'margins' ? '' : 'none';
  if (kind === 'margins') drawQuizBode(q);
  if (kind === 'locus') drawQuizPZ(q);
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
  a.v === null || (Array.isArray(a.v) && !a.v.length)
    ? T('none')
    : Array.isArray(a.v)
      ? a.v.map(x => numStr(x)).join(', ')
      : numStr(a.v);
// "Check": each entry against the answer
function checkQuiz() {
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
    S.quiz.kind = QUIZ_KINDS.includes(k) ? k : 'margins';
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
