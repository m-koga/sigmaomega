// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Updating and redrawing ================= */
import { drawPanel, emit } from './05-hooks.ts';
import type { SettingsParts } from './05-hooks.ts';
import { results, setResults } from './11-state.ts';
import { bodeResp, fitBodeRange, freqResp } from './15-frequency.ts';
import { simulate } from './16-simulation.ts';
import { computePZ } from './17-loop.ts';
import { resetLoopCache } from './23-loop-analysis.ts';
import { fitSweepParam, sweepRuns } from './28-sweep.ts';
import { PANELS } from './41-view.ts';
import { shownPanels } from './42-layout.ts';
import { syncControls } from './54-settings-sync.ts';
import { renderTeX, scheduleFormulas } from './55-formulas.ts';

export let rt: Timer | undefined;
window.addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(redraw, 80);
});
let rafId = 0;
export function scheduleRedraw() {
  if (!rafId)
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      redraw();
    });
}
/** After a change of the settings: the parts of the settings panel that show them are built again (the files that
 *  build them listen to the hook settingsChanged; all: settingsReplaced), the formulas are written again when the
 *  plant, the controller or the formulas changed, then everything is computed and drawn. The one call that a change
 *  needs, so that no part is forgotten */
export function settingsChanged(parts: SettingsParts = {}) {
  if (parts.all) emit('settingsReplaced');
  else emit('settingsChanged', parts);
  if (parts.all || parts.plant || parts.controller || parts.formulas) renderTeX();
  update();
}
// Compute everything for the current settings and draw it
export function update() {
  // the swept parameter follows the plant and the controller, and a range of the Bode plot set by hand their poles
  // and zeros
  fitSweepParam();
  fitBodeRange();
  syncControls();
  setResults({ sim: simulate() });
  setResults({ fr: freqResp(), frB: bodeResp(), pz: computePZ() });
  resetLoopCache();
  // the panels and tabs of text (the poles, the Routh test, the steady-state errors, the design cards, the sweep
  // inputs, the tabs under the plots and the exercise cards) render themselves from the results
  emit('computed', results());
  setResults({ sweep: sweepRuns() });
  emit('sweepComputed', results());
  redraw();
  scheduleFormulas();
}
// Draw the panels that are shown from the last results (also when only the view changes: zoom, size, panels): each
// panel as its files registered it (onPanel, 05-hooks.ts); a panel of text is rendered by update() instead
export function redraw() {
  emit('redraw');
  const r = results();
  if (!r.sim) return;
  for (const k of PANELS) if (shownPanels.has(k)) drawPanel(k, r);
}
