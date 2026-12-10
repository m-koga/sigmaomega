// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= State: the settings, what follows directly from them, and the last results ================= */
import { parsePoly } from './040-parser.ts';
import { CTRL, DIST, INPUTS, PARAMS, REFP, SAT, TDOF, entriesOf } from './100-parameters.ts';
import { CONTROLLERS, refKind, specDefaults } from './110-kinds.ts';

export const S = {} as State; // filled by defaults()
export function defaults() {
  entriesOf({ ...PARAMS, ...CTRL, ...REFP, ...INPUTS, ...DIST, ...SAT, ...TDOF }).forEach(([k, d]) => (S[k] = d.val));
  S.tdof = false;
  S.refType = 'step';
  S.Tsim = 20;
  S.plant = 'first';
  S.mode = 'PID';
  S.dOnMeas = false;
  S.dOn = false;
  S.nOn = false;
  S.sat = false;
  S.aw = true;
  S.cNumStr = '1';
  S.cDenStr = '(s+1)(0.5s+1)(0.2s+1)';
  S.cNum = parsePoly(S.cNumStr);
  S.cDen = parsePoly(S.cDenStr);
  S.cUnstable = false;
  S.L_custom = 0;
  S.ccNumStr = '2s + 1';
  S.ccDenStr = 's';
  S.ccNum = parsePoly(S.ccNumStr);
  S.ccDen = parsePoly(S.ccDenStr);
  S.ccUnstable = false;
  S.ccTouched = false;
  S.lastPid = 'PID';
  S.spec = specDefaults();
  S.tune = { method: 'zn-step', type: 'PID', lam: null };
  S.comp = { method: 'lead', pm: 50, kc: 2, theta: 5, wc: null, zeta: 0.5, wn: 2 };
  S.ffc = { on: false, kind: 'ref', kff: null, kd: 1, tm: 0, k1: 1, t1: 0.3, kc: 5, ti: 0 };
  S.ex = { n: 1, kind: 'step' };
  S.quiz = { n: 1, kind: 'margins' };
  S.task = { n: 1, kind: 'time' };
  S.sweep = { on: false, p: 'Kp', vals: [1, 2, 4, 8] };
  S.wr = { on: false, lo: 0.01, hi: 100, sig: '' };
}
/** Whether the measurement noise is added: turned on, with a standard deviation above 0 */
export const noiseOn = (st: State = S) => st.nOn && st.noise > 0;
defaults();
// The responses held with "Hold" (gray lines in the time response), at most 4: the oldest is dropped
let ghosts: Ghost[] = [];
/** The held responses */
export const heldResponses = (): readonly Ghost[] => ghosts;
/** Hold a response (the oldest is dropped when 4 are held) */
export function holdResponse(g: Ghost) {
  if (ghosts.length >= 4) ghosts.shift();
  ghosts.push(g);
}
/** The label of the i-th held response ('' for "Held n") */
export function setHeldLabel(i: number, label: string) {
  if (ghosts[i]) ghosts[i].label = label.trim();
}
/** Forget the held responses */
export function clearHeld() {
  ghosts = [];
}
/** The results of the last update() (620-update.ts): the simulation, the frequency response (and that over the
 *  range of the Bode plot), the poles and zeros, and the runs of the parameter sweep; none before the first */
export interface Results {
  sim: SimResult | null;
  fr: FreqResult | null;
  frB: FreqResult | null;
  pz: PZResult | null;
  sweep: SweepRun[] | null;
}
const RESULTS: Results = { sim: null, fr: null, frB: null, pz: null, sweep: null };
/** The results, set only by update() with setResults. update() and redraw() give them to the panels they draw
 *  (onPanel and the hooks 'computed' and 'sweepComputed', 050-hooks.ts); the controls read them here when the user
 *  acts (zoom, tooltips, export) */
export const results = (): Readonly<Results> => RESULTS;
export function setResults(r: Partial<Results>) {
  Object.assign(RESULTS, r);
}
// Controllers handled as transfer functions (lead, lag, custom)
export const isTFMode = (st: State = S) => CONTROLLERS[st.mode].kind === 'tf';
export function ctrlRational(st: State = S): Rational {
  return CONTROLLERS[st.mode].rational(st);
}
export function refValue(t: number, st: State = S): number {
  const tau = t - st.rT0;
  return tau < 0 ? 0 : refKind(st).value(tau, st);
}
