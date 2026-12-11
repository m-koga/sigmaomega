// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Switching the language ================= */
import { emit } from './050-hooks.ts';
import { LANG, isLang, langOptions, setLangCode } from './020-i18n.ts';
import type { Lang } from './020-i18n.ts';
import { $, applyStaticI18n } from './400-dom.ts';
import { bodeDescDefault } from './470-bode-plot.ts';
import { renderTeX } from './550-formulas.ts';
import { update } from './620-update.ts';
import { renderChangelog } from './430-changelog-dialog.ts';
import { refreshGripLabels } from './790-layout.ts';
import { renderScenarios } from './810-scenario-card.ts';

/** A language given in the address (#lang=ja, as the links of the textbook give it with a scenario: #lang=ja&s=…),
 *  taken before the page is built in its language, and kept as the choice of this browser */
export function langFromURL() {
  const m = location.hash.match(/[#&]lang=([A-Za-z-]+)/);
  const l = m && m[1].toLowerCase();
  if (!isLang(l)) return;
  setLangCode(l);
  try {
    localStorage.setItem('ctrlsim-lang', l);
  } catch (e) {}
}
/** The language menu at the top right: the languages of the page, the current one chosen */
export function buildLangSelect() {
  $('langSel').innerHTML = langOptions();
  $('langSel').onchange = () => {
    const v = $('langSel').value;
    if (isLang(v)) setLang(v);
  };
  $('langSel').value = LANG;
}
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
