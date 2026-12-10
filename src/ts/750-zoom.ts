// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Zoom and pan of the plots: wheel, drag, double-click and the buttons under each plot ================= */
// PLOT_VIEWS[id] = {x:[min,max], y:[min,max]} set by the user; absent = automatic range
import { byId, i18nText, i18nTitle, panZoom, pointerAt } from './400-dom.ts';
import { KEEP_ASPECT, PLOT_IDS, fromU, resetPlotView, setPlotView, toU } from './412-plot-views.ts';
import { saveCanvasPNG } from './450-plot.ts';
import { scheduleRedraw } from './620-update.ts';

// Help text of a zoomable plot and its buttons: [data-z, tooltip, text (translated when it is a word)]
export const ZOOM_HELP =
  'Wheel: zoom (Shift: horizontal only, Alt: vertical only) / Drag: pan / Double-click: show all';
export const ZOOM_BUTTONS: [string, string, string][] = [
  ['in', 'Zoom in', '＋'],
  ['out', 'Zoom out', '−'],
  ['fit', 'Show the whole plot', 'Fit'],
  ['png', 'Save as a PNG image', 'PNG'],
];
PLOT_IDS.forEach(id => {
  const cv = byId<HTMLCanvasElement>(id),
    tb = document.createElement('div');
  i18nTitle(cv, ZOOM_HELP);
  tb.className = 'plot-tools';
  tb.dataset.for = id;
  ZOOM_BUTTONS.forEach(([z, tip, text]) => {
    const b = document.createElement('button');
    b.dataset.z = z;
    i18nTitle(b, tip);
    if (z === 'fit') i18nText(b, text);
    else b.textContent = text;
    tb.append(b);
  });
  cv.after(tb);
});
function zoomPlot(cv: HTMLCanvasElement, f: number, mx: number, my: number, ax: { x: boolean; y: boolean }) {
  const t = cv._tf;
  if (!t) return;
  if (ax.x) {
    const a = toU(t.xmin, t.lx),
      b = toU(t.xmax, t.lx),
      u = a + ((mx - t.m.l) / t.pw) * (b - a);
    setPlotView(cv.id, 'x', [fromU(u - (u - a) / f, t.lx), fromU(u + (b - u) / f, t.lx)]);
  }
  if (ax.y) {
    const a = t.ymin,
      b = t.ymax,
      u = b - ((my - t.m.t) / t.ph) * (b - a);
    setPlotView(cv.id, 'y', [u - (u - a) / f, u + (b - u) / f]);
  }
  scheduleRedraw();
}
PLOT_IDS.forEach(id => {
  const cv = byId<HTMLCanvasElement>(id);
  panZoom<{ x: number; y: number; t: PlotTransform }>(cv, {
    // Shift: only the horizontal axis, Alt: only the vertical one (both for a plot that keeps its aspect)
    zoom: (f, e) => {
      const both = KEEP_ASPECT[id] || (!e.shiftKey && !e.altKey);
      zoomPlot(cv, f, ...pointerAt(cv, e), { x: both || e.shiftKey, y: both || e.altKey });
    },
    start: e => (cv._tf ? { x: e.clientX, y: e.clientY, t: { ...cv._tf } } : null),
    move: (drag, e) => {
      const t = drag.t;
      const a = toU(t.xmin, t.lx),
        b = toU(t.xmax, t.lx),
        du = (-(e.clientX - drag.x) / t.pw) * (b - a);
      const dy = ((e.clientY - drag.y) / t.ph) * (t.ymax - t.ymin);
      setPlotView(id, 'x', [fromU(a + du, t.lx), fromU(b + du, t.lx)]);
      setPlotView(id, 'y', [t.ymin + dy, t.ymax + dy]);
      scheduleRedraw();
    },
    reset: () => {
      resetPlotView(id);
      scheduleRedraw();
    },
  });
});
document.querySelectorAll<HTMLElement>('.plot-tools').forEach(tb =>
  tb.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('button[data-z]');
    if (!b) return;
    const cv = byId<HTMLCanvasElement>(tb.dataset.for ?? '');
    if (b.dataset.z === 'png') {
      saveCanvasPNG(cv);
      return;
    }
    const t = cv._tf;
    if (!t) return;
    if (b.dataset.z === 'fit') {
      resetPlotView(cv.id);
      scheduleRedraw();
      return;
    }
    zoomPlot(cv, b.dataset.z === 'in' ? 1.4 : 1 / 1.4, t.m.l + t.pw / 2, t.m.t + t.ph / 2, { x: true, y: true });
  }),
);
