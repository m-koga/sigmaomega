// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Types shared by the page script =================
   Declarations only: the build ignores .d.ts files. This file has no import or export, so its types are
   global and need no import; types that come from a function refer to its module with import(). */

/** Polynomial coefficients, highest power first: [1, 3, 2] is s^2 + 3s + 2 */
type Poly = number[];
/** Complex number [re, im] */
type Complex = [number, number];

/** Definition of a numeric setting (slider and number box) */
interface ParamDef {
  /** label (English, translated; TeX between \\( \\)) */
  label: string;
  /** slider range and step */
  min: number;
  max: number;
  step: number;
  /** initial value */
  val: number;
  /** limits of a typed value (typed values may leave the slider range) */
  hard: readonly [number, number];
  /** short plain symbol for tables, legends and file names (KP, β); default: the key */
  sym?: string;
  /** values offered by "Values around the current setting" in the parameter sweep (default: ×0.5, ×1, ×2, ×4) */
  sweep?: number[];
  [extra: string]: unknown;
}
type ParamDefs = Record<string, ParamDef>;

/** One design specification: checked or not, and its limit */
interface SpecItem {
  on: boolean;
  v: number;
}
/** Definition of a design specification (SPECS in 110-kinds.ts) */
interface SpecDef {
  /** text before the limit, in English (translated through the dictionary) */
  label: string;
  /** unit of the limit and of the measured value ('' when none) */
  unit: string;
  /** smallest limit that can be typed */
  low: number;
  /** 'max': the measured value must be ≤ the limit; 'min': ≥ */
  bound: 'max' | 'min';
  /** default: checked or not, and the limit */
  on: boolean;
  v: number;
}
/** The design specifications (the keys of SPECS), and whether they are drawn on the plots */
type Specs = Record<SpecKey, SpecItem> & { show: boolean };

/** The numeric parameters with sliders: one for each entry of the parameter tables (ALL_PARAMS of 100-parameters.ts,
 *  with the physical models of 090-physical-models.ts), so that a parameter is added in its table only */
type ParamValues = Record<keyof typeof import('./100-parameters.ts').ALL_PARAMS, number>;
/** State of the simulator (the settings panel); saved in scenarios: the parameters, and the other settings */
interface State extends ParamValues {
  // 2-DOF weights
  tdof: boolean;
  // reference, noise, disturbance, saturation
  refType: string;
  dOn: boolean;
  nOn: boolean; // add the measurement noise (of standard deviation noise)
  dOnMeas: boolean;
  sat: boolean;
  aw: boolean;
  Tsim: number;
  /** plant kind ('first', 'second', ..., 'custom') */
  plant: string;
  /** controller kind ('P', 'PI', 'PID', ..., 'lead', 'lag', 'custom') */
  mode: string;
  /** last PID-type mode chosen (for "Convert from PID settings") */
  lastPid?: string;
  // plant entered as a transfer function
  cNumStr: string;
  cDenStr: string;
  cNum: Poly;
  cDen: Poly;
  cUnstable: boolean;
  L_custom: number;
  // controller entered as a transfer function
  ccNumStr: string;
  ccDenStr: string;
  ccNum: Poly;
  ccDen: Poly;
  ccUnstable: boolean;
  ccTouched?: boolean;
  spec: Specs;
  tune: { method: string; type: string; lam: number | null };
  /** lead/lag compensator design: kind, target phase margin [deg], gain Kc, allowance θ [deg] */
  comp: { method: string; pm: number; kc: number; theta: number; wc: number | null; zeta: number; wn: number };
  /** feedforward and cascade control (370-structures.ts): the structure, K_ff (null: 1/P(0)), K_d and T_m of the
   *  disturbance feedforward, the actuator K1/(T1 s + 1) and the inner PI K_c, T_i of the cascade (the step
   *  disturbance is that of the settings, dOn, d, td); on: both responses drawn in the time response, their metrics
   *  under it, and the structure in the block diagram */
  ffc: {
    on: boolean;
    kind: 'ref' | 'dist' | 'cascade';
    kff: number | null;
    kd: number;
    tm: number;
    k1: number;
    t1: number;
    kc: number;
    ti: number;
  };
  /** estimation exercise: its number, and the response read (the step response or the Bode plot) */
  ex: { n: number; kind: 'step' | 'bode' };
  /** the self-check exercise: its kind and number */
  quiz: { n: number; kind: import('./320-quiz.ts').QuizKind };
  /** design task: its number and kind (specifications of the step response, stability margins, or a compensator) */
  task: { n: number; kind: import('./340-design-task.ts').DesignKind };
  sweep: { on: boolean; p: NumKey; vals: number[] };
  /** frequency range of the Bode plot set by hand [rad/s]; sig: what the automatic range depended on then */
  wr: { on: boolean; lo: number; hi: number; sig: string };
}

/** Free arrangement of the plot panels: columns side by side, each with its panels from top to bottom.
    Every panel is in one column, also the hidden ones (so that they come back in their place).
    w: relative width of the column */
interface Tiles {
  cols: { w: number; panels: string[] }[];
}

/** Arrangement of the plot panels in rows (Layout: "Rows"): rows from top to bottom, each with its panels side by
    side (1-4 shown in a row). Every panel is in one row, also the hidden ones (so that they come back in their
    place). w: relative width of each panel in its row (same length as panels) */
interface RowTiles {
  rows: { panels: string[]; w: number[] }[];
}

/** Layout of the page (saved in the browser and optionally in scenarios) */
/** A separate window: what it holds and where it was */
interface WinPlace {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}
interface Layout {
  sideW: number | null;
  /** heights of plots and areas, by element id */
  h: Record<string, number>;
  /** size (px) of the formulas of the transfer functions panel and of the loop transfer functions panel */
  texFs: number | null;
  loopFs: number | null;
  ms: number | null;
  msb: number | null;
  ts: number | null;
  /** scale of zoomable areas, by key */
  zs: Record<string, number>;
  hidden: Record<string, boolean>;
  subs: Record<string, boolean>;
  panels: string[] | null;
  /** '1', '2', 'row' or 'free' (tiles) */
  pcols: string | null;
  tiles: Tiles | null;
  /** arrangement in rows (Layout: "Rows") */
  rows: RowTiles | null;
  stab: string;
  /** the card shown in the settings panel (stab: its drop-down list) */
  scard: string;
  sideCollapsed: boolean;
  mview: 'cards' | 'table';
  /** selected tab of each area under a plot (INFO_AREAS): area -> section */
  itabs: Record<string, string>;
  /** areas under a plot shown as their tab bar only (minimized) */
  imin: Record<string, boolean>;
  /** the parts shown in separate windows when the page was left (id `panel-<k>`, `card-<k>` or `help`), with the
      place and size of each window on the screen, to open them again (View settings) */
  wins: WinPlace[];
  /** panels placed under the settings panel, in their order (the others are in the plot area) */
  side: string[];
  mtab: 'plot' | 'set';
}

/** Translation dictionary: English text → language code → translation */
type I18nDict = Record<
  string,
  Partial<Record<Exclude<keyof typeof import('./015-languages.ts').LANGUAGES, 'en'>, string>>
>;
/** Values inserted into a translated string ({name} placeholders) */
type TVars = Record<string, string | number>;

// ---- globals provided by the page or the environment
/** MathJax (loaded from a CDN; may be missing) */
declare var MathJax: any;
/** claude.ai artifact viewer API (only inside the viewer) */
declare var claude: { use(name: string): Promise<any> } | undefined;
// Functions the script puts on window: renderTeX is called by MathJax when it has loaded (src/index.html);
// diagViewReset shows the whole block diagram after a new drawing (830-diagram-zoom.ts)
interface Window {
  renderTeX?: () => void;
  diagViewReset?: () => void;
}

/** A scenario: the settings (and optionally the layout) saved in the browser, in a file, as text or in a link */
interface Scenario {
  app?: string;
  format?: number;
  version?: string;
  name?: string;
  note?: string;
  /** settings (the keys of State that are saved) */
  S: Partial<State>;
  layout?: Partial<Layout>;
  /** check boxes of the plots */
  view?: Record<string, boolean>;
  /** time of saving (ISO 8601) */
  saved?: string;
}

/** Coordinates of a drawn plot, kept on its canvas for zooming, panning and the cursor readout */
interface PlotTransform {
  m: { l: number; r: number; t: number; b: number };
  pw: number;
  ph: number;
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
  /** logarithmic x axis */
  lx: boolean;
}
interface HTMLCanvasElement {
  _tf?: PlotTransform;
}

/** Rational function num/den (descending powers) */
interface Rational {
  num: Poly;
  den: Poly;
}
/** Plant: rational part and dead time L [s] */
interface TF extends Rational {
  L: number;
}
/** State space of a proper rational function (controllable canonical form), discretized by discretize() */
interface StateSpace {
  n: number;
  c: number[];
  D: number;
  /** denominator normalized to a monic polynomial */
  dn: number[];
  Ad?: number[][];
  Bd?: number[];
}
/** State space after discretize(): x[k+1] = Ad x[k] + Bd u[k] */
interface DiscreteSS extends StateSpace {
  Ad: number[][];
  Bd: number[];
}
/** Keys of the numeric settings in State (sliders and number boxes) */
type NumKey = { [K in keyof State]-?: State[K] extends number ? K : never }[keyof State];

// Results of the main computations (inferred from the functions that make them)
/** The output of a response at any time t and its derivative (a loop solved exactly, 158-exact-loop.ts) */
type ExactAt = (t: number) => { y: number; dy: number };
/** A simulated response (160-simulation.ts): the recorded times, r, y and u, the IAE, whether it diverged, the
 *  substeps between two points, and (a loop solved exactly) the output at any time */
type SimResult = {
  T: number[];
  R: number[];
  Y: number[];
  U: number[];
  iae: number;
  diverged: boolean;
  substeps: number;
  exact?: ExactAt | null;
};
type FreqResult = ReturnType<typeof import('./150-frequency.ts').freqResp>;
type BodeSeries = ReturnType<typeof import('./150-frequency.ts').bodeSeries>;
type StepMetrics = ReturnType<typeof import('./160-simulation.ts').stepMetrics>;

/** Handle of setTimeout */
type Timer = ReturnType<typeof setTimeout>;

type PZResult = ReturnType<typeof import('./170-loop.ts').computePZ>;
type SpecKey = keyof typeof import('./110-kinds.ts').SPECS;
/** Result of one specification: checked or not, whether it applies, measured value, met or not */
interface SpecResult {
  key: SpecKey;
  on: boolean;
  applicable: boolean;
  value: number | null;
  ok: boolean | null;
  /** text shown when value is null and the specification applies (English; '∞', 'Not settled') */
  none?: string;
}
type SpecEval = Record<SpecKey, SpecResult>;
/** One run of the parameter sweep */
interface SweepRun {
  v: number;
  sim: SimResult;
  fr: FreqResult;
  /** frequency response over the Bode range set by hand (null: automatic) */
  frB: FreqResult | null;
  pz: PZResult;
  mt: StepMetrics | null;
  ev: SpecEval;
  stable: boolean;
}
/** Closed-loop poles on the root locus for the gain factor k */
interface LocusPoint {
  k: number;
  r: Complex[];
}
/** A point of the pole-zero map: pp/pz plant pole/zero, cp/cz controller pole/zero, cl closed-loop pole,
 *  sw closed-loop pole of sweep run i (value v), rl root locus */
interface PZPoint {
  z: Complex;
  k: string;
  i?: number;
  v?: number;
}
/** View of the pole-zero map: centre and scale [px per unit] */
interface PZView {
  cx: number;
  cy: number;
  k: number;
}
/** A held response drawn for comparison: the output y and the control input u, and its label ('' for "Held n") */
interface Ghost {
  T: number[];
  Y: number[];
  U: number[];
  label: string;
}

/** Options of plot(): curves, ranges, labels and extra marks */
interface PlotSeries {
  x: number[];
  y: number[];
  color: string;
  width?: number;
  dash?: number[];
  name?: string;
}
interface PlotLine {
  v: number;
  color: string;
  dash?: number[];
  label?: string;
}
interface PlotOptions {
  series: PlotSeries[];
  xmin: number;
  xmax: number;
  /** vertical range (automatic when missing) */
  ymin?: number;
  ymax?: number;
  xlog?: boolean;
  xlabel?: string;
  ylabel?: string;
  hlines?: PlotLine[];
  vlines?: PlotLine[];
  yticks?: (lo: number, hi: number) => number[];
  circles?: { cx: number; cy: number; r: number; color: string; width?: number; dash?: number[] }[];
  bands?: { x0: number; x1: number; y0: number; y1: number; fill: string; stroke?: string }[];
  segs?: { x0: number; x1: number; y: number; color: string; dash?: number[] }[];
  /** place of the legend: top right (default) or bottom left */
  legend?: 'tr' | 'bl';
  /** marks: × (default) or a small circle */
  points?: PlotPoint[];
}
/** A panel of the plot area (PANEL_DEFS in 410-view.ts) */
interface PanelDef {
  /** its item in the menu, in English */
  label: string;
  /** the menu with its item: "Plots to show" or "Analysis & design" */
  menu: 'plots' | 'ana';
  /** a panel without a plot */
  text: boolean;
  /** its heading, when it is not the label (English; translated) */
  title?: string;
  /** a button that saves its data as CSV (CSV_EXPORTS): true for the data of a plot, or the tooltip */
  csv?: true | string;
  /** the buttons that copy its transfer functions as MATLAB and Python code */
  code?: true;
  /** its canvases (keys of PLOTS), each with the handle of its height */
  plots?: readonly string[];
  /** its box of text: id, class, and the least and greatest height of its handle */
  box?: readonly [id: string, cls: string, min: number, max: number];
  /** its area of tabs (a key of INFO_AREAS) */
  info?: string;
  /** a class of its card */
  cls?: string;
}
/** A point marked on a plot */
interface PlotPoint {
  x: number;
  y: number;
  color: string;
  shape?: 'x' | 'o';
}
/** Label and value of a metric */
type Metric = [string, string];
/** A kind of plant (110-kinds.ts: PLANTS) */
interface PlantType {
  /** name in the menu (English; translated) */
  name: string;
  /** parameters shown as sliders */
  p: NumKey[];
  /** formula with symbols (null: entered as a transfer function) */
  tex: string | null;
  /** right-hand side of P(s)= with the numbers substituted */
  texNum: (p: State) => string;
  /** transfer function, with the dead time L */
  tf: (p: State) => TF;
  /** the plant alone is unstable (counts in the Nyquist criterion) */
  unstable?: (p: State) => boolean;
  /** a physical model: what it is, its input and output, and its equations (English; translated) */
  model?: string;
  /** a physical model: its figure (SVG markup), shown in the plant card */
  figure?: string;
  /** a physical model: how its transfer function follows from its equations, in the physical parameters (lines of TeX:
   *  the Laplace transform, P(s), and what it means for the gain, ωn, ζ or the time constants) */
  tfTeX?: string[];
}
