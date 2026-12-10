// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises card: the task, the inputs, checking, the steps and the answer (how it shows each kind: 915; its loop as the plant: 912; its plots: 870) ================= */
import { on } from './050-hooks.ts';
import { LANG, T } from './020-i18n.ts';
import { numStr } from './030-math.ts';
import { parsePoly } from './040-parser.ts';
import { S } from './130-state.ts';
import { chooseExercise } from './140-settings-changes.ts';
import { polyText, sameRational } from './060-rational.ts';
import { QUIZ_KINDS, quizAnswers, quizBode, quizLoop, quizOk } from './320-quiz.ts';
import type { QuizKind } from './320-quiz.ts';
import type { QuizAnswer, QuizLoop } from './315-quiz-problems.ts';
import { quizSteps } from './330-quiz-steps.ts';
import { $, byId, qsAll } from './400-dom.ts';
import { drawQuiz } from './870-quiz-plots.ts';
import { useQuizPlant } from './912-quiz-plant.ts';
import { QZ_VIEW } from './915-quiz-views.ts';

// whether the answer is shown (the plant can then be used), and the exercise the card shows (kind:number)
let qzShown = false,
  qzStepN = 0, // the number of solution steps shown
  qzOn = '',
  qzLang = '';
const qzLoop = (): QuizLoop => quizLoop(S.quiz.kind, S.quiz.n);
// The task of the exercise: that of its kind, or its transfer function
const taskTeX = (q: QuizLoop): string => QZ_VIEW[S.quiz.kind].task?.(q) ?? `\\[${q.tex}\\]`;
// The inputs of the current exercise, emptied, with their labels
function buildInputs(q: QuizLoop) {
  const box = $('qzInputs');
  box.innerHTML = QZ_VIEW[S.quiz.kind]
    .labels(q)
    .map(
      (l, i) =>
        `<label for="qzIn${i}">${l}</label><input type="text" id="qzIn${i}" inputmode="${QZ_VIEW[S.quiz.kind].textInputs ? 'text' : 'decimal'}" spellcheck="false">`,
    )
    .join('');
}
/** A new or another exercise: its texts, inputs and plot; the result cleared */
function resetQuiz() {
  const q = qzLoop();
  qzShown = false;
  qzOn = `${S.quiz.kind}:${S.quiz.n}`;
  $('qzKind').value = S.quiz.kind;
  qsAll('#qzTitle [data-k]').forEach(e => (e.hidden = e.dataset.k !== S.quiz.kind));
  $('qzN').value = String(S.quiz.n);
  $('qzHint').textContent = QZ_VIEW[S.quiz.kind].hint();
  qzLang = LANG;
  $('qzTask').innerHTML = taskTeX(q);
  $('qzDiag').innerHTML = QZ_VIEW[S.quiz.kind].diagram?.(q) ?? '';
  buildInputs(q);
  $('qzOut').innerHTML = '';
  $('qzRead').textContent = '';
  $('qzUse').disabled = true;
  // an answer that is not a plant to put in a loop (the reduced Y(s)/R(s))
  $('qzUse').hidden = !!QZ_VIEW[S.quiz.kind].noPlant;
  qzStepN = 0;
  renderSteps();
  drawQuiz();
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([$('qzTask')]).catch(() => {});
}
// Another language: the hint, the labels and the result in it, the entries kept
function relabelQuiz() {
  const q = qzLoop();
  qzLang = LANG;
  $('qzHint').textContent = QZ_VIEW[S.quiz.kind].hint();
  const view = QZ_VIEW[S.quiz.kind];
  if (view.diagram) $('qzDiag').innerHTML = view.diagram(q);
  if (view.taskInLanguage) {
    $('qzTask').innerHTML = taskTeX(q);
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([$('qzTask')]).catch(() => {});
  }
  QZ_VIEW[S.quiz.kind].labels(q).forEach((l, i) => {
    const el = qsAll(`label[for="qzIn${i}"]`)[0];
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
  if (QZ_VIEW[S.quiz.kind].textInputs) return checkBlocks();
  const q = qzLoop(),
    ans = quizAnswers(S.quiz.kind, q),
    labels = QZ_VIEW[S.quiz.kind].labels(q);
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
    labels = QZ_VIEW[S.quiz.kind].labels(q);
  qzShown = true;
  $('qzUse').disabled = false;
  $('qzOut').innerHTML =
    `<b>${T('Answer')}</b><br>` +
    quizAnswers(S.quiz.kind, q)
      .map((a, i) => `${labels[i]}${T(': ')}${answerText(a)}`)
      .join('<br>');
}
// The gain and phase under the mouse on the Bode plot of the margins
function readQuiz(cv: HTMLCanvasElement, e: MouseEvent) {
  const t = cv._tf;
  if (!t || !QZ_VIEW[S.quiz.kind].readout) return;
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
function buildQuiz() {
  $('qzKind').onchange = () => {
    const k = $('qzKind').value as QuizKind;
    chooseExercise('quiz', { kind: (QUIZ_KINDS as readonly string[]).includes(k) ? k : 'margins' });
    resetQuiz();
  };
  $('qzN').onchange = () => {
    chooseExercise('quiz', { n: parseFloat($('qzN').value) });
    resetQuiz();
  };
  $('qzNew').onclick = () => {
    chooseExercise('quiz', { n: 'random' });
    resetQuiz();
  };
  $('qzCheck').onclick = checkQuiz;
  $('qzShow').onclick = showQuizAnswer;
  $('qzStepsBtn').onclick = nextStep;
  $('qzUse').onclick = () => useQuizPlant(qzLoop());
  (['cvQz', 'cvQz2'] as const).forEach(id => {
    const cv = $(id);
    cv.onmousemove = e => readQuiz(cv, e);
    cv.onmouseleave = () => ($('qzRead').textContent = '');
  });
  resetQuiz();
}
buildQuiz();
on('cardShown', card => card === 'quiz' && drawQuiz());
// a scenario that was loaded may hold another exercise
on('computed', () => {
  if (qzOn !== `${S.quiz.kind}:${S.quiz.n}`) resetQuiz();
  else if (qzLang !== LANG) relabelQuiz();
});
