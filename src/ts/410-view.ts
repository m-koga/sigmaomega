// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= View basics: colours, the panels of the plot area and the options of the plots (their zoomed views: 412) ================= */
import { PANEL_DEFS } from './125-panels.ts';
import { $ } from './400-dom.ts';
import type { PanelKey } from './125-panels.ts';

/* Colours of the plots, by role (the colours of the page itself are in src/css/010-base.css) */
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
export const PANELS = Object.keys(PANEL_DEFS) as PanelKey[];
/** The element that holds the panels of the plot area (in rows or columns: 770-rows.ts, 780-tiles.ts) */
export const panelsHost = () => $('panels');
/** Show the arrangement of the panels in its menu (View settings › Plot arrangement; chosen there in 790-layout.ts) */
export const showArrangement = (mode: string) => ($('pcols').value = mode);
// Panels shown when nothing is stored
export const DEFAULT_PANELS = ['diag', 'time', 'tf'];
// Shown panels from stored data (valid keys only, in their order; null when none). Lists of older layouts get the
// panels added since then by 145-saved-formats.ts first.
export function storedPanels(panels: unknown): string[] | null {
  if (!Array.isArray(panels)) return null;
  const p = PANELS.filter(k => panels.includes(k)) as string[];
  return p.length ? p : null;
}
// Number of grid columns of a preset layout (1 column, 2 columns, 1 row) for the shown panels; the block diagram
// is not counted: it lies on top across the whole width
export function presetCols(mode: string, shown: Iterable<string>): number {
  const n = [...shown].filter(k => k !== 'diag' && (PANELS as readonly string[]).includes(k)).length;
  return Math.max(1, mode === '1' ? 1 : mode === 'row' ? n : Math.min(2, n));
}
export const MAX_COLS = 4; // columns of the free layout (780-tiles.ts)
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
