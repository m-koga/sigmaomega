// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Steps of the solution of the self-check exercises: every sentence in the dictionary with all its values, no missing
// numbers, and the numbers of the steps agreeing with the answers
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fresh } from './harness.ts';

const a = fresh();
const dict = JSON.parse(readFileSync(new URL('../src/i18n.json', import.meta.url), 'utf8'));

test('every step of every kind: a sentence of the dictionary, its values given, no missing number', () => {
  for (const kind of a.QUIZ_KINDS)
    for (let n = 1; n <= 40; n++) {
      const steps = a.quizSteps(kind, a.quizLoop(kind, n));
      assert.ok(steps.length >= 3, `${kind} ${n}`);
      for (const s of steps) {
        assert.ok(dict[s.t], `not in the dictionary: ${s.t}`);
        const need = [...s.t.matchAll(/\{(\w+)\}/g)].map(m => m[1]);
        for (const k of need) assert.ok(s.v && typeof s.v[k] === 'string', `${kind} ${n}: {${k}} of ${s.t}`);
        const text = [...Object.values(s.v ?? {}), s.tex ?? ''].join(' ');
        assert.ok(!/NaN|undefined|null/.test(text), `${kind} ${n}: ${text}`);
      }
    }
});

test('the numbers in the steps are those of the answers', () => {
  const q = a.quizLoop('second', 3),
    ans = a.quizAnswers('second', q).map(x => a.numStr(x.v as number, true)),
    tex = a
      .quizSteps('second', q)
      .map(s => s.tex)
      .join(' ');
  for (const v of ans) assert.ok(tex.includes(v), `${v} in ${tex}`);
  const r = a.quizLoop('routh', 5),
    ra = a.routhAnswers(r),
    rs = a.quizSteps('routh', r);
  assert.equal(rs[3].v!.k, String(ra.changes));
  assert.equal(rs[4].v!.m, a.numStr(ra.kmax));
  const ny = a.quizLoop('nyquist', 2),
    na = a.quizAnswers('nyquist', ny).map(x => String(x.v)),
    ns = a.quizSteps('nyquist', ny);
  assert.equal(JSON.stringify([ns[0].v!.P, ns[2].v!.N, ns.at(-1)!.v!.Z]), JSON.stringify(na));
});
