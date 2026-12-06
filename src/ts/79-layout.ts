// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Layout of the page: areas under the plots, their handles, the settings panel and the plot panels ================= */
import { emit, on } from './05-hooks.ts';
import { T, TXT_COLLAPSED, TXT_TIP } from './02-i18n.ts';
import { CARD_GROUP, CARD_KEYS, PLOTS, sideCardOf } from './12-cards.ts';
import { $, byId, dragger, i18nText, i18nTitle, qs, qsAll } from './40-dom.ts';
import { DEFAULT_PANELS, PANELS, PANEL_DEFS } from './41-view.ts';
import {
  INFO_AREAS,
  defaultLayout,
  isHidden,
  layout,
  poppedCards,
  rowsFromPreset,
  saveLayout,
  separateWindows,
  setLayout,
  setShownPanels,
  shownPanels,
  subFolded,
  tilesFromPreset,
} from './42-layout.ts';
import { diagMaxH } from './53-block-diagram.ts';
import { fitTex } from './55-formulas.ts';
import { renderComp, renderTune } from './60-design-cards.ts';
import { redraw, scheduleRedraw } from './62-update.ts';
import { drawExercise } from './72-exercise.ts';
import { applyPanels, canLeaveMain, moveSide } from './78-tiles.ts';

/* ===== Resizing display areas (drag) ===== */

// Area key for each handle, and the elements of that area
document.querySelectorAll<HTMLElement>('.hgrip[data-target]').forEach(g => (g.dataset.key = g.dataset.target));
// Scale of each metrics area: response metrics (time response) and stability margins (Bode plot)
const METRIC_SCALE: Record<string, 'ms' | 'msb'> = { metrics: 'ms', margins: 'msb' };
Object.keys(INFO_AREAS).forEach(a =>
  document.querySelectorAll<HTMLElement>(`.hgrip[data-scale="${a}"]`).forEach(g => (g.dataset.key = a)),
);
// Areas scaled as a whole with CSS zoom: the key of the tab -> its element (the third item of the tabs of INFO_AREAS)
export const ZOOM_AREAS: Record<string, string> = Object.fromEntries(
  Object.values(INFO_AREAS).flatMap(d => d.tabs.filter(t => t[2]).map(([k, , el]) => [k, el!])),
);
// Area names shown on the handle while the area is hidden
export const AREA_LABELS: Record<string, string> = {
  ...Object.fromEntries(Object.entries(PLOTS).map(([k, v]) => [k, v.label])),
  diagBox: 'Block diagram',
  ...Object.fromEntries(Object.entries(INFO_AREAS).map(([k, v]) => [k, v.label])),
};
export function refreshGripLabels() {
  qsAll('.hgrip[data-key]').forEach(g => {
    const k = g.dataset.key!; // selected by [data-key]
    const name = AREA_LABELS[k] || 'This area';
    g.dataset.label = T(name);
    g.dataset.msg = T(TXT_COLLAPSED, { name: T(name) });
  });
  qsAll('.hgrip').forEach(g => (g.title = T(TXT_TIP)));
}
refreshGripLabels();
const areaEls = (key: string): HTMLElement[] =>
  INFO_AREAS[key]
    ? [byId(key)]
    : ZOOM_AREAS[key]
      ? [byId(ZOOM_AREAS[key])]
      : PLOTS[key]
        ? [byId(key).closest<HTMLElement>('.plot-wrap, .pz-wrap') || byId(key)]
        : key === 'margins'
          ? [$('margins')]
          : [byId(key)];
export function setHidden(key: string, on: boolean) {
  if (on) layout.hidden[key] = true;
  else delete layout.hidden[key];
  areaEls(key).forEach(el => (el.style.display = on ? 'none' : ''));
  qsAll(`.hgrip[data-key="${key}"]`).forEach(g => g.classList.toggle('collapsed', on));
}

// The width of the settings panel: the default (330 px, at most 40 % of the window), or the width set by dragging the
// border or by the widen button (then up to the window less room for the plots)
function applySideW() {
  const wrap = qs('.wrap');
  if (layout.sideW) {
    wrap.style.setProperty('--sideW', layout.sideW + 'px');
    wrap.style.setProperty('--sideMax', `calc(100vw - ${SIDE_ROOM}px)`);
  } else {
    wrap.style.removeProperty('--sideW');
    wrap.style.removeProperty('--sideMax');
  }
  $('sideWide').setAttribute('aria-pressed', String(!!layout.sideW && layout.sideW >= wideW() - 1));
}
/** Room kept for the plots beside a widened settings panel [px] */
const SIDE_ROOM = 420;
// the width of the widened panel: half the window (at least 480 px), leaving room for the plots
const wideW = () =>
  Math.round(Math.max(240, Math.min(window.innerWidth - SIDE_ROOM, Math.max(480, window.innerWidth / 2))));
export function applyLayout() {
  applySideW();
  Object.entries(METRIC_SCALE).forEach(([id, k]) => {
    const m = byId(id);
    if (layout[k]) m.style.setProperty('--ms', String(layout[k]));
    else m.style.removeProperty('--ms');
  });
  fitTex();
  qsAll('.hgrip[data-target]').forEach(g => {
    const id = g.dataset.target!,
      t = byId(id),
      v = layout.h[id]; // selected by [data-target]
    if (v) {
      t.style.height = v + 'px';
      if (t.id === 'diagBox') t.classList.add('sized');
    } else {
      t.style.height = '';
      if (t.id === 'diagBox') t.classList.remove('sized');
    }
  });
  if (layout.ts) $('tsimRow').style.setProperty('--ts', String(layout.ts));
  else $('tsimRow').style.removeProperty('--ts');
  Object.entries(ZOOM_AREAS).forEach(([k, id]) => {
    const v = layout.zs[k];
    if (v) byId(id).style.setProperty('--zs', String(v));
    else byId(id).style.removeProperty('--zs');
  });
  ['diagBox', ...Object.keys(PLOTS), ...Object.keys(INFO_AREAS)].forEach(k => setHidden(k, isHidden(k)));
  setSideCard(layout.scard);
  setSideCollapsed(!!layout.sideCollapsed);
  setMobileView(layout.mtab || 'plot');
  $('mview').value = layout.mview || 'cards';
  Object.keys(INFO_AREAS).forEach(a => {
    setInfoTab(a, layout.itabs[a]);
    setInfoMin(a, !!layout.imin[a]);
  });
  setShownPanels(layout.panels || DEFAULT_PANELS);
  applyPanels();
  document.querySelectorAll<HTMLElement>('.sub').forEach(s => {
    const f = subFolded(s.dataset.sub ?? '');
    s.classList.toggle('folded', f);
    qs('.sub-h', s).setAttribute('aria-expanded', f ? 'false' : 'true');
  });
}
// Cards of the settings panel: each card gets its key; the heading stays a plain heading (one card is shown at a time)
export const sideCards = [...document.querySelectorAll<HTMLElement>('.side > .card')];
sideCards.forEach((card, i) => {
  card.dataset.card = CARD_KEYS[i];
  const h2 = qs('h2', card),
    body = document.createElement('div');
  body.className = 'card-body';
  while (h2.nextSibling) body.appendChild(h2.nextSibling);
  card.appendChild(body);
});
// Smartphones: the bottom bar shows either the settings or the plots
function setMobileView(v: string) {
  layout.mtab = v === 'set' ? 'set' : 'plot';
  document.body.classList.toggle('m-set', layout.mtab === 'set');
  document.body.classList.toggle('m-plot', layout.mtab === 'plot');
  document
    .querySelectorAll<HTMLElement>('#mnav button')
    .forEach(b => b.classList.toggle('on', b.dataset.m === layout.mtab));
  if (layout.mtab === 'plot') requestAnimationFrame(redraw);
}
document.querySelectorAll<HTMLElement>('#mnav button').forEach(b =>
  b.addEventListener('click', () => {
    const same = layout.mtab === b.dataset.m;
    setMobileView(b.dataset.m ?? 'plot');
    saveLayout();
    if (!same) window.scrollTo(0, 0);
  }),
);
// The menus of the menu bar act on the settings panel or on the plots: what they act on is brought into view. On a
// phone (bottom bar shown) the settings or the plots are shown; a folded settings panel is unfolded
const onPhone = () => getComputedStyle($('mnav')).display !== 'none';
export function showSettings() {
  if (layout.sideCollapsed) setSideCollapsed(false);
  if (onPhone() && layout.mtab !== 'set') setMobileView('set');
}
export function showPlotsOnPhone() {
  if (onPhone() && layout.mtab === 'set') {
    setMobileView('plot');
    saveLayout();
  }
}
function setSideCollapsed(on: boolean) {
  layout.sideCollapsed = !!on;
  qs('.wrap').classList.toggle('side-collapsed', !!on);
  requestAnimationFrame(redraw);
}
$('mview').onchange = () => {
  layout.mview = $('mview').value === 'table' ? 'table' : 'cards';
  // show what was changed
  setInfoTab('tinfo', 'metrics');
  setInfoTab('binfo', 'margins');
  saveLayout();
  redraw();
};
// The widen button: half the window, or back to the default width when it is already widened
$('sideWide').onclick = () => {
  layout.sideW = layout.sideW && layout.sideW >= wideW() - 1 ? null : wideW();
  applySideW();
  saveLayout();
  redraw();
};
$('sideHide').onclick = () => {
  setSideCollapsed(true);
  saveLayout();
};
$('sideOpen').onclick = () => {
  setSideCollapsed(false);
  saveLayout();
};
// The plots in the card shown are drawn again when the settings panel changes width (its border dragged, the widen
// button, the window resized)
let sideWidth = 0;
on('redraw', () => {
  const w = qs('.side').clientWidth;
  if (w === sideWidth) return;
  sideWidth = w;
  if (layout.scard === 'ex') drawExercise();
  else emit('cardShown', layout.scard);
});
// Shows card `key` alone in the settings panel; the button of its drop-down list is marked
// Show the card key in the settings panel, as when it is chosen from the menu bar (also from a block of the block
// diagram): the panel unfolded, on a phone the settings shown, and the choice saved
export function openSideCard(key: string) {
  setSideCard(key);
  separateWindows.get(`card-${sideCardOf(key)}`)?.focus(); // a card in a separate window: its window to the front
  showSettings();
  saveLayout();
}
export function setSideCard(key: string) {
  key = sideCardOf(key);
  layout.scard = key;
  layout.stab = CARD_GROUP[key];
  // a card in a separate window stays shown there; its place in the settings panel says where it is
  sideCards.forEach(c => c.classList.toggle('tab-hidden', c.dataset.card !== key && !poppedCards.has(c.dataset.card!)));
  document
    .querySelectorAll<HTMLElement>('.side > .pop-ph')
    .forEach(p => p.classList.toggle('tab-hidden', p.dataset.card !== key));
  document.querySelectorAll<HTMLElement>('.smenu-btn').forEach(b => {
    const on = b.dataset.group === layout.stab;
    b.classList.toggle('on', on);
    b.setAttribute('aria-current', on ? 'true' : 'false');
  });
  if (key === 'tune') renderTune();
  if (key === 'comp') renderComp();
  if (key === 'ex') drawExercise();
  emit('cardShown', key);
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
function setInfoMin(a: string, on: boolean) {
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
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `imin ${cls}`;
    b.textContent = sign;
    b.setAttribute('aria-controls', (qs('.tsecs', area).id ||= `isecs-${a}`));
    i18nTitle(b, tip);
    b.addEventListener('click', () => {
      setInfoMin(a, on);
      saveLayout();
      requestAnimationFrame(redraw);
    });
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
export function panelsChanged() {
  layout.panels = PANELS.filter(k => shownPanels.has(k));
  saveLayout();
  applyPanels();
  requestAnimationFrame(redraw);
}
// The items of the panels in their menus, from PANEL_DEFS: "Plots to show" before its "All", "Analysis & design"
// after its cards
function buildPanelTabs() {
  const sep = qs('.vb-ddsep', $('panelList'));
  for (const k of PANELS) {
    const d = PANEL_DEFS[k],
      b = document.createElement('button');
    b.className = 'tab';
    b.type = 'button';
    b.dataset.tab = k;
    b.setAttribute('aria-pressed', 'false');
    i18nText(b, d.label);
    if (d.menu === 'plots') $('panelList').insertBefore(b, sep);
    else $('smenuList-ana').append(b);
  }
}
buildPanelTabs();
document.querySelectorAll<HTMLElement>('.tab[data-tab]').forEach(
  t =>
    (t.onclick = () => {
      const k = t.dataset.tab!; // selected by [data-tab]
      if (shownPanels.has(k)) {
        if (shownPanels.size === 1) return;
        shownPanels.delete(k);
      } else shownPanels.add(k);
      panelsChanged();
      showPlotsOnPhone();
    }),
);
// The × at the right end of the title of each panel hides the panel, as its item in "Plots to show" (or "Analysis &
// design") does, where it is shown again; not for the last panel shown
export const TXT_PCLOSE = 'Hide this plot (show it again from "Plots to show")',
  TXT_PCLOSE_ANA = 'Hide this panel (show it again from "Analysis & design")';
PANELS.forEach(k => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'pclose';
  b.dataset.close = k;
  b.textContent = '×';
  i18nTitle(b, $('panelList').querySelector(`.tab[data-tab="${k}"]`) ? TXT_PCLOSE : TXT_PCLOSE_ANA);
  b.disabled = !canLeaveMain(k);
  b.onclick = () => {
    if (!shownPanels.has(k) || !canLeaveMain(k)) return;
    shownPanels.delete(k);
    panelsChanged();
  };
  qs('.h2row', $(`panel-${k}`)).append(b);
});
// The buttons that put a panel under the settings panel (⇤, shown in the plot area) and back (⇥, shown there)
PANELS.forEach(k => {
  const close = qs(`.pclose[data-close="${k}"]`, $(`panel-${k}`));
  (
    [
      ['pside-in', '\u21E4', 'Place under the settings panel', undefined],
      ['pside-out', '\u21E5', 'Return to the plot area', null],
    ] as const
  ).forEach(([cls, sign, tip, index]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pside ${cls}`;
    b.textContent = sign;
    i18nTitle(b, tip);
    b.onclick = () => {
      if (layout.sideCollapsed) setSideCollapsed(false);
      moveSide(k, index);
    };
    close.before(b);
  });
});
// "All" shows the plots of its list ("Plots to show"), not the panels shown from "Analysis & design"
$('panelsAll').onclick = () => {
  $('panelList')
    .querySelectorAll<HTMLElement>('.tab[data-tab]')
    .forEach(t => shownPanels.add(t.dataset.tab!));
  panelsChanged();
  showPlotsOnPhone();
};
// (the drop-down lists of the menu bar: 82-menubar.ts)
$('pcols').onchange = () => {
  const prev = layout.pcols || '2';
  layout.pcols = $('pcols').value;
  // the free layout starts from what was shown (and is kept while a preset is chosen)
  if (layout.pcols === 'free' && !layout.tiles) layout.tiles = tilesFromPreset(prev, [...shownPanels]);
  if (layout.pcols === 'rows' && !layout.rows) layout.rows = rowsFromPreset(prev, [...shownPanels]);
  saveLayout();
  applyPanels();
  requestAnimationFrame(redraw);
};
const TIP = T(TXT_TIP);

// Vertical: height of the block diagram and plots (hidden below half the minimum); the block diagram stops when it
// fills the width
document.querySelectorAll<HTMLElement>('.hgrip[data-target]').forEach(g => {
  const id = g.dataset.target!,
    t = byId(id),
    mn = Number(g.dataset.min),
    mx = Number(g.dataset.max); // selected by [data-target]
  g.title = TIP;
  dragger(
    g,
    'y',
    () => (isHidden(id) ? 0 : t.getBoundingClientRect().height),
    (v: number) => {
      if (v < mn * 0.5) {
        if (!isHidden(id)) setHidden(id, true);
        return;
      }
      if (isHidden(id)) setHidden(id, false);
      v = Math.round(Math.max(mn, Math.min(mx, id === 'diagBox' ? diagMaxH() : Infinity, v)));
      t.style.height = v + 'px';
      layout.h[id] = v;
      if (id === 'diagBox') t.classList.add('sized');
      else scheduleRedraw();
    },
    () => {
      saveLayout();
      redraw();
    },
  );
  g.addEventListener('dblclick', () => {
    delete layout.h[id];
    setHidden(id, false);
    saveLayout();
    applyLayout();
    redraw();
  });
});
// Horizontal: border between the left and right columns
(() => {
  const vs = $('vsplit'),
    side = qs('.side');
  dragger(
    vs,
    'x',
    () => side.getBoundingClientRect().width,
    (v: number) => {
      const max = Math.max(260, window.innerWidth - SIDE_ROOM);
      layout.sideW = Math.round(Math.max(240, Math.min(max, v)));
      applySideW();
      scheduleRedraw();
    },
    () => {
      saveLayout();
      redraw();
    },
  );
  vs.addEventListener('dblclick', () => {
    layout.sideW = null;
    saveLayout();
    applyLayout();
    redraw();
  });
})();
// Everything of the layout back to the defaults, except the open settings tab, the metrics view and the chosen tabs
// under the plots (there is no button for it any more; kept for scripts and tests)
export function resetLayout() {
  const { stab, scard, mview, itabs, mtab } = layout;
  setLayout({ ...defaultLayout(), stab, scard, mview, itabs, mtab });

  saveLayout();
  applyLayout();
  redraw();
}

// "Reset the layout" (File tab of the settings panel)
$('layoutDefault').onclick = () => resetLayout();

// Scale of each section of the areas under the plots (0.6-3x): its value in the layout and how it is shown
function secScale(key: string): { get: () => number | null; set: (v: number | null) => void } {
  const css = (el: HTMLElement, prop: string, v: number | null) =>
    v ? el.style.setProperty(prop, String(v)) : el.style.removeProperty(prop);
  if (key === 'tsim')
    return {
      get: () => layout.ts,
      set: v => {
        layout.ts = v;
        css($('tsimRow'), '--ts', v);
      },
    };
  const mk = METRIC_SCALE[key];
  if (mk)
    return {
      get: () => layout[mk],
      set: v => {
        layout[mk] = v;
        css(byId(key), '--ms', v);
      },
    };
  return {
    get: () => layout.zs[key] ?? null,
    set: v => {
      if (v) layout.zs[key] = v;
      else delete layout.zs[key];
      css(byId(ZOOM_AREAS[key]), '--zs', v);
    },
  };
}
// The handle of an area scales the shown section (each keeps its own scale) and hides the whole area with its
// tabs below 0.4x; double-click shows it with every section at its original size
Object.entries(INFO_AREAS).forEach(([a, d]) =>
  document.querySelectorAll<HTMLElement>(`.hgrip[data-scale="${a}"]`).forEach(g => {
    const K = 100,
      cur = () => secScale(layout.itabs[a] ?? d.tabs[0][0]);
    g.title = TIP;
    dragger(
      g,
      'y',
      () => (isHidden(a) ? 0 : (cur().get() || 1) * K),
      (v: number) => {
        const s = v / K;
        if (s < 0.4) {
          if (!isHidden(a)) setHidden(a, true);
          return;
        }
        if (isHidden(a)) setHidden(a, false);
        cur().set(Math.round(Math.max(0.6, Math.min(3, s)) * 20) / 20); // not applyLayout: it moves the panels
      },
      () => saveLayout(),
    );
    g.addEventListener('dblclick', () => {
      d.tabs.forEach(([k]) => secScale(k).set(null));
      setHidden(a, false);
      setInfoMin(a, false);
      saveLayout();
      applyLayout();
    });
  }),
);
applyLayout();
// Redraw the plots when the right column width changes (e.g. a scrollbar appears)
if (window.ResizeObserver) {
  let lastW = 0;
  new ResizeObserver(es => {
    const w = Math.round(es[0].contentRect.width);
    if (w !== lastW) {
      lastW = w;
      scheduleRedraw();
    }
  }).observe(qs('.main'));
}
