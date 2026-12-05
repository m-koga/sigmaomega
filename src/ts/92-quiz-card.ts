// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises card: the task, the inputs, checking, the steps and the answer (its plots: 87) ================= */
import { on } from './05-hooks.ts';
import { LANG, T } from './02-i18n.ts';
import { numStr, polyTeX } from './03-math.ts';
import { parsePoly } from './04-parser.ts';
import { PHYSICAL_PLANTS } from './09-physical-models.ts';
import { paramDef } from './10-definitions.ts';
import { S } from './11-state.ts';
import {
  chooseExercise,
  setController,
  setPlant,
  setPlantTF,
  setSimTime,
  stepReference,
} from './12-settings-changes.ts';
import { polyText, sameRational } from './06-rational.ts';
import { QUIZ_KINDS, quizAnswers, quizBode, quizLoop, quizOk } from './32-quiz.ts';
import type { QuizAnswer, QuizKind, QuizLoop } from './32-quiz.ts';
import { quizSteps } from './33-quiz-steps.ts';
import { $, byId } from './40-dom.ts';
import { setViewOn } from './41-view.ts';
import { renderTeX } from './55-formulas.ts';
import { update } from './62-update.ts';
import { blockQuizSVG } from './66-block-svg.ts';
import { buildPlant, buildRef } from './70-controls.ts';
import { buildStatic } from './74-settings-panel.ts';
import { buildCtrlCustom } from './71-controller-input.ts';
import { drawQuiz } from './87-quiz-plots.ts';
import { sineOnPlant } from './89-sine-input.ts';

// whether the answer is shown (the plant can then be used), and the exercise the card shows (kind:number)
let qzShown = false,
  qzStepN = 0, // the number of solution steps shown
  qzOn = '',
  qzLang = '';
const qzLoop = (): QuizLoop => quizLoop(S.quiz.kind, S.quiz.n);
const QZ_SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** How the card shows an exercise of one kind (what it computes is in QUIZ_DEFS, its plots in QUIZ_PLOTS) */
interface QuizView {
  /** what to do, under the title */
  hint: () => string;
  /** the label of each input (the Routh table: one per row of the first column) */
  labels: (q: QuizLoop) => string[];
  /** the task above the inputs (HTML with TeX); none: the transfer function of the exercise */
  task?: (q: QuizLoop) => string;
  /** the task has words in the language of the page (written again when it changes) */
  taskInLanguage?: boolean;
  /** a figure under the task (SVG), drawn again when the language changes */
  diagram?: (q: QuizLoop) => string;
  /** the entries are polynomials typed as text (not numbers), checked by check */
  textInputs?: boolean;
  /** its own "Check" instead of each entry against its answer */
  check?: () => void;
  /** no plant to use: "Use this plant" hidden */
  noPlant?: boolean;
  /** the Bode plot of the card reads the gain and the phase under the pointer */
  readout?: boolean;
}
/** The view of each kind: its texts, task, figure and checks (each kind of QUIZ_DEFS has one) */
const QZ_VIEW: Record<QuizKind, QuizView> = {
  margins: {
    task: () => '',
    readout: true,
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
    task: routhTask,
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
    task: q => `\\[T(s)=\\dfrac{${numStr((q.wn ?? 1) ** 2, true)}}{${polyTeX([1, q.den[1], (q.wn ?? 1) ** 2])}}\\]`,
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
    task: () => '',
    hint: () =>
      T(
        'The upper plot shows the poles of a second-order system ωn²/(s² + 2ζωn s + ωn²). Which of the four unit step responses below is its response? Enter its number.',
      ),
    labels: () => [T('Number of the matching step response')],
  },
  physical: {
    task: physTaskHTML,
    taskInLanguage: true,
    hint: () =>
      T(
        'Find the transfer function P(s) = Y(s)/U(s) of the physical model below from its equations (Laplace transform with zero initial values), put in the values of its parameters, and enter the quantities asked. Right within 2 %.',
      ),
    labels: q =>
      q.phys?.model === 'tanks'
        ? [T('DC gain K = P(0)'), T('Time constant T1 = A1R1 [s]'), T('Time constant T2 = A2R2 [s]')]
        : q.phys?.model === 'motorW'
          ? [
              T('a₂ of P(s) = Km/(a₂s² + a₁s + a₀)'),
              T('a₁ of P(s) = Km/(a₂s² + a₁s + a₀)'),
              T('a₀ of P(s) = Km/(a₂s² + a₁s + a₀)'),
              T('DC gain K = P(0)'),
            ]
          : [T('DC gain K = P(0)'), T('Natural frequency ωn [rad/s]'), T('Damping ratio ζ')],
  },
  asym: {
    hint: () =>
      T(
        'Draw the straight-line approximation (asymptotes) of the gain of the Bode plot of L(s) below: enter the slope of its lowest-frequency part, the gain of that part at ω = 1 rad/s, the break frequencies (separated by commas) and the slope of its highest-frequency part. Right within 0.5 dB and 2 %.',
      ),
    labels: () => [
      T('Slope at low frequencies [dB/dec]'),
      T('Gain of the low-frequency asymptote at ω = 1 rad/s [dB]'),
      T('Break frequencies [rad/s]'),
      T('Slope at high frequencies [dB/dec]'),
    ],
  },
  sine: {
    task: q => `\\[${q.tex}\\]\\[u(t)=${numStr(q.sine!.A)}\\sin ${numStr(q.sine!.w)}t\\]`,
    hint: () =>
      T(
        'The input u(t) below is applied to the stable system G(s). In the steady state the output is a sine of the same frequency: find the amplitude ratio |G(jω)|, the amplitude of the output and its phase shift ∠G(jω) (negative when the output lags). Right within 2 % (2° for the phase).',
      ),
    labels: () => [T('Amplitude ratio |G(jω)|'), T('Amplitude of the output'), T('Phase shift ∠G(jω) [°]')],
  },
  rlgain: {
    task: q => `\\[${q.tex}\\]\\[\\zeta=${numStr(q.zeta!)}\\]`,
    hint: () =>
      T(
        'The root locus of L(s) below with unity feedback is drawn with the line of the damping ratio ζ given. Find the closed-loop pole on that line, s = σ + jωd (σ < 0, ωd > 0; the angle condition ∠L(s) = −180°), and the gain K that puts it there (the magnitude condition |L(s)| = 1). Right within 3 %.',
      ),
    labels: () => [T('Real part σ of the pole'), T('Imaginary part ωd of the pole'), T('Gain K')],
  },
  pfrac: {
    task: q => `\\[${q.tex}\\]\\[y(t)=A_0+A_1e^{-${q.pf![0] === 1 ? '' : q.pf![0]}t}+A_2e^{-${q.pf![1]}t}\\]`,
    hint: () =>
      T(
        'Find the unit step response of G(s) below by partial fractions of Y(s) = G(s)/s: y(t) = A0 + A1 e^(−at) + A2 e^(−bt) with the poles −a and −b of G(s). Enter A0 (the final value y(∞) = G(0)), A1, A2 and the value y(1) at t = 1 s. Right within 2 %.',
      ),
    labels: () => [T('A0 = y(∞)'), T('A1 (coefficient of e^(−at))'), T('A2 (coefficient of e^(−bt))'), T('y(1)')],
  },
  blocks: {
    task: blocksTask,
    diagram: q => blockQuizSVG(q.tpl ?? 0),
    textInputs: true,
    check: checkBlocks,
    noPlant: true,
    hint: () =>
      T(
        'Reduce the block diagram below to a single block: find the transfer function Y(s)/R(s) from r to y with the rules for series, parallel and feedback connections. Enter its numerator and denominator as polynomials in s, such as (s+1)(s+2)+3 or [1 3 5]. Any equivalent form is right.',
      ),
    labels: () => [T('Numerator of Y(s)/R(s)'), T('Denominator of Y(s)/R(s)')],
  },
};
/** The names of the answers of an exercise, as on its card (in the language of the page) */
export const quizLabels = (kind: QuizKind, q: QuizLoop): string[] => QZ_VIEW[kind].labels(q);
// A transfer function in TeX: N(s)/D(s), or N(s) when D is a constant 1
function qzRatTeX(num: Poly, den: Poly): string {
  return den.length === 1 && den[0] === 1 ? polyTeX(num) : `\\dfrac{${polyTeX(num)}}{${polyTeX(den)}}`;
}
// The physical model of the exercise: its figure, what it is, and the values of its parameters
function physTaskHTML(q: QuizLoop): string {
  const { model, params } = q.phys!,
    pl = PHYSICAL_PLANTS[model];
  return (
    `<figure class="plant-fig">${pl.figure ?? ''}</figure><div class="hint">${pl.model ? T(pl.model) : ''}</div><ul class="qz-params">` +
    (Object.keys(params) as NumKey[]).map(k => `<li>${T(paramDef(k).label)} = ${numStr(params[k]!)}</li>`).join('') +
    '</ul>'
  );
}
// The task of the Routh table: the characteristic equation for the given K
function routhTask(q: QuizLoop): string {
  const chr = q.den.map((v, i) => (i === q.den.length - 1 ? v + (q.k0 ?? 0) : v));
  return `\\[1+\\dfrac{K}{D(s)}=0\\]\\[D(s)=${q.tex}\\]\\[K=${numStr(q.k0 ?? 0, true)}:\\quad ${polyTeX(chr)}=0\\]`;
}
// The task of the block diagram reduction: the blocks side by side, wrapped in a narrow card
function blocksTask(q: QuizLoop): string {
  return `<div class="qz-blocks">${(q.blocks ?? [])
    .map(b => `<span>\\(\\displaystyle ${b.name[0]}_${b.name.slice(1)}(s)=${qzRatTeX(b.num, b.den)}\\)</span>`)
    .join('')}</div>`;
}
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
  document.querySelectorAll<HTMLElement>('#qzTitle [data-k]').forEach(e => (e.hidden = e.dataset.k !== S.quiz.kind));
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
  const own = QZ_VIEW[S.quiz.kind].check;
  if (own) return own();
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
// "Use this plant": the loop of the exercise as the plant, with P control (K_P = 1, or the K of the Routh table)
function useQuizPlant() {
  const q = qzLoop();
  if (q.phys) {
    setPlant(q.phys.model, q.phys.params);
    setController('P', { Kp: 1 });
    buildPlant();
    $('mode').value = 'P';
    renderTeX();
    update();
    return;
  }
  setPlantTF(q.num, q.den, 0);
  setController('P', { Kp: q.k0 ?? 1 }); // the K of the Routh table or of the point on the root locus
  buildPlant();
  buildCtrlCustom();
  $('mode').value = 'P';
  renderTeX();
  update();
  // the sine of the exercise: the reference A sin ωt into the plant alone, as the exercise asks
  if (q.sine) sineOnPlant(q.sine.w, q.sine.A);
  if (q.pf) stepOnPlant(q.pf[0]);
}
// The partial fractions: the unit step response of G(s) itself (the plant alone, chosen in the block diagram panel)
// over about 6 time constants of its slowest pole a (10, 20 or 50 s at most), drawn dashed in the time response
function stepOnPlant(a: number) {
  setViewOn('diagPlant', true);
  stepReference();
  setSimTime([2, 5, 10, 20, 50].find(x => x >= 6 / a) ?? 50);
  buildRef();
  buildStatic();
  update();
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
  $('qzUse').onclick = useQuizPlant;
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
