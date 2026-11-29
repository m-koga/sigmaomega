// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Frequency response and transient response: the relations of the standard second-order loop against the
// simulator's own margins, bandwidth and step response, and the metrics from the final value of y
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh } from './harness.ts';

test('the formulas of the standard loop agree with the computed margins, bandwidth and step response', () => {
  const a = fresh();
  for (const [z, wn] of [
    [0.3, 2],
    [0.5, 1],
    [0.7, 4],
  ]) {
    // the loop ωn²/(s(s + 2ζωn)) as an entered transfer function with P control K_P = 1
    Object.assign(a.S, {
      plant: 'custom',
      cNum: [wn * wn],
      cDen: [1, 2 * z * wn, 0],
      L: 0,
      mode: 'P',
      Kp: 1,
      refType: 'step',
      R: 1,
      rT0: 0,
      Tsim: 40,
    });
    const fr = a.freqResp(a.S);
    assert.ok(Math.abs(fr.pm! - a.pmOfZeta(z)) < 0.05, `PM at ζ = ${z}`);
    assert.ok(Math.abs(fr.wgc! / wn - a.wgcRatio(z)) < 1e-3, `ωgc at ζ = ${z}`);
    assert.ok(Math.abs(fr.wbw! / wn - a.bwRatio(z)) < 5e-3, `ωBW at ζ = ${z}`);
    assert.ok(Math.abs(a.zetaOfPm(a.pmOfZeta(z))! - z) < 1e-9);
    const p = a.freqTimePrediction(fr.pm, fr.wgc, fr.wbw)!,
      m = a.finalValueMetrics(a.simulate(a.S).T, a.simulate(a.S).Y, 0)!;
    assert.ok(Math.abs(p.zeta - z) < 2e-3);
    assert.ok(Math.abs(m.os - p.os) < 0.3, `overshoot ${m.os} vs ${p.os}`);
    assert.ok(Math.abs(m.rise! - p.rise!) / p.rise! < 0.02, `rise ${m.rise} vs ${p.rise}`);
    // the settling time 4/(ζωn) is an estimate: within 35 %
    assert.ok(Math.abs(m.ts! - p.ts!) / p.ts! < 0.35, `settling ${m.ts} vs ${p.ts}`);
  }
  assert.equal(a.zetaOfPm(95), null);
  assert.equal(a.freqTimePrediction(null, 1, 1), null);
});

test('metrics from the final value of y: a steady-state error does not change them; unsettled gives null', () => {
  const a = fresh(),
    T = Array.from({ length: 2001 }, (_, i) => i * 0.01),
    y = (k: number) => T.map(t => k * a.secondStep(0.4, 2, t));
  const m1 = a.finalValueMetrics(T, y(1), 0)!,
    m2 = a.finalValueMetrics(T, y(0.75), 0)!;
  assert.ok(Math.abs(m1.os - a.osOfZeta(0.4)) < 0.05);
  assert.ok(Math.abs(m1.os - m2.os) < 1e-9 && m1.ts === m2.ts && m1.rise === m2.rise);
  assert.equal(a.finalValueMetrics(T.slice(0, 200), y(1).slice(0, 200), 0), null);
});
