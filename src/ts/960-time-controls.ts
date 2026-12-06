// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Time response: its options (approximations, the plant's response) and the system chosen in the block diagram panel ================= */
import { results } from './130-state.ts';
import { $ } from './400-dom.ts';
import { shownPanels } from './420-layout.ts';
import { drawTime } from './460-time-plot.ts';
import { syncBlockDiagram } from './530-block-diagram.ts';

(['timeSO2', 'timeModes'] as const).forEach(
  id =>
    ($(id).onchange = () => {
      if (shownPanels.has('time') && results().sim) drawTime(results());
    }),
);
// the plant's response with the closed loop; the system chosen in the block diagram panel (the feedback system or
// the plant alone), drawn in the block diagram and simulated in the time response
(['timePlant', 'diagLoop', 'diagPlant'] as const).forEach(
  id =>
    ($(id).onchange = () => {
      if (shownPanels.has('time') && results().sim) drawTime(results());
      syncBlockDiagram();
    }),
);
