// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Time response: its metrics (of the loop and of the plant alone) ================= */
import { T } from './020-i18n.ts';
import { refKind, stepLike } from './110-kinds.ts';
import { S } from './130-state.ts';
import type { Results } from './130-state.ts';
import { distMetrics, twoDof } from './150-frequency.ts';
import { impulseMetrics, metricWindow, simulatePlant, sineMetrics, stepMetrics } from './160-simulation.ts';
import { loopTFs } from './170-loop.ts';
import { evalSpecs, specIcon } from './270-specs.ts';
import { fmtNum } from './450-plot.ts';

// Metrics of the plant alone: for a step (or trapezoid) input, relative to its own final value (the value at the end):
// rise time, overshoot, settling time and the final value; for an impulse, its peak, time and area; otherwise the
// largest |y| and y at the end
export function plantMetrics(run: ReturnType<typeof simulatePlant>): Metric[] {
  const f = fmtNum,
    n = run.Y.length,
    yEnd = n ? run.Y[n - 1] : NaN,
    st = { ...S, dOn: false },
    sim = { T: run.T, Y: run.Y, R: run.T.map(() => yEnd), U: [], iae: 0, diverged: run.diverged, substeps: 1 };
  if (run.diverged) return [[T('Final value'), '—']];
  const ymax: Metric = [T('Max |y|'), f(Math.max(...run.Y.map(Math.abs)), 4)];
  if (stepLike(S)) {
    const mt = stepMetrics(sim, { ...st, R: yEnd });
    return [
      [T('Final value'), f(yEnd, 4)],
      [T('Rise time (10–90%)'), mt ? f(mt.rise, 2, ' s') : '—'],
      [T('Max overshoot'), mt ? f(mt.os, 1, ' %') : '—'],
      [T('Settling time (±2%, from t₀)'), mt ? (mt.ts === null ? T('Not settled') : f(mt.ts, 2, ' s')) : '—'],
      [T('Steady-state gain y/u'), Math.abs(S.R) > 0 ? f(yEnd / S.R, 4) : '—'],
      ymax,
    ];
  }
  if (refKind(S).metrics === 'impulse') {
    const im = impulseMetrics(sim, st);
    return [
      [T('Peak of y'), im ? f(im.peak, 4) : '—'],
      [T('Time of the peak (from t₀)'), im ? f(im.tPeak, 2, ' s') : '—'],
      [T('Area ∫ y dt'), im ? f(im.area, 4) : '—'],
      [T('y at the end'), f(yEnd, 4)],
    ];
  }
  return [[T('y at the end'), f(yEnd, 4)], ymax];
}
// Metrics of the time response, depending on the kind of reference, plus the disturbance metrics
export function timeMetrics(r: Readonly<Results>): Metric[] {
  const sim = r.sim!,
    f = fmtNum,
    ev = evalSpecs(r.sim, r.fr, r.pz),
    ty = refKind(S).metrics;
  const pre = S.dOn ? T(' (before disturbance)') : '';
  const iae: Metric = ['IAE ∫|e|dt', sim.diverged ? '—' : f(sim.iae, 3)];
  const umax: Metric = [T('Max |u|'), sim.diverged ? '—' : f(Math.max(...sim.U.map(Math.abs)), 2)];
  // error at the end and largest error, up to the disturbance (or the end)
  const win = sim.diverged ? null : metricWindow(sim);
  const eEnd = win ? sim.R[win.last] - sim.Y[win.last] : null;
  let emaxAll: number | null = null;
  if (win) {
    emaxAll = 0;
    for (let i = 0; i <= win.last; i++) emaxAll = Math.max(emaxAll, Math.abs(sim.R[i] - sim.Y[i]));
  }
  let cards: Metric[];
  if (ty === 'step') {
    const mt = stepMetrics(sim);
    cards = [
      [T('Rise time (10–90%)'), specIcon('tr', ev) + (mt ? f(mt.rise, 2, ' s') : '—')],
      [T('Max overshoot'), specIcon('os', ev) + (mt ? f(mt.os, 1, ' %') : '—')],
      [
        T('Settling time (±2%, from t₀)'),
        specIcon('ts', ev) + (mt ? (mt.ts === null ? T('Not settled') : f(mt.ts, 2, ' s')) : '—'),
      ],
      [T('Steady-state error') + pre, specIcon('sse', ev) + (mt ? f(mt.sse, 4) : '—')],
      iae,
      umax,
    ];
  } else if (ty === 'ramp' || ty === 'parab') {
    const name = ty === 'ramp' ? T('Steady-state velocity error') : T('Steady-state acceleration error');
    cards = [[name + T(' (e at the end)') + pre, f(eEnd, 4)], [T('Max |e|') + pre, f(emaxAll, 4)], iae, umax];
  } else if (ty === 'impulse') {
    const im = impulseMetrics(sim),
      g = loopTFs().R,
      d0 = (g.den0[g.den0.length - 1] ?? 0) + (g.den1[g.den1.length - 1] ?? 0),
      theory = Math.abs(d0) > 1e-12 ? (S.R * (g.num[g.num.length - 1] ?? 0)) / d0 : null;
    cards = [
      [T('Peak of y'), im ? f(im.peak, 4) : '—'],
      [T('Time of the peak (from t₀)'), im ? f(im.tPeak, 2, ' s') : '—'],
      [T('Area ∫ y dt') + pre, im ? f(im.area, 4) : '—'],
      [twoDof() ? T('Theory A·Gyr(0)') : T('Theory A·T(0)'), theory === null ? '—' : f(theory, 4)],
      [T('y at the end') + pre, im ? f(im.yEnd, 4) : '—'],
      [T('Max |u| (without the impulse)'), umax[1]],
    ];
  } else if (ty === 'sine') {
    const sm = sineMetrics(sim),
      ok = sm && !sm.short,
      none = '—' + (sm && sm.short ? T(' (too short)') : '');
    cards = [
      [T('Amplitude ratio |y|/|r| (ω = {w} rad/s)', { w: sm ? f(sm.w, 3) : '—' }), ok ? f(sm.ratio, 3) : none],
      [T('Phase difference ∠y − ∠r'), ok ? f(sm.phase, 1, ' °') : none],
      [twoDof() ? T('Theory |Gyr(jω)|') : T('Theory |T(jω)|'), sm ? f(sm.ratioT, 3) : '—'],
      [twoDof() ? T('Theory ∠Gyr(jω)') : T('Theory ∠T(jω)'), sm ? f(sm.phT, 1, ' °') : '—'],
      [T('Steady-state max |e|') + pre, ok ? f(sm.emax, 4) : none],
      umax,
    ];
  } else {
    cards = [[T('Max |e|') + pre, f(emaxAll, 4)], [T('e at the end') + pre, f(eEnd, 4)], iae, umax];
  }
  const dm = distMetrics(sim);
  if (dm)
    cards.push(
      [T('Max deviation by the disturbance'), f(dm.dev, 4)],
      [T('Recovery time after the disturbance'), dm.rec === null ? T('Not recovered') : f(dm.rec, 2, ' s')],
    );
  return cards;
}
