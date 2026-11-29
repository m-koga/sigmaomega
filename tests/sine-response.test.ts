// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Sine input: the fitted sine, and the simulated steady state against Gyr(jω) (amplitude ratio and phase shift);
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

test('the simulated steady state agrees with Gyr(jω); short and unsettled responses are flagged', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'first', K: 1, T: 1, L: 0, mode: 'PI', Kp: 2, Ki: 1, refType: 'sine', R: 1, rT0: 0 });
  for (const w of [0.3, 1.5, 6]) {
    a.S.rPer = (2 * Math.PI) / w;
    a.S.Tsim = 20 + 4 * a.S.rPer;
    const s = a.sineResponse(a.simulate(a.S))!;
    assert.ok(s.settled && s.measured, `settled at ${w}`);
    assert.ok(Math.abs(s.measured.db - s.theory.db) < 0.05, `gain at ${w}: ${s.measured.db} vs ${s.theory.db}`);
    assert.ok(Math.abs(s.measured.ph - s.theory.ph) < 0.5, `phase at ${w}: ${s.measured.ph} vs ${s.theory.ph}`);
  }
  // a negative amplitude turns the reference, not the measured phase shift
  a.S.R = -2;
  const n = a.sineResponse(a.simulate(a.S))!;
  assert.ok(Math.abs(n.measured!.ph - n.theory.ph) < 0.5);
  // fewer than two periods
  Object.assign(a.S, { R: 1, rPer: 15, Tsim: 20 });
  assert.equal(a.sineResponse(a.simulate(a.S))!.short, true);
  // a lightly damped closed loop still ringing at its own frequency within the simulation time
  Object.assign(a.S, { plant: 'second', K: 1, zeta: 0.05, wn: 1, mode: 'P', Kp: 1, rPer: 2, Tsim: 10 });
  assert.equal(a.sineResponse(a.simulate(a.S))!.settled, false);
  // no sine reference: nothing
  a.S.refType = 'step';
  assert.equal(a.sineResponse(a.simulate(a.S)), null);
});
