// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Definitions: the panels of the plot area and the areas of tabs under them ================= */

/* ---- Panels of the plot area ----
   In their order. Each panel is one entry: the build makes its card in the page from it (scripts/panels.ts): the
   title row with its buttons, its plots (canvases of PLOTS, 120-cards.ts) or its box, and the area of tabs under it.
   What a table cannot say is written in src/index.html as a part, <template data-part="panel:KEY:…">: "title" (in
   place of the <h2>), "head" (after the title), "body" (in place of the plots or the box; <!--plot:ID--> there puts a
   plot of PLOTS) and "after" (below them). To add a panel: an entry here; what is drawn in it registered by the file
   that draws it (onPanel or on('computed'), 050-hooks.ts); for a plot, its canvases in PLOTS; with csv, its CSV in
   CSV_EXPORTS (760-export.ts). Its item in the menu is made from the entry.
     label: the item in the menu (English, translated through the dictionary); menu: 'plots' ("Plots to show")
     or 'ana' ("Analysis & design"); text: a panel without a plot (when hidden panels are gathered in rows, the
     plots come first, so that they come back side by side); title: its heading when it is not the label; csv: a
     button that saves its data (true: of a plot; a text: the tooltip); code: the buttons MATLAB and Python;
     plots: its canvases; box: its box of text [id, class, least and greatest height]; info: its area of tabs;
     cls: a class of the card */
export const PANEL_DEFS = {
  diag: { label: 'Block diagram', menu: 'plots', text: false, cls: 'diagram' },
  time: { label: 'Time response', menu: 'plots', text: false, csv: true, info: 'tinfo' },
  // the transfer functions C(s), P(s)
  tf: {
    label: 'Transfer functions',
    menu: 'plots',
    text: true,
    title: 'Transfer functions P(s), C(s)',
    code: true,
    csv: 'Save the coefficients of these transfer functions as a CSV file',
  },
  // the transfer functions of the loop L(s), S(s), T(s), Gyr(s), Gyd(s)
  loop: {
    label: 'Loop transfer functions',
    menu: 'plots',
    text: true,
    code: true,
    csv: 'Save the coefficients of these transfer functions as a CSV file',
  },
  // the poles of P(s), C(s) and of the transfer functions of the loop (a table)
  poles: { label: 'Poles and zeros', menu: 'plots', text: true },
  // the characteristic equation, the Routh table at the current setting, and the first column with k as a letter
  routh: {
    label: 'Routh–Hurwitz test',
    menu: 'ana',
    text: true,
    title: 'Routh–Hurwitz stability test',
    box: ['routhBox', 'routh-box', 120, 2000],
  },
  // the system type, the error constants of L(s) and the steady-state errors
  sse: {
    label: 'Steady-state error',
    menu: 'ana',
    text: true,
    title: 'System type and steady-state error',
    box: ['sseBox', 'routh-box', 120, 2000],
  },
  bode: { label: 'Bode plot', menu: 'plots', text: false, csv: true, plots: ['cvG', 'cvPh'], info: 'binfo' },
  nyq: {
    label: 'Nyquist plot',
    menu: 'plots',
    text: false,
    title: 'Nyquist plot of the open-loop L(jω)',
    csv: true,
    plots: ['cvN'],
    info: 'ninfo',
  },
  // the gain of L(jω) against its phase, over the M contours of the closed loop
  nich: {
    label: 'Nichols chart',
    menu: 'plots',
    text: false,
    title: 'Nichols chart of the open-loop L(jω)',
    csv: true,
    plots: ['cvNi'],
  },
  pz: {
    label: 'Pole-zero map',
    menu: 'plots',
    text: false,
    title: 'Poles and zeros in the complex plane',
    csv: true,
    info: 'pinfo',
  },
} as const satisfies Record<string, PanelDef>;
export type PanelKey = keyof typeof PANEL_DEFS;
/** The tooltips of the buttons of a panel's title row */
export const PANEL_TOOLS = {
  csv: 'Save the data of this plot as a CSV file',
  csvLabel: 'Save data (CSV)',
  matlab: 'Copy these transfer functions as MATLAB code (Control System Toolbox)',
  python: 'Copy these transfer functions as Python code (python-control; the dead time by a Padé approximation)',
};

/* ---- The areas under the plots and their tabs ----
   Their sections are shown one at a time with tabs, and one handle below the area scales the shown section and
   hides the whole area with its tabs (defined before the layout is read: infoTabs checks the stored tabs against
   it). The build makes the area in its panel (info of PANEL_DEFS) with a section for each tab. A section holds its
   part <template data-part="sec:KEY"> of src/index.html, or else one empty box (its class BOX, its id ZOOM or ID).
   To add a tab, add it here (with its part when the box is not enough); its button, its handle, hiding and the saved
   choice follow. */
/** A tab of an area under a plot: its key (data-sec of its section), its name (English; translated), the element
 *  its handle scales with CSS zoom (none: the metrics, the stability margins and the simulation time, scaled by
 *  their own setting in secScale, 790-layout.ts), and how its section is made: tall (it needs height), box (the
 *  class of its box; 'zoomable' when not given) and id (of its box when it has no zoom) */
type InfoTab = [key: string, label: string, zoom?: string, sec?: { tall?: boolean; box?: string; id?: string }];
export const INFO_AREAS: Record<string, { label: string; tabs: InfoTab[] }> = {
  tinfo: {
    label: 'Response metrics and simulation time',
    tabs: [
      ['metrics', 'Response metrics'],
      ['so2', 'Second-order approximation', 'so2Wrap', { tall: true }],
      ['modes', 'Modes', 'modesWrap', { tall: true }],
      ['tsim', 'Simulation time'],
      ['tdisp', 'Display', 'timeOpts'],
    ],
  },
  binfo: {
    label: 'Bode plot details',
    tabs: [
      ['bodeopts', 'Curves', 'bodeOpts'],
      ['margins', 'Stability margins', undefined, { box: 'metrics', id: 'margins' }],
      ['sinein', 'Sine input', 'sineWrap'],
      ['freqtime', 'Frequency and time response', 'ftWrap', { tall: true }],
      ['gainphase', 'Gain and phase', 'gpWrap', { tall: true }],
      ['bodeasym', 'Break frequencies', 'bodeAsym', { tall: true }],
      ['bodenote', 'Note', 'bodeNote', { tall: true, box: 'note zoomable' }],
    ],
  },
  ninfo: {
    label: 'Nyquist plot details',
    tabs: [
      ['nyqopts', 'Options', 'nyqOpts'],
      ['nyqcrit', 'Nyquist criterion', 'nyqCrit', { tall: true }],
      ['nyqmap', 'Contour mapping', 'nyqMapWrap', { tall: true }],
      ['nyqnote', 'Note', 'nyqNote'],
    ],
  },
  pinfo: {
    label: 'Pole-zero map details',
    tabs: [
      ['pzopts', 'Display', 'pzOpts'],
      ['pzbanner', 'Stability', 'pzBanner', { box: 'banner zoomable' }],
      ['pzrange', 'Gain ranges', 'pzRange', { box: 'note zoomable' }],
      ['pzrules', 'Locus rules', 'pzRulesBox', { tall: true }],
      ['pztable', 'Pole list', 'pzTable'],
      ['pznote', 'Note', 'pzNote', { box: 'note zoomable' }],
      ['pzhelp', 'How to use', 'pzHelp'],
    ],
  },
};
