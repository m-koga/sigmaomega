// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= The areas under the plots: their tab bars, the section shown, minimized or not ================= */
import { INFO_AREAS } from './125-panels.ts';
import { $, byId, i18nText, iconButton, qs } from './400-dom.ts';
import { layout, saveLayout } from './420-layout.ts';
import { redraw } from './620-update.ts';

/** The size of the tab "Simulation time" (layout.ts: a scale of its own, set with the handle of its area) */
export function applyTsimScale() {
  if (layout.ts) $('tsimRow').style.setProperty('--ts', String(layout.ts));
  else $('tsimRow').style.removeProperty('--ts');
}
// Shows section key of area a (the first one when key is not one of its sections)
export function setInfoTab(a: string, key: string | undefined) {
  const d = INFO_AREAS[a],
    k = d.tabs.some(([t]) => t === key) ? (key as string) : d.tabs[0][0];
  layout.itabs[a] = k;
  const area = byId(a);
  area.querySelectorAll<HTMLElement>('.ptab').forEach(b => {
    const on = b.dataset.itab === k; // set by the tab bar below
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
    b.tabIndex = on ? 0 : -1;
  });
  area.querySelectorAll<HTMLElement>('.tsec').forEach(sec => sec.classList.toggle('off', sec.dataset.sec !== k));
}
// Minimizes area a to its tab bar (its sections and its handle are hidden), or shows it again
export function setInfoMin(a: string, on: boolean) {
  if (on) layout.imin[a] = true;
  else delete layout.imin[a];
  const area = byId(a);
  area.classList.toggle('min', on);
  area.querySelectorAll<HTMLElement>('.imin').forEach(b => b.setAttribute('aria-expanded', on ? 'false' : 'true'));
}
// The buttons beside the tab bar of area a: minimize (shown while the sections are) and restore (while minimized)
function addMinButtons(a: string, area: HTMLElement, bar: HTMLElement) {
  const head = document.createElement('div');
  head.className = 'ihead';
  bar.before(head);
  head.append(bar);
  (
    [
      ['imin-off', '\u25B4', 'Minimize this area', true],
      ['imin-on', '\u25BE', 'Restore this area', false],
    ] as const
  ).forEach(([cls, sign, tip, on]) => {
    const b = iconButton(`imin ${cls}`, sign, tip, () => {
      setInfoMin(a, on);
      saveLayout();
      requestAnimationFrame(redraw);
    });
    b.setAttribute('aria-controls', (qs('.tsecs', area).id ||= `isecs-${a}`));
    head.append(b);
  });
}
// Tab bars from INFO_AREAS (arrow keys, Home and End move between the tabs)
Object.entries(INFO_AREAS).forEach(([a, d]) => {
  const area = byId(a),
    bar = qs('.ptabs', area),
    tabs = d.tabs.map(([k, label]) => {
      const b = document.createElement('button'),
        sec = qs(`.tsec[data-sec="${k}"]`, area);
      b.className = 'ptab';
      b.type = 'button';
      b.dataset.itab = k;
      b.id = `itab-${k}`;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', (sec.id ||= `isec-${k}`));
      sec.setAttribute('role', 'tabpanel');
      sec.setAttribute('aria-labelledby', b.id);
      i18nText(b, label);
      bar.append(b);
      return b;
    });
  addMinButtons(a, area, bar);
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => {
      setInfoTab(a, b.dataset.itab);
      setInfoMin(a, false); // a tab shows its section
      saveLayout();
    });
    b.addEventListener('keydown', e => {
      const n = tabs.length,
        j =
          e.key === 'ArrowRight'
            ? (i + 1) % n
            : e.key === 'ArrowLeft'
              ? (i + n - 1) % n
              : e.key === 'Home'
                ? 0
                : e.key === 'End'
                  ? n - 1
                  : -1;
      if (j < 0) return;
      e.preventDefault();
      tabs[j].focus();
      tabs[j].click();
    });
  });
});
