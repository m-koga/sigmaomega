// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Panels, settings cards and the user manual in separate windows ================= */
// A panel, a card of the settings panel or the user manual is moved into a new window of the browser (same page, same
// state: it keeps being updated); closing the window, or its ↩ button, brings it back to its place. A card leaves a
// note in the settings panel, shown when the card is chosen there. The windows open when the page is left are kept
// with their places (layout.wins), and View settings › Reopen the separate windows opens them again.
import { T } from './02-i18n.ts';
import { emit, on } from './05-hooks.ts';
import { $, addDocument, byId, debounced, i18nText, i18nTitle, must, qs, removeDocument, toast } from './40-dom.ts';
import { PANELS } from './41-view.ts';
import { layout, poppedCards, poppedPanels, saveLayout, separateWindows } from './42-layout.ts';
import { redraw } from './62-update.ts';
import { drawExercise } from './72-exercise.ts';
import { applyPanels, canLeaveMain } from './78-tiles.ts';
import { setSideCard, sideCards } from './79-layout.ts';
import { addViewAction } from './82-menubar.ts';
import { renderHelp } from './84-help.ts';

/** What a window holds: a panel, a card of the settings panel, or the user manual */
interface Part {
  kind: 'panel' | 'card' | 'help';
  key: string;
}
const partId = (p: Part) => (p.kind === 'help' ? 'help' : `${p.kind}-${p.key}`);
const cardEl = (k: string) =>
  must(
    sideCards.find(c => c.dataset.card === k),
    `card ${k}`,
  );
// the box of the manual (moved out of its dialog into the window)
const helpBox = qs('.hp-box', $('helpBack'));
const partEl = (p: Part) => (p.kind === 'panel' ? byId(`panel-${p.key}`) : p.kind === 'card' ? cardEl(p.key) : helpBox);
const helpPopped = new Set<string>();
const popped = (p: Part) => (p.kind === 'panel' ? poppedPanels : p.kind === 'card' ? poppedCards : helpPopped);
// The part a saved id names (null for one this page no longer has)
function partOf(id: string): Part | null {
  if (id === 'help') return { kind: 'help', key: 'help' };
  const at = id.indexOf('-'),
    kind = id.slice(0, at),
    key = id.slice(at + 1);
  if (kind === 'panel' && (PANELS as readonly string[]).includes(key)) return { kind, key };
  if (kind === 'card' && sideCards.some(c => c.dataset.card === key)) return { kind, key };
  return null;
}

// Draws what part p shows again (its window resized, or back in the page)
function drawPart(p: Part) {
  redraw();
  if (p.kind === 'card') {
    if (p.key === 'ex') drawExercise();
    else emit('cardShown', p.key);
  }
}
// ---- The places of the windows (layout.wins): kept while a window is open and when the page is left
let leaving = false;
function remember(p: Part, w: Window) {
  const e: WinPlace = { id: partId(p), x: w.screenX, y: w.screenY, w: w.innerWidth, h: w.innerHeight };
  layout.wins = [...layout.wins.filter(o => o.id !== e.id), e];
  saveLayout();
}
function forget(p: Part) {
  layout.wins = layout.wins.filter(o => o.id !== partId(p));
  saveLayout();
}
// A new window with the styles of the page, the size of el (or the saved place); null when the browser does not
// open it
function newWindow(el: HTMLElement, place?: WinPlace): Window | null {
  const r = el.getBoundingClientRect(),
    where = place
      ? `left=${place.x},top=${place.y},width=${place.w},height=${place.h}`
      : `width=${Math.round(Math.max(r.width, 360) + 24)},height=${Math.round(Math.max(r.height, 200) + 24)}`,
    w = window.open('', '_blank', `popup,${where}`); // a new window each time (a named one may still be closing)
  if (!w) return null;
  const d = w.document;
  d.title = `${qs('h2', el).textContent?.trim() ?? ''} — SigmaOmega`;
  d.documentElement.lang = document.documentElement.lang;
  document.querySelectorAll('style, link[rel="stylesheet"]').forEach(s => d.head.append(s.cloneNode(true)));
  d.body.className = `${document.body.className} popwin`;
  return w;
}
// Opens part p in a new window (at the saved place), or brings its window to the front; false when the browser did
// not open it
function openPart(p: Part, place?: WinPlace): boolean {
  const open = separateWindows.get(partId(p));
  if (open && !open.closed) {
    open.focus();
    return true;
  }
  if (p.kind === 'panel' && !canLeaveMain(p.key)) return true;
  if (p.kind === 'help' && !$('helpToc').children.length) renderHelp();
  const el = partEl(p),
    w = newWindow(el, place);
  if (!w) return false;
  separateWindows.set(partId(p), w);
  popped(p).add(p.key);
  addDocument(w.document);
  if (p.kind === 'card') el.before(cardNote(p.key));
  if (p.kind === 'help') $('helpBack').classList.remove('open');
  el.classList.add('popped');
  el.classList.remove('tab-hidden');
  w.document.body.append(el);
  const resize = debounced(() => {
    drawPart(p);
    remember(p, w);
  }, 100);
  w.addEventListener('resize', () => resize());
  w.addEventListener('pagehide', () => returnPart(p));
  if (p.kind === 'panel') applyPanels();
  if (p.kind === 'card') setSideCard(layout.scard);
  remember(p, w);
  requestAnimationFrame(() => drawPart(p));
  return true;
}
// Opens part p from its button: a message when the browser blocks the window
function openFromButton(p: Part) {
  if (!openPart(p)) toast(T('The browser did not open a new window (pop-up windows are blocked here).'), true);
}
// Brings part p back from its window to its place in the page, and closes the window (kept to reopen when the page
// itself is being left)
function returnPart(p: Part) {
  const w = separateWindows.get(partId(p));
  if (!w) return;
  separateWindows.delete(partId(p));
  if (!leaving) forget(p);
  const el = partEl(p);
  popped(p).delete(p.key);
  removeDocument(w.document);
  el.classList.remove('popped');
  document.adoptNode(el);
  if (p.kind === 'panel') {
    byId('panels').append(el);
    applyPanels();
  } else if (p.kind === 'card') {
    qs(`.side > .pop-ph[data-card="${p.key}"]`).replaceWith(el);
    setSideCard(layout.scard);
  } else $('helpBack').append(el);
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
      ['pwin-out', '⧉', 'Open in a separate window', () => openFromButton(p)],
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
// The manual: ⧉ in its title, before ×
qs('.cl-head', helpBox).insertBefore(winButtons({ kind: 'help', key: 'help' })[0], $('helpClose'));
// the language changed: the manual in a window is drawn in it
on('settingsReplaced', () => {
  if (helpPopped.size) renderHelp();
});

// ---- Opening the windows again after the page was left: View settings › Reopen the separate windows opens every
// window it can (a browser may open only one window per click); the others are offered one by one in a bar
const pending = () => layout.wins.filter(e => !separateWindows.has(e.id) && partOf(e.id));
function reopenAll() {
  for (const e of pending()) if (!openPart(partOf(e.id)!, e)) break;
  showReopenBar();
}
function showReopenBar() {
  const left = pending();
  let bar = document.getElementById('reopenBar');
  if (!left.length) return bar?.remove();
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'reopenBar';
    bar.className = 'reopen-bar';
    bar.setAttribute('role', 'status');
    document.body.append(bar);
  }
  const msg = document.createElement('span'),
    next = document.createElement('button'),
    x = document.createElement('button');
  msg.textContent = T('{n} separate windows to open again', { n: left.length });
  next.type = x.type = 'button';
  next.textContent = T('Open the next one');
  next.onclick = () => {
    if (!openPart(partOf(left[0].id)!, left[0]))
      toast(T('The browser did not open a new window (pop-up windows are blocked here).'), true);
    showReopenBar();
  };
  x.textContent = '×';
  x.className = 'reopen-x';
  x.setAttribute('aria-label', T('Close'));
  x.onclick = () => bar?.remove();
  bar.replaceChildren(msg, next, x);
}
addViewAction('Reopen the separate windows', reopenAll, () => pending().length > 0);
// The windows close with the page, their places kept to open them again
window.addEventListener('pagehide', () => {
  leaving = true;
  separateWindows.forEach((w, id) => {
    const p = partOf(id);
    if (p && !w.closed) remember(p, w);
  });
  separateWindows.forEach(w => w.close());
});
