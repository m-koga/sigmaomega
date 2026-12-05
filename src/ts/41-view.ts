// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= View basics: colours, the panels of the plot area, the views of the plots and their options ================= */
import { PLOTS } from './10-definitions.ts';

/* Colours of the plots, by role (the colours of the page itself are in style.css) */
export const COLORS = {
  // axes and text
  text: '#1b1d22', // axis names and legend text
  tick: '#666b75', // tick labels
  grid: '#ecebe6', // grid lines
  gridDecade: '#e4e2dc', // decade lines of a logarithmic axis
  gridMinor: '#f3f2ee', // 2 … 9 × 10^n lines of a logarithmic axis
  zeroLine: '#c9c6be', // zero line, imaginary axis of the Nyquist plot
  frame: '#bdb9b0', // frame of the plot area
  axisPZ: '#9a968c', // real and imaginary axes of the pole-zero map
  legendBack: 'rgba(255,255,255,.88)',
  legendBackPZ: 'rgba(255,255,255,.9)',
  white: '#fff', // outline of dots, background of saved PNG files
  // signals and curves
  reference: '#666b75', // reference r
  output: '#1f5fbf', // output y, L(jω), ωgc, ω > 0 of the Nyquist plot, plant poles and zeros
  input: '#d9822b', // control input u, C(jω), controller poles and zeros
  plant: '#2e7d32', // P(jω), and the response of the plant alone in the time response
  sensitivity: '#8e24aa', // S(jω), Ms circle and limit line
  complementary: '#00897b', // T(jω)
  disturbanceTF: '#8d6e63', // Gyd(jω)
  referenceTF: '#33363d', // Gyr(jω)
  negativeFreq: '#9aa0aa', // ω < 0 of the Nyquist plot
  zeroDb: '#888', // 0 dB line
  locus: '#7b4fa3', // root locus
  locusAxis: 'rgba(123,79,163,.25)', // real-axis segments of the root locus
  locusRules: '#00838f', // asymptotes, breakaway points, imaginary-axis crossings, departure and arrival angles
  nyqCrossing: '#00838f', // crossings of the Nyquist plot with the real axis to the left of −1
  asymptote: '#d81b60', // straight-line approximation of the gain of L(jω) and its break frequencies (a color apart
  // from the blue of L, which it covers away from the breaks)
  minPhase: '#ef6c00', // the minimum-phase system with the same gain (tab "Gain and phase" under the Bode plot)
  mContour: 'rgba(110,110,120,.45)', // M contours of the Nichols chart
  approx: '#d81b60', // second-order approximation of the time response (dashed)
  // the straight lines of the factors of L(jω) that add up to its asymptotes (K/s^q, each pole or zero, dead time)
  asymParts: ['#ef6c00', '#2e7d32', '#6a1b9a', '#00838f', '#9e9d24', '#5d4037', '#1565c0', '#c62828'],
  mLabel: 'rgba(90,90,100,.9)', // their labels
  dampingGrid: 'rgba(123,79,163,.35)', // ζ–ωn grid lines
  dampingLabel: 'rgba(123,79,163,.8)', // ζ–ωn grid labels
  // limits and specifications
  alert: '#c62828', // saturation limits, disturbance time, −180°, ωpc, −1 point, overshoot limit, closed-loop poles
  spec: '#2e7d32', // specification lines: settling band, error limits, GM, PM, Ms circle, design region
  specBand: 'rgba(46,125,50,.16)', // settling band
  rightHalfPlane: 'rgba(198,40,40,0.06)', // unstable half of the pole-zero map
  outsideRegion: 'rgba(60,60,60,.07)', // outside the design region of the pole specifications
};
/* ---- Panels of the plot area ----
   In their order. To add a panel: an entry here; its <div class="card tabpanel" id="panel-KEY"> with a
   <div class="h2row"><h2>…</h2></div> in src/index.html (where its × is added); what is drawn in it registered by
   the file that draws it (onPanel or on('computed'), 05-hooks.ts); and, for a plot, its canvases in PLOTS (10-definitions.ts) and its CSV in CSV_EXPORTS
   (76-export.ts, with a button data-csv="KEY"). Its item in the menu is made from the entry.
     label: the item in the menu (English, translated through the dictionary); menu: 'plots' ("Plots to show")
     or 'ana' ("Analysis & design"); text: a panel without a plot (when hidden panels are gathered in rows, the
     plots come first, so that they come back side by side) */
export const PANEL_DEFS = {
  diag: { label: 'Block diagram', menu: 'plots', text: false },
  time: { label: 'Time response', menu: 'plots', text: false },
  // the transfer functions C(s), P(s)
  tf: { label: 'Transfer functions', menu: 'plots', text: true },
  // the transfer functions of the loop L(s), S(s), T(s), Gyr(s), Gyd(s)
  loop: { label: 'Loop transfer functions', menu: 'plots', text: true },
  // the poles of P(s), C(s) and of the transfer functions of the loop (a table)
  poles: { label: 'Poles and zeros', menu: 'plots', text: true },
  routh: { label: 'Routh–Hurwitz test', menu: 'ana', text: true },
  // the system type and the steady-state errors
  sse: { label: 'Steady-state error', menu: 'ana', text: true },
  bode: { label: 'Bode plot', menu: 'plots', text: false },
  nyq: { label: 'Nyquist plot', menu: 'plots', text: false },
  nich: { label: 'Nichols chart', menu: 'plots', text: false },
  pz: { label: 'Pole-zero map', menu: 'plots', text: false },
} as const satisfies Record<string, PanelDef>;
export type PanelKey = keyof typeof PANEL_DEFS;
export const PANELS = Object.keys(PANEL_DEFS) as PanelKey[];
// Panels shown when nothing is stored
export const DEFAULT_PANELS = ['diag', 'time', 'tf'];
// Version of the stored panel list: before 2 the transfer functions and before 3 the block diagram were not panels
// but always shown above the plots
export const PANELS_V = 3;
// Hidden areas from stored data without the formulas: hidden with their own handle before they became a panel
// (now the panel is hidden instead, see storedPanels)
export function withoutTex(hidden: Record<string, boolean>): Record<string, boolean> {
  const r = { ...hidden };
  delete r.tex;
  return r;
}
// Shown panels from stored data (valid keys only; null when none). A list saved before the transfer functions
// became a panel gets them added, unless they had been hidden with their handle; one saved before the block diagram
// became a panel gets it added (it was always shown).
export function storedPanels(panels: unknown, pv: unknown, hidden: unknown): string[] | null {
  if (!Array.isArray(panels)) return null;
  const p = PANELS.filter(k => panels.includes(k)) as string[];
  if (!p.length) return null;
  const v = typeof pv === 'number' ? pv : 1,
    texHidden = !!hidden && typeof hidden === 'object' && (hidden as Record<string, unknown>).tex === true;
  if (v < 2 && !texHidden) p.push('tf');
  if (v < 3) p.push('diag');
  return PANELS.filter(k => p.includes(k));
}
// Number of grid columns of a preset layout (1 column, 2 columns, 1 row) for the shown panels; the block diagram
// is not counted: it lies on top across the whole width
export function presetCols(mode: string, shown: Iterable<string>): number {
  const n = [...shown].filter(k => k !== 'diag' && (PANELS as readonly string[]).includes(k)).length;
  return Math.max(1, mode === '1' ? 1 : mode === 'row' ? n : Math.min(2, n));
}
export const MAX_COLS = 4; // columns of the free layout (78-tiles.ts)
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

/* ---- Options of the plots: the curves, marks and tables shown, chosen with the check boxes of the panels ----
   The options are kept here; the check boxes show them. A change of a box sets its option before the handlers of
   the box run (a listener of the whole page, in the capture phase), so the plots read the options, never the boxes.
   The options are saved with a scenario (viewOptions). diagPlant: the block diagram panel shows the plant alone
   (its radio button diagLoop: the feedback system). */
const VIEW_DEFAULTS = {
  bodeL: true,
  bodeP: false,
  bodeC: false,
  bodeS: false,
  bodeT: false,
  bodeD: false,
  bodeR: false,
  bodeA: false,
  bodeAc: false,
  timePlant: false,
  diagPlant: false,
  timeSO2: false,
  timeModes: false,
  loopL: true,
  loopS: false,
  loopT: false,
  loopR: true,
  loopD: false,
  polesP: true,
  polesC: true,
  polesL: false,
  polesS: false,
  polesT: true,
  polesR: false,
  polesD: false,
  nyqMs: true,
  nyqCount: false,
  pzPlant: true,
  pzCtrl: false,
  pzCL: true,
  pzLocus: true,
  pzRules: false,
  pzGrid: false,
};
export type ViewKey = keyof typeof VIEW_DEFAULTS;
export const VIEW_KEYS = Object.keys(VIEW_DEFAULTS) as ViewKey[];
const VIEW: Record<ViewKey, boolean> = { ...VIEW_DEFAULTS };
const isViewKey = (k: string): k is ViewKey => Object.hasOwn(VIEW_DEFAULTS, k);
/** Whether an option of the plots is on */
export const viewOn = (k: ViewKey): boolean => VIEW[k];
/** Turn an option of the plots on or off, and show it in its check box */
export function setViewOn(k: ViewKey, on: boolean) {
  VIEW[k] = on;
  showViewBox(k);
}
// The check box of an option as the option (and the radio button of the feedback system as the opposite of diagPlant)
function showViewBox(k: ViewKey) {
  const el = document.getElementById(k) as HTMLInputElement | null;
  if (el) el.checked = VIEW[k];
  const loop = document.getElementById('diagLoop') as HTMLInputElement | null;
  if (k === 'diagPlant' && loop) loop.checked = !VIEW[k];
}
/** The options, as saved with a scenario */
export const viewOptions = (): Record<string, boolean> => ({ ...VIEW });
// A change of a check box (by the user, or a change event sent by a script) sets its option first
document.addEventListener(
  'change',
  e => {
    const el = e.target as HTMLInputElement | null;
    if (!el || typeof el.id !== 'string') return;
    if (isViewKey(el.id)) VIEW[el.id] = el.checked;
    else if (el.id === 'diagLoop') VIEW.diagPlant = !el.checked;
  },
  true,
);
VIEW_KEYS.forEach(showViewBox);
