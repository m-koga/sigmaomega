// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Parameter sweep: its settings and its runs ================= */
// The settings of the sweep (S.sweep: on, the parameter p and its values vals) are changed only by the functions
// here (a test checks it), so that the values always belong to the parameter and the parameter to the loop.
import { T } from './020-i18n.ts';
import { numStr } from './030-math.ts';
import { hardRange, paramDef, paramSym } from './100-parameters.ts';
import { MODE_PARAMS, PID_MODES, PLANTS, stepLike } from './110-kinds.ts';
import { S } from './130-state.ts';
import { freqResp } from './150-frequency.ts';
import { bodeRange } from './155-bode-range.ts';
import { simulate, stepMetrics } from './160-simulation.ts';
import { computePZ } from './170-loop.ts';
import { evalSpecs } from './270-specs.ts';

export const SWEEP_COLORS = ['#0f9d8a', '#c99700', '#c2185b', '#558b2f', '#8d6e63', '#0097a7', '#ec7fa9', '#455a64'];
export const SWEEP_MAX = 8;
// Parameters that affect the current plant and controller
export function sweepParams(st: State = S): NumKey[] {
  return [
    ...PLANTS[st.plant].p,
    ...MODE_PARAMS[st.mode],
    ...(PID_MODES.includes(st.mode) && st.tdof ? (['bw', 'cw'] as NumKey[]) : []),
  ];
}
export function plainLabel(p: string): string {
  return T(paramDef(p).label)
    .replace(/\\\(|\\\)/g, '')
    .replace(/\\zeta/g, 'ζ')
    .replace(/\\omega_n/g, 'ωn')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/_\{?(\w+)\}?/g, '$1');
}
// Values around v: ×0.5, ×1, ×2, ×4, or the values sweep of the parameter's definition (for ratios that must stay
// in their ranges)
export function sweepDefaults(p: NumKey, st: State = S): number[] {
  const v = st[p],
    def = paramDef(p),
    [lo, hi] = hardRange(p);
  const vals =
    def.sweep ?? (v === 0 ? [0.5, 1, 2, 4].map(x => x * (def.max / 10 || 1)) : [0.5, 1, 2, 4].map(x => x * v));
  return [...new Set(vals.map(x => +Math.min(hi, Math.max(lo, x)).toPrecision(4)))];
}
function parseSweep(str: string, p: NumKey): number[] {
  const [lo, hi] = hardRange(p);
  const vals = String(str)
    .split(/[\s,;、，]+/)
    .map(parseFloat)
    .filter(isFinite)
    .map(x => +Math.min(hi, Math.max(lo, x)).toPrecision(6));
  return [...new Set(vals)].slice(0, SWEEP_MAX);
}
/** Sweep the parameter p, with the values around its current value */
export function setSweepParam(p: NumKey, st: State = S) {
  st.sweep.p = p;
  st.sweep.vals = sweepDefaults(p, st);
}
/** The values typed for the swept parameter (separated by spaces, commas or semicolons; clamped to its range, at
 *  most SWEEP_MAX); a text without a number keeps the values */
export function setSweepText(text: string, st: State = S) {
  const v = parseSweep(text, st.sweep.p);
  if (v.length) st.sweep.vals = v;
}
/** Turn the sweep on or off */
export function setSweepOn(on: boolean, st: State = S) {
  st.sweep.on = on;
}
/** "Default values": the values around the current value of the parameter, and the sweep on */
export function sweepDefaultValues(st: State = S) {
  setSweepParam(st.sweep.p, st);
  st.sweep.on = true;
}
/** Keep the swept parameter one that affects the current plant and controller: when it no longer does (another plant
 *  or controller was chosen), K_P or K_c, or else the first parameter, with its default values */
export function fitSweepParam(st: State = S) {
  const ps = sweepParams(st);
  if (!ps.includes(st.sweep.p) && ps.length)
    setSweepParam((['Kp', 'Kc'] as NumKey[]).find(k => ps.includes(k)) || ps[0], st);
}
// Runs of the parameter sweep: each value of the swept parameter computed on a copy of the settings
// (null when the sweep is off or the parameter does not apply to the current controller)
export function sweepRuns(st: State = S): SweepRun[] | null {
  const p = st.sweep.p;
  if (!st.sweep.on || !sweepParams(st).includes(p)) return null;
  // the Bode curves of all runs use the range of the current settings when it is set by hand
  const rng = bodeRange(st);
  return st.sweep.vals.map(v => {
    const run: State = { ...st, [p]: v };
    const sim = simulate(run),
      fr = freqResp(run),
      frB = rng ? freqResp(run, rng) : null,
      pz = computePZ(run);
    const mt = stepLike(run) && !sim.diverged ? stepMetrics(sim, run) : null;
    return {
      v,
      sim,
      fr,
      frB,
      pz,
      mt,
      ev: evalSpecs(sim, fr, pz, run),
      stable: !sim.diverged && pz.cl.every(z => z[0] < 0),
    };
  });
}
export const sweepName = (p: string, v: number) => `${paramSym(p)} = ${numStr(v)}`;
// Series of the runs of the sweep for a plot (none: no sweep): f(run) gives {x, y}
export const sweepSeries = (
  runs: SweepRun[] | null,
  f: (r: SweepRun) => { x: number[]; y: number[] },
  extra: Partial<PlotSeries> = {},
): PlotSeries[] =>
  (runs || []).map((r, i) => ({
    ...f(r),
    color: SWEEP_COLORS[i],
    width: 1.6,
    name: sweepName(S.sweep.p, r.v),
    ...extra,
  }));
