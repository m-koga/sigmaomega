// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Comparing responses: the parameter sweep and the held responses ================= */
import { on } from './050-hooks.ts';
import { T } from './020-i18n.ts';
import { numStr } from './030-math.ts';
import { paramDef } from './100-parameters.ts';
import { PLANTS } from './110-kinds.ts';
import { S, clearHeld, heldResponses, holdResponse, results, setHeldLabel } from './130-state.ts';
import { setParam } from './140-settings-changes.ts';
import { setSweepOn, setSweepParam, setSweepText, sweepDefaultValues } from './280-sweep.ts';
import { $, fmtVal } from './400-dom.ts';
import { GHOST_COLORS } from './450-plot.ts';
import { settingsChanged, update } from './620-update.ts';

// A value of the sweep picked in its table: set, shown in its slider and box, and applied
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
on('settingsReplaced', ghostText);
