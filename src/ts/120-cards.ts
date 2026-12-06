// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Definitions: the plots and the cards of the settings panel ================= */

/* ---- Plots ----
   To add a plot, put its canvas in a <div class="plot-wrap"> of index.html (with a <div class="hgrip"> below it for
   its height), add an entry to PLOTS (and its label's translations in i18n.json) and draw it in update().
   Zoomable plots get the wheel and drag zoom and the ＋ − Fit PNG buttons; PNG saving, hiding the area and
   the hidden-area handle follow from the entry. */
interface PlotDef {
  /** name on the handle of the area while it is hidden (English; translated) */
  label: string;
  /** name of the PNG file, without the extension */
  file: string;
  /** zoomed with the wheel, by dragging and with the buttons (the pole-zero map has its own controls) */
  zoom: boolean;
  /** plot sharing the horizontal axis (zoomed together) */
  linkX?: string;
  /** both axes zoom together (equal scales) */
  keepAspect?: boolean;
}
export const PLOTS: Record<string, PlotDef> = {
  cvY: { label: 'Output y(t) plot', file: 'output_y', zoom: true, linkX: 'cvU' },
  cvU: { label: 'Control input u(t) plot', file: 'control_input_u', zoom: true, linkX: 'cvY' },
  cvG: { label: 'Gain plot', file: 'bode_gain', zoom: true, linkX: 'cvPh' },
  cvPh: { label: 'Phase plot', file: 'bode_phase', zoom: true, linkX: 'cvG' },
  cvN: { label: 'Nyquist plot', file: 'nyquist', zoom: true, keepAspect: true },
  cvNi: { label: 'Nichols chart', file: 'nichols', zoom: true },
  cvPZ: { label: 'Pole-zero map plot', file: 'pole_zero_map', zoom: false },
};

/* ---- Cards of the settings panel ----
   Chosen one at a time from four drop-down lists (System setup, Analysis & design, Exercises, File); only the chosen
   card is shown. The cards of the exercises are listed by their kinds (820-menubar.ts). The keys follow the order of the cards in src/index.html. */
export const CARD_KEYS: string[] = [
  'plant',
  'ctrl',
  'ref',
  'dist',
  'noise',
  'sat',
  'spec',
  'tune',
  'comp',
  'ff',
  'sweep',
  'ex',
  'quiz',
  'task',
  'scen',
  'compare',
];
// The drop-down list of each card
export const CARD_GROUP: Record<string, string> = {
  plant: 'sys',
  ctrl: 'sys',
  ref: 'sys',
  dist: 'sys',
  noise: 'sys',
  sat: 'sys',
  spec: 'ana',
  tune: 'ana',
  comp: 'ana',
  ff: 'ana',
  ex: 'exer',
  sweep: 'ana',
  quiz: 'exer',
  task: 'exer',
  scen: 'file',
  compare: 'file',
};
// the lists whose items are the cards themselves (Exercises lists the kinds of its cards: 820-menubar.ts)
export const CARD_GROUPS = ['sys', 'ana', 'file'];
// Cards renamed since: the reference, disturbance and noise card (input) was split into three in 1.131.0
const CARD_RENAMED: Record<string, string> = { input: 'ref' };
// The card to show from stored data: a known card (or the card that took the place of a renamed one), else the first
// card of the stored group (stab, the tab of the versions before 1.60), else the plant
export function sideCardOf(scard: unknown, stab?: unknown): string {
  if (typeof scard === 'string' && Object.hasOwn(CARD_RENAMED, scard)) return CARD_RENAMED[scard];
  if (typeof scard === 'string' && CARD_KEYS.includes(scard)) return scard;
  return CARD_KEYS.find(k => CARD_GROUP[k] === stab) ?? 'plant';
}
