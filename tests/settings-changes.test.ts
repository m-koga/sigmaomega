// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Changes of the settings (140-settings-changes.ts): the kind of plant and its dead time, and an entered transfer
// function (its text, coefficients and unstable flag), and the kind of controller with the last one used other than
// an entered transfer function (lastPid), are always set together
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh, plain } from './harness.ts';

test('switching the plant moves the dead time between the presets and the entered transfer function', () => {
  const a = fresh();
  a.selectPlant('custom');
  a.S.L = 0.3;
  a.selectPlant('dead');
  assert.equal(a.S.L_custom, 0.3);
  assert.equal(a.S.L, a.PARAMS.L.val);
  a.S.L = 0.8;
  a.selectPlant('first');
  assert.equal(a.S.L, 0.8, 'between presets the dead time stays');
  a.selectPlant('custom');
  assert.equal(a.S.L, 0.3);
  // a preset with its parameters; the others are kept
  const T = a.S.T;
  a.setPlant('dead', { K: 2, L: 0.9 });
  assert.deepEqual([a.S.plant, a.S.K, a.S.T, a.S.L, a.S.L_custom], ['dead', 2, T, 0.9, 0.3]);
});

test('a transfer function as the plant: text, coefficients, unstable flag and dead time together', () => {
  const a = fresh();
  // from a preset: its dead time is kept
  a.setPlant('dead', { L: 0.7 });
  a.setPlantTF('1', 's-1');
  assert.deepEqual(
    [a.S.plant, a.S.cNumStr, a.S.cDenStr, plain(a.S.cNum), plain(a.S.cDen), a.S.cUnstable, a.S.L],
    ['custom', '1', 's-1', [1], [1, -1], true, 0.7],
  );
  // already a transfer function: the dead time set on its slider stays, unless one is given
  a.S.L = 0.25;
  a.setPlantTF([2], [1, 3, 2]);
  assert.deepEqual(
    [a.S.cNumStr, a.S.cDenStr, plain(a.S.cDen), a.S.cUnstable, a.S.L],
    ['[2]', '[1 3 2]', [1, 3, 2], false, 0.25],
  );
  a.setPlantTF([1], [1, 1], 0);
  assert.equal(a.S.L, 0);
  // the coefficients are kept exactly, the text rounded to 4 significant digits
  a.setPlantTF([1 / 3], [1, 1]);
  assert.deepEqual([a.S.cNumStr, plain(a.S.cNum)], ['[0.3333]', [1 / 3]]);
  // a text that cannot be read changes nothing
  const before = JSON.stringify(a.S);
  assert.throws(() => a.setPlantTF('1', 's+'));
  assert.equal(JSON.stringify(a.S), before);
});

test('a transfer function as the controller: touched unless filled in from the PID controller', () => {
  const a = fresh();
  a.setCtrlTF('2s+1', 's', false);
  assert.deepEqual(
    [plain(a.S.ccNum), plain(a.S.ccDen), a.S.ccUnstable, !!a.S.ccTouched],
    [[2, 1], [1, 0], false, false],
  );
  a.setCtrlTF([1], [1, -2]);
  assert.deepEqual([a.S.ccNumStr, a.S.ccDenStr, a.S.ccUnstable, a.S.ccTouched], ['[1]', '[1 -2]', true, true]);
});

test('the step reference and the check of settings read from a scenario', () => {
  const a = fresh();
  Object.assign(a.S, { refType: 'sine', R: 3, rT0: 2 });
  a.stepReference();
  assert.deepEqual([a.S.refType, a.S.R, a.S.rT0], ['step', 1, 0]);
  Object.assign(a.S, {
    plant: 'nothing',
    mode: 'toString',
    refType: 'constructor',
    cNumStr: '1',
    cDenStr: 's-2',
    ccNumStr: '((',
    ccDenStr: '1',
  });
  a.checkSettings();
  assert.deepEqual([a.S.plant, a.S.mode, a.S.refType], ['first', 'PID', 'step']);
  assert.deepEqual([plain(a.S.cDen), a.S.cUnstable], [[1, -2], true]);
  assert.deepEqual([a.S.ccNumStr, a.S.ccDenStr, plain(a.S.ccNum), plain(a.S.ccDen)], ['1', '1', [1], [1]]);
});

test('the controller: its kind and parameters, and the last one used other than an entered transfer function', () => {
  const a = fresh();
  assert.deepEqual([a.S.mode, a.S.lastPid, a.S.ccTouched], ['PID', 'PID', false]);
  a.setController('lead', { Kc: 3 });
  assert.deepEqual([a.S.mode, a.S.lastPid, a.S.Kc], ['lead', 'lead', 3]);
  a.setController('custom');
  assert.equal(a.S.lastPid, 'lead', 'the card of the entered transfer function converts from the lead compensator');
  a.setController('PI', { Kp: 1.5, Ki: 0.5 });
  assert.deepEqual([a.S.mode, a.S.lastPid, a.S.Kp, a.S.Ki], ['PI', 'PI', 1.5, 0.5]);
  // the transfer function of a controller as the texts of the inputs
  a.setController('PI', { Kp: 2, Ki: 1 });
  assert.deepEqual(plain(a.ctrlTFText('PI')), ['[2 1]', '[1 0]']);
  assert.deepEqual(plain(a.ctrlTFText('P')), ['2', '1']);
});

test('choosing the controller from the menu: initial values follow the kind, the transfer function is converted once', () => {
  const a = fresh();
  a.setController('PI', { Kp: 3, Ki: 0.4 });
  a.selectController('custom');
  assert.deepEqual(
    [a.S.mode, a.S.lastPid, a.S.ccNumStr, a.S.ccDenStr, a.S.ccTouched],
    ['custom', 'PI', '[3 0.4]', '[1 0]', false],
  );
  // entered by the user: kept when the controller is chosen again
  a.setCtrlTF('1', 's+2');
  a.selectController('P');
  a.selectController('custom');
  assert.deepEqual([a.S.ccNumStr, a.S.lastPid], ['1', 'P']);
  // a parameter still at the initial value of the previous kind takes that of the new kind
  const b = fresh();
  const changed = plain(b.selectController('P'));
  assert.deepEqual(changed, plain(b.switchDefaults('PID', 'P', { ...fresh().S })));
});

test('a scenario: lastPid is a known controller other than the entered transfer function', () => {
  const a = fresh();
  Object.assign(a.S, { mode: 'lag', lastPid: 'nothing' });
  a.checkSettings();
  assert.equal(a.S.lastPid, 'PID');
  Object.assign(a.S, { mode: 'custom', lastPid: 'custom' });
  a.checkSettings();
  assert.equal(a.S.lastPid, 'PID');
  Object.assign(a.S, { mode: 'custom', lastPid: 'PI' });
  a.checkSettings();
  assert.equal(a.S.lastPid, 'PI');
});

test('the simulation time, the specifications and the tuning: values out of range or not numbers are not taken', () => {
  const a = fresh();
  a.setSimTime(1e6);
  assert.equal(a.S.Tsim, 10000);
  a.setSimTime(0);
  assert.equal(a.S.Tsim, 0.01);
  const k = a.SPEC_KEYS[0],
    v0 = a.S.spec[k].v;
  a.setSpec(k, { v: NaN });
  a.setSpec(k, { v: a.SPECS[k].low - 1 });
  assert.equal(a.S.spec[k].v, v0);
  a.setSpec(k, { on: true, v: a.SPECS[k].low + 1 });
  assert.deepEqual([a.S.spec[k].on, a.S.spec[k].v], [true, a.SPECS[k].low + 1]);
  a.setTune({ lam: -1 });
  assert.equal(a.S.tune.lam, null);
  a.setTune({ method: 'zn-step', lam: 2 });
  assert.deepEqual([a.S.tune.method, a.S.tune.lam], ['zn-step', 2]);
});

test('the exercise of a card: a whole number from 1, or a random one', () => {
  const a = fresh();
  a.chooseExercise('quiz', { kind: 'routh', n: 3.7 });
  assert.deepEqual([a.S.quiz.kind, a.S.quiz.n], ['routh', 3]);
  a.chooseExercise('quiz', { n: 0 });
  a.chooseExercise('quiz', { n: NaN });
  assert.equal(a.S.quiz.n, 3);
  a.chooseExercise('task', { n: 'random' });
  assert.ok(a.S.task.n >= 1 && a.S.task.n <= 9999 && Number.isInteger(a.S.task.n));
});

test('the loop gain scales the gains of the controller, or the numerator of an entered transfer function', () => {
  const a = fresh();
  a.setController('PI', { Kp: 2, Ki: 0.5 });
  a.scaleLoopGain(3);
  assert.deepEqual([a.S.Kp, a.S.Ki], [6, 1.5]);
  a.setController('custom');
  a.setCtrlTF('[1 2]', 's+3');
  a.scaleLoopGain(2);
  assert.deepEqual([plain(a.S.ccNum), a.S.ccDenStr], [[2, 4], 's+3']);
});

test('the structures and the compensator card keep only values they can use', () => {
  const a = fresh();
  a.setStructKind('nothing');
  assert.equal(a.S.ffc.kind, 'ref');
  a.setStructValue('t1', 0);
  a.setStructValue('tm', -2);
  a.setStructValue('kff', NaN);
  assert.deepEqual([a.S.ffc.t1, a.S.ffc.tm, a.S.ffc.kff], [1e-3, 0, null]);
  const z = a.S.comp.zeta;
  a.setCompValue('zeta', 1.2);
  assert.equal(a.S.comp.zeta, z);
  a.setCompCrossover(-1);
  assert.equal(a.S.comp.wc, null);
});

test('held responses keep y and u with a label, at most four, the oldest dropped', () => {
  const a = fresh();
  for (let i = 0; i < 5; i++) a.holdResponse({ T: [0, 1], Y: [i, i], U: [-i, -i], label: i ? '' : 'first' });
  assert.equal(a.heldResponses().length, 4);
  assert.deepEqual(plain(a.heldResponses()[0].U), [-1, -1]);
  a.setHeldLabel(0, '  KP = 2 ');
  assert.equal(a.heldResponses()[0].label, 'KP = 2');
  a.setHeldLabel(9, 'none');
  a.clearHeld();
  assert.equal(a.heldResponses().length, 0);
});
