// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Feedforward and cascade control: feedback alone is the ordinary simulation; K_ff = 1/P(0) removes the steady-state
// error of P control; ideal disturbance feedforward cancels the disturbance (not through a dead time); the inner loop
// of the cascade reduces the deviation by a disturbance at the actuator
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh } from './harness.ts';

test('feedback alone is the ordinary simulation; reference feedforward 1/P(0) removes the error of P control', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'first', K: 2, T: 1, L: 0, mode: 'P', Kp: 1, refType: 'step', R: 1, rT0: 0, Tsim: 20 });
  a.S.ffc.kind = 'ref';
  const base = a.simulateStructure(false),
    sim = a.simulate(a.S);
  // the ordinary simulation solves this linear loop exactly; the structures step the controller (its error, under
  // 0.2 % of the response here)
  assert.ok(sim.exact && base.Y.every((y: number, i: number) => Math.abs(y - sim.Y[i]) < 3e-3));
  assert.equal(a.ffGainAuto(), 0.5);
  const ff = a.simulateStructure(true);
  // P control alone: y = KpK/(1 + KpK) = 2/3; with K_ff = 1/P(0) the output reaches 1
  assert.ok(Math.abs(base.Y.at(-1)! - 2 / 3) < 1e-6);
  assert.ok(Math.abs(ff.Y.at(-1)! - 1) < 1e-6);
  a.S.ffc.kff = 0;
  assert.ok(Math.abs(a.simulateStructure(true).Y.at(-1)! - 2 / 3) < 1e-6);
});

test('disturbance feedforward: K_d = 1 cancels the disturbance without dead time, not with it', () => {
  const a = fresh();
  Object.assign(a.S, {
    plant: 'first',
    K: 1,
    T: 1,
    L: 0,
    mode: 'PI',
    Kp: 2,
    Ki: 1,
    refType: 'step',
    R: 1,
    rT0: 0,
    Tsim: 20,
  });
  // the disturbance is that of the settings
  Object.assign(a.S, { dOn: true, d: 0.5, td: 10 });
  Object.assign(a.S.ffc, { kind: 'dist', kd: 1, tm: 0 });
  const dev = (on: boolean) =>
    a.structDistMetrics(a.simulateStructure(on), a.simulateStructure(on, a.S, true), 10, 1)!.dev;
  assert.ok(dev(false) > 0.05);
  assert.ok(dev(true) < 1e-6, `${dev(true)}`);
  // a sensor lag or a dead time leaves part of it
  a.S.ffc.tm = 0.5;
  assert.ok(dev(true) > 1e-3 && dev(true) < dev(false));
  Object.assign(a.S, { plant: 'dead', L: 0.3 });
  a.S.ffc.tm = 0;
  assert.ok(dev(true) > 1e-3 && dev(true) < dev(false));
});

test('cascade: the inner loop reduces the deviation by the disturbance at the actuator', () => {
  const a = fresh();
  Object.assign(a.S, {
    plant: 'first',
    K: 1,
    T: 2,
    L: 0,
    mode: 'PI',
    Kp: 2,
    Ki: 1,
    refType: 'step',
    R: 1,
    rT0: 0,
    Tsim: 30,
  });
  Object.assign(a.S, { dOn: true, d: 0.5, td: 15 });
  Object.assign(a.S.ffc, { kind: 'cascade', k1: 1, t1: 0.3, kc: 5, ti: 0 });
  const off = a.simulateStructure(false),
    on = a.simulateStructure(true),
    m = (s: typeof on, o: boolean) => a.structDistMetrics(s, a.simulateStructure(o, a.S, true), 15, 1)!;
  assert.ok(!off.diverged && !on.diverged);
  assert.ok(m(on, true).dev < 0.5 * m(off, false).dev, `${m(on, true).dev} vs ${m(off, false).dev}`);
  // both reach the reference (the outer PI removes the error of the inner P loop)
  assert.ok(Math.abs(on.Y.at(-1)! - 1) < 0.01 && Math.abs(off.Y.at(-1)! - 1) < 0.01);
});

test('applying the structure is a setting of its own: off at first, set by its function, kept only when true', () => {
  const a = fresh();
  assert.equal(a.S.ffc.on, false);
  assert.equal(a.S.dOn, false);
  a.setStructApplied(true);
  // applying adds the disturbance of the settings
  assert.deepEqual([a.S.ffc.on, a.S.dOn], [true, true]);
  // a scenario with anything but true leaves it off
  const st = structuredClone(a.S) as typeof a.S;
  (st.ffc as { on: unknown }).on = 'yes';
  a.emit('settingsLoaded', st);
  assert.equal(st.ffc.on, false);
  // the table of the metrics of both responses: feedback alone and with feedforward
  a.setStructApplied(false);
  const { base, withS } = a.structResponses();
  assert.match(a.structTable(base, withS), /IAE/);
});

test('the structure takes the disturbance of the settings: none while it is off; old scenarios lose that of the card', () => {
  const a = fresh();
  Object.assign(a.S, { dOn: false, d: 0.5, td: 5, Tsim: 20 });
  a.S.ffc.kind = 'dist';
  const y = a.simulateStructure(false).Y;
  assert.ok(Math.abs(y[y.length - 1] - a.S.R) < 0.02);
  a.S.dOn = true;
  const off = a.simulateStructure(false),
    k = off.T.findIndex(t => t >= 6);
  assert.ok(Math.abs(off.Y[k] - y[k]) > 1e-3);
  const st = structuredClone(a.S) as typeof a.S;
  Object.assign(st.ffc, { d: 1, td: 3 });
  a.emit('settingsLoaded', st);
  assert.ok(!('d' in st.ffc) && !('td' in st.ffc));
});
