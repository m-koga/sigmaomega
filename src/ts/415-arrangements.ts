// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Arrangements of the panels in rows and in columns: valid ones from stored data, and from a preset ================= */
import { PANEL_DEFS } from './125-panels.ts';
import { MAX_COLS, PANELS, presetCols } from './410-view.ts';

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
