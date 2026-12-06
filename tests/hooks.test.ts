// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Hooks (src/ts/050-hooks.ts): handlers run in their order with their arguments; every plot is drawn by a file that
// registered it; the settings a file owns are checked by it when a scenario is loaded
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh } from './harness.ts';

const a = fresh();

test('the handlers of a hook run in the order they were registered, with the arguments of emit', () => {
  const seen: string[] = [];
  a.on('cardShown', card => seen.push(`1:${card}`));
  a.on('cardShown', card => seen.push(`2:${card}`));
  a.emit('cardShown', 'zz');
  assert.deepEqual(
    seen.filter(x => x.endsWith(':zz')),
    ['1:zz', '2:zz'],
  );
});

test('every panel that is not text is drawn by a file that registered its drawing (onPanel)', () => {
  const plots = Object.entries(a.PANEL_DEFS)
    .filter(([k, d]) => !d.text && k !== 'diag') // the block diagram is drawn when its parts change
    .map(([k]) => k)
    .sort();
  assert.deepEqual([...a.drawnPanels()].sort(), plots);
});

test('the panels and tabs of text follow update(), and the inputs and cards are rebuilt when the settings are replaced', () => {
  const n = a.hookCounts();
  assert.ok((n.computed ?? 0) >= 5, `computed: ${n.computed}`);
  assert.ok((n.settingsReplaced ?? 0) >= 5, `settingsReplaced: ${n.settingsReplaced}`);
  assert.ok((n.settingsLoaded ?? 0) >= 4, `settingsLoaded: ${n.settingsLoaded}`);
});

test('the settings a file owns are checked by it when the settings are loaded', () => {
  a.defaults();
  Object.assign(a.S.quiz, { kind: 'nonsense', n: -3.5 });
  Object.assign(a.S.task, { kind: 'nonsense', n: 0 });
  Object.assign(a.S.ffc, { kind: 'nonsense', kff: Infinity, t1: -1, tm: -2 });
  a.S.comp.method = 'nonsense' as 'lead';
  a.emit('settingsLoaded', a.S);
  assert.deepEqual([a.S.quiz.kind, a.S.quiz.n, a.S.task.kind, a.S.task.n], ['margins', 1, 'time', 1]);
  assert.deepEqual([a.S.ffc.kind, a.S.ffc.kff, a.S.ffc.t1, a.S.ffc.tm], ['ref', null, 0.3, 0]);
  assert.equal(a.S.comp.method, 'lead');
});
