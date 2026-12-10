// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ===== Arrangement and height of the plot panels =====
   Height (every layout): the bottom edge of a panel changes the heights of all its plots by the same ratio.
   Free arrangement (Layout: "Free"):
   The panels sit in columns side by side; each column stacks its panels without gaps. The ⠿ handle (or the
   title) of a panel moves it: within a column, to another column or into a new column (up to MAX_COLS). The
   boundary between two columns changes their widths; the plots keep their own height handles. On a narrow
   screen the columns are shown one below the other.
   The stored arrangement is read and checked in 410-view.ts (normTiles); 790-layout.ts applies it. */
import { $, byId, i18nTitle, qs, qsAll } from './400-dom.ts';
import { MAX_COLS, PANELS, panelsHost, presetCols, showArrangement } from './410-view.ts';
import { layout, mainShown, inWindow, saveLayout, shownPanels } from './420-layout.ts';
import { MIN_COL_W, rowsFromPreset, splitFullRows, tilesFromPreset } from './415-arrangements.ts';
import { LOOP_TFS, loopBox, renderFormulas } from './550-formulas.ts';
import { results } from './130-state.ts';
import { POLE_TFS, polesBox, renderPoles } from './560-poles-table.ts';
import { redraw, scheduleRedraw } from './620-update.ts';
import { arrangeRows, dropAtRows, moveRowTile, stepRowTile } from './770-rows.ts';
import type { RowDrop } from './770-rows.ts';

// ---- Operations on the arrangement (no page access)

/** Where a panel is dropped: before the index-th shown panel of column col (index = number shown: at the end),
    or into a new column inserted before column newCol (newCol = number of columns: at the right end) */
type TileDrop = { col: number; index: number } | { newCol: number };

// The arrangement after moving panel k to the drop place; columns left without panels are removed
export function moveTile(t: Tiles, k: string, to: TileDrop, shown: Set<string>): Tiles {
  const cols = t.cols.map(c => ({ w: c.w, panels: c.panels.filter(p => p !== k) })),
    visW = t.cols.filter(c => c.panels.some(p => shown.has(p))).map(c => c.w);
  if ('newCol' in to) {
    if (t.cols.length >= MAX_COLS && !t.cols.some(c => c.panels.length === 1 && c.panels[0] === k)) return t;
    const w = visW.length ? visW.reduce((a, b) => a + b, 0) / visW.length : 1; // average width of the shown
    cols.splice(Math.max(0, Math.min(to.newCol, cols.length)), 0, { w, panels: [k] });
  } else {
    const c = cols[to.col];
    if (!c) return t;
    const vis = c.panels.filter(p => shown.has(p)),
      before = vis[to.index];
    if (before !== undefined) c.panels.splice(c.panels.indexOf(before), 0, k);
    else if (vis.length) c.panels.splice(c.panels.indexOf(vis[vis.length - 1]) + 1, 0, k);
    else c.panels.push(k);
  }
  return { cols: cols.filter(c => c.panels.length) };
}

// The drop place for moving panel k one step with the arrow keys (null: it cannot go further that way)
export function stepTile(
  t: Tiles,
  k: string,
  dir: 'up' | 'down' | 'left' | 'right',
  shown: Set<string>,
): TileDrop | null {
  const visCols = t.cols.map((c, i) => ({ i, vis: c.panels.filter(p => shown.has(p)) })).filter(c => c.vis.length),
    at = visCols.findIndex(c => c.vis.includes(k));
  if (at < 0) return null;
  const { i, vis } = visCols[at],
    pos = vis.indexOf(k);
  if (dir === 'up') return pos > 0 ? { col: i, index: pos - 1 } : null;
  if (dir === 'down') return pos < vis.length - 1 ? { col: i, index: pos + 1 } : null; // after the next one
  const next = visCols[at + (dir === 'left' ? -1 : 1)];
  if (next) return { col: next.i, index: Math.min(pos, next.vis.length) };
  // at the outer edge: a new column there, if the panel shares its column with another
  if (vis.length < 2 || t.cols.length >= MAX_COLS) return null;
  return { newCol: dir === 'left' ? 0 : t.cols.length };
}

// ---- The page

function narrow() {
  return typeof matchMedia === 'function' && matchMedia('(max-width:920px)').matches; // same as the CSS
}
// Whether the panels area has room for one more shown column
function roomForColumn() {
  return panelsHost().getBoundingClientRect().width / (panelsHost().querySelectorAll('.pcol').length + 1) >= MIN_COL_W;
}
function panelOf(k: string) {
  return byId(`panel-${k}`);
}
// Puts panel k into el, unless it is shown in a separate window
function put(el: HTMLElement, k: string) {
  if (!inWindow(`panel-${k}`)) el.append(panelOf(k));
}
/** The arrangement chosen in its menu (View settings › Plot arrangement): a preset, the rows or the free columns;
 *  the rows and the free columns start from what was shown (and are kept while a preset is chosen) */
export function choosePreset(mode: string) {
  const prev = layout.pcols || '2';
  layout.pcols = mode;
  if (mode === 'free' && !layout.tiles) layout.tiles = tilesFromPreset(prev, [...shownPanels]);
  if (mode === 'rows' && !layout.rows) layout.rows = rowsFromPreset(prev, [...shownPanels]);
}
// Puts the panels into their columns (free), their rows (rows) or back into the grid of the preset layouts
export function arrangePanels(mode: string) {
  const host = panelsHost(),
    focus = document.activeElement,
    free = mode === 'free';
  host.classList.toggle('free', free);
  host.classList.toggle('rows', mode === 'rows');
  PANELS.forEach(k => {
    panelOf(k).style.flexGrow = ''; // the width in a row
    put(host, k);
  });
  host.querySelectorAll('.pcol, .pcol-grip, .prow').forEach(e => e.remove());
  if (mode === 'rows') arrangeRows(host);
  if (free && layout.tiles) {
    let prev = -1;
    const shown = mainShown();
    layout.tiles.cols.forEach((c, i) => {
      if (!c.panels.some(k => shown.has(k))) return; // only hidden panels: the column is not shown
      if (prev >= 0) host.append(makeGrip(prev, i));
      const col = document.createElement('div');
      col.className = 'pcol';
      col.dataset.col = String(i);
      col.style.flexGrow = String(c.w);
      c.panels.forEach(k => put(col, k));
      host.append(col);
      prev = i;
    });
  }
  const side = $('sidePanels');
  layout.side.forEach(k => put(side, k));
  side.classList.toggle(
    'on',
    layout.side.some(k => shownPanels.has(k) && !inWindow(`panel-${k}`)),
  );
  if (focus && focus !== document.activeElement) (focus as HTMLElement).focus?.(); // moving a node loses the focus
}
// Switches to the free layout, starting from what the preset layout shows (the arrangement in rows is kept as it is)
function ensureFree() {
  if (layout.pcols === 'rows') {
    if (!layout.rows) {
      layout.rows = rowsFromPreset('2', [...mainShown()]);
      applyPanels();
    }
    return;
  }
  if (layout.pcols === 'free' && layout.tiles) return;
  layout.tiles = tilesFromPreset(layout.pcols || '2', [...mainShown()]);
  layout.pcols = 'free';
  applyPanels();
}
function moveTo(k: string, to: TileDrop) {
  if (!layout.tiles) return;
  layout.side = layout.side.filter(o => o !== k); // a panel from under the settings panel
  layout.tiles = moveTile(layout.tiles, k, to, mainShown());
  saveLayout();
  applyPanels();
  requestAnimationFrame(redraw);
}

// The boundary between two shown columns: drag to share their width, arrow keys, double-click for equal widths
function makeGrip(left: number, right: number) {
  const g = document.createElement('div');
  g.className = 'pcol-grip';
  g.tabIndex = 0;
  g.setAttribute('role', 'separator');
  g.setAttribute('aria-orientation', 'vertical');
  i18nTitle(g, 'Drag to change the widths of the columns (arrow keys; double-click: equal widths)');
  const cols = () => layout.tiles?.cols ?? [],
    els = () => [left, right].map(i => qs(`.pcol[data-col="${i}"]`, panelsHost())) as [HTMLElement, HTMLElement],
    share = (fracLeft: number) => {
      const c = cols(),
        sum = c[left].w + c[right].w;
      c[left].w = sum * fracLeft;
      c[right].w = sum - c[left].w;
      const [l, r] = els();
      l.style.flexGrow = String(c[left].w);
      r.style.flexGrow = String(c[right].w);
      scheduleRedraw();
    },
    widths = () => els().map(e => e.getBoundingClientRect().width) as [number, number];
  g.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault();
    const [wl, wr] = widths(),
      total = wl + wr,
      x0 = e.clientX;
    g.classList.add('drag');
    g.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const lo = Math.min(MIN_COL_W, total / 2);
      share(Math.max(lo, Math.min(total - lo, wl + ev.clientX - x0)) / total);
    };
    const up = () => {
      g.classList.remove('drag');
      g.removeEventListener('pointermove', move);
      g.removeEventListener('pointerup', up);
      g.removeEventListener('pointercancel', up);
      saveLayout();
      redraw();
    };
    g.addEventListener('pointermove', move);
    g.addEventListener('pointerup', up);
    g.addEventListener('pointercancel', up);
  });
  g.addEventListener('dblclick', () => {
    share(0.5);
    saveLayout();
  });
  g.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const [wl, wr] = widths();
    share(Math.max(0.15, Math.min(0.85, wl / (wl + wr) + (e.key === 'ArrowLeft' ? -0.05 : 0.05))));
    saveLayout();
  });
  return g;
}

// Where a panel dragged to (x, y) would go, and the line that shows it (relative to the panels area)
function dropAt(k: string, x: number, y: number): { to: TileDrop; line: [number, number, number, number] } | null {
  const host = panelsHost(),
    hr = host.getBoundingClientRect(),
    t = layout.tiles,
    cols = [...host.querySelectorAll<HTMLElement>('.pcol')];
  if (!t || !cols.length) return null;
  const rects = cols.map(c => c.getBoundingClientRect()),
    dist = rects.map(r => (x < r.left ? r.left - x : x > r.right ? x - r.right : 0)),
    n = dist.indexOf(Math.min(...dist)),
    r = rects[n],
    full = Number(cols[n].dataset.col),
    edge = Math.min(48, r.width / 5),
    alone = cols[n].querySelectorAll('.tabpanel').length === 1 && !!cols[n].querySelector(`#panel-${k}`),
    canAdd = !alone && t.cols.length < MAX_COLS && roomForColumn();
  if (canAdd && x < r.left + edge) return { to: { newCol: full }, line: [r.left - hr.left - 7, 0, 3, hr.height] };
  if (canAdd && x > r.right - edge)
    return { to: { newCol: full + 1 }, line: [Math.min(r.right - hr.left + 4, hr.width - 3), 0, 3, hr.height] };
  const cards = ([...cols[n].children] as HTMLElement[]).filter(
      c => c.style.display !== 'none' && c.id !== `panel-${k}`,
    ),
    index = cards.filter(c => {
      const cr = c.getBoundingClientRect();
      return cr.top + cr.height / 2 < y;
    }).length,
    ly =
      index < cards.length
        ? cards[index].getBoundingClientRect().top - 7
        : cards.length
          ? cards[cards.length - 1].getBoundingClientRect().bottom + 4
          : r.top;
  // index counts the shown panels other than k; moveTile counts them without k as well
  return { to: { col: full, index }, line: [r.left - hr.left, ly - hr.top, r.width, 3] };
}

// ---- Panels under the settings panel (layout.side), at its width; the plot area keeps at least one panel

// Whether panel k may leave the plot area (moved under the settings panel or hidden)
export function canLeaveMain(k: string) {
  return layout.side.includes(k) || mainShown().size > 1;
}
/** Puts panel k under the settings panel before the index-th one shown there (at the end without index), or back
    into the plot area (index null) */
export function moveSide(k: string, index?: number | null) {
  const s = layout.side.filter(o => o !== k);
  if (index !== null) {
    if (!canLeaveMain(k)) return;
    const shown = s.filter(o => shownPanels.has(o));
    s.splice(index === undefined || index >= shown.length ? s.length : s.indexOf(shown[index]), 0, k);
  }
  layout.side = s;
  saveLayout();
  applyPanels();
  requestAnimationFrame(redraw);
}
// Where under the settings panel a panel dragged to (x, y) would go, and the line that shows it (relative to the
// list of panels there); null outside the settings panel or when it is folded
function dropSide(k: string, x: number, y: number): { index: number; line: [number, number, number, number] } | null {
  const host = $('sidePanels'),
    r = qs('.side').getBoundingClientRect();
  if (layout.sideCollapsed || x < r.left || x > r.right || !canLeaveMain(k)) return null;
  const hr = host.getBoundingClientRect(),
    cards = [...host.querySelectorAll<HTMLElement>(':scope > .tabpanel')].filter(
      c => c.style.display !== 'none' && c.id !== `panel-${k}`,
    ),
    index = cards.filter(c => {
      const cr = c.getBoundingClientRect();
      return cr.top + cr.height / 2 < y;
    }).length,
    ly =
      index < cards.length
        ? cards[index].getBoundingClientRect().top - 7
        : cards.length
          ? cards[cards.length - 1].getBoundingClientRect().bottom + 4
          : hr.top;
  return { index, line: [0, ly - hr.top, hr.width, 3] };
}

// Dragging a panel by its handle or title
function startMove(e: PointerEvent, k: string) {
  // not from a button of the title, nor in a separate window (its pointer events do not reach this window)
  if (
    e.button !== 0 ||
    narrow() ||
    inWindow(`panel-${k}`) ||
    (e.target as HTMLElement).closest('button:not(.pmove), [data-csv]')
  )
    return;
  const x0 = e.clientX,
    y0 = e.clientY,
    line = $('panelDrop'),
    sideLine = $('sideDrop');
  const rows = () => layout.pcols === 'rows';
  let on = false,
    side: ReturnType<typeof dropSide> = null,
    drop: ReturnType<typeof dropAt> | ReturnType<typeof dropAtRows> = null;
  const place = (el: HTMLElement, d: { line: number[] } | null) => {
    el.style.display = d ? 'block' : 'none';
    if (d) [el.style.left, el.style.top, el.style.width, el.style.height] = d.line.map(v => `${v}px`);
  };
  const show = (d: typeof drop) => {
    place(line, d);
    place(sideLine, side);
  };
  const move = (ev: PointerEvent) => {
    if (!on) {
      if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5) return;
      on = true;
      ensureFree();
      panelOf(k).classList.add('dragging');
      document.body.classList.add('pdrag');
    }
    side = dropSide(k, ev.clientX, ev.clientY);
    drop = side ? null : rows() ? dropAtRows(k, ev.clientX, ev.clientY) : dropAt(k, ev.clientX, ev.clientY);
    show(drop);
  };
  const stop = (apply: boolean) => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', cancel);
    window.removeEventListener('keydown', esc, true);
    panelOf(k).classList.remove('dragging');
    document.body.classList.remove('pdrag');
    const s = side;
    side = null;
    show(null);
    if (on && apply && s) moveSide(k, s.index);
    else if (on && apply && drop) {
      if ('row' in drop.to || 'newRow' in drop.to) moveRowTo(k, drop.to);
      else moveTo(k, drop.to);
    }
  };
  const up = () => stop(true),
    cancel = () => stop(false),
    esc = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.stopPropagation();
        stop(false);
      }
    };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', cancel);
  window.addEventListener('keydown', esc, true);
}

// The ⠿ handle of each panel; the arrow keys move the panel one step
const KEY_DIR: Record<string, 'up' | 'down' | 'left' | 'right'> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
};
PANELS.forEach(k => {
  const row = qs('.h2row', panelOf(k)),
    h = document.createElement('button');
  h.className = 'pmove';
  h.type = 'button';
  h.innerHTML = '<span aria-hidden="true">⠿</span>'; // the title is its name
  i18nTitle(h, 'Drag to move this plot (arrow keys also move it)');
  row.prepend(h);
  row.addEventListener('pointerdown', e => startMove(e, k));
  h.addEventListener('keydown', e => {
    const dir = KEY_DIR[e.key];
    if (!dir || narrow()) return;
    e.preventDefault();
    ensureFree();
    if (layout.pcols === 'rows') {
      const to = layout.rows && stepRowTile(layout.rows, k, dir, mainShown());
      if (to) moveRowTo(k, to);
    } else {
      const to = layout.tiles && stepTile(layout.tiles, k, dir, mainShown());
      if (to && !('newCol' in to && !roomForColumn())) moveTo(k, to);
    }
    h.focus();
  });
});

// The transfer functions of the loop chosen with the buttons of their panel
LOOP_TFS.forEach(([k]) => (loopBox(k).onchange = renderFormulas));
// The transfer functions whose poles are listed, chosen with the buttons of their panel
POLE_TFS.forEach(([k]) => (polesBox(k).onchange = () => renderPoles(results())));
// Moves panel k in the arrangement in rows and shows the result
function moveRowTo(k: string, to: RowDrop) {
  if (!layout.rows) return;
  layout.side = layout.side.filter(o => o !== k);
  layout.rows = moveRowTile(layout.rows, k, to, mainShown());
  saveLayout();
  applyPanels();
  requestAnimationFrame(redraw);
}
// Plot selection (multiple allowed) and layout
export function applyPanels() {
  PANELS.forEach(k => {
    const on = shownPanels.has(k);
    $(`panel-${k}`).style.display = on ? '' : 'none';
    const t = qs(`.tab[data-tab="${k}"]`);
    t.classList.toggle('on', on);
    t.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  if (!mainShown().size) layout.side = []; // the plot area always shows a panel
  // the last panel shown in the plot area cannot be hidden: its × is not available
  qsAll<HTMLButtonElement>('.pclose').forEach(b => (b.disabled = !canLeaveMain(b.dataset.close!)));
  PANELS.forEach(k => {
    // made in 790-layout.ts and 970-panel-windows.ts
    panelOf(k)
      .querySelectorAll<HTMLButtonElement>('.pside-in, .pwin-out')
      .forEach(b => (b.disabled = !canLeaveMain(k)));
  });
  const mode = layout.pcols || '2',
    shown = mainShown();
  if (mode === 'free' && !layout.tiles) layout.tiles = tilesFromPreset('2', [...shown]);
  if (mode === 'rows' && !layout.rows) layout.rows = rowsFromPreset('2', [...shown]);
  if (layout.rows) layout.rows = splitFullRows(layout.rows, shown);
  showArrangement(mode);
  panelsHost().style.setProperty('--pcols', String(presetCols(mode, shown)));
  arrangePanels(mode);
}
