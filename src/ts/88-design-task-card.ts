// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Design tasks card: the task, setting it up, grading the student's controller, an example design ================= */
import { emit, on } from './05-hooks.ts';
import { LANG, T } from './02-i18n.ts';
import { numStr } from './03-math.ts';
import { PLANTS, SPECS, paramDef } from './10-definitions.ts';
import { distMetrics } from './15-frequency.ts';
import { S, lastFr, lastPZ, lastSim } from './11-state.ts';
import { errorConstants } from './22-steady-state-error.ts';
import { evalSpecs } from './27-specs.ts';
import { DESIGN_KINDS, DESIGN_SPECS, designTask, taskConditions, taskSpecs } from './34-design-task.ts';
import type { DesignKind, DesignTask } from './34-design-task.ts';
import { $ } from './40-dom.ts';
import { layout } from './41-view.ts';
import { renderTeX } from './55-formulas.ts';
import { update } from './62-update.ts';
import { setPrevPlant } from './70-controls.ts';
import { buildStatic } from './74-settings-panel.ts';

// the task the card shows (kind:number) and the language of its texts
let dtOn = '',
  dtLang = '';
const dtTask = (): DesignTask | null => designTask(S.task.kind, S.task.n);
const DT_HINT: Record<DesignKind, string> = {
  time: 'Design a controller for the plant below so that its unit step response meets the specifications. Press "Set up the task" (it sets the plant, a unit step reference, the simulation time and the specifications), tune the controller in System setup › Controller C(s), then press "Grade". Any controller may be used.',
  margins:
    'Design a controller for the plant below with the stability margins and the settling time below. Press "Set up the task" (it sets the plant, a unit step reference, the simulation time and the specifications), tune the controller in System setup › Controller C(s), then press "Grade". Any controller may be used.',
  dist: 'Design a controller for the plant below that rejects a step disturbance d at the plant input (it comes at t_d, after the response to the reference has settled): the largest deviation of y and the time to come back within 2 % must meet the limits, with the phase margin below. Press "Set up the task" (it also sets the disturbance), tune the controller, then press "Grade". Any controller may be used.',
  unstable:
    'The physical model below is unstable: without control it falls or drops. Design a controller that stabilizes it and meets the specifications of the step response and the phase margin (a PID controller; the derivative is needed). The zeros of the PID make the step response overshoot: lower the overshoot with the set-point weights b and c of the 2-DOF PID. Press "Set up the task" (it sets the model with these parameters and the 2-DOF PID with b = c = 1), tune the controller, then press "Grade".',
  tdof: 'A PID tuned for the step disturbance at the plant input rejects it quickly but overshoots the reference. Keep the feedback (the deviation and the recovery after the disturbance) and lower the overshoot with the set-point weights b and c of the 2-DOF PID. Press "Set up the task" (it sets the disturbance and turns on the 2-DOF PID with b = c = 1), tune, then press "Grade".',
  sat: 'The input of the plant below is limited to |u| ≤ umax. A PI controller winds up while the input is saturated, and the response overshoots and settles slowly. Meet the specifications with the anti-windup (Reference, disturbance & noise) or by tuning. Press "Set up the task" (it sets the saturation, without the anti-windup), then press "Grade".',
  comp: 'Design a compensator for the plant below: the velocity error constant Kv (the steady-state error to a unit ramp is 1/Kv) and the phase margin must meet the specifications. Choose the gain for Kv first, then add phase with a lead (or lower the gain at high frequencies with a lag). Press "Set up the task", design the controller (Analysis & design › Lead and lag compensator design helps), then press "Grade". Any controller may be used.',
};
// the unit after a number (none, ° without a space, or with a space) and a limit with its unit: "≤ 10 %"
const unitText = (k: SpecKey) => (!SPECS[k].unit ? '' : SPECS[k].unit === '°' ? '°' : ' ' + SPECS[k].unit);
const limitText = (k: SpecKey, v: number) => `${T(SPECS[k].label)} ${numStr(v)}${unitText(k)}`;
const kvText = (kv: number) =>
  T('Velocity error constant Kv ≥ {kv} (steady-state error to a unit ramp ≤ {e})', {
    kv: numStr(kv),
    e: numStr(1 / kv),
  });
// the limits of the deviation and of the recovery after the disturbance
const devText = (v: number) => `${T('Max deviation by the disturbance')} ≤ ${numStr(v)}`,
  recText = (v: number) => `${T('Recovery time after the disturbance')} ≤ ${numStr(v)} s`;
// the conditions of the task besides the plant: the disturbance and the saturation
function setupHTML(t: DesignTask): string {
  const u = t.setup ?? {},
    out: string[] = [];
  if (u.dOn)
    out.push(`${T('Disturbance d')} = ${numStr(u.d ?? 0)}, ${T('Disturbance time t_d [s]')} = ${numStr(u.td ?? 0)}`);
  if (u.sat) out.push(`|u| ≤ ${numStr(u.umax ?? 0)}`);
  return out.length ? `<p class="hint">${out.join('<br>')}</p>` : '';
}
// The physical model of a task with the values of its parameters
function physHTML(t: DesignTask): string {
  if (!t.phys) return '';
  const items = Object.entries(t.phys.params).map(
    ([k, v]) => `<li>${T(paramDef(k as NumKey).label)} = ${numStr(v)}</li>`,
  );
  return `<p>${T(PLANTS[t.phys.model].name)}</p><ul class="dt-specs">${items.join('')}</ul>`;
}
// The plant and the specifications of the task
function taskHTML(t: DesignTask | null): string {
  if (!t) return `<span class="err">${T('No task with this number: choose another.')}</span>`;
  return (
    physHTML(t) +
    `\\[P(s)=${t.tex}\\]` +
    setupHTML(t) +
    '<ul class="dt-specs">' +
    DESIGN_SPECS[S.task.kind]
      .filter(k => t.specs[k] !== undefined)
      .map(k => `<li>${limitText(k, t.specs[k]!)}</li>`)
      .join('') +
    (t.kv === undefined ? '' : `<li>${kvText(t.kv)}</li>`) +
    (t.dist ? `<li>${devText(t.dist.dev)}</li><li>${recText(t.dist.rec)}</li>` : '') +
    '</ul>'
  );
}
/** A new or another task: its texts; the result cleared. The task (which simulates its reference design) is made
 *  only while the card is shown */
function resetTask() {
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
  if (t.phys) {
    S.plant = t.phys.model;
    Object.assign(S, t.phys.params);
    S.L = 0;
  } else {
    S.plant = 'custom';
    S.cNum = t.num;
    S.cDen = t.den;
    S.cNumStr = '[' + t.num.map(v => numStr(v)).join(' ') + ']';
    S.cDenStr = '[' + t.den.map(v => numStr(v)).join(' ') + ']';
    S.cUnstable = false;
    S.L_custom = t.L;
    S.L = t.L;
  }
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
  // a compensator starts as a gain of 1 (a lead with α = 1)
  S.Kc = 1;
  S.T1 = 1;
  S.alpha = 1;
  // the disturbance, the saturation and the 2-DOF weights of the task
  Object.assign(S, t.setup ?? {});
  setPrevPlant(S.plant);
  emit('settingsReplaced');
  $('mode').value = S.mode;
  renderTeX();
  update();
  $('dtOut').innerHTML = T('The task is set up: tune the controller, then press "Grade".');
}
// "Grade": the plant and the reference of the task, a stable closed loop, then each specification of the task
function gradeTask() {
  const t = dtTask();
  if (!t) return;
  if (!taskConditions(t)) {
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
    kv = errorConstants(S).Kv;
  if (t.kv !== undefined)
    rows.push({
      ok: stable && kv >= t.kv - 1e-9,
      html: `${stable && kv >= t.kv - 1e-9 ? '✓' : '✗'} ${kvText(t.kv)}${T(': ')}${isFinite(kv) ? numStr(kv) : '∞'}`,
    });
  const dm = t.dist && lastSim && !lastSim.diverged ? distMetrics(lastSim, S) : null;
  if (t.dist) {
    const okDev = stable && !!dm && dm.dev <= t.dist.dev,
      okRec = stable && !!dm && dm.rec !== null && dm.rec <= t.dist.rec;
    rows.push(
      { ok: okDev, html: `${okDev ? '✓' : '✗'} ${devText(t.dist.dev)}${T(': ')}${dm ? numStr(dm.dev) : '—'}` },
      {
        ok: okRec,
        html: `${okRec ? '✓' : '✗'} ${recText(t.dist.rec)}${T(': ')}${dm && dm.rec !== null ? numStr(dm.rec) + ' s' : '—'}`,
      },
    );
  }
  const n = rows.filter(r => r.ok).length;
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
  S.N = t.ref.N ?? 10;
  if (t.ref.mode === 'lead') Object.assign(S, { Kc: t.ref.Kc, T1: t.ref.T1, alpha: t.ref.alpha });
  if (t.ref.bw !== undefined) Object.assign(S, { tdof: true, bw: t.ref.bw, cw: t.ref.cw ?? 1 });
  if (t.ref.aw !== undefined) S.aw = t.ref.aw;
  buildStatic();
  $('mode').value = S.mode;
  renderTeX();
  update();
  if (t.ref.mode === 'lead') {
    $('dtOut').innerHTML = T('An example that meets the task (lead compensator): Kc = {kc}, T1 = {t1}, α = {a}.', {
      kc: numStr(t.ref.Kc ?? 0),
      t1: numStr(t.ref.T1 ?? 0),
      a: numStr(t.ref.alpha ?? 0),
    });
    return;
  }
  if (S.task.kind !== 'time' && S.task.kind !== 'margins') {
    const r = t.ref,
      parts = [`${r.mode}: K_P = ${numStr(r.Kp)}`, `K_I = ${numStr(r.Ki)}`];
    if (r.mode === 'PID') parts.push(`K_D = ${numStr(r.Kd)}`, `N = ${numStr(r.N ?? 10)}`);
    if (r.bw !== undefined) parts.push(`b = ${numStr(r.bw)}`, `c = ${numStr(r.cw ?? 1)}`);
    if (r.aw) parts.push(T('Anti-windup (conditional integration)'));
    $('dtOut').innerHTML = T('An example that meets the task: {c}.', { c: parts.join(', ') });
    return;
  }
  $('dtOut').innerHTML = T('An example that meets the task ({mode}, IMC rule): K_P = {kp}, K_I = {ki}, K_D = {kd}.', {
    mode: t.ref.mode,
    kp: numStr(t.ref.Kp),
    ki: numStr(t.ref.Ki),
    kd: numStr(t.ref.Kd),
  });
}
function buildTask() {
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
on('computed', () => {
  if (layout.scard === 'task' && (dtOn !== `${S.task.kind}:${S.task.n}` || dtLang !== LANG)) resetTask();
});
on('cardShown', card => {
  if (card === 'task' && (dtOn !== `${S.task.kind}:${S.task.n}` || dtLang !== LANG)) resetTask();
});
