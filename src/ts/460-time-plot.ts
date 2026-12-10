// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Time response plot (its curves and marks: 457; its metrics: 458) ================= */
import { onPanel } from './050-hooks.ts';
import { T } from './020-i18n.ts';
import { refKind } from './110-kinds.ts';
import { S, heldResponses, refValue } from './130-state.ts';
import type { Results } from './130-state.ts';
import { simulatePlant } from './160-simulation.ts';
import { sweepSeries } from './280-sweep.ts';
import { sineResponse } from './350-sine-response.ts';
import { $ } from './400-dom.ts';
import { COLORS, viewOn } from './410-view.ts';
import { GHOST_COLORS, metricCols, metricsHTML, plot, stretch } from './450-plot.ts';
import { structName, structResponses, structTable } from './455-structure-table.ts';
import { modeSeries, so2Series, specMarks } from './457-time-curves.ts';
import { plantMetrics, timeMetrics } from './458-time-metrics.ts';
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
/** The held responses (y or u) in their gray colors, with their labels */
function heldSeries(k: 'Y' | 'U'): PlotSeries[] {
  return heldResponses().map((gh, i) => ({
    x: gh.T,
    y: gh[k],
    color: GHOST_COLORS[i],
    width: 1.6,
    name: gh.label || T('Held {n}', { n: i + 1 }),
  }));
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
  const sy = structSeries('Y'),
    su = structSeries('U');
  if (refKind(S).metrics === 'impulse' && S.rT0 < tmax)
    vl.push({ v: S.rT0, color: COLORS.reference, label: T('Impulse') });
  const approx = [...so2Series(sim, r.pz), ...modeSeries(sim)];
  plot($('cvY'), {
    series: [
      ...heldSeries('Y'),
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
      ...heldSeries('U'),
      ...sweepSeries(r.sweep, w => ({ x: w.sim.T, y: w.sim.U })),
      ...(su.length ? su : [{ x: sim.T, y: sim.U, color: COLORS.input, width: 2, name: T('Control input u') }]),
    ],
    xmin: 0,
    xmax: tmax,
    ...(su.length
      ? {}
      : inputRange(
          sim,
          r.sweep,
          heldResponses().map(g => g.U),
        )),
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
function inputRange(sim: SimResult, runs: SweepRun[] | null, held: number[][] = []): { ymin?: number; ymax?: number } {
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
  [...(runs || []).filter(w => !w.sim.diverged).map(w => w.sim.U), ...held].forEach(u => {
    const qs = quantile(u.slice());
    r.ymin = Math.min(r.ymin, qs(0.005));
    r.ymax = Math.max(r.ymax, qs(0.995));
  });
  return r;
}

// the time response panel
onPanel('time', r => r.sim && drawTime(r));
