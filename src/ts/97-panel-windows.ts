// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Panels in separate windows ================= */
// A panel is moved into a new window of the browser (same page, same state: it keeps being updated); closing the
// window, or its ↩ button, brings the panel back to its place. First step: only the panels of POPOUT_PANELS.
import { T } from './02-i18n.ts';
import { addDocument, byId, debounced, i18nTitle, qs, removeDocument, toast } from './40-dom.ts';
import { poppedPanels } from './42-layout.ts';
import { redraw } from './62-update.ts';
import { applyPanels, canLeaveMain } from './78-tiles.ts';

const POPOUT_PANELS = ['time'];
const windows = new Map<string, Window>();

// Opens panel k in a new window (the size of the panel), or brings its window to the front
function openPanelWindow(k: string) {
  const open = windows.get(k);
  if (open && !open.closed) return open.focus();
  const el = byId(`panel-${k}`);
  if (!canLeaveMain(k)) return;
  const r = el.getBoundingClientRect(),
    w = window.open(
      '',
      '_blank', // a new window each time (a named one may still be closing)
      `popup,width=${Math.round(r.width + 24)},height=${Math.round(r.height + 24)}`,
    );
  if (!w) return toast(T('The browser did not open a new window (pop-up windows are blocked here).'), true);
  const d = w.document;
  d.title = `${qs('h2', el).textContent ?? ''} — SigmaOmega`;
  d.documentElement.lang = document.documentElement.lang;
  document.querySelectorAll('style, link[rel="stylesheet"]').forEach(s => d.head.append(s.cloneNode(true)));
  d.body.className = `${document.body.className} popwin`;
  windows.set(k, w);
  poppedPanels.add(k);
  addDocument(d);
  el.classList.add('popped');
  d.body.append(el);
  const resize = debounced(() => redraw(), 100);
  w.addEventListener('resize', () => resize());
  w.addEventListener('pagehide', () => returnPanel(k));
  applyPanels();
  requestAnimationFrame(redraw);
}
// Brings panel k back from its window to its place in the page, and closes the window
function returnPanel(k: string) {
  const w = windows.get(k);
  if (!w) return;
  windows.delete(k);
  const el = byId(`panel-${k}`);
  poppedPanels.delete(k);
  removeDocument(w.document);
  el.classList.remove('popped');
  document.adoptNode(el);
  byId('panels').append(el);
  if (!w.closed) w.close();
  applyPanels();
  requestAnimationFrame(redraw);
}
// The buttons in the title of each panel: ⧉ opens the window (in the page), ↩ brings the panel back (in the window)
POPOUT_PANELS.forEach(k => {
  const close = qs('.pclose', byId(`panel-${k}`));
  (
    [
      ['pwin-out', '⧉', 'Open in a separate window', () => openPanelWindow(k)],
      ['pwin-in', '↩', 'Return to the page', () => returnPanel(k)],
    ] as const
  ).forEach(([cls, sign, tip, act]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pside ${cls}`;
    b.textContent = sign;
    i18nTitle(b, tip);
    b.onclick = act;
    close.before(b);
  });
});
// The windows close with the page
window.addEventListener('pagehide', () => windows.forEach(w => w.close()));
