// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Start-up =================
   Builds the user interface and runs the first simulation.
   This file is the last one of the script; the unit tests load all the other files without it,
   so that the computation can be tested without a real page. */
import { emit } from './050-hooks.ts';
import { applyStaticI18n } from './400-dom.ts';
import { bodeDescDefault } from './470-bode-plot.ts';
import { renderTeX } from './550-formulas.ts';
import { update } from './620-update.ts';
import { buildMenus } from './730-design-controls.ts';
import { buildSweep } from './735-compare-controls.ts';
import { renderChangelog } from './430-changelog-dialog.ts';
import { buildScenarios, loadScenarioFromURL } from './810-scenario-card.ts';
import { buildLangSelect, langFromURL } from './850-language.ts';
import { listenForLinks } from './855-link-tab.ts';

langFromURL();
buildLangSelect();
buildMenus();
applyStaticI18n();
renderChangelog();
bodeDescDefault();
emit('settingsReplaced'); // the inputs and cards from the first settings
buildSweep();
buildScenarios();
update();
renderTeX();
loadScenarioFromURL();
listenForLinks();
