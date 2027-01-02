// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The closed loop solved exactly (158-exact-loop.ts): against analytic responses, independent of the recorded points,
// the start of the reference and of the disturbance between two points, a plant with D ≠ 0 and a controller entered
// as a transfer function; the loops it leaves to the simulation by steps (dead time, saturation, noise, an impulse)
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh } from './harness.ts';

const P1 = { plant: 'first', K: 2, T: 1, L: 0, mode: 'P', Kp: 1.5, refType: 'step', R: 1, rT0: 0, Tsim: 10 };

test('exact loop: 1st-order lag + P against y = KKp/(1 + KKp) (1 − e^{−(1 + KKp) t / T}), metrics to the rounding', () => {
  const a = fresh();
  Object.assign(a.S, P1);
  const sim = a.simulate(),
    g = 3 / 4,
    y = (t: number) => g * (1 - Math.exp(-4 * t));
  assert.ok(sim.exact, 'solved exactly');
  sim.T.forEach((t, i) => assert.ok(Math.abs(sim.Y[i] - y(t)) < 1e-12, `${t}: ${sim.Y[i]} ${y(t)}`));
  assert.ok(
    Math.abs(sim.exact!(0.123).y - y(0.123)) < 1e-12 &&
      Math.abs(sim.exact!(0.123).dy - 4 * g * Math.exp(-0.492)) < 1e-11,
  );
  // the rise time of the response relative to r: it reaches 0.1 and 0.5 of r (not 0.9: P control leaves an offset)
  const m = a.stepMetrics(sim)!;
  assert.equal(m.rise, null);
  assert.ok(Math.abs(m.sse - 0.25) < 1e-12);
});

test('exact loop: the metrics do not depend on the recorded points (a lightly damped loop over 30 s and 100 s)', () => {
  const a = fresh(),
    b = fresh();
  const set = { plant: 'integ', K: 1, T: 1, mode: 'P', Kp: 10, refType: 'step', R: 1, rT0: 0 };
  Object.assign(a.S, set, { Tsim: 30 });
  Object.assign(b.S, set, { Tsim: 100 });
  const ma = a.stepMetrics(a.simulate())!,
    mb = b.stepMetrics(b.simulate())!;
  for (const k of ['os', 'rise', 'ts'] as const) assert.ok(Math.abs(ma[k]! - mb[k]!) < 1e-9, `${k}: ${ma[k]} ${mb[k]}`);
  // the closed loop is ωn²/(s² + 2ζωn s + ωn²) with ωn = √10, ζ = 1/(2√10): overshoot e^{−πζ/√(1 − ζ²)}
  const z = 1 / (2 * Math.sqrt(10));
  assert.ok(Math.abs(ma.os - 100 * Math.exp((-Math.PI * z) / Math.sqrt(1 - z * z))) < 1e-9, String(ma.os));
});

test('exact loop: a reference and a disturbance that start between two recorded points', () => {
  const a = fresh(),
    b = fresh();
  // t0 = 1.001 and t_d = 5.0037 fall between points (dt = 2.5 ms): the response is that of t0 = 0, shifted
  Object.assign(a.S, P1, { rT0: 1.001 });
  Object.assign(b.S, P1);
  const sa = a.simulate(),
    sb = b.simulate();
  for (const t of [1.001, 1.3, 2.5, 7]) assert.ok(Math.abs(sa.exact!(t).y - sb.exact!(t - 1.001).y) < 1e-12, String(t));
  assert.equal(sa.exact!(1.0009).y, 0);
  // a unit disturbance at the plant input at t_d: y moves by K/(1 + KKp) = 0.5 in the end
  Object.assign(b.S, { dOn: true, d: 1, td: 5.0037 });
  const sd = b.simulate();
  assert.ok(Math.abs(sd.exact!(5.0037).y - sb.exact!(5.0037).y) < 1e-12);
  assert.ok(Math.abs(sd.Y.at(-1)! - (0.75 + 0.5)) < 1e-8, String(sd.Y.at(-1)));
});

test('exact loop: a plant with D ≠ 0 and a controller entered as a transfer function (the algebraic loop solved)', () => {
  const a = fresh();
  // P = (s + 2)/(s + 1), C = 1: T = (s + 2)/(2s + 3), y(0+) = 1/2, y(∞) = 2/3
  Object.assign(a.S, { plant: 'custom', cNum: [1, 2], cDen: [1, 1], L: 0, mode: 'P', Kp: 1, refType: 'step', R: 1 });
  Object.assign(a.S, { rT0: 0, Tsim: 10 });
  const sim = a.simulate(),
    y = (t: number) => 2 / 3 - (1 / 6) * Math.exp(-1.5 * t);
  assert.ok(sim.exact);
  for (const t of [0, 0.5, 3]) assert.ok(Math.abs(sim.exact!(t).y - y(t)) < 1e-12, String(t));
  Object.assign(a.S, { mode: 'custom', ccNum: [1], ccDen: [1] });
  assert.ok(Math.abs(a.simulate().exact!(0.5).y - y(0.5)) < 1e-12);
});

test('exact loop: dead time, saturation, noise and the references without a rational transform are simulated by steps', () => {
  const a = fresh();
  for (const c of [
    { plant: 'dead', L: 0.5 },
    { sat: true, umax: 10 },
    { nOn: true, noise: 0.01 },
    { refType: 'impulse' },
    { refType: 'trap', rW: 1 },
    { refType: 'square', rPer: 4 },
  ]) {
    Object.assign(a.S, P1, { sat: false, nOn: false }, c);
    assert.ok(!a.simulate().exact, JSON.stringify(c));
  }
  for (const refType of ['ramp', 'parab', 'sine']) {
    Object.assign(a.S, P1, { refType, rPer: 3 });
    assert.ok(a.simulate().exact, refType);
  }
});
