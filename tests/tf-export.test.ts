// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The CSV files of the panels "Transfer functions P(s), C(s)" and "Loop transfer functions": the coefficients in
// aligned columns of the powers of s, the dead time, C_r(s) with a 2-DOF PID, and the loop transfer functions built
// from P and C
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh } from './harness.ts';

// the rows of a CSV text (without the BOM and the note)
const rowsOf = (text: string) =>
  text
    .replace(/^﻿/, '')
    .trim()
    .split('\r\n')
    .map(l => l.split(','));
// the coefficients of a row, highest power first, without the empty cells on the left
const coefs = (r: string[]) =>
  r
    .slice(4)
    .filter((x, i, a) => x !== '' || a.slice(0, i).some(y => y !== ''))
    .map(Number);

test('P(s) and C(s): numerator and denominator rows, the dead time on the numerator of P', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'dead', K: 2, T: 3, L: 0.5, mode: 'PI', Kp: 1.5, Ki: 0.4 });
  const r = rowsOf(a.tfCSV());
  assert.deepEqual(r[0].slice(0, 4), ['transfer function', 'part', 'times exp(-L s)', 'L [s]']);
  assert.equal(r[0].at(-1), 's^0');
  assert.deepEqual(
    r.slice(1, 5).map(x => x.slice(0, 4)),
    [
      ['P(s)', 'numerator', 'yes', '0.5'],
      ['P(s)', 'denominator', 'no', ''],
      ['C(s)', 'numerator', 'no', ''],
      ['C(s)', 'denominator', 'no', ''],
    ],
  );
  assert.deepEqual(coefs(r[1]), [2]);
  assert.deepEqual(coefs(r[2]), [3, 1]);
  assert.deepEqual(coefs(r[3]), [1.5, 0.4]);
  assert.deepEqual(coefs(r[4]), [1, 0]);
  // every row has the same number of cells (aligned powers), the note last
  assert.ok(r.slice(0, 5).every(x => x.length === r[0].length));
  assert.match(r.at(-1)![0], /^note: /);
  // with a 2-DOF PID, C_r(s) too
  Object.assign(a.S, { mode: 'PID', tdof: true, bw: 0.5, cw: 0 });
  assert.deepEqual(
    rowsOf(a.tfCSV())
      .slice(5, 7)
      .map(x => x.slice(0, 2)),
    [
      ['Cr(s)', 'numerator'],
      ['Cr(s)', 'denominator'],
    ],
  );
});

test('loop transfer functions: all five; with dead time, the second denominator row is N(s) e^{-Ls}', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'first', K: 1, T: 1, L: 0, mode: 'P', Kp: 4 });
  let r = rowsOf(a.loopCSV());
  assert.deepEqual([...new Set(r.slice(1, -1).map(x => x[0]))], ['L(s)', 'S(s)', 'T(s)', 'Gyr(s)', 'Gyd(s)']);
  // L = 4/(s + 1), T = 4/(s + 5)
  assert.deepEqual(coefs(r[1]), [4]);
  assert.deepEqual(coefs(r[2]), [1, 1]);
  assert.deepEqual(coefs(r[6]), [1, 5]);
  Object.assign(a.S, { plant: 'dead', K: 1, T: 1, L: 0.3 });
  r = rowsOf(a.loopCSV());
  const t = r.filter(x => x[0] === 'T(s)');
  assert.deepEqual(
    t.map(x => [x[1], x[2], x[3]]),
    [
      ['numerator', 'yes', '0.3'],
      ['denominator', 'no', ''],
      ['denominator', 'yes', '0.3'],
    ],
  );
  assert.deepEqual(coefs(t[2]), coefs(t[0]));
});
