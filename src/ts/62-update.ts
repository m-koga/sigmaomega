// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Updating and redrawing ================= */
import { drawPanel, emit } from './05-hooks.ts';
import { S, lastSim, setResults } from './11-state.ts';
import { bodeRange, bodeResp, freqResp } from './15-frequency.ts';
import { simulate } from './16-simulation.ts';
import { computePZ } from './17-loop.ts';
import { resetLoopCache } from './23-loop-analysis.ts';
import { fitSweepParam, sweepRuns } from './28-sweep.ts';
import { PANELS, shownPanels } from './41-view.ts';
import { syncControls } from './54-settings-sync.ts';
import { scheduleFormulas } from './55-formulas.ts';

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
// Compute everything for the current settings and draw it
export function update() {
  // the swept parameter follows the plant and the controller
  fitSweepParam();
  syncControls();
  setResults({ sim: simulate() });
  // a range set by hand returns to the automatic one when the poles, zeros, dead time or simulation time change
  if (S.wr.on && !bodeRange()) S.wr.on = false;
  setResults({ fr: freqResp(), frB: bodeResp(), pz: computePZ() });
  resetLoopCache();
  // the panels and tabs of text (the poles, the Routh test, the steady-state errors, the design cards, the sweep
  // inputs, the tabs under the plots and the exercise cards) render themselves from the results
  emit('computed');
  setResults({ sweep: sweepRuns() });
  emit('sweepComputed');
  redraw();
  scheduleFormulas();
}
// Draw the panels that are shown from the last results (also when only the view changes: zoom, size, panels): each
// panel as its files registered it (onPanel, 05-hooks.ts); a panel of text is rendered by update() instead
export function redraw() {
  emit('redraw');
  if (!lastSim) return;
  for (const k of PANELS) if (shownPanels.has(k)) drawPanel(k);
}
