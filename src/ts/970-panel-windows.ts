// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Panels, settings cards and the user manual in separate windows ================= */
// A panel, a card of the settings panel or the user manual is moved into a new window of the browser (same page, same
// state: it keeps being updated); closing the window, or its ↩ button, brings it back to its place. A card leaves a
// note in the settings panel, shown when the card is chosen there. The windows open when the page is left are kept
// with their places (layout.wins), and View settings › Reopen the separate windows opens them again.
import { T } from './020-i18n.ts';
import { emit, on } from './050-hooks.ts';
import { addDocument, byId, debounced, i18nText, iconButton, must, qs, removeDocument, toast } from './400-dom.ts';
import { PANELS, panelsHost } from './410-view.ts';
import { inWindow, layout, openWindows, saveLayout, setWindow, windowOf } from './420-layout.ts';
import { redraw } from './620-update.ts';
import { drawExercise } from './720-exercise.ts';
import { applyPanels, canLeaveMain } from './780-tiles.ts';
import { setSideCard, sideCards } from './790-layout.ts';
import { addViewAction } from './820-menubar.ts';
import { ensureHelp, helpDialog, renderHelp } from './840-help.ts';

/* What a window can hold: the kinds of parts, each with how it leaves the page and comes back. A new kind is one
   more entry (and its ⧉ button below). */
type Kind = 'panel' | 'card' | 'help';
interface PartKind {
  /** the parts of this kind (one part, named like the kind, when single) */
  keys: () => readonly string[];
  single?: boolean;
  /** the element moved into the window */
  el: (key: string) => HTMLElement;
  /** whether it may leave the page now */
  canOpen?: (key: string) => boolean;
  /** in the page, just before it leaves (el still in place) */
  leave?: (key: string, el: HTMLElement) => void;
  /** puts el back in its place in the page */
  back: (key: string, el: HTMLElement) => void;
  /** the page after it left or came back */
  changed?: () => void;
  /** draws it again (its window resized, or back in the page) */
  draw?: (key: string) => void;
}
const cardEl = (k: string) =>
  must(
    sideCards.find(c => c.dataset.card === k),
    `card ${k}`,
  );
// the box of the manual (moved out of its dialog into the window)
const helpBox = qs('.hp-box', helpDialog().back);
const PART_KINDS: Record<Kind, PartKind> = {
  panel: {
    keys: () => PANELS,
    el: k => byId(`panel-${k}`),
    canOpen: canLeaveMain,
    back: (_, el) => panelsHost().append(el), // (applyPanels puts it in its place)
    changed: applyPanels,
  },
  card: {
    keys: () => sideCards.map(c => c.dataset.card!),
    el: cardEl,
    leave: (k, el) => el.before(cardNote(k)),
    back: (k, el) => qs(`.side > .pop-ph[data-card="${k}"]`).replaceWith(el),
    changed: () => setSideCard(layout.scard),
    draw: k => (k === 'ex' ? drawExercise() : emit('cardShown', k)),
  },
  help: {
    keys: () => ['help'],
    single: true,
    el: () => helpBox,
    leave: () => {
      ensureHelp();
      helpDialog().back.classList.remove('open');
    },
    back: (_, el) => helpDialog().back.append(el),
  },
};
/** A part of the page: its kind and key */
interface Part {
  kind: Kind;
  key: string;
}
const partId = (p: Part) => (PART_KINDS[p.kind].single ? p.kind : `${p.kind}-${p.key}`);
const partEl = (p: Part) => PART_KINDS[p.kind].el(p.key);
// The part a saved id names (null for one this page no longer has)
function partOf(id: string): Part | null {
  for (const [kind, d] of Object.entries(PART_KINDS) as [Kind, PartKind][]) {
    const key = d.single ? (id === kind ? kind : null) : id.startsWith(`${kind}-`) ? id.slice(kind.length + 1) : null;
    if (key !== null && d.keys().includes(key)) return { kind, key };
  }
  return null;
}
// Draws what part p shows again
function drawPart(p: Part) {
  redraw();
  PART_KINDS[p.kind].draw?.(p.key);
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
  const d = PART_KINDS[p.kind],
    open = windowOf(partId(p));
  if (open && !open.closed) {
    open.focus();
    return true;
  }
  if (d.canOpen && !d.canOpen(p.key)) return true;
  const el = partEl(p),
    w = newWindow(el, place);
  if (!w) return false;
  setWindow(partId(p), w);
  addDocument(w.document);
  d.leave?.(p.key, el);
  el.classList.add('popped');
  el.classList.remove('tab-hidden');
  w.document.body.append(el);
  const resize = debounced(() => {
    drawPart(p);
    remember(p, w);
  }, 100);
  w.addEventListener('resize', () => resize());
  w.addEventListener('pagehide', () => returnPart(p));
  d.changed?.();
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
  const d = PART_KINDS[p.kind],
    w = windowOf(partId(p));
  if (!w) return;
  setWindow(partId(p), null);
  if (!leaving) forget(p);
  const el = partEl(p);
  removeDocument(w.document);
  el.classList.remove('popped');
  document.adoptNode(el);
  d.back(p.key, el);
  d.changed?.();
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
      ['Show the window', () => windowOf(`card-${k}`)?.focus()],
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
  ).map(([cls, sign, tip, act]) => iconButton(`pside ${cls}`, sign, tip, act));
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
qs('.cl-head', helpBox).insertBefore(winButtons({ kind: 'help', key: 'help' })[0], helpDialog().close);
// the language changed: the manual in a window is drawn in it
on('settingsReplaced', () => {
  if (inWindow('help')) renderHelp();
});

// ---- Opening the windows again after the page was left: View settings › Reopen the separate windows opens every
// window it can (a browser may open only one window per click); the others are offered one by one in a bar
const pending = () => layout.wins.filter(e => !inWindow(e.id) && partOf(e.id));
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
  const open = openWindows();
  open.forEach(([id, w]) => {
    const p = partOf(id);
    if (p && !w.closed) remember(p, w);
  });
  open.forEach(([, w]) => w.close());
});
