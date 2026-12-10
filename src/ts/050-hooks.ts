// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Hooks: the named moments where a file adds what it does, without the file that runs them knowing it ================= */
// A file may import only from the files before it. When a later file has to act at a moment run by an earlier one
// (update() draws, a card is shown, scenario settings replace the current ones), the later file registers a handler
// here with on(), and the earlier file runs them with emit(). Handlers run in the order they were registered, which
// is the order of the files.

type PanelKey = import('./125-panels.ts').PanelKey;
type Results = import('./130-state.ts').Results;
type PZFrame = import('./500-pole-zero-map.ts').PZFrame;
type LocusRules = import('./210-root-locus-rules.ts').LocusRules;

/** The parts of the settings panel built again after a change (settingsChanged): the plant card (and its
 *  parameters), the transfer function entered for the controller, the reference card, the fixed parts of the panel
 *  (buildStatic: the reference, the disturbance, the noise, the saturation, the 2-DOF weights), the formulas; all:
 *  everything (settingsReplaced) */
export interface SettingsParts {
  plant?: boolean;
  controller?: boolean;
  ref?: boolean;
  statics?: boolean;
  formulas?: boolean;
  all?: boolean;
}
/** The hooks and the arguments of their handlers */
export interface Hooks {
  /** the settings were replaced (a scenario applied, the defaults restored): check the settings a file owns */
  settingsLoaded: [st: State];
  /** after settingsLoaded: rebuild the inputs and cards from the new settings */
  settingsReplaced: [];
  /** some settings changed (settingsChanged, 620-update.ts): rebuild the inputs of the parts named */
  settingsChanged: [parts: SettingsParts];
  /** the plot views were reset (a scenario applied): forget the zoomed views */
  viewsReset: [];
  /** update() computed the results (before the parameter sweep): render the panels and tabs of text from them */
  computed: [r: Readonly<Results>];
  /** update() computed the parameter sweep */
  sweepComputed: [r: Readonly<Results>];
  /** redraw() starts (also before the first results) */
  redraw: [];
  /** a card of the settings panel is shown */
  cardShown: [card: string];
  /** the pole-zero map: under the poles and zeros, and over the axes (the construction rules of the root locus) */
  pzUnder: [f: PZFrame, rules: LocusRules];
  pzOver: [f: PZFrame, rules: LocusRules];
}
type HookName = keyof Hooks;
const handlers: { [K in HookName]?: ((...a: Hooks[K]) => void)[] } = {};
/** Run fn at the moment name */
export function on<K extends HookName>(name: K, fn: (...a: Hooks[K]) => void) {
  ((handlers[name] ??= []) as ((...a: Hooks[K]) => void)[]).push(fn);
}
/** Run the handlers of the moment name, in the order they were registered */
export function emit<K extends HookName>(name: K, ...a: Hooks[K]) {
  (handlers[name] as ((...a: Hooks[K]) => void)[] | undefined)?.forEach(fn => fn(...a));
}
/** The number of handlers of each hook (for the tests) */
export const hookCounts = (): Partial<Record<HookName, number>> =>
  Object.fromEntries(Object.entries(handlers).map(([k, v]) => [k, v.length]));

/* ---- The drawing of each panel: redraw() draws a panel that is shown with drawPanel(), which runs what the files
   registered for it with onPanel(): before (preparing), the drawing (the file of the plot) and after (the text under
   the plot and the tabs that follow its view) ---- */
type PanelPhase = 'before' | 'draw' | 'after';
type PanelFn = (r: Readonly<Results>) => void;
const panelDraw: Partial<Record<PanelKey, Record<PanelPhase, PanelFn[]>>> = {};
/** Draw part of the panel at the phase when (the drawing itself by default), from the results it is given */
export function onPanel(panel: PanelKey, fn: PanelFn, when: PanelPhase = 'draw') {
  (panelDraw[panel] ??= { before: [], draw: [], after: [] })[when].push(fn);
}
/** Draw a panel from the results: what was registered before, then the drawing, then after */
export function drawPanel(panel: PanelKey, r: Readonly<Results>) {
  const p = panelDraw[panel];
  if (p) (['before', 'draw', 'after'] as const).forEach(w => p[w].forEach(fn => fn(r)));
}
/** The panels that something draws (for the tests: every plot needs a drawing) */
export const drawnPanels = (): PanelKey[] =>
  (Object.keys(panelDraw) as PanelKey[]).filter(k => panelDraw[k]!.draw.length > 0);
