// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Design tasks card: the task, setting it up, grading the student's controller, an example design ================= */
import { LANG, T } from './02-i18n.ts';
import { numStr } from './03-math.ts';
import { SPECS } from './10-definitions.ts';
import { S, lastFr, lastPZ, lastSim } from './11-state.ts';
import { evalSpecs } from './27-specs.ts';
import { DESIGN_KINDS, DESIGN_SPECS, designTask, samePlant, taskSpecs } from './34-design-task.ts';
import type { DesignKind, DesignTask } from './34-design-task.ts';
import { $ } from './40-dom.ts';
import { layout } from './41-view.ts';
import { renderTeX } from './55-formulas.ts';
import { AFTER_UPDATE, update } from './62-update.ts';
import { buildPlant, setPrevPlant } from './70-controls.ts';
import { buildCtrlCustom } from './71-controller-input.ts';
import { buildSpecs } from './73-design-controls.ts';
import { buildStatic } from './74-settings-panel.ts';
import { CARD_SHOWN } from './79-layout.ts';

// the task the card shows (kind:number) and the language of its texts
let dtOn = '',
  dtLang = '';
const dtTask = (): DesignTask | null => designTask(S.task.kind, S.task.n);
const DT_HINT: Record<DesignKind, string> = {
  time: 'Design a controller for the plant below so that its unit step response meets the specifications. Press "Set up the task" (it sets the plant, a unit step reference, the simulation time and the specifications), tune the controller in System setup › Controller C(s), then press "Grade". Any controller may be used.',
  margins:
    'Design a controller for the plant below with the stability margins and the settling time below. Press "Set up the task" (it sets the plant, a unit step reference, the simulation time and the specifications), tune the controller in System setup › Controller C(s), then press "Grade". Any controller may be used.',
};
// the unit after a number (none, ° without a space, or with a space) and a limit with its unit: "≤ 10 %"
const unitText = (k: SpecKey) => (!SPECS[k].unit ? '' : SPECS[k].unit === '°' ? '°' : ' ' + SPECS[k].unit);
const limitText = (k: SpecKey, v: number) => `${T(SPECS[k].label)} ${numStr(v)}${unitText(k)}`;
// The plant and the specifications of the task
function taskHTML(t: DesignTask | null): string {
  if (!t) return `<span class="err">${T('No task with this number: choose another.')}</span>`;
  return (
    `\\[P(s)=${t.tex}\\]<ul class="dt-specs">` +
    DESIGN_SPECS[S.task.kind]
      .filter(k => t.specs[k] !== undefined)
      .map(k => `<li>${limitText(k, t.specs[k]!)}</li>`)
      .join('') +
    '</ul>'
  );
}
/** A new or another task: its texts; the result cleared. The task (which simulates its reference design) is made
 *  only while the card is shown */
export function resetTask() {
  $('dtKind').value = S.task.kind;
  document.querySelectorAll<HTMLElement>('#dtTitle [data-k]').forEach(e => (e.hidden = e.dataset.k !== S.task.kind));
  $('dtN').value = String(S.task.n);
  if (layout.scard !== 'task') {
    dtOn = '';
    return;
  }
  const t = dtTask();
  dtOn = `${S.task.kind}:${S.task.n}`;
  dtLang = LANG;
  $('dtHint').textContent = T(DT_HINT[S.task.kind]);
  $('dtTask').innerHTML = taskHTML(t);
  $('dtOut').innerHTML = '';
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([$('dtTask')]).catch(() => {});
}
// "Set up the task": the plant, a unit step reference without disturbance, noise or saturation, the specifications
// (shown on the plots), and the controller of the kind from K_P = 1
function setUpTask() {
  const t = dtTask();
  if (!t) return;
  S.plant = 'custom';
  S.cNum = t.num;
  S.cDen = t.den;
  S.cNumStr = '[' + t.num.map(v => numStr(v)).join(' ') + ']';
  S.cDenStr = '[' + t.den.map(v => numStr(v)).join(' ') + ']';
  S.cUnstable = false;
  S.L_custom = t.L;
  S.L = t.L;
  S.Tsim = t.Tsim;
  S.refType = 'step';
  S.R = 1;
  S.rT0 = 0;
  S.tdof = false;
  S.sat = false;
  S.dOn = false;
  S.noise = 0;
  S.spec = { ...taskSpecs(t), show: true };
  S.mode = t.ref.mode;
  S.Kp = 1;
  S.Ki = 0;
  S.Kd = 0;
  setPrevPlant('custom');
  buildPlant();
  buildCtrlCustom();
  buildSpecs();
  buildStatic();
  $('mode').value = S.mode;
  renderTeX();
  update();
  $('dtOut').innerHTML = T('The task is set up: tune the controller, then press "Grade".');
}
// "Grade": the plant and the reference of the task, a stable closed loop, then each specification of the task
function gradeTask() {
  const t = dtTask();
  if (!t) return;
  if (!samePlant(t) || S.Tsim !== t.Tsim || S.refType !== 'step' || S.sat || S.dOn || S.noise) {
    $('dtOut').innerHTML = `<span class="err">${T(
      'The plant, the reference or the simulation time is not that of the task: press "Set up the task" first (the controller may then be changed freely).',
    )}</span>`;
    return;
  }
  const stable = !!lastPZ && lastPZ.cl.every(z => z[0] < 0),
    ev = evalSpecs(lastSim, lastFr, lastPZ, { ...S, spec: taskSpecs(t) }),
    keys = DESIGN_SPECS[S.task.kind].filter(k => t.specs[k] !== undefined),
    rows = keys.map(k => {
      const e = ev[k],
        ok = stable && e.ok === true,
        v = e.value === null ? (e.none ? T(e.none) : '—') : `${numStr(e.value)}${unitText(k)}`;
      return { ok, html: `${ok ? '✓' : '✗'} ${limitText(k, t.specs[k]!)}${T(': ')}${v}` };
    }),
    n = rows.filter(r => r.ok).length;
  $('dtOut').innerHTML =
    (stable ? '' : `<span class="err">${T('The closed loop is unstable.')}</span><br>`) +
    rows.map(r => r.html).join('<br>') +
    `<br><b>${n === rows.length ? T('Passed: every specification is met.') : T('{n} of {m} specifications met.', { n, m: rows.length })}</b>`;
}
// "Show an example design": the task set up with the controller of the reference design (IMC rule)
function exampleTask() {
  const t = dtTask();
  if (!t) return;
  setUpTask();
  S.mode = t.ref.mode;
  S.Kp = t.ref.Kp;
  S.Ki = t.ref.Ki;
  S.Kd = t.ref.Kd;
  S.N = 10;
  buildStatic();
  $('mode').value = S.mode;
  renderTeX();
  update();
  $('dtOut').innerHTML = T('An example that meets the task ({mode}, IMC rule): K_P = {kp}, K_I = {ki}, K_D = {kd}.', {
    mode: t.ref.mode,
    kp: numStr(t.ref.Kp),
    ki: numStr(t.ref.Ki),
    kd: numStr(t.ref.Kd),
  });
}
export function buildTask() {
  $('dtKind').onchange = () => {
    const k = $('dtKind').value as DesignKind;
    S.task.kind = (DESIGN_KINDS as readonly string[]).includes(k) ? k : 'time';
    resetTask();
  };
  $('dtN').onchange = () => {
    const v = Math.floor(parseFloat($('dtN').value));
    if (isFinite(v) && v >= 1) S.task.n = v;
    resetTask();
  };
  $('dtNew').onclick = () => {
    S.task.n = 1 + Math.floor(Math.random() * 9999);
    resetTask();
  };
  $('dtStart').onclick = setUpTask;
  $('dtGrade').onclick = gradeTask;
  $('dtExample').onclick = exampleTask;
  resetTask();
}
buildTask();
// a scenario that was loaded may hold another task; another language (the texts in it, the result cleared)
AFTER_UPDATE.push(() => {
  if (layout.scard === 'task' && (dtOn !== `${S.task.kind}:${S.task.n}` || dtLang !== LANG)) resetTask();
});
CARD_SHOWN.task = () => {
  if (dtOn !== `${S.task.kind}:${S.task.n}` || dtLang !== LANG) resetTask();
};
