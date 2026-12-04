// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Changes of the settings (12-settings-changes.ts): the kind of plant and its dead time, and an entered transfer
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
