// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Layout: the shown panels, the separate windows, the areas under the plots, the stored layout (the arrangements: 415) ================= */
import { CARD_GROUP, sideCardOf } from './120-cards.ts';
import { LAYOUT_FORMAT, upgradeLayout } from './145-saved-formats.ts';
import { INFO_AREAS } from './125-panels.ts';
import { PANELS, storedPanels } from './410-view.ts';
import { normRows, normTiles } from './415-arrangements.ts';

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
