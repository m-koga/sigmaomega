// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Tab "Frequency and time response" under the Bode plot: what the margins say about the step response ================= */
import { onPanel } from './05-hooks.ts';
import { T } from './02-i18n.ts';
import { numStr } from './03-math.ts';
import { S, results } from './11-state.ts';
import type { Results } from './11-state.ts';
import { finalValueMetrics, freqTimePrediction, osOfZeta, pmOfZeta } from './36-freq-time.ts';
import { $ } from './40-dom.ts';
import { COLORS } from './41-view.ts';
import { layout, shownPanels } from './42-layout.ts';
import { fmtNum, plot } from './45-plot.ts';

// the curve of the standard second-order loop: overshoot against phase margin (ζ from 0.01 to 1)
const FT_CURVE = Array.from({ length: 200 }, (_, i) => 0.01 + (0.99 * i) / 199).map(z => [pmOfZeta(z), osOfZeta(z)]);
/** The tab: the overshoot–phase-margin curve of the standard loop with this loop on it, and a table of the
 *  predictions from the phase margin, ωgc and ωBW beside the simulated step response */
function renderFreqTime(r: Readonly<Results>) {
  if (!shownPanels.has('bode') || layout.itabs.binfo !== 'freqtime' || !r.fr) return;
  const fr = r.fr,
    stable = !r.pz || r.pz.cl.every(z => z[0] < 0),
    step = S.refType === 'step' && r.sim && !r.sim.diverged ? finalValueMetrics(r.sim.T, r.sim.Y, S.rT0) : null,
    p = stable ? freqTimePrediction(fr.pm, fr.wgc, fr.wbw) : null;
  plot($('cvFT'), {
    series: [
      {
        x: FT_CURVE.map(c => c[0]),
        y: FT_CURVE.map(c => c[1]),
        color: COLORS.referenceTF,
        width: 2,
        name: T('Second-order loop ωn²/(s(s + 2ζωn))'),
      },
    ],
    points: [
      ...(p ? [{ x: fr.pm!, y: p.os, color: COLORS.referenceTF, shape: 'o' as const }] : []),
      ...(p && step ? [{ x: fr.pm!, y: step.os, color: COLORS.output, shape: 'x' as const }] : []),
    ],
    xmin: 0,
    xmax: 90,
    ymin: 0,
    ymax: 100,
    xlabel: T('Phase margin PM [deg]'),
    ylabel: T('Overshoot [%]'),
  });
  const cell = (v: number | null | undefined, d: number, u = '') =>
      v === null || v === undefined ? '—' : fmtNum(v, d, u),
    rows: [string, string, string][] = p
      ? [
          [T('Damping ratio ζ (from PM)'), numStr(p.zeta), '—'],
          [T('Overshoot [%]'), cell(p.os, 1), cell(step?.os, 1)],
          [T('Settling time (2 %) [s]'), cell(p.ts, 3), cell(step?.ts, 3)],
          [T('Rise time (10–90 %) [s]'), cell(p.rise, 3), cell(step?.rise, 3)],
          ['ωgc·ts', numStr(p.wgcTs), step?.ts && fr.wgc ? numStr(fr.wgc * step.ts) : '—'],
          ['ωBW·tr', numStr(p.bwRise), step?.rise && fr.wbw ? numStr(fr.wbw * step.rise) : '—'],
        ]
      : [],
    notes: string[] = [];
  if (!stable) notes.push(T('The closed loop is unstable.'));
  else if (!p)
    notes.push(T('The phase margin is not between 0° and 90°, so there is no second-order loop to compare with.'));
  if (p && !step)
    notes.push(
      T('The simulated values need a step reference and a response that has settled within the simulation time.'),
    );
  else if (p)
    notes.push(
      T(
        'The simulated values are measured from the final value of y, so that a steady-state error does not change them.',
      ),
    );
  notes.push(
    T(
      'The predictions treat the loop as the standard second-order loop with the same phase margin (ζ), gain crossover ωgc (ωn) and bandwidth ωBW: exact for that loop, approximate when two poles dominate. A larger phase margin gives a smaller overshoot; a higher ωgc or ωBW gives a faster response (ωgc·ts and ωBW·tr hardly depend on the speed).',
    ),
  );
  $('ftTable').innerHTML =
    (rows.length
      ? `<table class="ft-table"><thead><tr><th></th><th>${T('Second-order loop')}</th><th>${T('Simulation')}</th></tr></thead><tbody>` +
        `<tr><td>${T('Phase margin PM')}</td><td colspan="2">${cell(fr.pm, 1, '°')} · ωgc = ${cell(fr.wgc, 3, ' rad/s')} · ωBW = ${cell(fr.wbw, 3, ' rad/s')}</td></tr>` +
        rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('') +
        '</tbody></table>'
      : '') + notes.map(n => `<p class="note">${n}</p>`).join('');
}
onPanel('bode', renderFreqTime, 'after');
// the canvas has a size only once its tab is shown
$('binfo')
  .querySelectorAll<HTMLElement>('.ptab')
  .forEach(b => b.addEventListener('click', () => b.dataset.itab === 'freqtime' && renderFreqTime(results())));
