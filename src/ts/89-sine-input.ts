// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Sine input tab under the Bode plot: the steady-state sine of the output against P(jω) or Gyr(jω) ================= */
import { on, onPanel } from './05-hooks.ts';
import { T } from './02-i18n.ts';
import { numStr, polyRoots } from './03-math.ts';
import { PLANTS } from './10-definitions.ts';
import { S, results } from './11-state.ts';
import type { Results } from './11-state.ts';
import { setParam, sineReference } from './12-settings-changes.ts';
import { plantStability, sineStep } from './35-sine-response.ts';
import { $ } from './40-dom.ts';
import { setViewOn, viewOn } from './41-view.ts';
import { fmtNum, metricsHTML } from './45-plot.ts';
import { sineNow } from './46-time-plot.ts';
import { redraw, update } from './62-update.ts';
import { buildRef } from './70-controls.ts';
import { buildStatic } from './74-settings-panel.ts';
import { setInfoTab } from './79-layout.ts';

// a gain as a ratio with its decibels
const ratioText = (db: number) => `${numStr(10 ** (db / 20))} (${fmtNum(db, 2, ' dB')})`;
// the texts of the tab for the plant alone (P) and for the feedback system (Gyr)
const SINE_TEXT = {
  plant: {
    intro:
      'With a sine input u(t) = A sin ωt, the output of a stable plant settles to a sine of the same ω; its amplitude ratio and phase shift are the gain and the phase of P(jω) on the Bode plot. Choose ω and press the button to try it.',
    input: 'Input u(t) = r(t)',
    gain: '|P(jω)| (Bode plot)',
    phase: '∠P(jω) (Bode plot)',
    settled:
      'The output of the plant has settled to a sine of the same ω: its amplitude ratio and phase shift agree with P(jω) (× and o at ω on the Bode plot).',
    curve: 'Turn on P(jω) in the tab Curves to see the curve that the points lie on.',
  },
  loop: {
    intro:
      'With a sine reference r(t) = A sin ωt, the output of a stable closed loop settles to a sine of the same ω; its amplitude ratio and phase shift are the gain and the phase of Gyr(jω) on the Bode plot. Choose ω and press the button to try it.',
    input: 'Reference r(t)',
    gain: '|Gyr(jω)| (Bode plot)',
    phase: '∠Gyr(jω) (Bode plot)',
    settled:
      'The output has settled to a sine of the same ω: its amplitude ratio and phase shift agree with Gyr(jω) (× and o at ω on the Bode plot).',
    curve: 'Turn on Gyr(jω) in the tab Curves to see the curve that the points lie on.',
  },
};
// why the output of the chosen system does not settle to a sine: an unstable plant or closed loop, a pole of the
// plant on the imaginary axis; null when it does
function sineUnstable(plant: boolean, r: Readonly<Results>): string | null {
  if (!plant)
    return r.pz && !r.pz.cl.every(z => z[0] < 0)
      ? T('The closed loop is unstable: the output does not settle to a sine.')
      : null;
  const stab = plantStability();
  if (stab === 'unstable') return T('The plant is unstable: its output does not settle to a sine.');
  if (stab === 'marginal')
    return T(
      'The plant has a pole on the imaginary axis (such as an integrator): its output does not settle to a sine about a fixed level.',
    );
  return null;
}
/** The contents of the tab for the system chosen in the block diagram panel: the input, the amplitude ratio, phase
 *  shift and time delay of the simulated steady state and the gain and phase of P(jω) (plant alone) or Gyr(jω)
 *  (feedback system), and whether they can be compared (a system that settles, long enough, nothing else acting) */
function renderSine(r: Readonly<Results>) {
  const s = sineNow(r),
    plant = viewOn('diagPlant'),
    tx = SINE_TEXT[plant ? 'plant' : 'loop'],
    inp = $('sineW');
  if (document.activeElement !== inp) inp.value = String(+(s ? s.w : 1).toPrecision(4));
  syncSineSlider(r);
  if (!s) {
    $('bodeSine').innerHTML = `<p class="note">${T(tx.intro)}</p>`;
    return;
  }
  const m = s.measured,
    rows: Metric[] = [
      [T(tx.input), `${numStr(s.A)} sin ${numStr(s.w)}(t − ${numStr(S.rT0)})  (Tp = ${numStr(S.rPer)} s)`],
      [T('Amplitude ratio |y|/A (simulation)'), m ? ratioText(m.db) : '—'],
      [T('Time delay of y behind the input (simulation)'), m ? fmtNum(m.delay, 3, ' s') : '—'],
      [T('Phase shift of y (simulation)'), m ? fmtNum(m.ph, 1, '°') : '—'],
      [T(tx.gain), ratioText(s.theory.db)],
      [T(tx.phase), fmtNum(s.theory.ph, 1, '°')],
    ],
    why = sineUnstable(plant, r),
    notes: string[] = [];
  if (why) notes.push(why);
  else if (s.short) notes.push(T('Fewer than two periods of the sine within the simulation time: lengthen it.'));
  else if (!s.settled)
    notes.push(
      T(
        'The output has not settled yet: the last period still differs from the one before. Lengthen the simulation time.',
      ),
    );
  else notes.push(T(tx.settled));
  if (s.others)
    notes.push(T('The disturbance, the noise or the saturation also acts on the output, so it is not Gyr(jω) alone.'));
  if (!viewOn(plant ? 'bodeP' : 'bodeR')) notes.push(T(tx.curve));
  $('bodeSine').innerHTML = metricsHTML(rows) + notes.map(n => `<p class="note">${n}</p>`).join('');
}
// "Input a sine at this ω": the reference becomes A sin ω(t − 0) (A = 1 when it was 0) and drives the system chosen in
// the block diagram panel; the simulation time long enough for the slowest pole (of the plant alone, or of the
// closed loop) to settle and three more periods (at least 20 points a period); the curve P(jω) or Gyr(jω) shown
function useSine() {
  const r = results(),
    w = clampW(parseFloat($('sineW').value), r);
  if (!(w > 0) || !isFinite(w)) return;
  $('sineW').value = String(w);
  const plant = viewOn('diagPlant'),
    tf = PLANTS[S.plant].tf(S),
    poles = plant ? polyRoots(tf.den) : (r.pz?.cl ?? []),
    re = poles.map(z => Math.abs(z[0])).filter(x => x > 1e-9),
    sigma = re.length ? Math.min(...re) : 1,
    Tp = (2 * Math.PI) / w,
    need = (isFinite(sigma) && sigma > 0 ? 5 / sigma : 10) + (plant ? tf.L : 0) + 3 * Tp,
    cap = (4000 / 20) * Tp,
    nice = [1, 2, 5, 10].map(x => x * 10 ** Math.floor(Math.log10(Math.max(need, 1e-6))));
  sineReference(Tp, Math.min(cap, Math.max(S.Tsim, nice.find(x => x >= need) ?? need)));
  setViewOn(plant ? 'bodeP' : 'bodeR', true); // the curve that the points lie on
  buildRef();
  buildStatic();
  update();
}
/** The sine A sin ωt of an exercise as the reference, driving the plant alone (whose G(jω) the exercise asks for),
 *  with the tab "Sine input" of the Bode plot shown: the simulated amplitude and phase can be compared with the answers */
export function sineOnPlant(w: number, A: number) {
  setViewOn('diagPlant', true);
  setParam('R', A);
  $('sineW').value = String(w);
  setInfoTab('binfo', 'sinein');
  useSine();
}
/* ---- ω within the frequency range of the Bode plot: a slider on a logarithmic scale, and − + steps ---- */
const SL_MAX = 1000;
// the frequency range of the Bode plot (its automatic or hand-set range)
function sineRange(r: Readonly<Results>): [number, number] {
  const f = r.frB || r.fr;
  return f && f.W.length > 1 ? [f.W[0], f.W[f.W.length - 1]] : [1e-2, 1e2];
}
// ω kept within the range, to four significant digits
const clampW = (w: number, r: Readonly<Results>) => {
  const [lo, hi] = sineRange(r);
  return +Math.min(hi, Math.max(lo, w)).toPrecision(4);
};
/** The slider at the ω of the input box, with the ends of the range beside it */
function syncSineSlider(r: Readonly<Results>) {
  const [lo, hi] = sineRange(r),
    w = parseFloat($('sineW').value),
    sl = $('sineSl');
  $('sineW').min = String(+lo.toPrecision(4));
  $('sineW').max = String(+hi.toPrecision(4));
  $('sineLo').textContent = numStr(+lo.toPrecision(3));
  $('sineHi').textContent = numStr(+hi.toPrecision(3));
  if (document.activeElement !== sl && w > 0)
    sl.value = String(Math.round((SL_MAX * Math.log(clampW(w, r) / lo)) / Math.log(hi / lo)));
}
// a new ω from the controls: shown, and applied at once while the reference is a sine
function setSineW(w: number, apply: boolean) {
  if (!(w > 0) || !isFinite(w)) return;
  const r = results();
  $('sineW').value = String(clampW(w, r));
  syncSineSlider(r);
  if (apply && S.refType === 'sine') useSine();
}
$('sineSl').oninput = () => {
  const [lo, hi] = sineRange(results());
  // two significant digits while dragging the slider (1.2, 0.35, 47, …)
  $('sineW').value = String(+(lo * (hi / lo) ** (+$('sineSl').value / SL_MAX)).toPrecision(2));
};
$('sineSl').onchange = () => setSineW(parseFloat($('sineW').value), true);
$('sineUp').onclick = () => setSineW(sineStep(parseFloat($('sineW').value), 1), true);
$('sineDown').onclick = () => setSineW(sineStep(parseFloat($('sineW').value), -1), true);
// the arrow keys in the box step like the buttons
$('sineW').addEventListener('keydown', e => {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
  e.preventDefault();
  setSineW(sineStep(parseFloat($('sineW').value), e.key === 'ArrowUp' ? 1 : -1), true);
});
onPanel('bode', syncSineSlider, 'after');
$('sineUse').onclick = useSine;
// its contents follow the system chosen in the block diagram panel
(['diagLoop', 'diagPlant'] as const).forEach(id =>
  $(id).addEventListener('change', () => {
    renderSine(results());
    if (S.refType === 'sine') redraw(); // the marks on the Bode plot
  }),
);
$('sineW').onchange = () => setSineW(parseFloat($('sineW').value), true);
on('computed', renderSine);
