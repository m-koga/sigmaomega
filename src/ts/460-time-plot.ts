// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Time response plot and its metrics ================= */
import { onPanel } from './050-hooks.ts';
import { T } from './020-i18n.ts';
import { numStr } from './030-math.ts';
import { refKind, stepLike } from './110-kinds.ts';
import { S, heldResponses, refValue } from './130-state.ts';
import type { Results } from './130-state.ts';
import { distMetrics, twoDof } from './150-frequency.ts';
import { impulseMetrics, metricWindow, simulatePlant, sineMetrics, stepMetrics } from './160-simulation.ts';
import { loopTFs } from './170-loop.ts';
import { evalSpecs, specIcon, specOn } from './270-specs.ts';
import { SWEEP_COLORS, sweepSeries } from './280-sweep.ts';
import { approxStep, dominantApprox, stepFinal } from './300-second-order.ts';
import { modeValue, responseModes, sortedModes } from './310-modes.ts';
import { sineResponse } from './350-sine-response.ts';
import { $ } from './400-dom.ts';
import { COLORS, viewOn } from './410-view.ts';
import { GHOST_COLORS, fmtNum, metricCols, metricsHTML, plot, stretch } from './450-plot.ts';
import { structName, structResponses, structTable } from './455-structure-table.ts';
// The response of the plant alone to r(t) (open loop), when chosen; computed again only when the settings change
let plantRun: { key: string; run: ReturnType<typeof simulatePlant> } | null = null;
/** The response of the plant alone to r(t) with the current settings (also for the sine input tab) */
function plantSim(): ReturnType<typeof simulatePlant> {
  const key = JSON.stringify(S);
  if (plantRun?.key !== key) plantRun = { key, run: simulatePlant() };
  return plantRun.run;
}
/** The sine input of the system chosen in the block diagram panel: the plant alone against P(jω), or the feedback
 *  system against Gyr(jω) (for the tab "Sine input" and its marks on the Bode plot) */
export function sineNow(r: Readonly<Results>) {
  const plant = viewOn('diagPlant');
  return sineResponse(plant ? plantSim() : r.sim, plant ? 'plant' : 'loop');
}
export function plantAlone(): PlotSeries[] {
  if (!viewOn('timePlant') && !viewOn('diagPlant')) return [];
  const r = plantSim();
  return [{ x: r.T, y: r.Y, color: COLORS.plant, width: 1.8, dash: [7, 4], name: T('Plant alone (open loop)') }];
}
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
/** Feedforward and cascade control applied: the responses of feedback alone (dashed) and with the structure, for y
 *  or u, in place of the output of the settings */
function structSeries(k: 'Y' | 'U'): PlotSeries[] {
  if (!S.ffc.on) return [];
  const { base, withS } = structResponses();
  return [
    { x: base.T, y: base[k], color: COLORS.plant, width: 1.8, dash: [6, 4], name: T('Feedback alone') },
    { x: withS.T, y: withS[k], color: k === 'Y' ? COLORS.output : COLORS.input, width: 2.4, name: structName() },
  ];
}
// the time of the disturbance of the card (disturbance feedforward and cascade control), when applied
function structLines(tmax: number): PlotLine[] {
  const f = S.ffc;
  return f.on && f.kind !== 'ref' && f.td < tmax ? [{ v: f.td, color: COLORS.alert, label: T('Disturbance') }] : [];
}
// the table of the metrics of both responses under the metrics, when feedforward or cascade control is applied
function drawStructMetrics(show: boolean) {
  const box = $('ffMetrics');
  box.hidden = !show;
  // the metric cards are those of the output of the settings, which is not drawn while the structure is applied
  $('metrics').hidden = show;
  if (!show) return;
  const { base, withS } = structResponses(),
    k = S.ffc.kind;
  const kind = T(k === 'ref' ? 'Reference feedforward' : k === 'dist' ? 'Disturbance feedforward' : 'Cascade control');
  box.innerHTML = `<h4>${T('Feedforward and cascade control')}: ${kind}</h4>${structTable(base, withS)}`;
}
// Time response: output y(t) and control input u(t) with their metrics, from the results (with a simulation)
export function drawTime(r: Readonly<Results>) {
  const sim = r.sim!;
  const only = viewOn('diagPlant');
  (['tTitleCL', 'uTitleCL'] as const).forEach(id => ($(id).hidden = only));
  (['tTitleP', 'uTitleP'] as const).forEach(id => ($(id).hidden = !only));
  drawStructMetrics(S.ffc.on && !only);
  if (only) {
    drawPlantOnly();
    return;
  }
  $('plantBanner').style.display = 'none';
  const tmax = S.Tsim;
  const vl: PlotLine[] = S.dOn && S.td < tmax ? [{ v: S.td, color: COLORS.alert, label: T('Disturbance') }] : [];
  vl.push(...structLines(tmax));
  const sy = structSeries('Y'),
    su = structSeries('U');
  if (refKind(S).metrics === 'impulse' && S.rT0 < tmax)
    vl.push({ v: S.rT0, color: COLORS.reference, label: T('Impulse') });
  const approx = [...so2Series(sim, r.pz), ...modeSeries(sim)];
  plot($('cvY'), {
    series: [
      ...heldResponses().map((gh, i) => ({
        x: gh.T,
        y: gh.Y,
        color: GHOST_COLORS[i],
        width: 1.6,
        name: T('Held {n}', { n: i + 1 }),
      })),
      { x: sim.T, y: sim.R, color: COLORS.reference, width: 1.4, dash: [6, 4], name: T('Reference r') },
      ...sweepSeries(r.sweep, w => ({ x: w.sim.T, y: w.sim.Y })),
      ...plantAlone(),
      ...(sy.length ? sy : [{ x: sim.T, y: sim.Y, color: COLORS.output, width: 2.4, name: T('Output y') }]),
      ...approx,
    ],
    xmin: 0,
    xmax: tmax,
    ...outputRange(
      sim,
      r.sweep,
      [...approx, ...sy].map(a => a.y),
    ),
    xlabel: T('Time t [s]'),
    ylabel: 'y',
    vlines: vl,
    ...specMarks(),
  });
  plot($('cvU'), {
    series: [
      ...sweepSeries(r.sweep, w => ({ x: w.sim.T, y: w.sim.U })),
      ...(su.length ? su : [{ x: sim.T, y: sim.U, color: COLORS.input, width: 2, name: T('Control input u') }]),
    ],
    xmin: 0,
    xmax: tmax,
    ...(su.length ? {} : inputRange(sim, r.sweep)),
    xlabel: T('Time t [s]'),
    ylabel: 'u',
    hlines: S.sat
      ? [
          { v: S.umax, color: COLORS.alert },
          { v: -S.umax, color: COLORS.alert },
        ]
      : [],
    vlines: vl,
  });
  $('divBanner').style.display = sim.diverged ? 'block' : 'none';
  const items = timeMetrics(r);
  $('metrics').innerHTML = metricsHTML(items);
  $('metrics').style.setProperty('--mcols', String(metricCols(items.length)));
}

// Only the plant alone: its output, and its input (the signal set as the reference) in the lower plot, with the
// metrics of its own response
function drawPlantOnly() {
  plantAlone();
  const run = plantRun!.run,
    tmax = S.Tsim,
    vl: PlotLine[] =
      refKind(S).metrics === 'impulse' && S.rT0 < tmax
        ? [{ v: S.rT0, color: COLORS.reference, label: T('Impulse') }]
        : [],
    U = run.T.map(t => refValue(t));
  const r = { lo: 0, hi: 0 };
  stretch(r, run.Y);
  const pad = (r.hi - r.lo) * 0.1 || 0.5;
  plot($('cvY'), {
    series: [{ x: run.T, y: run.Y, color: COLORS.plant, width: 2.4, name: T('Output y of the plant') }],
    xmin: 0,
    xmax: tmax,
    ymin: r.lo - pad,
    ymax: r.hi + pad,
    xlabel: T('Time t [s]'),
    ylabel: 'y',
    vlines: vl,
  });
  const ur = { lo: 0, hi: 0 }; // the range of u from 0
  stretch(ur, U);
  const upad = (ur.hi - ur.lo) * 0.1 || 0.5;
  plot($('cvU'), {
    series: [{ x: run.T, y: U, color: COLORS.input, width: 2, name: T('Input u to the plant') }],
    xmin: 0,
    xmax: tmax,
    ymin: ur.lo - upad,
    ymax: ur.hi + upad,
    xlabel: T('Time t [s]'),
    ylabel: 'u',
    vlines: vl,
  });
  $('divBanner').style.display = 'none';
  $('plantBanner').style.display = run.diverged ? 'block' : 'none';
  const items = plantMetrics(run);
  $('metrics').innerHTML = metricsHTML(items);
  $('metrics').style.setProperty('--mcols', String(metricCols(items.length)));
}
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
// Vertical range of y(t): the reference, held responses, sweep runs, the output and the specification lines that
// are shown, leaving out values far beyond the reference (automatic range when the response diverges or the
// reference is zero)
function outputRange(
  sim: SimResult,
  runs: SweepRun[] | null,
  extra: number[][] = [],
): { ymin?: number; ymax?: number } {
  const rmax = Math.max(0, ...sim.R.map(Math.abs));
  if (sim.diverged || !(rmax > 0)) return {};
  const r = { lo: 0, hi: 0 };
  stretch(r, sim.R, () => true);
  const ys = [
    ...heldResponses().map(g => g.Y),
    ...(runs || []).filter(w => !w.sim.diverged).map(w => w.sim.Y),
    ...plantAlone().map(s => s.y), // a diverging plant leaves the plot (only values near r count)
    sim.Y,
    ...extra, // the curves of the approximation and of the modes
  ];
  ys.forEach(a => stretch(r, a, v => isFinite(v) && Math.abs(v) < 10 * rmax + 5));
  // the specification lines that are shown (overshoot limit, settling band, error limits) stay inside the plot
  const marks = specMarks();
  stretch(r, [...(marks.segs || []).map(g => g.y), ...(marks.bands || []).flatMap(b => [b.y0, b.y1])], isFinite);
  const pad = (r.hi - r.lo) * 0.1 || 0.5;
  return { ymin: r.lo - pad, ymax: r.hi + pad };
}

// Vertical range of u(t), with extreme peaks clipped so that a derivative kick does not squash the axis
// (automatic range with saturation, where the limits ±umax are drawn)
function inputRange(sim: SimResult, runs: SweepRun[] | null): { ymin?: number; ymax?: number } {
  if (S.sat) return {};
  const all = { lo: 0, hi: 0 };
  stretch(all, sim.U);
  const quantile = (a: number[]) => {
    const s = a.filter(isFinite).sort((x, y) => x - y);
    return (k: number) => s[Math.floor(k * (s.length - 1))] || 0;
  };
  const q = quantile(sim.U.slice()),
    lo2 = Math.min(0, q(0.005)),
    hi2 = Math.max(0, q(0.995)),
    pad = (hi2 - lo2) * 0.2 || 0.5;
  const r = { ymin: Math.max(all.lo, lo2 - pad * 2), ymax: Math.min(all.hi, hi2 + pad * 2) };
  if (r.ymax - r.ymin < 1e-6) {
    r.ymin -= 0.5;
    r.ymax += 0.5;
  }
  const p = (r.ymax - r.ymin) * 0.08;
  r.ymin -= p;
  r.ymax += p;
  (runs || []).forEach(w => {
    if (w.sim.diverged) return;
    const qs = quantile(w.sim.U);
    r.ymin = Math.min(r.ymin, qs(0.005));
    r.ymax = Math.max(r.ymax, qs(0.995));
  });
  return r;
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

// Metrics of the time response, depending on the kind of reference, plus the disturbance metrics
function timeMetrics(r: Readonly<Results>): Metric[] {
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

// the time response panel
onPanel('time', r => r.sim && drawTime(r));
