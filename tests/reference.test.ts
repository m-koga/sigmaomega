// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The simulator against python-control and slycot (tests/reference/values.json, npm run reference), with bounds far
// above the errors measured there (ACCURACY.md)
import test from 'node:test';
import assert from 'node:assert/strict';
import { referenceErrors } from './reference/compare.ts';

const below = (what: string, x: number | undefined, bound: number) =>
  assert.ok(x === undefined || x <= bound, `${what}: ${x} > ${bound}`);

test('against python-control: margins, closed-loop poles, Ms and Mt', () => {
  for (const e of referenceErrors()) {
    below(`${e.name} gain margin (dB)`, e.gm, 1e-10);
    below(`${e.name} phase margin (°)`, e.pm, 1e-10);
    below(`${e.name} crossovers`, e.crossovers, 1e-12);
    // a double pole (1st-order lag + PI: (s + 1)²) only to about 10⁻⁸
    below(`${e.name} closed-loop poles`, e.poles, 1e-7);
    // a peak approached at the end of the frequency range (|S| → 1, |T| → 1) is the value at the end of the range
    below(`${e.name} Ms`, e.ms, 1e-4);
    below(`${e.name} Mt`, e.mt, 1e-5);
  }
});

test('against python-control: the step response of the loop solved exactly, to the grid of python-control', () => {
  for (const e of referenceErrors()) {
    assert.ok(e.exact, e.name);
    below(`${e.name} overshoot (points)`, e.os, 1e-8);
    below(`${e.name} rise time`, e.rise, 1e-7);
    below(`${e.name} settling time`, e.ts, 1e-7);
    // the error at the end of the simulation time (the app) against 1 − T(0): the response has not quite settled
    below(`${e.name} steady-state error`, e.sse, 1e-3);
  }
});
