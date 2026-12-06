// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Layout: the arrangements of the panels, the shown panels, the areas under the plots, the stored layout ================= */
import { CARD_GROUP, sideCardOf } from './120-cards.ts';
import { LAYOUT_FORMAT, upgradeLayout } from './145-saved-formats.ts';
import { PANEL_DEFS, PANELS, storedPanels, presetCols, MAX_COLS } from './410-view.ts';

// A valid arrangement in rows from stored data: every panel exactly once (the block diagram, when missing, in a row
// of its own on top; other missing panels together in a new row at the bottom), positive widths; null when nothing
// usable
export function normRows(src: unknown): RowTiles | null {
  if (!src || typeof src !== 'object' || !Array.isArray((src as RowTiles).rows)) return null;
  const seen = new Set<string>(),
    rows: RowTiles['rows'] = [];
  for (const r of (src as RowTiles).rows) {
    if (!r || typeof r !== 'object' || !Array.isArray(r.panels)) continue;
    const panels: string[] = [],
      w: number[] = [];
    (r.panels as unknown[]).forEach((k, i) => {
      if (typeof k !== 'string' || !(PANELS as readonly string[]).includes(k) || seen.has(k)) return;
      seen.add(k);
      const v = Array.isArray(r.w) ? r.w[i] : 1;
      panels.push(k);
      w.push(typeof v === 'number' && isFinite(v) && v > 0 ? Math.min(v, 100) : 1);
    });
    if (panels.length) rows.push({ panels, w });
  }
  if (!rows.length) return null;
  if (!seen.has('diag')) rows.unshift({ panels: ['diag'], w: [1] });
  pushRows(
    rows,
    PANELS.filter(k => !seen.has(k) && k !== 'diag'),
  );
  return { rows };
}
// Adds panels at the bottom in new rows of at most MAX_COLS
function pushRows(rows: RowTiles['rows'], panels: string[]) {
  for (let i = 0; i < panels.length; i += MAX_COLS) {
    const p = panels.slice(i, i + MAX_COLS);
    rows.push({ panels: p, w: p.map(() => 1) });
  }
}
// The arrangement with no row showing more than MAX_COLS panels: the panels beyond go into a new row below (a
// hidden panel shown again comes back in its row, which may be full)
export function splitFullRows(t: RowTiles, shown: Set<string>): RowTiles {
  const rows: RowTiles['rows'] = [];
  t.rows.forEach(r => {
    let cur = { panels: [] as string[], w: [] as number[] },
      n = 0;
    r.panels.forEach((k, j) => {
      if (shown.has(k) && n === MAX_COLS) {
        rows.push(cur);
        cur = { panels: [], w: [] };
        n = 0;
      }
      if (shown.has(k)) n++;
      cur.panels.push(k);
      cur.w.push(r.w[j]);
    });
    rows.push(cur);
  });
  return rows.length === t.rows.length ? t : { rows };
}
// Panels without plots that go after the plots when hidden panels are gathered in rows (the plots then come back
// side by side)
const TEXT_PANELS: string[] = PANELS.filter(k => PANEL_DEFS[k].text);
// The arrangement in rows that looks like a preset layout: the block diagram in a row of its own on top, the other
// shown panels n to a row (1 column: one, 2 columns: two, 1 row: all, at most MAX_COLS); the hidden panels together
// in rows at the bottom, the plots first, so that they come back side by side
export function rowsFromPreset(mode: string, shown: string[]): RowTiles {
  const n = Math.min(MAX_COLS, presetCols(mode, shown)),
    vis = PANELS.filter(k => k !== 'diag' && shown.includes(k)),
    rows: RowTiles['rows'] = [];
  if (shown.includes('diag')) rows.push({ panels: ['diag'], w: [1] });
  for (let i = 0; i < vis.length; i += n) {
    const p = vis.slice(i, i + n);
    rows.push({ panels: p, w: p.map(() => 1) });
  }
  const hidden = PANELS.filter(k => !shown.includes(k));
  pushRows(rows, [...hidden.filter(k => !TEXT_PANELS.includes(k)), ...hidden.filter(k => TEXT_PANELS.includes(k))]);
  return { rows };
}
export const MIN_COL_W = 320; // narrowest column: when the boundary is dragged and when a column is added [px]
// A valid arrangement from stored data: every panel exactly once (missing ones go to the column with the fewest
// panels; the block diagram, missing from arrangements saved before it was a panel, on top of the first column),
// at most MAX_COLS columns, positive widths; null when nothing usable is stored
export function normTiles(src: unknown): Tiles | null {
  if (!src || typeof src !== 'object' || !Array.isArray((src as Tiles).cols)) return null;
  const seen = new Set<string>(),
    cols: Tiles['cols'] = [];
  for (const c of (src as Tiles).cols.slice(0, MAX_COLS)) {
    if (!c || typeof c !== 'object' || !Array.isArray(c.panels)) continue;
    const panels: string[] = [];
    for (const k of c.panels as unknown[])
      if (typeof k === 'string' && (PANELS as readonly string[]).includes(k) && !seen.has(k)) {
        seen.add(k);
        panels.push(k);
      }
    if (!panels.length) continue;
    const w = typeof c.w === 'number' && isFinite(c.w) && c.w > 0 ? Math.min(c.w, 100) : 1;
    cols.push({ w, panels });
  }
  if (!cols.length) return null;
  PANELS.filter(k => !seen.has(k)).forEach(k =>
    k === 'diag' ? cols[0].panels.unshift(k) : fewest(cols).panels.push(k),
  );
  return { cols };
}
function fewest(cols: Tiles['cols']) {
  return cols.reduce((a, c) => (c.panels.length < a.panels.length ? c : a));
}
// The arrangement that looks like a preset layout: the shown panels row by row in 1, 2 or n columns (the block
// diagram, across the whole width in the preset, on top of the first column); the hidden panels go to the column
// with the fewest panels
export function tilesFromPreset(mode: string, shown: string[]): Tiles {
  const vis = PANELS.filter(k => k !== 'diag' && shown.includes(k)),
    n = Math.min(MAX_COLS, presetCols(mode, shown)),
    cols: Tiles['cols'] = Array.from({ length: n }, () => ({ w: 1, panels: [] as string[] }));
  if (shown.includes('diag')) cols[0].panels.push('diag');
  vis.forEach((k, i) => cols[i % n].panels.push(k));
  PANELS.filter(k => !shown.includes(k)).forEach(k => fewest(cols).panels.push(k));
  return { cols };
}
export const LAYOUT_KEY = 'ctrlsim-layout-v1';
// Plots shown (time response, Bode, Nyquist, pole-zero map)
export let shownPanels = new Set<string>(['time']);
// Show these panels (valid keys only; the time response when none)
export function setShownPanels(keys: Iterable<string>) {
  shownPanels = new Set([...keys].filter(k => (PANELS as readonly string[]).includes(k)));
  if (!shownPanels.size) shownPanels.add('time');
}
// The parts of the page shown in separate windows, by id (`panel-<k>`, `card-<k>`, `help`): set only by
// 970-panel-windows.ts (setWindow), read by the others with windowOf / inWindow; not saved
const windows = new Map<string, Window>();
/** The separate window that shows part id (undefined when it is in the page) */
export const windowOf = (id: string): Window | undefined => windows.get(id);
/** Whether part id is shown in a separate window */
export const inWindow = (id: string) => windows.has(id);
/** The ids of the parts shown in separate windows, with their windows */
export const openWindows = () => [...windows];
/** Records that part id is shown in window w (null: back in the page) */
export function setWindow(id: string, w: Window | null) {
  if (w) windows.set(id, w);
  else windows.delete(id);
}
// Whether card k of the settings panel is shown (chosen in the settings panel, or in a separate window)
export function cardShown(k: string) {
  return layout.scard === k || inWindow(`card-${k}`);
}
// The shown panels that are in the plot area (not under the settings panel, not in a separate window)
export function mainShown(): Set<string> {
  return new Set([...shownPanels].filter(k => !layout.side.includes(k) && !inWindow(`panel-${k}`)));
}
// Replace the layout (from a scenario); applyLayout() shows it
export function setLayout(l: Layout) {
  layout = l;
}
/* Areas under the plots: their sections are shown one at a time with tabs, and one handle below the area
   scales the shown section and hides the whole area with its tabs. tabs: [section, tab name]
   (defined before the layout is read: infoTabs checks the stored tabs against it) */
/** A tab of an area under a plot: its key (data-sec of its section in index.html), its name (English; translated),
 *  and the element its handle scales with CSS zoom (none: the metrics, the stability margins and the simulation
 *  time, scaled by their own setting in secScale, 790-layout.ts) */
type InfoTab = [key: string, label: string, zoom?: string];
/* ---- The areas under the plots and their tabs ----
   To add a tab, add it here and its section <div class="tsec" data-sec="key"> to the area in index.html (class
   "tsec tall" for one that needs height); its button, its handle, hiding and the saved choice follow. */
export const INFO_AREAS: Record<string, { label: string; tabs: InfoTab[] }> = {
  tinfo: {
    label: 'Response metrics and simulation time',
    tabs: [
      ['metrics', 'Response metrics'],
      ['so2', 'Second-order approximation', 'so2Wrap'],
      ['modes', 'Modes', 'modesWrap'],
      ['tsim', 'Simulation time'],
      ['tdisp', 'Display', 'timeOpts'],
    ],
  },
  binfo: {
    label: 'Bode plot details',
    tabs: [
      ['bodeopts', 'Curves', 'bodeOpts'],
      ['margins', 'Stability margins'],
      ['sinein', 'Sine input', 'sineWrap'],
      ['freqtime', 'Frequency and time response', 'ftWrap'],
      ['gainphase', 'Gain and phase', 'gpWrap'],
      ['bodeasym', 'Break frequencies', 'bodeAsym'],
      ['bodenote', 'Note', 'bodeNote'],
    ],
  },
  ninfo: {
    label: 'Nyquist plot details',
    tabs: [
      ['nyqopts', 'Options', 'nyqOpts'],
      ['nyqcrit', 'Nyquist criterion', 'nyqCrit'],
      ['nyqmap', 'Contour mapping', 'nyqMapWrap'],
      ['nyqnote', 'Note', 'nyqNote'],
    ],
  },
  pinfo: {
    label: 'Pole-zero map details',
    tabs: [
      ['pzopts', 'Display', 'pzOpts'],
      ['pzbanner', 'Stability', 'pzBanner'],
      ['pzrange', 'Gain ranges', 'pzRange'],
      ['pzrules', 'Locus rules', 'pzRulesBox'],
      ['pztable', 'Pole list', 'pzTable'],
      ['pznote', 'Note', 'pzNote'],
      ['pzhelp', 'How to use', 'pzHelp'],
    ],
  },
};
// The layout of a first visit: the one place that lists every item of the layout with its default (used at start,
// by resetLayout and for scenarios without a layout, 800-scenarios.ts). A new item is added here, to the Layout type
// and, if it is stored, to readLayout (and, if older layouts need it, a step in 145-saved-formats.ts)
export function defaultLayout(): Layout {
  return {
    sideW: null,
    h: {},
    texFs: null,
    loopFs: null,
    ms: null,
    msb: null,
    ts: null,
    zs: {},
    hidden: {},
    subs: {},
    panels: null,
    pcols: null,
    tiles: null,
    rows: null,
    stab: 'sys',
    scard: 'plant',
    sideCollapsed: false,
    mview: 'cards',
    itabs: {},
    imin: {},
    wins: [],
    side: [],
    mtab: 'plot',
  };
}
export let layout: Layout = defaultLayout();
// Selected tab of each area: a known section, else the first
function infoTabs(src: unknown): Record<string, string> {
  const r: Record<string, string> = {},
    o = src && typeof src === 'object' ? (src as Record<string, unknown>) : {};
  Object.entries(INFO_AREAS).forEach(([a, d]) => {
    const v = o[a];
    if (typeof v === 'string' && d.tabs.some(([k]) => k === v)) r[a] = v;
  });
  return r;
}
// Panels under the settings panel: known panels, each once
function sideKeys(src: unknown): string[] {
  return Array.isArray(src) ? PANELS.filter(k => src.includes(k)).sort((a, b) => src.indexOf(a) - src.indexOf(b)) : [];
}
// Separate windows to open again: entries with an id and finite numbers, each id once
function winPlaces(src: unknown): WinPlace[] {
  if (!Array.isArray(src)) return [];
  const ok = (e: Partial<WinPlace>) =>
    typeof e?.id === 'string' && [e.x, e.y, e.w, e.h].every(v => typeof v === 'number' && Number.isFinite(v));
  return (src as Partial<WinPlace>[])
    .filter(ok)
    .filter((e, i, a) => a.findIndex(o => o.id === e.id) === i)
    .map(e => ({ id: e.id!, x: e.x!, y: e.y!, w: e.w!, h: e.h! }));
}
// Minimized areas: the known areas set to true
function infoMins(src: unknown): Record<string, boolean> {
  const o = src && typeof src === 'object' ? (src as Record<string, unknown>) : {};
  return Object.fromEntries(
    Object.keys(INFO_AREAS)
      .filter(a => o[a] === true)
      .map(a => [a, true]),
  );
}
// A layout from stored data of any format (the browser, a scenario): brought to the current format, then only known
// keys with valid values are taken; the others keep their defaults
export function readLayout(stored: unknown): Layout {
  const L: Layout = defaultLayout(),
    src = upgradeLayout(stored);
  if (!src) return L;
  const num = (v: unknown, lo: number, hi: number): number | null =>
    typeof v === 'number' && isFinite(v) && v >= lo && v <= hi ? v : null;
  const nums = (o: unknown, lo: number, hi: number) =>
    Object.fromEntries(
      Object.entries(o && typeof o === 'object' ? o : {}).flatMap(([k, v]) => {
        const x = num(v, lo, hi);
        return x === null ? [] : [[k, x]];
      }),
    ) as Record<string, number>;
  const bools = (o: unknown) =>
    Object.fromEntries(
      Object.entries(o && typeof o === 'object' ? o : {}).filter(([, v]) => typeof v === 'boolean'),
    ) as Record<string, boolean>;
  L.sideW = num(src.sideW, 150, 2000);
  L.texFs = num(src.texFs, 4, 80);
  L.loopFs = num(src.loopFs, 4, 80);
  L.ms = num(src.ms, 0.3, 5);
  L.msb = num(src.msb, 0.3, 5);
  L.ts = num(src.ts, 0.3, 5);
  L.h = nums(src.h, 0, 5000);
  L.zs = nums(src.zs, 0.3, 5);
  L.hidden = bools(src.hidden);
  L.subs = bools(src.subs);
  L.panels = storedPanels(src.panels);
  if (['1', '2', 'row', 'free', 'rows'].includes(src.pcols)) L.pcols = src.pcols;
  L.tiles = normTiles(src.tiles);
  L.rows = normRows(src.rows);
  L.scard = sideCardOf(src.scard, src.stab);
  L.stab = CARD_GROUP[L.scard];
  L.sideCollapsed = src.sideCollapsed === true;
  if (src.mview === 'table') L.mview = 'table';
  L.itabs = infoTabs(src.itabs);
  L.imin = infoMins(src.imin);
  L.side = sideKeys(src.side);
  L.wins = winPlaces(src.wins);
  if (src.mtab === 'set') L.mtab = 'set';
  return L;
}
try {
  layout = readLayout(JSON.parse(localStorage.getItem(LAYOUT_KEY) || 'null'));
} catch (e) {}
export function saveLayout() {
  try {
    localStorage.setItem(LAYOUT_KEY, JSON.stringify({ format: LAYOUT_FORMAT, ...layout }));
  } catch (e) {}
}
export const isHidden = (key: string) => !!layout.hidden[key];
// Subsections of the input forms (examples, properties, syntax, dead time): click the heading to show/hide (hidden by default)
export const subFolded = (key: string) => !(layout.subs && layout.subs[key] === false);
