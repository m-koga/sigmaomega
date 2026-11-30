// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Sine input: the fitted sine, and the simulated steady state of the plant alone against P(jω) (amplitude ratio and phase shift);
// too short a simulation and an unsettled response are told apart
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh } from './harness.ts';

test('fitSine recovers the amplitude, phase and offset of a sine', () => {
  const a = fresh(),
    w = 2.5,
    T = Array.from({ length: 400 }, (_, i) => i * 0.01),
    Y = T.map(t => 0.7 * Math.sin(w * (t - 0.3) - 0.9) + 0.2);
  const f = a.fitSine(T, Y, w, 0.3, 0, 4)!;
  assert.ok(Math.abs(f.M - 0.7) < 1e-9 && Math.abs(f.phi + 0.9) < 1e-9 && Math.abs(f.c - 0.2) < 1e-9);
  assert.equal(a.fitSine(T, Y, w, 0, 0, 0.05), null);
});

test('the steady state of the plant alone agrees with P(jω); short and unsettled responses are flagged', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'first', K: 2, T: 1, L: 0, mode: 'PI', Kp: 2, Ki: 1, refType: 'sine', R: 1, rT0: 0 });
  for (const w of [0.3, 1.5, 6]) {
    a.S.rPer = (2 * Math.PI) / w;
    a.S.Tsim = 10 + 4 * a.S.rPer;
    const s = a.sineResponse(a.simulatePlant(a.S))!;
    // the time delay is the phase shift as a part of the period (less than one period here)
    assert.ok(Math.abs(s.measured!.delay + (s.measured!.ph / 360) * a.S.rPer) < 1e-12);
    // P = 2/(s + 1): |P| = 2/sqrt(1 + w^2), ∠P = −atan w
    assert.ok(Math.abs(s.theory.db - 20 * Math.log10(2 / Math.hypot(1, w))) < 1e-9);
    assert.ok(Math.abs(s.theory.ph + (Math.atan(w) * 180) / Math.PI) < 1e-9);
    assert.ok(s.settled && s.measured, `settled at ${w}`);
    assert.ok(Math.abs(s.measured.db - s.theory.db) < 0.05, `gain at ${w}: ${s.measured.db} vs ${s.theory.db}`);
    assert.ok(Math.abs(s.measured.ph - s.theory.ph) < 0.5, `phase at ${w}: ${s.measured.ph} vs ${s.theory.ph}`);
  }
  // the dead time is in the phase of P(jω) and of the simulated plant
  Object.assign(a.S, { plant: 'dead', L: 0.5, rPer: (2 * Math.PI) / 1.5, Tsim: 20 });
  const d = a.sineResponse(a.simulatePlant(a.S))!;
  assert.ok(Math.abs(d.theory.ph + ((Math.atan(1.5) + 0.75) * 180) / Math.PI) < 1e-9);
  assert.ok(Math.abs(d.measured!.ph - d.theory.ph) < 0.5, `${d.measured!.ph} vs ${d.theory.ph}`);
  // a long dead time: the phase shift beyond −360°, the time delay brought within one period
  Object.assign(a.S, { L: 5, Tsim: 40 });
  const l = a.sineResponse(a.simulatePlant(a.S))!,
    turns = -l.measured!.ph / 360;
  assert.ok(turns > 1, `${l.measured!.ph}`);
  assert.ok(Math.abs(l.measured!.delay - (turns - Math.floor(turns)) * a.S.rPer) < 1e-9);
  assert.ok(l.measured!.delay >= 0 && l.measured!.delay < a.S.rPer);
  Object.assign(a.S, { plant: 'first', L: 0 });
  // a negative amplitude turns the input, not the measured phase shift
  a.S.R = -2;
  const n = a.sineResponse(a.simulatePlant(a.S))!;
  assert.ok(Math.abs(n.measured!.ph - n.theory.ph) < 0.5);
  // fewer than two periods
  Object.assign(a.S, { R: 1, rPer: 15, Tsim: 20 });
  assert.equal(a.sineResponse(a.simulatePlant(a.S))!.short, true);
  // a lightly damped plant still ringing at its own frequency within the simulation time
  Object.assign(a.S, { plant: 'second', K: 1, zeta: 0.05, wn: 1, rPer: 2, Tsim: 10 });
  assert.equal(a.sineResponse(a.simulatePlant(a.S))!.settled, false);
  // no sine reference: nothing
  a.S.refType = 'step';
  assert.equal(a.sineResponse(a.simulatePlant(a.S)), null);
});

test('the feedback system: its steady state against Gyr(jω), with the time delay; the disturbance is told', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'first', K: 1, T: 1, L: 0, mode: 'PI', Kp: 2, Ki: 1, refType: 'sine', R: 1, rT0: 0 });
  for (const w of [0.3, 1.5, 6]) {
    a.S.rPer = (2 * Math.PI) / w;
    a.S.Tsim = 20 + 4 * a.S.rPer;
    const s = a.sineResponse(a.simulate(a.S), 'loop')!,
      g = a.evalT(w, a.S);
    assert.equal(s.sys, 'loop');
    assert.ok(Math.abs(s.theory.db - 20 * Math.log10(Math.hypot(g[0], g[1]))) < 1e-9);
    assert.ok(s.settled && s.measured, `settled at ${w}`);
    assert.ok(Math.abs(s.measured.db - s.theory.db) < 0.05, `gain at ${w}`);
    assert.ok(Math.abs(s.measured.ph - s.theory.ph) < 0.5, `phase at ${w}`);
    // y lags r: a positive delay below one period
    assert.ok(s.measured.delay > 0 && s.measured.delay < a.S.rPer);
    assert.equal(s.others, false);
  }
  a.S.dOn = true;
  assert.equal(a.sineResponse(a.simulate(a.S), 'loop')!.others, true);
  // the plant alone is not affected by the disturbance
  assert.equal(a.sineResponse(a.simulatePlant(a.S), 'plant')!.others, false);
});

test('the plant is told stable, marginal (a pole on the imaginary axis) or unstable', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'first', K: 1, T: 1, L: 0 });
  assert.equal(a.plantStability(), 'stable');
  Object.assign(a.S, { plant: 'custom', cNum: [1], cDen: [1, 1, 0], L: 0 });
  assert.equal(a.plantStability(), 'marginal');
  Object.assign(a.S, { cDen: [1, 1, -2] });
  assert.equal(a.plantStability(), 'unstable');
});

test('the − and + steps of ω: 1, 2, …, 9 of each decade (0.1 steps below 1, 0.01 below 0.1)', () => {
  const a = fresh(),
    walk = (w: number, dir: 1 | -1, n: number) => {
      const r: number[] = [];
      for (let i = 0; i < n; i++) r.push((w = a.sineStep(w, dir)));
      return r;
    };
  assert.deepEqual(walk(3, -1, 5), [2, 1, 0.9, 0.8, 0.7]);
  assert.deepEqual(walk(0.2, -1, 3), [0.1, 0.09, 0.08]);
  assert.deepEqual(walk(0.08, 1, 4), [0.09, 0.1, 0.2, 0.3]);
  assert.deepEqual(walk(8, 1, 4), [9, 10, 20, 30]);
  // a value between two steps goes to the nearer one in that direction
  assert.equal(a.sineStep(2.5, 1), 3);
  assert.equal(a.sineStep(2.5, -1), 2);
  assert.equal(a.sineStep(0.35, -1), 0.3);
  assert.equal(a.sineStep(Number.NaN, 1), 1);
});
