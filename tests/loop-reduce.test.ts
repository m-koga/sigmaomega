// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The reduced form of the loop transfer functions: the common factors of the numerator and the denominator cancelled
// (with dead time, those common to the numerator and both parts of the denominator), the values unchanged
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh, plain } from './harness.ts';

test('the reduced form: common factors cancelled (also with dead time), the same values, none when there are none', () => {
  const a = fresh();
  // PI whose zero cancels the plant pole: L = 2(s + 1)/(s(s + 1)) = 2/s, T = 2/(s + 2), S = s/(s + 2)
  Object.assign(a.S, { plant: 'first', K: 1, T: 1, L: 0, mode: 'PI', Kp: 2, Ki: 2 });
  let g = a.loopTFs();
  const red = (k: 'L' | 'S' | 'T' | 'R' | 'D') => a.reduceLoopTF(g[k]);
  assert.deepEqual(plain(red('L')!.num), [2]);
  assert.deepEqual(plain(red('L')!.den0), [1, 0]);
  assert.deepEqual(plain(red('T')!.num), [2]);
  assert.deepEqual(plain(red('T')!.den0), [1, 2]);
  assert.deepEqual(plain(red('S')!.num), [1, 0]);
  assert.equal(red('D'), null); // Gyd = s/((s + 1)(s + 2)): nothing in common
  // with dead time: S = s(s + 1)/(s(s + 1) + 2(s + 1)e^{-0.5s}) = s/(s + 2e^{-0.5s})
  Object.assign(a.S, { plant: 'dead', L: 0.5 });
  g = a.loopTFs();
  const s = red('S')!;
  assert.deepEqual([plain(s.num), plain(s.den0), plain(s.den1)], [[1, 0], [1, 0], [2]]);
  // the values are those of the original at every frequency
  for (const k of ['L', 'S', 'T', 'R'] as const)
    for (const w of [0.1, 1, 7]) {
      const x = a.evalLoopTF(g[k], w),
        y = a.evalLoopTF(red(k)!, w);
      assert.ok(Math.hypot(x[0] - y[0], x[1] - y[1]) < 1e-9 * (1 + Math.hypot(x[0], x[1])), `${k} at ${w}`);
    }
  // the default example has no common factors
  const b = fresh(),
    gb = b.loopTFs();
  for (const k of ['L', 'S', 'T', 'R', 'D'] as const) assert.equal(b.reduceLoopTF(gb[k]), null, k);
});
