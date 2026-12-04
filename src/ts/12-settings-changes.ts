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
import { numStr, polyRoots } from './03-math.ts';
import { parsePoly } from './04-parser.ts';
import { CONTROLLERS, PARAMS, PLANTS, REF_TYPES, ctrlDefault } from './10-definitions.ts';
import { S } from './11-state.ts';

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
