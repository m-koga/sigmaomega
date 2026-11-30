// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Switching the language ================= */
import { emit } from './05-hooks.ts';
import { setLangCode } from './02-i18n.ts';
import type { Lang } from './02-i18n.ts';
import { $, applyStaticI18n } from './40-dom.ts';
import { bodeDescDefault } from './47-bode-plot.ts';
import { renderTeX } from './55-formulas.ts';
import { update } from './62-update.ts';
import { renderChangelog } from './43-changelog-dialog.ts';
import { refreshGripLabels } from './79-layout.ts';
import { renderScenarios } from './81-scenario-card.ts';

export function setLang(l: Lang) {
  setLangCode(l);
  try {
    localStorage.setItem('ctrlsim-lang', l);
  } catch (e) {}
  $('langSel').value = l;
  applyStaticI18n();
  emit('settingsReplaced'); // the inputs and cards built again in the language
  refreshGripLabels();
  renderChangelog();
  renderScenarios();
  bodeDescDefault();
  update();
  renderTeX();
}
