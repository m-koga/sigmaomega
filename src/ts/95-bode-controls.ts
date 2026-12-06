// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Bode plot: its curve buttons (redraw, the description of the hovered one) and the frequency range set by hand ================= */
import { results } from './13-state.ts';
import { autoBodeRange, setBodeRange } from './15-frequency.ts';
import { $, must } from './40-dom.ts';
import { PLOT_VIEWS } from './41-view.ts';
import { shownPanels } from './42-layout.ts';
import { bodeDescDefault, drawBode } from './47-bode-plot.ts';
import { update } from './62-update.ts';

// The curve buttons redraw the plot; the description line of the buttons shows the hovered or focused one, otherwise
// the curves that are shown
(() => {
  (['bodeL', 'bodeP', 'bodeC', 'bodeS', 'bodeT', 'bodeD', 'bodeR', 'bodeA', 'bodeAc'] as const).forEach(
    id =>
      ($(id).onchange = () => {
        if (shownPanels.has('bode') && results().fr) drawBode(results());
      }),
  );
  document.querySelectorAll<HTMLElement>('#bodeOpts .ctg').forEach(l => {
    l.dataset.desc = l.getAttribute('title') ?? '';
    const show = () => {
      $('bodeDesc').textContent = l.title;
    };
    const inp = must(l.querySelector('input'), 'check box of a Bode curve');
    l.addEventListener('mouseenter', show);
    inp.addEventListener('focus', show);
    l.addEventListener('mouseleave', bodeDescDefault);
    inp.addEventListener('blur', bodeDescDefault);
    inp.addEventListener('change', bodeDescDefault);
  });
  // Frequency range of the Bode plot set by hand; the zoom of the Bode plots is reset to show it
  const resetBodeViews = () =>
    ['cvG', 'cvPh'].forEach(id => {
      if (PLOT_VIEWS[id]) delete PLOT_VIEWS[id].x;
    });
  const commitWr = () => {
    if (setBodeRange(parseFloat($('wrLo').value), parseFloat($('wrHi').value))) resetBodeViews();
    update(); // also shows the range again when the input was not valid
  };
  (['wrLo', 'wrHi'] as const).forEach(id => {
    $(id).onchange = commitWr;
    $(id).onkeydown = e => {
      if (e.key === 'Enter') commitWr();
    };
  });
  $('wrAuto').onclick = () => {
    autoBodeRange();
    resetBodeViews();
    update();
  };
})();
