// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= The change log in its dialog (the version button in the header) ================= */
import { APP_VERSION, CHANGELOG } from './010-changelog.ts';
import { T, docsLang, docsTranslated } from './020-i18n.ts';
import { $ } from './400-dom.ts';

// Change log in the dialog (English, or Japanese when the page is in Japanese)
export function renderChangelog() {
  $('clBody').innerHTML =
    (docsTranslated() ? '' : `<p class="note">${T('(The change log is shown in English.)')}</p>`) +
    CHANGELOG.map(
      e =>
        `<div class="cl-item"><span class="cl-v">v${e.v}</span><span class="cl-d">${e.d}</span><ul>${(docsLang() === 'ja' ? e.ja : e.en).map(x => `<li>${x}</li>`).join('')}</ul></div>`,
    ).join('');
}

(() => {
  const btn = $('verBtn'),
    back = $('clBack');
  btn.textContent = `v${APP_VERSION}（${CHANGELOG[0].d}）`;

  renderChangelog();
  const open = () => {
      back.classList.add('open');
      $('clClose').focus();
    },
    close = () => {
      back.classList.remove('open');
      btn.focus();
    };
  btn.onclick = open;
  $('clClose').onclick = close;
  back.addEventListener('click', e => {
    if (e.target === back) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && back.classList.contains('open')) close();
  });
})();
