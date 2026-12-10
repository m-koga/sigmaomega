// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Design controls: specifications, tuning rule, compensator design, parameter sweep, loop gain and comparison ================= */
import { on } from './050-hooks.ts';
import { T } from './020-i18n.ts';
import { numStr } from './030-math.ts';
import { paramDef } from './100-parameters.ts';
import { CONTROLLERS, PLANTS, SPEC_KEYS } from './110-kinds.ts';
import { S, clearHeld, heldResponses, holdResponse, results, setHeldLabel } from './130-state.ts';
import {
  scaleLoopGain,
  selectController,
  selectPlant,
  setController,
  setParam,
  setSpec,
  setSwitch,
  setTune,
  showSpecs,
} from './140-settings-changes.ts';
import { resetLocus } from './230-loop-analysis.ts';
import { TUNE_METHODS, TUNE_TYPES, tuneGains, tuneLabel } from './240-tuning.ts';
import { COMP_METHODS, isCompMethod, setCompCrossover, setCompMethod, setCompValue } from './250-compensator.ts';
import type { CompDesign, CompMethod } from './250-compensator.ts';
import { setSweepOn, setSweepParam, setSweepText, sweepDefaultValues } from './280-sweep.ts';
import { $, byId, fmtVal } from './400-dom.ts';
import { GHOST_COLORS } from './450-plot.ts';
import { compShown, renderComp, renderSpecs, renderTune, specRows, tuneShown } from './600-design-cards.ts';
import { redraw, settingsChanged, update } from './620-update.ts';
import { buildCtrlCustom, showCtrlParam } from './710-controller-input.ts';
function buildSpecs() {
  specRows();
  SPEC_KEYS.forEach(k => {
    const cb = byId<HTMLInputElement>(`spec-${k}-on`),
      inp = byId<HTMLInputElement>(`spec-${k}`);
    cb.checked = S.spec[k].on;
    inp.value = String(S.spec[k].v);
    cb.onchange = () => {
      setSpec(k, { on: cb.checked });
      afterSpec();
    };
    inp.onchange = () => {
      const v = parseFloat(inp.value);
      setSpec(k, { v });
      inp.value = String(S.spec[k].v);
      afterSpec();
    };
    inp.onkeydown = e => {
      if (e.key === 'Enter') inp.blur();
    };
  });
  $('spec-show').checked = S.spec.show;
  $('spec-show').onchange = () => {
    showSpecs($('spec-show').checked);
    afterSpec();
  };
}
function afterSpec() {
  resetLocus();
  renderSpecs();
  redraw();
}
export function buildTune() {
  const opt = (v: string, l: string, cur: string) =>
    `<option value="${v}"${v === cur ? ' selected' : ''}>${l}</option>`;
  const inner = `<div class="tune-grid">
      <label for="tuneMethod">${T('Method')}</label><select id="tuneMethod">${TUNE_METHODS.map(m => opt(m, tuneLabel(m), S.tune.method)).join('')}</select>
      <label for="tuneType">${T('Controller type')}</label><select id="tuneType">${TUNE_TYPES.map(m => opt(m, T(m + ' control'), S.tune.type)).join('')}</select>
      <label for="tuneLam" id="tuneLamL"></label><input type="number" id="tuneLam" step="any" min="0" placeholder="${T('auto')}" value="${S.tune.lam ?? ''}">
    </div>
    <div class="poles" id="tuneOut"></div>
    <button class="chip" id="tuneApply">${T('Apply to the controller')}</button>
    <div class="hint">${T('The model is identified from the step or frequency response of P(s) alone, so the closed-loop response can differ from what the rule aims for. The derivative filter N keeps its current value.')}</div>`;
  $('ctrl-tune').innerHTML = inner;
  $('tuneMethod').onchange = () => {
    setTune({ method: $('tuneMethod').value });
    renderTune();
  };
  $('tuneType').onchange = () => {
    setTune({ type: $('tuneType').value });
    renderTune();
  };
  $('tuneLam').onchange = () => {
    setTune({ lam: parseFloat($('tuneLam').value) });
    $('tuneLam').value = String(S.tune.lam ?? '');
    renderTune();
  };
  $('tuneLam').onkeydown = e => {
    if (e.key === 'Enter') $('tuneLam').blur();
  };
  $('tuneApply').onclick = applyTune;
}
function applyTune() {
  const r = tuneShown();
  if (!r || r.err !== undefined) return;
  const g = tuneGains(r),
    type = S.tune.type;
  const p4 = (x: number) => +x.toPrecision(4);
  setController(type, {
    Kp: p4(g.Kp),
    ...(type !== 'P' && { Ki: p4(g.Ki) }),
    ...(type === 'PID' && { Kd: p4(g.Kd) }),
  });
  (['Kp', 'Ki', 'Kd'] as NumKey[]).forEach(showCtrlParam);
  settingsChanged({ controller: true });
}
// The card of the lead and lag compensator design: kind, target phase margin, gain Kc and allowance θ
export function buildComp() {
  const c = S.comp;
  byId('comp-card').innerHTML = `<div class="tune-grid">
      <label for="compMethod">${T('Compensator')}</label><select id="compMethod">${(
        Object.keys(COMP_METHODS) as CompMethod[]
      )
        .map(m => `<option value="${m}"${m === c.method ? ' selected' : ''}>${T(COMP_METHODS[m].label)}</option>`)
        .join('')}</select>
      <label for="compZeta" id="compZetaL">${T('Damping ratio ζ of the dominant poles')}</label><input type="number" id="compZeta" step="any" min="0.01" max="0.99" value="${c.zeta}">
      <label for="compWn" id="compWnL">${T('Natural frequency ωn of the dominant poles [rad/s]')}</label><input type="number" id="compWn" step="any" min="0" value="${c.wn}">
      <label for="compPm" id="compPmL">${T('Target phase margin PM* [°]')}</label><input type="number" id="compPm" step="any" min="1" value="${c.pm}">
      <label for="compKc" id="compKcL">${T('Gain K_c (for the steady-state error)').replace('K_c', 'K<sub>c</sub>')}</label><input type="number" id="compKc" step="any" min="0" value="${c.kc}">
      <label for="compTheta" id="compThetaL">${T('Allowance θ [°]')}</label><input type="number" id="compTheta" step="any" min="0" value="${c.theta}">
      <label for="compWc" id="compWcL">${T('New crossover ωc [rad/s]')}</label><input type="number" id="compWc" step="any" min="0" placeholder="${T('auto (phase crossover)')}" value="${c.wc ?? ''}">
    </div>
    <div class="poles" id="compOut"></div>
    <button class="chip" id="compApply">${T('Apply to the controller')}</button>
    <div class="hint" id="compHintF">${T('Designed from the frequency response of K_c P(s) by the classical steps. Lead: C(s) = K_c (T₁s + 1)/(αT₁s + 1); lag: C(s) = K_c (T₂s + 1)/(βT₂s + 1); lead-lag: the product of the two; all keep the DC gain K_c. θ makes up for what the steps leave out (the shift of the crossover for a lead, the phase lag of the lag at the new crossover).').replace(/K_c/g, 'K<sub>c</sub>')}</div>
    <div class="hint" id="compHintL">${T('Designed on the root locus: the lead C(s) = K (s − z)/(s − p) makes the closed loop have the poles s_d = −ζωn ± jωn√(1 − ζ²). ζ sets the overshoot and ζωn the settling time; the steps show their values.')}</div>`;
  // each kind shows the settings it uses (the new crossover only for the lead-lag; ζ and ωn for the root locus)
  const showWc = () => {
    const ask: readonly string[] = isCompMethod(c.method) ? COMP_METHODS[c.method].ask : [];
    (
      [
        ['zeta', 'compZeta'],
        ['wn', 'compWn'],
        ['pm', 'compPm'],
        ['kc', 'compKc'],
        ['theta', 'compTheta'],
        ['wc', 'compWc'],
      ] as const
    ).forEach(([k, id]) => {
      const on = ask.includes(k) ? '' : 'none';
      $(id).style.display = on;
      byId(id + 'L').style.display = on;
    });
    const locus = isCompMethod(c.method) && COMP_METHODS[c.method].locus;
    byId('compHintF').style.display = locus ? 'none' : '';
    byId('compHintL').style.display = locus ? '' : 'none';
  };
  showWc();
  byId<HTMLSelectElement>('compMethod').onchange = e => {
    setCompMethod((e.target as HTMLSelectElement).value);
    showWc();
    renderComp();
  };
  $('compWc').onchange = () => {
    const v = parseFloat($('compWc').value);
    setCompCrossover(v);
    $('compWc').value = String(c.wc ?? '');
    renderComp();
  };
  $('compWc').onkeydown = e => {
    if (e.key === 'Enter') $('compWc').blur();
  };
  (
    [
      ['compPm', 'pm'],
      ['compKc', 'kc'],
      ['compTheta', 'theta'],
      ['compZeta', 'zeta'],
      ['compWn', 'wn'],
    ] as const
  ).forEach(([id, k]) => {
    const inp = byId<HTMLInputElement>(id);
    inp.onchange = () => {
      const v = parseFloat(inp.value);
      setCompValue(k, v);
      inp.value = String(c[k]);
      renderComp();
    };
    inp.onkeydown = e => {
      if (e.key === 'Enter') inp.blur();
    };
  });
  byId('compApply').onclick = applyComp;
}
// Sets the designed compensator as the controller
function applyComp() {
  const d = compShown();
  if (!d || d.err !== undefined) return;
  const m = S.comp.method;
  if (!isCompMethod(m)) return;
  // the controller the design sets, with the parameters it gives (and its gain, when the design finds it)
  const params: Partial<Record<NumKey, number>> = { Kc: +(d.Kc ?? S.comp.kc).toPrecision(4) };
  for (const p of COMP_METHODS[m].params) params[p] = +(d[p as keyof CompDesign] as number).toPrecision(4);
  setController(COMP_METHODS[m].ctrl, params);
  (['Kc', 'T1', 'alpha', 'T2', 'beta'] as NumKey[]).forEach(showCtrlParam);
  settingsChanged({ controller: true });
}
function applySweepValue(v: number) {
  const p = S.sweep.p,
    d = paramDef(p);
  setParam(p, v);
  const el = $(`in-${p}`),
    nm = $(`v-${p}`);
  if (el) {
    el.value = String(v);
    nm.value = fmtVal(p, v, d);
  }
  settingsChanged({ formulas: PLANTS[S.plant].p.includes(p) });
}
export function buildSweep() {
  // a row of the table applies its value
  $('sw-table').onclick = e => {
    const tr = e.target instanceof Element ? e.target.closest<HTMLElement>('tbody tr') : null,
      r = tr ? results().sweep?.[Number(tr.dataset.i)] : undefined;
    if (r) applySweepValue(r.v);
  };
  $('sw-on').onchange = () => {
    setSweepOn($('sw-on').checked);
    update();
  };
  $('sw-p').onchange = () => {
    setSweepParam($('sw-p').value as NumKey);
    update();
  };
  $('sw-v').onchange = () => {
    setSweepText($('sw-v').value);
    $('sw-v').value = S.sweep.vals.map(x => numStr(x)).join(', ');
    update();
  };
  $('sw-v').onkeydown = e => {
    if (e.key === 'Enter') $('sw-v').blur();
  };
  $('sw-def').onclick = () => {
    sweepDefaultValues();
    update();
  };
}
// Multiply the controller gain by k
export function applyLoopGain(k: number) {
  scaleLoopGain(k);
  if (!CONTROLLERS[S.mode].gain.length) buildCtrlCustom();
  (['Kp', 'Ki', 'Kd', 'Kc'] as NumKey[]).forEach(p => {
    const el = $(`in-${p}`),
      nm = $(`v-${p}`);
    if (el) {
      el.value = String(S[p]);
      nm.value = fmtVal(p, S[p], paramDef(p));
    }
  });
  update();
}
/** A value of a parameter picked on its root locus: set, shown in its slider and box, and applied */
export function applyParamValue(p: NumKey, v: number) {
  setParam(p, +v.toPrecision(6));
  const el = byId<HTMLInputElement>(`in-${p}`),
    nm = byId<HTMLInputElement>(`v-${p}`);
  if (el) el.value = String(S[p]);
  if (nm) nm.value = fmtVal(p, S[p], paramDef(p));
  update();
}
$('plant').onchange = () => {
  selectPlant($('plant').value);
  settingsChanged({ plant: true });
};
$('mode').onchange = () => {
  selectController($('mode').value).forEach(showCtrlParam);
  settingsChanged({ controller: true });
};
(['dOnMeas', 'dOn', 'nOn', 'sat', 'aw', 'tdof'] as const).forEach(
  id =>
    ($(id).onchange = () => {
      setSwitch(id, $(id).checked);
      update();
    }),
);
$('hold').onclick = () => {
  const sim = results().sim;
  if (!sim) return;
  holdResponse({ T: sim.T.slice(), Y: sim.Y.slice(), U: sim.U.slice(), label: $('holdLabel').value.trim() });
  $('holdLabel').value = '';
  ghostText();
  update();
};
$('clearHold').onclick = () => {
  clearHeld();
  ghostText();
  update();
};
/** The number of held responses, and a field for the label of each (its color beside it) */
function ghostText() {
  const held = heldResponses(),
    n = held.length;
  $('ghostInfo').textContent = n
    ? T('Holding {n} (gray lines)', { n })
    : T('Held responses are overlaid as gray lines in y(t) and u(t) (up to 4).');
  const list = $('heldList');
  list.replaceChildren(
    ...held.map((g, i) => {
      const row = document.createElement('label'),
        sw = document.createElement('span'),
        inp = document.createElement('input');
      row.className = 'held-row';
      sw.className = 'held-sw';
      sw.style.background = GHOST_COLORS[i];
      inp.type = 'text';
      inp.value = g.label;
      inp.placeholder = T('Held {n}', { n: i + 1 });
      inp.setAttribute('aria-label', T('Label of held response {n}', { n: i + 1 }));
      inp.onchange = () => {
        setHeldLabel(i, inp.value);
        update();
      };
      row.append(sw, inp);
      return row;
    }),
  );
  $('holdLabel').placeholder = T('Held {n}', { n: Math.min(n + 1, 4) });
}
on('settingsReplaced', () => {
  buildSpecs();
  ghostText();
});
