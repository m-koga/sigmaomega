// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Numerical accuracy of the simulator: every result is compared with an exact solution or with an independent
// reference computed far more accurately (see ACCURACY.md). Prints the tables of ACCURACY.md as Markdown.
// Usage: npm run accuracy   (about one minute)
import { type C, pMul } from './accuracy-reference.ts';
import { REF, referenceErrors } from '../tests/reference/compare.ts';
import {
  TIME_CASES,
  LIGHT_CASES,
  timeCase,
  DEAD_CASES,
  deadCase,
  FREQ_CASES,
  freqCase,
  rootError,
  discretizationError,
  padeCase,
  sineCase,
} from './accuracy-cases.ts';
import {
  CLOSED_CASES,
  closedLoopCase,
  STABLE_K_CASES,
  stableKCase,
  rangeError,
  STEADY_CASES,
  steadyCase,
  NYQ_PLANTS,
  nyquistAgreement,
  ASYM_CASES,
  asymptoteCase,
  RULE_CASES,
  rulesCase,
  rulesError,
} from './accuracy-analyses.ts';
export * from './accuracy-reference.ts';
export * from './accuracy-cases.ts';
export * from './accuracy-analyses.ts';

const fmt = (v: number | null | undefined, d = 3) => (v === null || v === undefined ? '—' : v.toFixed(d));
const sci = (v: number) =>
  v === 0
    ? '0'
    : v
        .toExponential(1)
        .replace('e', '×10^')
        .replace(/\^\+?(-?)(\d+)/, '<sup>$1$2</sup>');

// ---------- report ----------
if (import.meta.main) {
  const P = console.log;
  P('### Time response (no dead time)\n');
  P(
    '| Case | Max. error of y | Overshoot [%] app / exact | Rise time [s] app / exact | Settling time [s] app / exact |',
  );
  P('|---|---|---|---|---|');
  for (const [name, set] of TIME_CASES) {
    const r = timeCase(set);
    P(
      `| ${name} | ${sci(r.err)} | ${fmt(r.got?.os, 5)} / ${fmt(r.ref.os, 5)} | ${fmt(r.got?.rise, 6)} / ${fmt(r.ref.rise, 6)} | ${fmt(r.got?.ts, 6)} / ${fmt(r.ref.ts, 6)} |`,
    );
  }
  P('\n### Time response of lightly damped loops\n');
  P(
    '| Case | ζ of the dominant poles | Max. error of y (relative) | Overshoot [%] app / exact | Rise time [s] app / exact | Settling time [s] app / exact |',
  );
  P('|---|---|---|---|---|---|');
  for (const [name, zeta, set] of LIGHT_CASES) {
    const r = timeCase(set);
    P(
      `| ${name} | ${zeta} | ${sci(r.rel)} | ${fmt(r.got?.os, 5)} / ${fmt(r.ref.os, 5)} | ${fmt(r.got?.rise, 6)} / ${fmt(r.ref.rise, 6)} | ${fmt(r.got?.ts, 6)} / ${fmt(r.ref.ts, 6)} |`,
    );
  }
  P('\n### Time response with dead time\n');
  P('| Case | h [s] | Max. error of y | Overshoot [%] app / exact | Settling time [s] app / exact |');
  P('|---|---|---|---|---|');
  for (const [name, set] of DEAD_CASES) {
    const r = deadCase(set);
    P(
      `| ${name} | ${r.h.toPrecision(2)} | ${sci(r.err)} | ${fmt(r.got?.os, 2)} / ${fmt(r.ref.os, 2)} | ${fmt(r.got?.ts)} / ${fmt(r.ref.ts)} |`,
    );
  }
  P('\n### Frequency response\n');
  P('| Case | Phase margin [°] app / exact | Gain margin [dB] app / exact | Ms app / exact |');
  P('|---|---|---|---|');
  for (const [name, set] of FREQ_CASES) {
    const { got, ref } = freqCase(set);
    P(
      `| ${name} | ${fmt(got.pm, 8)} / ${fmt(ref.pm, 8)} | ${fmt(got.gm, 8)} / ${fmt(ref.gm, 8)} | ${fmt(got.ms, 7)} / ${fmt(ref.ms, 7)} |`,
    );
  }
  P('\n### Polynomial roots\n');
  P('| Polynomial | Max. error of the roots |');
  P('|---|---|');
  for (const k of [2, 3, 4, 6, 8]) {
    let p = [1];
    for (let i = 0; i < k; i++) p = pMul(p, [1, 1]);
    P(
      `| (s+1)^${k} (a ${k}-fold root) | ${sci(
        rootError(
          p,
          Array.from({ length: k }, (): C => [-1, 0]),
        ),
      )} |`,
    );
  }
  {
    let p = [1];
    const ex: C[] = [];
    for (let i = 1; i <= 10; i++) {
      p = pMul(p, [1, i]);
      ex.push([-i, 0]);
    }
    P(`| (s+1)(s+2)…(s+10) | ${sci(rootError(p, ex))} |`);
    P(
      `| (s+0.001)(s+1000) | ${sci(
        rootError(pMul([1, 1e-3], [1, 1e3]), [
          [-1e-3, 0],
          [-1e3, 0],
        ]),
      )} |`,
    );
    const z = 0.9;
    P(
      `| s² + 2·0.9·s + 1 | ${sci(
        rootError(
          [1, 2 * z, 1],
          [
            [-z, Math.sqrt(1 - z * z)],
            [-z, -Math.sqrt(1 - z * z)],
          ],
        ),
      )} |`,
    );
  }
  P('\n### Discretization of the plant\n');
  P('| Plant | Max. error of the step response |');
  P('|---|---|');
  for (const n of [1, 3, 6, 10]) P(`| 1/(s+1)^${n} | ${sci(discretizationError(n))} |`);
  P('\n### Poles with dead time (third-order Padé approximation)\n');
  P('| L/T | K_P | Dominant pole: Padé | exact | Error |');
  P('|---|---|---|---|---|');
  for (const [L, Kp] of [
    [0.2, 1],
    [0.5, 1],
    [1, 1],
    [2, 0.5],
    [3, 0.5],
  ]) {
    const r = padeCase(L, Kp);
    const c = (z: C) => `${z[0].toFixed(4)} ± ${z[1].toFixed(4)}j`;
    P(`| ${L} | ${Kp} | ${c(r.pade)} | ${c(r.exact)} | ${sci(r.err)} |`);
  }
  const rng = (x: [number, number][]) =>
    x.length
      ? x.map(([lo, hi]) => `${+lo.toPrecision(6)} … ${isFinite(hi) ? +hi.toPrecision(6) : '∞'}`).join(', ')
      : 'none';
  P('\n### Closed-loop frequency response\n');
  P('| Case | Mt app / exact | ωBW [rad/s] app / exact | max\\|Gyd\\| app / exact |');
  P('|---|---|---|---|');
  for (const [name, set] of CLOSED_CASES) {
    const { got, ref } = closedLoopCase(set);
    P(
      `| ${name} | ${fmt(got.mt, 5)} / ${fmt(ref.mt, 5)} | ${fmt(got.wbw, 4)} / ${fmt(ref.wbw, 4)} | ${fmt(got.dmax, 5)} / ${fmt(ref.dmax, 5)} |`,
    );
  }
  P('\n### Stable range of the gain factor k\n');
  P('| Case | Routh–Hurwitz | Root locus | Exact | Largest error (Routh / locus) |');
  P('|---|---|---|---|---|');
  for (const [name, set] of STABLE_K_CASES) {
    const r = stableKCase(set);
    P(
      `| ${name} | ${rng(r.routh)} | ${rng(r.locus)} | ${rng(r.ref)} | ${sci(rangeError(r.routh, r.ref))} / ${sci(rangeError(r.locus, r.ref))} |`,
    );
  }
  P('\n### Steady-state error\n');
  P(
    '| Case | Type | Error constant app / exact | Error to the reference app / exact | Error to a step disturbance app / exact |',
  );
  P('|---|---|---|---|---|');
  for (const [name, set, ex] of STEADY_CASES) {
    const r = steadyCase(set);
    P(
      `| ${name} | ${r.type} / ${ex.type} | ${fmt(r.K, 6)} / ${fmt(ex.K, 6)} | ${fmt(r.e, 6)} / ${fmt(ex.e, 6)} | ${fmt(r.dist, 6)} / ${fmt(ex.dist, 6)} |`,
    );
  }
  P('\n### Nyquist criterion\n');
  P('| Plant | Cases | Z = N + P equal to the roots in the right half-plane | Left out (a pole on the axis) |');
  P('|---|---|---|---|');
  for (const [name, set] of NYQ_PLANTS) {
    const r = nyquistAgreement(set);
    P(`| ${name} | ${r.cases} | ${r.agree} | ${r.skipped} |`);
  }
  P('\n### Straight-line approximation of the Bode plot\n');
  P(
    '| Case | Break frequencies | Error of the break frequencies | Error of the gain asymptote [dB] | Error of the phase asymptote [°] |',
  );
  P('|---|---|---|---|---|');
  for (const [name, set, ex] of ASYM_CASES) {
    const r = asymptoteCase(set, ex);
    P(
      `| ${name} | ${r.breaks.map((w: number) => +w.toPrecision(6)).join(', ')} | ${sci(r.eb)} | ${sci(r.eg)} | ${sci(r.ep)} |`,
    );
  }
  P('\n### Construction rules of the root locus\n');
  P(
    '| L(s) | Centroid | Breakaway / break-in (s, k) | Imaginary-axis crossings (ω, k) | Departure angle | Largest error |',
  );
  P('|---|---|---|---|---|---|');
  for (const [name, set, ex] of RULE_CASES) {
    const g = rulesCase(set),
      pts = (x: [number, number][]) =>
        x.length ? x.map(([u, v]) => `(${u.toFixed(5)}, ${v.toFixed(5)})`).join(', ') : '—';
    P(
      `| ${name} | ${fmt(g.centroid, 5)} | ${pts(g.breakaway)} | ${pts(g.crossings)} | ${g.departure === null ? '—' : g.departure.toFixed(3) + '°'} | ${sci(rulesError(g, ex))} |`,
    );
  }
  P('\n### Sine reference\n');
  P('| Period [s] | Error of the amplitude ratio | Error of the phase difference [°] |');
  P('|---|---|---|');
  for (const [Tp, Tsim] of [
    [20, 100],
    [5, 40],
    [1, 20],
    [0.3, 10],
  ]) {
    const r = sineCase(Tp, Tsim);
    P(`| ${Tp} | ${(r.ratio * 100).toFixed(2)} % | ${r.phase.toFixed(2)} |`);
  }
  // against python-control and slycot (tests/reference, npm run reference)
  const refs = referenceErrors(),
    d = (x: number | undefined) => (x === undefined ? '—' : sci(x)),
    v = REF.versions;
  P(`\n### Against python-control ${v.control} (slycot ${v.slycot}, NumPy ${v.numpy}, SciPy ${v.scipy})\n`);
  P('| Case | Gain margin [dB] | Phase margin [°] | Crossovers | Closed-loop poles | Ms | Mt |');
  P('|---|---|---|---|---|---|---|');
  for (const r of refs)
    P(`| ${r.name} | ${d(r.gm)} | ${d(r.pm)} | ${d(r.crossovers)} | ${d(r.poles)} | ${d(r.ms)} | ${d(r.mt)} |`);
  P('\n### Against python-control: the step response (its 2 000 001 points)\n');
  P(
    '| Case | Overshoot [points] | Rise time | Settling time | Spacing of its points / settling time | Error at the end against 1 − T(0) |',
  );
  P('|---|---|---|---|---|---|');
  for (const r of refs) P(`| ${r.name} | ${d(r.os)} | ${d(r.rise)} | ${d(r.ts)} | ${d(r.grid)} | ${d(r.sse)} |`);
}
