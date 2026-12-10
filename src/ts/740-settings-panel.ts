// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Settings panel: building its static parts (sliders and cards) ================= */
import { on } from './050-hooks.ts';
import { CTRL, DIST, INPUTS, SAT, TDOF, entriesOf } from './100-parameters.ts';
import { S } from './130-state.ts';
import { setSimTime } from './140-settings-changes.ts';
import { $ } from './400-dom.ts';
import { PLOT_VIEWS } from './412-plot-views.ts';
import { update } from './620-update.ts';
import { bindSliders, buildRef, slider } from './700-controls.ts';
import { buildExercise } from './720-exercise.ts';
import { buildComp, buildTune } from './730-design-controls.ts';
export function buildStatic() {
  $('ctrl-params').innerHTML = entriesOf(CTRL)
    .map(([k, d]) => slider(k, d))
    .join('');
  bindSliders(CTRL);
  buildTune();
  buildComp();
  buildExercise();
  buildRef();
  $('input-params').innerHTML = entriesOf(INPUTS)
    .map(([k, d]) => slider(k, d))
    .join('');
  bindSliders(INPUTS);
  $('tdof-params').innerHTML = entriesOf(TDOF)
    .map(([k, d]) => slider(k, d))
    .join('');
  bindSliders(TDOF);
  $('dist-params').innerHTML = entriesOf(DIST)
    .map(([k, d]) => slider(k, d))
    .join('');
  bindSliders(DIST);
  $('sat-params').innerHTML = entriesOf(SAT)
    .map(([k, d]) => slider(k, d))
    .join('');
  bindSliders(SAT);
  const ts = $('Tsim'),
    tn = $('TsimNum');
  const showT = () => {
    ts.value = String(Math.log10(S.Tsim));
    tn.value = String(+S.Tsim.toPrecision(4));
  };
  showT();
  const resetTimeViews = () => {
    ['cvY', 'cvU'].forEach(id => {
      if (PLOT_VIEWS[id]) delete PLOT_VIEWS[id].x;
    });
  };
  ts.oninput = () => {
    setSimTime(+Math.pow(10, parseFloat(ts.value)).toPrecision(3));
    tn.value = String(S.Tsim);
    resetTimeViews();
    update();
  };
  const commitT = () => {
    const v = parseFloat(tn.value);
    if (isFinite(v) && v > 0) {
      setSimTime(v);
    }
    showT();
    resetTimeViews();
    update();
  };
  tn.onchange = commitT;
  tn.onkeydown = e => {
    if (e.key === 'Enter') commitT();
  };
}
on('settingsReplaced', buildStatic);
on('settingsChanged', p => p.statics && buildStatic());
