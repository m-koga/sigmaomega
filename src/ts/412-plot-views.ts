// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= The zoomed views of the plots: the axis ranges set by the user ================= */
import { PLOTS } from './120-cards.ts';

/** Zoomed view of a plot (axis ranges set by the user; a missing axis is automatic) */
interface PlotView {
  x?: [number, number];
  y?: [number, number];
}
export const PLOT_VIEWS: Record<string, PlotView> = {};
// Zoomable plots, plots sharing the horizontal axis and plots zooming both axes together, from PLOTS
const plotKeys = Object.keys(PLOTS);
export const PLOT_IDS: string[] = plotKeys.filter(k => PLOTS[k].zoom);
const LINKX: Record<string, string> = Object.fromEntries(
  plotKeys.flatMap(k => (PLOTS[k].linkX ? [[k, PLOTS[k].linkX]] : [])),
);
export const KEEP_ASPECT: Record<string, boolean> = Object.fromEntries(plotKeys.map(k => [k, !!PLOTS[k].keepAspect]));
export function setPlotView(id: string, axis: 'x' | 'y', range: [number, number]) {
  (PLOT_VIEWS[id] = PLOT_VIEWS[id] || {})[axis] = range;
  if (axis === 'x' && LINKX[id]) (PLOT_VIEWS[LINKX[id]] = PLOT_VIEWS[LINKX[id]] || {}).x = [range[0], range[1]];
}
export function resetPlotView(id: string) {
  delete PLOT_VIEWS[id];
  const o = LINKX[id];
  if (o && PLOT_VIEWS[o]) {
    delete PLOT_VIEWS[o].x;
    if (!PLOT_VIEWS[o].y) delete PLOT_VIEWS[o];
  }
}
export const toU = (v: number, lx: boolean) => (lx ? Math.log10(v) : v),
  fromU = (u: number, lx: boolean) => (lx ? Math.pow(10, u) : u);
