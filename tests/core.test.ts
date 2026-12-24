// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The computing layers as one script for other pages (scripts/build-core.ts, npm run core): it sets SigmaOmegaCore
// with the version and the exported names of the files below 400 (and CORE_EXTRA) only, runs without a page, and gives the same
// numbers as the simulator
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { CORE_EXTRA } from '../scripts/app.ts';
import { buildCore, coreFiles } from '../scripts/build-core.ts';
import { fresh } from './harness.ts';

// the core run in a context with no page (no document, window or storage; only the languages of the browser)
function core() {
  const { js, version } = buildCore({ types: false });
  const ctx: Record<string, any> = { navigator: { language: 'en', languages: ['en'] } };
  vm.runInNewContext(js, ctx);
  return { C: ctx.SigmaOmegaCore, version };
}

test('core: the files below 400, the version, and no name of the page', () => {
  const { C, version } = core();
  assert.ok(coreFiles().length > 30 && coreFiles().every(f => Number(f.slice(0, 3)) < 400 || CORE_EXTRA.includes(f)));
  assert.equal(C.version, version);
  for (const name of [
    'S',
    'simulate',
    'stepMetrics',
    'freqResp',
    'computePZ',
    'rootLocus',
    'polyRoots',
    'routhArray',
    'quizLoop',
    'quizAnswers',
  ])
    assert.equal(name in C, true, name);
  // the page starts in files of 400 and above
  for (const name of ['drawBode', 'applyLayout', 'buildMenus']) assert.equal(name in C, false, name);
});

test('core: the same numbers as the simulator', () => {
  const { C } = core(),
    a = fresh();
  const P = (o: Record<string, unknown>) => ({ ...C.S, plant: 'third', K: 1, T: 1, mode: 'P', ...o }),
    Q = (o: Record<string, unknown>) => ({ ...a.S, plant: 'third', K: 1, T: 1, mode: 'P', ...o });
  for (const Kp of [1, 4, 6]) {
    assert.deepEqual(
      JSON.stringify(C.stepMetrics(C.simulate(P({ Kp })), P({ Kp }))),
      JSON.stringify(a.stepMetrics(a.simulate(Q({ Kp })), Q({ Kp }))),
    );
    assert.equal(C.freqResp(P({ Kp })).pm, a.freqResp(Q({ Kp })).pm);
    assert.equal(JSON.stringify(C.computePZ(P({ Kp })).cl), JSON.stringify(a.computePZ(Q({ Kp })).cl));
  }
  assert.equal(
    JSON.stringify(C.quizAnswers('routh', C.quizLoop('routh', 5))),
    JSON.stringify(a.quizAnswers('routh', a.quizLoop('routh', 5))),
  );
});
