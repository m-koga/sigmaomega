// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Changes of the settings: the plant, the controller and the reference, each set as a whole ================= */
// Some settings go together. The kind of plant goes with its dead time: L is that of the presets, and the dead time
// of an entered transfer function is kept apart in L_custom while another plant is chosen. An entered transfer
// function (of the plant or of the controller) is its text, its coefficients, and whether it has a pole in the right
// half-plane. The kind of controller goes with the last controller used other than an entered transfer function
// (lastPid: the card of the entered transfer function converts from it). The files that change them (the settings
// panel, the exercises, the design tasks, the scenarios) do it with the functions here, so that they stay
// consistent; a test checks that no other file assigns them.
import { numStr, pScale, polyRoots } from './030-math.ts';
import { parsePoly } from './040-parser.ts';
import { PARAMS } from './100-parameters.ts';
import { CONTROLLERS, PLANTS, REF_TYPES, SPECS, ctrlDefault } from './110-kinds.ts';
import { S } from './130-state.ts';

/** Whether the polynomial den has a root in the open right half-plane (a pole of an unstable transfer function) */
const hasRHPRoot = (den: Poly) => polyRoots(den).some(r => r[0] > 1e-6);
/** A polynomial as the text of an input: its coefficients (4 significant digits) in brackets */
const coefText = (p: Poly) => '[' + p.map(v => numStr(v)).join(' ') + ']';
// A transfer function given as polynomials (kept exactly, shown as coefText) or as the text of an input (parsed;
// throws on a syntax error)
const textAndPoly = (p: Poly | string): [string, Poly] =>
  typeof p === 'string' ? [p, parsePoly(p)] : [coefText(p), p];

/** Switch the plant to the kind key, moving the dead time between the presets (L) and the entered transfer
 *  function (L_custom) */
export function selectPlant(key: string, st: State = S) {
  if (st.plant === 'custom' && key !== 'custom') {
    st.L_custom = st.L;
    st.L = PARAMS.L.val;
  } else if (st.plant !== 'custom' && key === 'custom') st.L = st.L_custom;
  st.plant = key;
}
/** Set the plant to the preset or physical model key, with the parameters given (the others are kept) */
export function setPlant(key: string, params: Partial<Record<NumKey, number>> = {}, st: State = S) {
  selectPlant(key, st);
  Object.assign(st, params);
}
/** Set the plant to the transfer function num/den with the dead time L (by default the dead time the plant has now:
 *  a preset that becomes a transfer function keeps its dead time). A text that cannot be read throws, changing
 *  nothing. */
export function setPlantTF(num: Poly | string, den: Poly | string, L?: number, st: State = S) {
  const [ns, n] = textAndPoly(num),
    [ds, d] = textAndPoly(den);
  if (st.plant !== 'custom') {
    st.L = PLANTS[st.plant].tf(st).L;
    st.plant = 'custom';
  }
  if (L !== undefined) st.L = L;
  plantPolys(ns, n, ds, d, st);
}
function plantPolys(ns: string, n: Poly, ds: string, d: Poly, st: State) {
  st.cNumStr = ns;
  st.cDenStr = ds;
  st.cNum = n;
  st.cDen = d;
  st.cUnstable = hasRHPRoot(d);
}
/** Set the transfer function of the controller "Enter transfer function" to num/den; touched: entered or changed by
 *  the user (not filled in from the PID controller). A text that cannot be read throws, changing nothing. */
export function setCtrlTF(num: Poly | string, den: Poly | string, touched = true, st: State = S) {
  const [ns, n] = textAndPoly(num),
    [ds, d] = textAndPoly(den);
  st.ccNumStr = ns;
  st.ccDenStr = ds;
  st.ccNum = n;
  st.ccDen = d;
  st.ccUnstable = hasRHPRoot(d);
  if (touched) st.ccTouched = true;
}
// Switching from kind prev to kind next: a parameter still at the initial value of prev gets the initial value
// of next (a value changed by hand is kept)
export function switchDefaults(prev: string, next: string, st: State = S): NumKey[] {
  const keys = [
      ...new Set([
        ...Object.keys(CONTROLLERS[prev]?.defaults ?? {}),
        ...Object.keys(CONTROLLERS[next]?.defaults ?? {}),
      ]),
    ] as NumKey[],
    changed = keys.filter(k => st[k] === ctrlDefault(prev, k) && ctrlDefault(next, k) !== st[k]);
  changed.forEach(k => (st[k] = ctrlDefault(next, k)));
  return changed; // the parameters whose inputs need to show the new value
}
/** Set the controller to the kind mode, with the parameters given (the others are kept) */
export function setController(mode: string, params: Partial<Record<NumKey, number>> = {}, st: State = S) {
  if (st.mode !== 'custom') st.lastPid = st.mode;
  st.mode = mode;
  if (mode !== 'custom') st.lastPid = mode;
  Object.assign(st, params);
}
/** The transfer function of the controller of the kind mode (with the parameters of st) as the texts of the inputs
 *  of the entered transfer function: a number, or coefficients in brackets */
export function ctrlTFText(mode: string, st: State = S): [string, string] {
  const v = (x: number) => (+x.toPrecision(6)).toString(),
    poly = (p: Poly) => (p.length === 1 ? v(p[0]) : `[${p.map(v).join(' ')}]`),
    r = CONTROLLERS[mode].rational({ ...st, mode });
  return [poly(r.num), poly(r.den)];
}
/** Choose the controller of the kind mode from the menu: the parameters still at the initial values of the previous
 *  kind take those of the new one, and a transfer function not entered by the user is converted from the previous
 *  controller. Returns the parameters that changed. */
export function selectController(mode: string, st: State = S): NumKey[] {
  const prev = st.mode;
  setController(mode, {}, st);
  const changed = switchDefaults(prev, mode, st);
  if (mode === 'custom' && prev !== 'custom' && !st.ccTouched)
    try {
      setCtrlTF(...ctrlTFText(prev, st), false, st);
    } catch (e) {}
  return changed;
}
/** The reference a unit step at t = 0 */
export function stepReference(st: State = S) {
  Object.assign(st, { refType: 'step', R: 1, rT0: 0 });
}
/** A kind of reference (one of REF_TYPES) */
export function setReferenceType(t: string, st: State = S) {
  st.refType = t;
}
/** The reference a sine of period Tp starting at t = 0 (its amplitude kept, 1 when it was 0), simulated for Tsim
 *  (as given: long enough for the sine to settle) */
export function sineReference(Tp: number, Tsim: number, st: State = S) {
  st.refType = 'sine';
  if (!st.R) st.R = 1;
  st.rPer = +Tp.toPrecision(6);
  st.rT0 = 0;
  st.Tsim = Tsim;
}
/** A number of the settings (a parameter of the plant, the controller, the reference or the loop) set to v */
export function setParam(k: NumKey, v: number, st: State = S) {
  st[k] = v;
}
/** The loop gain multiplied by k: the gains of the controller (6 significant digits), or the numerator of an entered
 *  transfer function */
export function scaleLoopGain(k: number, st: State = S) {
  const gain = CONTROLLERS[st.mode].gain;
  if (gain.length) gain.forEach(p => (st[p] = +(st[p] * k).toPrecision(6)));
  else
    setCtrlTF(
      '[' +
        pScale(st.ccNum, k)
          .map(v => +v.toPrecision(6))
          .join(' ') +
        ']',
      st.ccDenStr,
      true,
      st,
    );
}
/** The switches of the loop: the disturbance (and whether it is measured), the noise, the saturation, the
 *  anti-windup and the 2-DOF form */
type LoopSwitch = 'dOnMeas' | 'dOn' | 'nOn' | 'sat' | 'aw' | 'tdof';
export function setSwitch(id: LoopSwitch, on: boolean, st: State = S) {
  st[id] = on;
}
/** The simulation time [s], within 0.01 … 10000 s */
export function setSimTime(T: number, st: State = S) {
  st.Tsim = Math.min(10000, Math.max(0.01, T));
}
/** A design specification turned on or off, or its limit (kept when it is not a number at least its lowest value) */
export function setSpec(k: SpecKey, ch: { on?: boolean; v?: number }, st: State = S) {
  if (ch.on !== undefined) st.spec[k].on = ch.on;
  if (ch.v !== undefined && isFinite(ch.v) && ch.v >= SPECS[k].low) st.spec[k].v = ch.v;
}
/** Whether the specifications are drawn on the plots */
export function showSpecs(on: boolean, st: State = S) {
  st.spec.show = on;
}
/** The specifications of a design task, all at once, drawn on the plots */
function setSpecs(spec: Omit<Specs, 'show'>, st: State = S) {
  st.spec = { ...spec, show: true };
}
/** The tuning rule, the controller type it tunes, or its parameter (λ, τc; none when not a positive number) */
export function setTune(ch: { method?: string; type?: string; lam?: number }, st: State = S) {
  if (ch.method !== undefined) st.tune.method = ch.method;
  if (ch.type !== undefined) st.tune.type = ch.type;
  if (ch.lam !== undefined) st.tune.lam = isFinite(ch.lam) && ch.lam > 0 ? ch.lam : null;
}
/** The exercise a card shows: the estimation exercise (ex), the self-check exercise (quiz) or the design task (task),
 *  its kind (checked by the card against its kinds) and its number (a whole number from 1; 'random': 1 … 9999) */
export function chooseExercise<W extends 'ex' | 'quiz' | 'task'>(
  which: W,
  ch: { kind?: State[W]['kind']; n?: number | 'random' },
  st: State = S,
) {
  const e = st[which] as { kind: State[W]['kind']; n: number };
  if (ch.kind !== undefined) e.kind = ch.kind;
  if (ch.n === 'random') e.n = 1 + Math.floor(Math.random() * 9999);
  else if (ch.n !== undefined && isFinite(ch.n) && Math.floor(ch.n) >= 1) e.n = Math.floor(ch.n);
}
/** The settings of a design task: its simulation time, no disturbance, noise, saturation or 2-DOF form, its
 *  specifications, then its own settings (setup: the disturbance, the saturation, the 2-DOF weights) */
export function taskSettings(Tsim: number, spec: Omit<Specs, 'show'>, setup: Partial<State>, st: State = S) {
  setSimTime(Tsim, st);
  (['tdof', 'sat', 'dOn', 'nOn'] as const).forEach(id => setSwitch(id, false, st));
  setSpecs(spec, st);
  Object.assign(st, setup);
}
/** Check settings read from a scenario (merged into the defaults): an unknown plant, controller or reference becomes
 *  the default one, and the transfer functions are read from their texts (one that cannot be read becomes 1/(s+1)
 *  for the plant, 1 for the controller) */
export function checkSettings(st: State = S) {
  if (!Object.hasOwn(PLANTS, st.plant)) st.plant = 'first';
  if (!Object.hasOwn(CONTROLLERS, st.mode)) st.mode = 'PID';
  if (!Object.hasOwn(REF_TYPES, st.refType)) st.refType = 'step';
  if (!Object.hasOwn(CONTROLLERS, st.lastPid ?? '') || st.lastPid === 'custom') st.lastPid = 'PID';
  try {
    plantPolys(...textAndPoly(st.cNumStr), ...textAndPoly(st.cDenStr), st);
  } catch (e) {
    plantPolys('1', [1], 's+1', [1, 1], st);
  }
  try {
    setCtrlTF(st.ccNumStr, st.ccDenStr, false, st);
  } catch (e) {
    setCtrlTF('1', '1', false, st);
  }
}
