// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises: the kinds in the card (its title and its hidden menu), made from QUIZ_DEFS ================= */
// (before the menu bar, 820-menubar.ts, which lists the options of #qzKind under "Exercises")
import { QUIZ_DEFS, QUIZ_KINDS } from './320-quiz.ts';
import { $, i18nText } from './400-dom.ts';

QUIZ_KINDS.forEach(k => {
  const o = document.createElement('option'),
    sub = document.createElement('span');
  o.value = k;
  i18nText(o, QUIZ_DEFS[k].title);
  $('qzKind').append(o);
  sub.className = 'card-sub';
  sub.dataset.k = k;
  i18nText(sub, QUIZ_DEFS[k].title);
  $('qzTitle').append(sub);
});
