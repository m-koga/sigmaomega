// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Block diagram reduction exercise: Y(s)/R(s) of each arrangement against its formula evaluated at points of s,
// equivalent forms accepted and wrong ones refused, and a diagram for every arrangement
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh } from './harness.ts';

const a = fresh();
type C = [number, number];
const cm = (x: C, y: C): C => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
const cd = (x: C, y: C): C => {
  const d = y[0] ** 2 + y[1] ** 2;
  return [(x[0] * y[0] + x[1] * y[1]) / d, (x[1] * y[0] - x[0] * y[1]) / d];
};
const ca = (x: C, y: C): C => [x[0] + y[0], x[1] + y[1]];
const ONE: C = [1, 0];
const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : Math.abs(x));
// Y/R of each arrangement from the values of its blocks at one s (the textbook formulas)
const FORMULAS: ((g: Record<string, C>) => C)[] = [
  g => cd(cm(g.G1, g.G2), ca(ONE, cm(cm(g.G1, g.G2), g.H1))),
  g => cd(ca(g.G1, g.G2), ca(ONE, cm(ca(g.G1, g.G2), g.H1))),
  g => cd(cm(g.G1, g.G2), ca(ca(ONE, cm(g.G2, g.H1)), cm(g.G1, g.G2))),
  g => cd(cm(g.G1, g.G2), cm(ca(ONE, cm(g.G1, g.H1)), ca(ONE, cm(g.G2, g.H2)))),
  g => cd(cm(ca(g.G1, g.G3), g.G2), ca(ONE, cm(cm(g.G1, g.G2), g.H1))),
];

test('Y(s)/R(s) of every exercise agrees with the formula of its arrangement', () => {
  const seen = new Set<number>();
  for (let n = 1; n <= 80; n++) {
    const q = a.quizLoop('blocks', n);
    seen.add(q.tpl!);
    assert.ok(q.den[0] > 0 && [...q.num, ...q.den].every(Number.isInteger), `${n}: whole coefficients`);
    assert.equal(
      [...q.num, ...q.den].reduce((x: number, y: number) => gcd(x, y), 0),
      1,
      `${n}: no common factor`,
    );
    for (const s of [
      [0.3, 0.7],
      [-0.4, 2.1],
      [1.5, -0.2],
    ] as C[]) {
      const g: Record<string, C> = {};
      for (const b of q.blocks!) g[b.name] = cd(a.polyval(b.num, s) as C, a.polyval(b.den, s) as C);
      const want = FORMULAS[q.tpl!](g),
        got = cd(a.polyval(q.num, s) as C, a.polyval(q.den, s) as C);
      assert.ok(Math.hypot(got[0] - want[0], got[1] - want[1]) <= 1e-9 * (1 + Math.hypot(...want)), `${n} at ${s}`);
    }
  }
  assert.equal(seen.size, a.BLOCK_TEMPLATES.length, 'every arrangement appears');
});

test('equivalent forms are right and others are wrong', () => {
  const p = (s: string) => a.parsePoly(s);
  // (s+1)/((s+1)(s+2)) = 1/(s+2) = 2/(2s+4)
  assert.ok(a.sameRational(p('s+1'), p('(s+1)(s+2)'), [1], [1, 2]));
  assert.ok(a.sameRational(p('2'), p('2s+4'), [1], [1, 2]));
  assert.ok(a.sameRational(p('[3 6]'), p('3(s^2+3s+2)'), [1], [1, 1]));
  assert.ok(!a.sameRational(p('1'), p('s+3'), [1], [1, 2]));
  assert.ok(!a.sameRational(p('2'), p('s+2'), [1], [1, 2]));
  assert.ok(!a.sameRational([1], [0], [1], [1, 2]), 'a zero denominator is never right');
  assert.equal(a.polyText([1, -3, 0, 2.5]), 's^3 − 3s^2 + 2.5');
  assert.equal(a.polyText([-2, 1]), '−2s + 1');
});

test('a common factor of the blocks is cancelled in the answer', () => {
  // G1 = 2/(s+1), G2 = 3/(s+1) in parallel, H1 = 1: (5/(s+1)) / (1 + 5/(s+1)) = 5/(s+6)
  const t = a.BLOCK_TEMPLATES[1].tf({ G1: [[2], [1, 1]], G2: [[3], [1, 1]], H1: [[1], [1]] });
  assert.ok(a.sameRational(t[0], t[1], [5], [1, 6]));
  // a common factor (s + 1) of three blocks: G1 = G2 = H1 = 1/(s+1), G3 = 3 → (3s + 4)(s + 1)/((s + 1)^3 + 1)
  const one: [number[], number[]] = [[1], [1, 1]],
    [n4, d4] = a.cancelWhole(a.BLOCK_TEMPLATES[4].tf({ G1: one, G2: one, G3: [[3], [1]], H1: one }));
  assert.equal(
    JSON.stringify([n4, d4]),
    JSON.stringify([
      [3, 7, 4],
      [1, 3, 3, 2],
    ]),
  );
  for (let n = 1; n <= 80; n++) {
    const q = a.quizLoop('blocks', n);
    assert.equal(a.reduceLoopTF({ num: q.num, den0: q.den, den1: [], delay: false, L: 0 }), null, `${n} reduced`);
  }
});

test('every arrangement has a diagram with its blocks, and the steps end with the answer', () => {
  for (let t = 0; t < a.BLOCK_TEMPLATES.length; t++) {
    const svg = a.blockQuizSVG(t);
    for (const b of a.BLOCK_TEMPLATES[t].blocks)
      assert.ok(svg.includes(`>${b[0]}<tspan`) && svg.includes(`>${b.slice(1)}</tspan>`), `${t} ${b}`);
    assert.equal((svg.match(/<marker id="arr-bd"/g) ?? []).length, 1);
  }
  const q = a.quizLoop('blocks', 7),
    steps = a.quizSteps('blocks', q);
  assert.ok(steps.at(-1)!.tex!.includes(a.polyTeX(q.den)));
});
