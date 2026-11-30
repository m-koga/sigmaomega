// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Parameter root locus: the closed-loop poles over the values of one parameter, its stable ranges against the Routh
// criterion, the same poles as the gain root locus for a gain, and the parameters it is offered for
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh } from './harness.ts';

const a = fresh();
const set = (v: Record<string, unknown>) => {
  a.defaults();
  Object.assign(a.S, v);
};

test('the parameters offered: those of the plant and the controller, without the dead time and the set-point weights', () => {
  set({ plant: 'dead', mode: 'PID', tdof: true });
  const ps = a.locusParams();
  assert.ok(ps.includes('K') && ps.includes('T') && ps.includes('Kp') && ps.includes('Ki') && ps.includes('Kd'));
  assert.ok(!ps.includes('L') && !ps.includes('bw') && !ps.includes('cw'));
});

test('the values: 1/1000 to 1000 times the current value on a log scale, with 0 when allowed, in increasing order', () => {
  set({ plant: 'third', mode: 'PI', Ki: 0.5 });
  const v = a.paramValues('Ki');
  assert.equal(v[0], 0);
  assert.ok(Math.abs(v[1] - 0.0005) < 1e-12 && Math.abs(v[v.length - 1] - 500) < 1e-9);
  assert.ok(v.includes(0.5) && v.every((x, i) => i === 0 || x > v[i - 1]));
  // a time constant must stay positive: no 0
  assert.ok(a.paramValues('T')[0] > 0);
});

test('third-order lag with PI: the stable range of K_I is 0 to 14/9 (Routh: s⁴ + 3s³ + 3s² + 2s + K_I)', () => {
  set({ plant: 'third', K: 1, T: 1, mode: 'PI', Kp: 1, Ki: 0.5 });
  const r = a.paramStableRanges('Ki');
  assert.equal(r.length, 1);
  assert.ok(Math.abs(r[0][1] - 14 / 9) < 1e-6, String(r));
});

test('inverted pendulum with PD: the loop is stable for K_P above (M + m) g', () => {
  set({ plant: 'pendulum', cartM: 1, pendM: 0.1, pendL: 0.5, mode: 'PD', Kp: 30, Kd: 5 });
  const r = a.paramStableRanges('Kp');
  assert.equal(r.length, 1);
  assert.ok(Math.abs(r[0][0] - 1.1 * a.GRAVITY) < 1e-6, String(r));
});

test('for the gain of P control, the parameter locus is the gain root locus (k = K_P / its current value)', () => {
  set({ plant: 'second', K: 1, zeta: 0.3, wn: 1, mode: 'P', Kp: 2 });
  for (const v of [0.1, 1, 5, 40]) {
    const pr = a.paramLocus('Kp', a.S, [v])[0].r,
      gr = a.rootLocus([v / 2])[0].r;
    const key = (r: number[][]) =>
      r
        .map(z => z.map(x => x.toFixed(8)).join(','))
        .sort()
        .join(';');
    assert.equal(key(pr), key(gr), `K_P = ${v}`);
  }
});
