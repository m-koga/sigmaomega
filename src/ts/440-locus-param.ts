// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= The parameter of the root locus on the pole-zero map: the loop gain k or a parameter of the plant or the controller ================= */
import { LANG, T } from './020-i18n.ts';
import { locus } from './230-loop-analysis.ts';
import { plainLabel } from './280-sweep.ts';
import { currentParamLocus, locusParams } from './380-param-locus.ts';
import { $ } from './400-dom.ts';

/** The parameter chosen for the root locus, or null for the loop gain k (also when the chosen one no longer applies) */
export function locusParam(): NumKey | null {
  const v = $('pzParam').value;
  return v && v !== 'k' && (locusParams() as string[]).includes(v) ? (v as NumKey) : null;
}
/** The root locus shown: over the loop gain factor k, or over the values of the chosen parameter (k: the value) */
export const shownLocus = (): LocusPoint[] => {
  const p = locusParam();
  return p ? currentParamLocus(p) : locus();
};
// the parameters and the language the menu was last built for
let plMenuKey = '';
/** The menu of the parameter: the loop gain k and the parameters of the current plant and controller (the choice
 *  kept while it applies) */
export function syncLocusParams() {
  const ps = locusParams(),
    key = ps.join(',') + '|' + LANG,
    sel = $('pzParam');
  if (key === plMenuKey) return;
  plMenuKey = key;
  const cur = sel.value;
  sel.innerHTML =
    `<option value="k">${T('Loop gain k')}</option>` +
    ps.map(p => `<option value="${p}">${plainLabel(p)}</option>`).join('');
  sel.value = (ps as string[]).includes(cur) ? cur : 'k';
}
