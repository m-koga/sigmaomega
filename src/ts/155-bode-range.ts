// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= The frequency range of the Bode plot: automatic, or set by hand ================= */
import { PLANTS } from './110-kinds.ts';
import { S } from './130-state.ts';
import { freqResp, rangeMags } from './150-frequency.ts';

// Limits of a frequency range set by hand [rad/s]
export const WR_MIN = 1e-7,
  WR_MAX = 1e7;
// What the automatic range depends on (poles, zeros, dead time, simulation time), as text:
// a range set by hand is used only while this stays the same
export function rangeSig(st: State = S): string {
  return rangeMags(PLANTS[st.plant].tf(st), st)
    .map(m => m.toPrecision(6))
    .join(',');
}
// Range of the Bode plot set by hand, in powers of 10 (null: automatic, also when the poles, zeros,
// dead time or simulation time have changed since it was set)
export function bodeRange(st: State = S): [number, number] | null {
  const r = st.wr;
  if (!r || !r.on || !(r.lo >= WR_MIN && r.hi <= WR_MAX && r.hi > r.lo) || r.sig !== rangeSig(st)) return null;
  return [Math.log10(r.lo), Math.log10(r.hi)];
}
// The range set by hand (S.wr) is changed only by the three functions below (a test checks it)
/** Set the range of the Bode plot by hand to lo ≤ ω ≤ hi (clamped to WR_MIN … WR_MAX); returns false, changing
 *  nothing, when it is not a range */
export function setBodeRange(lo: number, hi: number, st: State = S): boolean {
  lo = Math.max(WR_MIN, lo);
  hi = Math.min(WR_MAX, hi);
  if (!(isFinite(lo) && isFinite(hi) && hi > lo)) return false;
  st.wr = { on: true, lo, hi, sig: rangeSig(st) };
  return true;
}
/** The automatic range of the Bode plot */
export function autoBodeRange(st: State = S) {
  st.wr.on = false;
}
/** The range set by hand returns to the automatic one when the poles, zeros, dead time or simulation time changed */
export function fitBodeRange(st: State = S) {
  if (st.wr.on && !bodeRange(st)) autoBodeRange(st);
}
// Frequency response over the range set by hand, for the Bode plot (null when the range is automatic)
export function bodeResp(st: State = S): FreqResult | null {
  const r = bodeRange(st);
  return r ? freqResp(st, r) : null;
}
