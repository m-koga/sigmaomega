// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ===== Menu bar =====
   The drop-down lists of the menu bar under the header (src/index.html, nav#menubar), in this order:
   - File, System setup, Analysis & design: the card shown in the settings panel (one at a time, setSideCard); below
     the cards, Analysis & design also shows or hides the panels of the Routh–Hurwitz test and the steady-state error
     (.tab buttons like those of "Plots to show", placed in its list in src/index.html)
   - Exercises: the kinds of the three exercise cards, grouped by topic in the order of learning (EXER_TOPICS); choosing
     one sets the kind (the hidden selects #exKind, #qzKind and #dtKind) and shows its card
   - Plots to show: several panels at a time; the list stays open while they are chosen (its items, the .tab buttons,
     are handled with the panels in 790-layout.ts)
   - View settings: under the headings Plot arrangement and Metrics display, one choice each, kept in the hidden
     selects #pcols and #mview
   Every list opens and closes the same way (dropdown below); the buttons only name their lists, the chosen items are
   checked in the open lists. */
import { CARD_GROUP, CARD_GROUPS, CARD_KEYS } from './120-cards.ts';
import type { QuizKind } from './320-quiz.ts';
import { $, I18N_EL, byId, i18nText, i18nTitle, qs } from './400-dom.ts';
import { layout, saveLayout } from './420-layout.ts';
import { openSideCard, resetLayout, setSideCard, showPlotsOnPhone, showSettings, sideCards } from './790-layout.ts';

// One drop-down list: the button opens and closes it, a click elsewhere on the page or Escape closes it (Escape gives
// the focus back to the button), the arrow keys move between the items. The click on the button goes on to the page,
// which closes the other lists. onOpen runs before the list is shown (to check the chosen item); focus names the item
// that gets the focus (else the first). Returns the function that opens or closes the list
function dropdown(
  menu: HTMLElement,
  btn: HTMLElement,
  items: () => HTMLElement[],
  opts: { onOpen?: () => void; focus?: () => HTMLElement | undefined } = {},
): (open: boolean) => void {
  const isOpen = () => menu.classList.contains('open');
  const setOpen = (open: boolean) => {
    if (open) opts.onOpen?.();
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    keepOnScreen(menu, open);
  };
  btn.onclick = () => {
    const open = !isOpen();
    setOpen(open);
    if (open) (opts.focus?.() || items()[0])?.focus();
  };
  document.addEventListener('click', e => {
    if (isOpen() && !menu.contains(e.target as Node)) setOpen(false);
  });
  menu.addEventListener('keydown', e => {
    const list = items(),
      i = list.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'Escape' && isOpen()) {
      e.stopPropagation();
      setOpen(false);
      btn.focus();
    } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && i >= 0) {
      e.preventDefault();
      list[(i + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length].focus();
    }
  });
  return setOpen;
}

// A list opened under a button near the right edge of the window is moved left so that it stays on the screen (on
// narrow screens the lists are placed across the screen by the style sheet and are left as they are)
function keepOnScreen(menu: HTMLElement, open: boolean) {
  const list = menu.querySelector<HTMLElement>('.vb-ddlist');
  if (!list) return;
  list.style.left = '';
  list.style.maxHeight = '';
  if (!open) return;
  // no lower than the bottom of the window (above the bar at the bottom of a phone): the rest scrolls
  const bar = document.querySelector<HTMLElement>('.mnav'),
    barH = bar && getComputedStyle(bar).display !== 'none' ? bar.getBoundingClientRect().height : 0,
    room = (window.visualViewport?.height ?? window.innerHeight) - barH - 8 - list.getBoundingClientRect().top;
  list.style.maxHeight = `${Math.max(160, room)}px`;
  if (getComputedStyle(menu).position === 'static') return;
  const over = list.getBoundingClientRect().right - (document.documentElement.clientWidth - 8);
  if (over > 0) list.style.left = `${-over}px`;
}

// An item of a single-choice list, named like `named` (its translation key, so that it follows the language);
// data: its data attributes
function menuItem(named: Element, data: Record<string, string>, onClick: () => void): HTMLButtonElement {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'vb-opt';
  b.setAttribute('role', 'menuitemradio');
  Object.assign(b.dataset, data);
  i18nText(b, I18N_EL.find(([e, kind]) => e === named && kind === 'html')?.[2] ?? named.textContent ?? '');
  b.onclick = onClick;
  return b;
}
// Marks the chosen item of a single-choice list
const check = (items: HTMLElement[], on: (b: HTMLElement) => boolean) =>
  items.forEach(b => b.setAttribute('aria-checked', on(b) ? 'true' : 'false'));

// ---- File, System setup, Analysis & design: the cards of the settings panel, named like their headings
CARD_GROUPS.forEach(g => {
  const btn = byId(`smenuBtn-${g}`),
    list = byId(`smenuList-${g}`),
    items: HTMLButtonElement[] = [];
  // the cards, then the panel buttons below the separator (Analysis & design)
  const all = () => [...items, ...list.querySelectorAll<HTMLElement>('.tab')];
  const setOpen = dropdown(byId(`smenu-${g}`), btn, all, {
    onOpen: () => check(items, b => b.dataset.card === layout.scard),
    focus: () => items.find(b => b.dataset.card === layout.scard),
  });
  CARD_KEYS.filter(k => CARD_GROUP[k] === g).forEach(k => {
    const b = menuItem(qs('h2', sideCards[CARD_KEYS.indexOf(k)]), { card: k }, () => {
      setOpen(false);
      openSideCard(k);
      btn.focus();
    });
    items.push(b);
    list.insertBefore(b, list.querySelector('.vb-ddsep'));
  });
});

// ---- Exercises: every kind of the three exercise cards (the options of their hidden selects #exKind, #qzKind and
// #dtKind), grouped by topic in the order they are usually learned (the plan of a course in chapter 12 of the manual);
// an item names its kind (label: a name of its own, where the name of the option needs its card to be understood).
// Every kind is listed exactly once (ui/layout.spec.ts checks it, also for a new kind of QUIZ_DEFS)
type ExerItem = { card: 'ex' | 'quiz' | 'task'; v: string; label?: string };
const EXER_TOPICS: { heading: string; items: ExerItem[] }[] = [
  {
    heading: 'Transfer functions and block diagrams',
    items: [
      { card: 'quiz', v: 'physical' satisfies QuizKind },
      { card: 'quiz', v: 'blocks' satisfies QuizKind },
    ],
  },
  {
    heading: 'Transient response',
    items: [
      { card: 'ex', v: 'step', label: 'Estimating the plant from its step response' },
      { card: 'quiz', v: 'second' satisfies QuizKind },
      { card: 'quiz', v: 'poles' satisfies QuizKind },
      { card: 'quiz', v: 'pfrac' satisfies QuizKind },
    ],
  },
  {
    heading: 'Stability and steady-state error',
    items: [
      { card: 'quiz', v: 'routh' satisfies QuizKind },
      { card: 'quiz', v: 'sse' satisfies QuizKind },
    ],
  },
  {
    heading: 'Frequency response',
    items: [
      { card: 'quiz', v: 'sine' satisfies QuizKind },
      { card: 'quiz', v: 'asym' satisfies QuizKind },
      { card: 'ex', v: 'bode', label: 'Estimating the plant from its Bode plot' },
      { card: 'quiz', v: 'nyquist' satisfies QuizKind },
      { card: 'quiz', v: 'margins' satisfies QuizKind },
    ],
  },
  {
    heading: 'Root locus',
    items: [
      { card: 'quiz', v: 'locus' satisfies QuizKind },
      { card: 'quiz', v: 'rlgain' satisfies QuizKind },
    ],
  },
  {
    heading: 'Controller design',
    items: [
      { card: 'task', v: 'time', label: 'Design task: specifications of the step response' },
      { card: 'task', v: 'margins', label: 'Design task: stability margins and settling time' },
      { card: 'task', v: 'comp', label: 'Design task: lead and lag compensator' },
      { card: 'task', v: 'dist', label: 'Design task: disturbance rejection' },
      { card: 'task', v: 'tdof', label: 'Design task: two-degree-of-freedom control' },
      { card: 'task', v: 'unstable', label: 'Design task: stabilizing an unstable plant' },
      { card: 'task', v: 'sat', label: 'Design task: saturation and anti-windup' },
    ],
  },
];
const EXER_SELECT = { ex: 'exKind', quiz: 'qzKind', task: 'dtKind' } as const;
function exerciseMenu() {
  const btn = $('smenuBtn-exer'),
    list = $('smenuList-exer'),
    items: HTMLButtonElement[] = [];
  const chosen = (b: HTMLElement) =>
    b.dataset.card === layout.scard && byId<HTMLSelectElement>(b.dataset.sel ?? '').value === b.dataset.v;
  const setOpen = dropdown($('smenu-exer'), btn, () => items, {
    onOpen: () => check(items, chosen),
    focus: () => items.find(chosen),
  });
  // the topics side by side in columns (each topic kept whole); the list scrolls when they are taller than the screen
  const cols = Object.assign(document.createElement('div'), { className: 'vb-ddcols' });
  list.append(cols);
  EXER_TOPICS.forEach(({ heading, items: kinds }) => {
    const group = Object.assign(document.createElement('div'), { className: 'vb-ddgroup' }),
      head = document.createElement('div');
    group.setAttribute('role', 'group');
    head.className = 'vb-ddhead';
    i18nText(head, heading);
    group.append(head);
    cols.append(group);
    kinds.forEach(({ card, v, label }) => {
      const id = EXER_SELECT[card],
        sel = byId<HTMLSelectElement>(id),
        // (no options in the unit-test environment)
        o = Array.from(sel.options || []).find(x => x.value === v);
      if (!o) return;
      const b = menuItem(o, { card, sel: id, v }, () => {
        setOpen(false);
        if (sel.value !== v) {
          sel.value = v;
          sel.dispatchEvent(new Event('change'));
        }
        setSideCard(card);
        showSettings();
        saveLayout();
        btn.focus();
      });
      if (label) i18nText(b, label);
      items.push(b);
      group.append(b);
    });
  });
}
exerciseMenu();

// ---- Plots to show: the list stays open while panels are chosen (all its buttons are items)
// the items of the list of the menu (built from PANEL_DEFS by 790-layout.ts)
dropdown($('panelMenu'), $('panelBtn'), () => [
  ...qs('.vb-ddlist', $('panelMenu')).querySelectorAll<HTMLElement>('button'),
]);

// ---- View settings: under a heading for each, the options of the hidden selects #pcols (Plot arrangement) and
// #mview (Metrics display) (the rest of the page reads and sets their values); choosing sets the select and runs its
// change handler
const VIEW_SELECTS: [sel: string, heading: string][] = [
  ['pcols', 'Plot arrangement'],
  ['mview', 'Metrics display'],
];
// The items of the menu, and the actions added under them by later files (addViewAction): each enabled when its test
// passes as the menu opens
const viewItems: HTMLButtonElement[] = [],
  viewActions: [HTMLButtonElement, () => boolean][] = [];
const viewChosen = (b: HTMLElement) => !!b.dataset.sel && byId<HTMLSelectElement>(b.dataset.sel).value === b.dataset.v;
const setViewOpen = dropdown($('viewMenu'), $('viewBtn'), () => viewItems.filter(b => !b.disabled), {
  onOpen: () => {
    check(
      viewItems.filter(b => b.dataset.sel),
      viewChosen,
    );
    viewActions.forEach(([b, on]) => (b.disabled = !on()));
  },
  focus: () => viewItems.find(viewChosen),
});
/** Adds an action (label and title through the dictionary) at the end of View settings, under a line */
export function addViewAction(label: string, act: () => void, enabled: () => boolean, title?: string) {
  const list = $('viewList');
  if (!viewActions.length) list.append(Object.assign(document.createElement('div'), { className: 'vb-ddsep' }));
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'vb-opt vb-act';
  b.setAttribute('role', 'menuitem');
  i18nText(b, label);
  if (title) i18nTitle(b, title);
  b.onclick = () => {
    setViewOpen(false);
    act();
  };
  viewItems.push(b);
  viewActions.push([b, enabled]);
  list.append(b);
}
function viewMenu() {
  const btn = $('viewBtn'),
    list = $('viewList'),
    items = viewItems,
    setOpen = setViewOpen;
  VIEW_SELECTS.forEach(([id, heading], i) => {
    if (i) list.append(Object.assign(document.createElement('div'), { className: 'vb-ddsep' }));
    const head = document.createElement('div');
    head.className = 'vb-ddhead';
    i18nText(head, heading);
    list.append(head);
    const sel = byId<HTMLSelectElement>(id);
    // (no options in the unit-test environment)
    Array.from(sel.options || []).forEach(o => {
      const b = menuItem(o, { sel: id, v: o.value }, () => {
        setOpen(false);
        btn.focus();
        showPlotsOnPhone();
        if (sel.value === o.value) return;
        sel.value = o.value;
        sel.dispatchEvent(new Event('change'));
      });
      items.push(b);
      list.append(b);
    });
  });
}
viewMenu();
// the plots, their arrangement and the sizes of the areas as at first (the settings are kept)
addViewAction(
  'Reset the layout',
  resetLayout,
  () => true,
  'Show the plots, their arrangement and the sizes of the areas as at first (the settings are kept)',
);
