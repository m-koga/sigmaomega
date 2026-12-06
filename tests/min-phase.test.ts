// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Gain and phase (src/ts/390-min-phase.ts): the minimum-phase system with the same gain, the lag of right half-plane
// zeros and poles, dead time and a negative gain, and Bode's approximation of the phase from the slope of the gain
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh } from './harness.ts';

const a = fresh();
const W = Array.from({ length: 401 }, (_, i) => 10 ** (-3 + (6 * i) / 400));
const deg = (r: number) => (r * 180) / Math.PI;

test('(1 − s)/(1 + s): the same gain as 1, the phase −2·arctan ω, and the minimum-phase system has none', () => {
  const g = a.gainPhase([-1, 1], [1, 1], 0, W)!;
  assert.equal(g.minimum, false);
  assert.equal(g.rhpZeros.length, 1);
  W.forEach((w, i) => {
    assert.ok(Math.abs(g.mag[i]) < 1e-9);
    assert.ok(Math.abs(g.phMin[i]) < 1e-9);
    assert.ok(Math.abs(g.ph[i] + 2 * deg(Math.atan(w))) < 1e-6, `${w}`);
  });
  assert.ok(Math.abs(a.extraLag(g, 1)! + 90) < 0.1);
});

test('a minimum-phase system is its own minimum-phase system', () => {
  const g = a.gainPhase([2, 1], [1, 3, 2, 0], 0, W)!;
  assert.equal(g.minimum, true);
  g.ph.forEach((p, i) => assert.ok(Math.abs(p - g.phMin[i]) < 1e-9));
});

test('dead time, an unstable pole and a negative gain are found, and the gain does not change', () => {
  const d = a.gainPhase([1], [1, 1], 0.5, W)!;
  assert.equal(d.delay, 0.5);
  W.forEach((w, i) => assert.ok(Math.abs(d.ph[i] - d.phMin[i] + deg(0.5 * w)) < 1e-6));
  const u = a.gainPhase([1], [1, -1], 0, W)!;
  assert.equal(u.rhpPoles.length, 1);
  // 1/(s − 1) = −1/(1 − s): a negative static gain
  assert.equal(u.negGain, true);
  assert.ok(Math.abs(u.ph[0] - u.phMin[0] + 180) < 1);
  const n = a.gainPhase([-2], [1, 1], 0, W)!;
  assert.equal(n.negGain, true);
  W.forEach((_, i) => assert.ok(Math.abs(n.ph[i] - n.phMin[i] + 180) < 1e-6));
});

test('Bode’s approximation: n·90° where the gain falls with a slope of n·20 dB/dec', () => {
  // 1/(s(s + 1)): slope −1 well below 1 rad/s, −2 well above it
  const g = a.gainPhase([1], [1, 1, 0], 0, W)!;
  const at = (w: number) => W.findIndex(x => x >= w);
  assert.ok(Math.abs(g.phSlope[at(0.01)] + 90) < 1);
  assert.ok(Math.abs(g.phSlope[at(100)] + 180) < 2);
  assert.ok(Math.abs(g.phMin[at(0.01)] + 90) < 1);
});

test('the plant and the loop: the non-minimum-phase physical model has its right half-plane zero', () => {
  a.defaults();
  a.S.plant = 'nmp';
  const tf = a.gainPhaseTF('P'),
    g = a.gainPhase(tf.num, tf.den, tf.L, W)!;
  assert.equal(g.rhpZeros.length, 1);
  // K(1 − τs): the sign of the static gain is positive
  assert.equal(g.negGain, false);
  assert.ok(Math.abs(g.rhpZeros[0][0] - 1 / a.S.nmpTau) < 1e-9);
  const l = a.gainPhaseTF('L');
  assert.equal(a.gainPhase(l.num, l.den, l.L, W)!.rhpZeros.length, 1);
});
