// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Time response: the curves and marks drawn with the output (approximation, modes, specifications) ================= */
import { T } from './020-i18n.ts';
import { numStr } from './030-math.ts';
import { stepLike } from './110-kinds.ts';
import { S } from './130-state.ts';
import { specOn } from './270-specs.ts';
import { SWEEP_COLORS } from './280-sweep.ts';
import { approxStep, dominantApprox, stepFinal } from './300-second-order.ts';
import { modeValue, responseModes, sortedModes } from './310-modes.ts';
import { COLORS, viewOn } from './410-view.ts';

// The step response of the second-order approximation by the dominant poles, when chosen (dashed)
export function so2Series(sim: SimResult, pz: PZResult | null): PlotSeries[] {
  if (!viewOn('timeSO2') || !pz) return [];
  const a = dominantApprox(pz),
    yf = stepFinal();
  if (!a || yf === null) return [];
  const y = approxStep(a, sim.T, yf, S.rT0);
  return [{ x: sim.T, y, color: COLORS.approx, width: 1.8, dash: [3, 3], name: T('Second-order approximation') }];
}
// The term of each pole of the response (its modes) as thin curves, when chosen: at most 8, the forced response dashed
export function modeSeries(sim: SimResult): PlotSeries[] {
  const r = viewOn('timeModes') ? responseModes() : null;
  if (!r) return [];
  const pole = (z: Complex) => (z[1] === 0 ? numStr(z[0]) : `${numStr(z[0])} ± ${numStr(z[1])}j`);
  return sortedModes(r)
    .slice(0, 8)
    .map((m, i) => ({
      x: sim.T,
      y: sim.T.map(t => modeValue(m, t - r.t0)),
      color: SWEEP_COLORS[i % SWEEP_COLORS.length],
      width: 1.3,
      dash: m.kind === 'input' ? [6, 3] : undefined,
      name: m.kind === 'input' ? T('Forced response ({p})', { p: pole(m.p) }) : T('Term of {p}', { p: pole(m.p) }),
    }));
}
// Specification limits drawn on y(t) for step and trapezoid references: settling band, overshoot limit,
// steady-state error limits
export function specMarks(): { bands: PlotOptions['bands']; segs: PlotOptions['segs'] } {
  const bands: PlotOptions['bands'] = [],
    segs: PlotOptions['segs'] = [];
  if (S.spec.show && stepLike(S) && Math.abs(S.R) > 0) {
    const r0 = S.R,
      lo = Math.min(r0 * 0.98, r0 * 1.02),
      hi = Math.max(r0 * 0.98, r0 * 1.02);
    if (specOn('ts'))
      bands.push({
        x0: S.rT0 + S.spec.ts.v,
        x1: Infinity,
        y0: lo,
        y1: hi,
        fill: COLORS.specBand,
        stroke: COLORS.spec,
      });
    if (specOn('os')) segs.push({ x0: S.rT0, x1: Infinity, y: r0 * (1 + S.spec.os.v / 100), color: COLORS.alert });
    if (specOn('sse'))
      [r0 - S.spec.sse.v, r0 + S.spec.sse.v].forEach(y =>
        segs.push({ x0: S.rT0, x1: Infinity, y, color: COLORS.spec, dash: [2, 3] }),
      );
  }
  return { bands, segs };
}
