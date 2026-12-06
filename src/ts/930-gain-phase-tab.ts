// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Tab "Gain and phase" under the Bode plot: the minimum-phase system with the same gain ================= */
import { onPanel } from './050-hooks.ts';
import { T } from './020-i18n.ts';
import { numStr } from './030-math.ts';
import { results } from './130-state.ts';
import type { Results } from './130-state.ts';
import { extraLag, gainPhase, gainPhaseTF, type GainPhase, type GainPhaseSystem } from './390-min-phase.ts';
import { $ } from './400-dom.ts';
import { COLORS } from './410-view.ts';
import { layout, shownPanels } from './420-layout.ts';
import { fmtNum, plot } from './450-plot.ts';

// the system shown in the tab (not saved)
let gpSys: GainPhaseSystem = 'P';
// "s = a" for a root, "s = a ± bj" for a pair (one of each pair)
const rootText = (rs: Complex[]) =>
  rs
    .filter(z => z[1] >= -1e-12)
    .map(z => (Math.abs(z[1]) > 1e-12 ? `s = ${numStr(z[0])} ± ${numStr(Math.abs(z[1]))}j` : `s = ${numStr(z[0])}`))
    .join(', ');
// What makes the system non-minimum-phase, one line each
function causes(g: GainPhase, name: string): string[] {
  if (g.minimum) return [T('{0} is minimum-phase: its phase is fixed by its gain.').replace('{0}', name)];
  const out = [
    T('{0} is not minimum-phase. Its phase lags more than that of the system with the same gain:').replace('{0}', name),
  ];
  if (g.rhpZeros.length)
    out.push(
      T('zeros in the right half-plane {0}: each real one adds a lag 2·arctan(ω/a) that grows to 180°').replace(
        '{0}',
        rootText(g.rhpZeros),
      ),
    );
  if (g.rhpPoles.length)
    out.push(
      T(
        'poles in the right half-plane {0}: each real one changes the phase by 2·arctan(ω/a), up to 180° (the Nyquist criterion counts them)',
      ).replace('{0}', rootText(g.rhpPoles)),
    );
  if (g.delay)
    out.push(T('the dead time L = {0} s: a lag ωL that grows without bound').replace('{0}', numStr(g.delay)));
  if (g.negGain) out.push(T('a negative gain: a lag of 180°'));
  return out;
}
/** The tab: the gain, the phases of the system, of the minimum-phase system with the same gain and from the slope
 *  of the gain, and what makes them differ */
function renderGainPhase(r: Readonly<Results>) {
  const fr = r.fr;
  if (!shownPanels.has('bode') || layout.itabs.binfo !== 'gainphase' || !fr) return;
  const tf = gainPhaseTF(gpSys),
    g = gainPhase(tf.num, tf.den, tf.L, fr.W),
    name = gpSys === 'P' ? 'P(s)' : 'L(s)',
    color = gpSys === 'P' ? COLORS.plant : COLORS.output;
  if (!g) {
    $('gpInfo').innerHTML = `<p class="note">${T('The numerator is zero.')}</p>`;
    return;
  }
  const xr = { xmin: g.W[0], xmax: g.W[g.W.length - 1], xlog: true };
  plot($('cvGPm'), {
    ...xr,
    series: [{ x: g.W, y: g.mag, color, width: 2, name: T('Gain of {0} (the same for both)').replace('{0}', name) }],
    ylabel: T('Gain [dB]'),
  });
  const lo = Math.min(...g.ph, ...g.phMin),
    hi = Math.max(...g.ph, ...g.phMin);
  plot($('cvGPp'), {
    ...xr,
    series: [
      {
        x: g.W,
        y: g.phSlope,
        color: COLORS.asymptote,
        width: 1.5,
        dash: [5, 4],
        name: T('90° × slope of the gain / (20 dB/dec)'),
      },
      { x: g.W, y: g.phMin, color: COLORS.minPhase, width: 2, name: T('Minimum-phase system with the same gain') },
      { x: g.W, y: g.ph, color, width: 2, name: T('Phase of {0}').replace('{0}', name) },
    ],
    ymin: Math.floor(lo / 45) * 45 - 10,
    ymax: Math.ceil(hi / 45) * 45 + 10,
    legend: 'bl',
    xlabel: T('Frequency ω [rad/s]'),
    ylabel: T('Phase [deg]'),
  });
  const lines = causes(g, name),
    wgc = fr.wgc,
    lag = wgc ? extraLag(g, wgc) : null;
  $('gpInfo').innerHTML =
    `<p>${lines[0]}</p>` +
    (lines.length > 1
      ? `<ul class="gp-list">${lines
          .slice(1)
          .map(l => `<li>${l}</li>`)
          .join('')}</ul>`
      : '') +
    (lag !== null && !g.minimum
      ? `<p>${T(
          'At the gain crossover ωgc = {0} of L, the extra lag is {1}: the phase margin is smaller by this much than with the minimum-phase system.',
        )
          .replace('{0}', fmtNum(wgc!, 3, ' rad/s'))
          .replace('{1}', fmtNum(-lag, 1, '°'))}</p>`
      : '') +
    `<p class="note">${T('Bode’s gain-phase relation: for a minimum-phase system the phase is fixed by the gain, and where the gain falls with a slope of n·20 dB/dec over a wide band the phase is about n·90° (dashed line). So a loop whose gain falls at 20 dB/dec near ωgc has a phase margin near 90°, and one falling at 40 dB/dec has little. Right half-plane zeros and dead time add lag without changing the gain, which limits how fast the loop can be made.')}</p>`;
}
onPanel('bode', renderGainPhase, 'after');
// the canvases have a size only once the tab is shown
$('binfo')
  .querySelectorAll<HTMLElement>('.ptab')
  .forEach(b => b.addEventListener('click', () => b.dataset.itab === 'gainphase' && renderGainPhase(results())));
document.querySelectorAll<HTMLInputElement>('input[name=gpSys]').forEach(r =>
  r.addEventListener('change', () => {
    gpSys = r.value as GainPhaseSystem;
    renderGainPhase(results());
  }),
);
