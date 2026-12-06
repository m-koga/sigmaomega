// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Panels and settings cards in separate windows ================= */
// A panel or a card of the settings panel is moved into a new window of the browser (same page, same state: it keeps
// being updated); closing the window, or its ↩ button, brings it back to its place. A card leaves a note in the
// settings panel, shown when the card is chosen there.
import { T } from './02-i18n.ts';
import { emit } from './05-hooks.ts';
import { addDocument, byId, debounced, i18nText, i18nTitle, must, qs, removeDocument, toast } from './40-dom.ts';
import { PANELS } from './41-view.ts';
import { layout, poppedCards, poppedPanels, separateWindows } from './42-layout.ts';
import { redraw } from './62-update.ts';
import { drawExercise } from './72-exercise.ts';
import { applyPanels, canLeaveMain } from './78-tiles.ts';
import { setSideCard, sideCards } from './79-layout.ts';

/** What a window holds: a panel or a card of the settings panel */
interface Part {
  kind: 'panel' | 'card';
  key: string;
}
const partId = (p: Part) => `${p.kind}-${p.key}`;
const cardEl = (k: string) =>
  must(
    sideCards.find(c => c.dataset.card === k),
    `card ${k}`,
  );
const partEl = (p: Part) => (p.kind === 'panel' ? byId(`panel-${p.key}`) : cardEl(p.key));
const popped = (p: Part) => (p.kind === 'panel' ? poppedPanels : poppedCards);

// Draws what part p shows again (its window resized, or back in the page)
function drawPart(p: Part) {
  redraw();
  if (p.kind === 'card') {
    if (p.key === 'ex') drawExercise();
    else emit('cardShown', p.key);
  }
}
// A new window with the styles of the page, the size of el; null when the browser does not open it
function newWindow(el: HTMLElement): Window | null {
  const r = el.getBoundingClientRect(),
    w = window.open(
      '',
      '_blank', // a new window each time (a named one may still be closing)
      `popup,width=${Math.round(Math.max(r.width, 360) + 24)},height=${Math.round(Math.max(r.height, 200) + 24)}`,
    );
  if (!w) return null;
  const d = w.document;
  d.title = `${qs('h2', el).textContent?.trim() ?? ''} — SigmaOmega`;
  d.documentElement.lang = document.documentElement.lang;
  document.querySelectorAll('style, link[rel="stylesheet"]').forEach(s => d.head.append(s.cloneNode(true)));
  d.body.className = `${document.body.className} popwin`;
  return w;
}
// Opens part p in a new window, or brings its window to the front
function openPart(p: Part) {
  const open = separateWindows.get(partId(p));
  if (open && !open.closed) return open.focus();
  if (p.kind === 'panel' && !canLeaveMain(p.key)) return;
  const el = partEl(p),
    w = newWindow(el);
  if (!w) return toast(T('The browser did not open a new window (pop-up windows are blocked here).'), true);
  separateWindows.set(partId(p), w);
  popped(p).add(p.key);
  addDocument(w.document);
  if (p.kind === 'card') el.before(cardNote(p.key));
  el.classList.add('popped');
  el.classList.remove('tab-hidden');
  w.document.body.append(el);
  const resize = debounced(() => drawPart(p), 100);
  w.addEventListener('resize', () => resize());
  w.addEventListener('pagehide', () => returnPart(p));
  if (p.kind === 'panel') applyPanels();
  else setSideCard(layout.scard);
  requestAnimationFrame(() => drawPart(p));
}
// Brings part p back from its window to its place in the page, and closes the window
function returnPart(p: Part) {
  const w = separateWindows.get(partId(p));
  if (!w) return;
  separateWindows.delete(partId(p));
  const el = partEl(p);
  popped(p).delete(p.key);
  removeDocument(w.document);
  el.classList.remove('popped');
  document.adoptNode(el);
  if (p.kind === 'panel') {
    byId('panels').append(el);
    applyPanels();
  } else {
    qs(`.side > .pop-ph[data-card="${p.key}"]`).replaceWith(el);
    setSideCard(layout.scard);
  }
  if (!w.closed) w.close();
  requestAnimationFrame(() => drawPart(p));
}
// The note left in the settings panel by card k: its title, and buttons to show its window or bring it back
function cardNote(k: string): HTMLElement {
  const note = document.createElement('div'),
    h = document.createElement('h2'),
    msg = document.createElement('p'),
    row = document.createElement('div');
  note.className = 'card pop-ph';
  note.dataset.card = k;
  h.textContent = qs('h2', cardEl(k)).textContent;
  msg.className = 'hint';
  i18nText(msg, 'This card is shown in a separate window.');
  row.className = 'btns';
  (
    [
      ['Show the window', () => separateWindows.get(`card-${k}`)?.focus()],
      ['Return to the page', () => returnPart({ kind: 'card', key: k })],
    ] as const
  ).forEach(([label, act]) => {
    const b = document.createElement('button');
    b.type = 'button';
    i18nText(b, label);
    b.onclick = act;
    row.append(b);
  });
  note.append(h, msg, row);
  return note;
}
// The two buttons of part p: ⧉ opens its window (shown in the page), ↩ brings it back (shown in the window)
function winButtons(p: Part): HTMLButtonElement[] {
  return (
    [
      ['pwin-out', '⧉', 'Open in a separate window', () => openPart(p)],
      ['pwin-in', '↩', 'Return to the page', () => returnPart(p)],
    ] as const
  ).map(([cls, sign, tip, act]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pside ${cls}`;
    b.textContent = sign;
    i18nTitle(b, tip);
    b.onclick = act;
    return b;
  });
}
// In the title of each panel, before its ×; at the top right of each card
PANELS.forEach(k => qs('.pclose', byId(`panel-${k}`)).before(...winButtons({ kind: 'panel', key: k })));
sideCards.forEach(card => {
  const box = document.createElement('div');
  box.className = 'cwin h2row';
  box.append(...winButtons({ kind: 'card', key: card.dataset.card! }));
  card.prepend(box);
});
// The buttons of each panel's title as one group (made last, when all are there): beside the title when they fit,
// else on the next line at the right; the icons ⇤ ⧉ × stay together at its end
PANELS.forEach(k => {
  const row = qs('.h2row', byId(`panel-${k}`)),
    group = document.createElement('div'),
    icons = document.createElement('div'),
    parts = [...row.querySelectorAll<HTMLElement>(':scope > *')].filter(
      c => c.tagName !== 'H2' && !c.classList.contains('pmove'),
    ),
    isIcon = (c: HTMLElement) => c.classList.contains('pside') || c.classList.contains('pclose');
  group.className = 'ptools';
  icons.className = 'picons';
  icons.append(...parts.filter(isIcon));
  group.append(...parts.filter(c => !isIcon(c)), icons);
  row.append(group);
});
// The windows close with the page
window.addEventListener('pagehide', () => separateWindows.forEach(w => w.close()));
