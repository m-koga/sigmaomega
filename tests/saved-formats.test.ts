// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Formats of the saved data (145-saved-formats.ts): data saved by older versions of the app (the layout in the
// browser, scenarios in files and links) is still read as it was meant; the keys of each format are recorded in
// saved-formats.json, so that a change of what is saved is a decision (a step for older data, or none needed)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fresh, plain } from './harness.ts';

const RECORD = path.join(import.meta.dirname, 'saved-formats.json');

test('each format has its steps: format n is reached from format 1 by n - 1 steps', () => {
  const a = fresh();
  assert.deepEqual(plain(a.SAVED_STEPS()), { layout: a.LAYOUT_FORMAT - 1, scenario: a.SCENARIO_FORMAT - 1 });
});

test('a layout saved in format 1 (before the numbers of the formats) is read as it was meant', () => {
  const a = fresh();
  // as saved by versions 1.50–1.140: no format; the tab of the time response as ttab, the card group as stab, the
  // scale of the metrics of the Bode plot not yet separate, the panel list of version 1, the formulas hidden with
  // their old handle
  const L = a.readLayout({
    ms: 1.2,
    ttab: 'tsim',
    stab: 'ana',
    panels: ['bode', 'time'],
    pv: 1,
    hidden: { tex: false, cvY: true },
    h: { cvY: 300 },
  });
  assert.equal(L.msb, 1.2);
  assert.deepEqual(plain(L.itabs), { tinfo: 'tsim' });
  assert.equal(L.stab, 'ana');
  assert.deepEqual(plain(L.panels), ['diag', 'time', 'tf', 'bode']);
  assert.deepEqual(plain(L.hidden), { cvY: true });
  assert.deepEqual(plain(L.h), { cvY: 300 });
  // the steps work on a copy
  const old = { ttab: 'tsim', pv: 1, panels: ['time'] };
  a.upgradeLayout(old);
  assert.deepEqual(old, { ttab: 'tsim', pv: 1, panels: ['time'] });
});

test('a scenario saved in format 1 is read as it was meant, its layout too', () => {
  const a = fresh();
  const d = a.upgradeScenario({
    app: 'ctrlsim',
    format: 1,
    S: { noise: 0.05 },
    view: { timePlantOnly: true },
    layout: { ttab: 'tsim' },
  });
  assert.equal(d!.format, a.SCENARIO_FORMAT);
  // the noise had no switch before 1.132.0: on when its standard deviation is above 0
  assert.equal(d!.S.nOn, true);
  assert.equal(a.upgradeScenario({ format: 1, S: { noise: 0 } })!.S.nOn, false);
  // a switch that was saved is kept
  assert.equal(a.upgradeScenario({ format: 1, S: { noise: 0.05, nOn: false } })!.S.nOn, false);
  // the system of the block diagram panel was timePlantOnly before 1.118.0
  assert.equal(d!.view.diagPlant, true);
  assert.equal(d!.layout.format, a.LAYOUT_FORMAT);
  assert.deepEqual(plain(d!.layout.itabs), { tinfo: 'tsim' });
  // applied: the settings of the page
  a.applyScenario({ app: 'ctrlsim', format: 1, S: { noise: 0.05 } } as Scenario);
  assert.equal(a.S.nOn, true);
});

test('data of the current format is read back as it was saved', () => {
  const a = fresh();
  const L = a.defaultLayout();
  Object.assign(L, { ms: 1.5, msb: 0.8, panels: ['diag', 'bode'], scard: 'tune', side: ['bode'] });
  L.itabs = { tinfo: 'tsim' };
  L.hidden = { cvY: true };
  const saved = JSON.parse(JSON.stringify({ format: a.LAYOUT_FORMAT, ...L }));
  assert.deepEqual(plain(a.readLayout(saved)), plain({ ...L, stab: a.CARD_GROUP.tune }));
  // a scenario saved now carries the current formats
  const d = a.scenarioData('x', '', true);
  assert.equal(d.format, a.SCENARIO_FORMAT);
  assert.equal((d.layout as { format?: number }).format, a.LAYOUT_FORMAT);
});

test('data of a newer format is read as far as it can be: no step, known keys only', () => {
  const a = fresh();
  const L = a.readLayout({ format: 99, ms: 2, ttab: 'tsim', newKey: 1 });
  assert.equal(L.ms, 2);
  assert.deepEqual(plain(L.itabs), {}); // (the step of format 1 is not applied)
  assert.equal((L as unknown as Record<string, unknown>).newKey, undefined);
});

test('the keys of the saved data are those recorded for the current formats', () => {
  const a = fresh();
  const now = {
    layout: { format: a.LAYOUT_FORMAT, keys: Object.keys(a.defaultLayout()).sort() },
    scenario: { format: a.SCENARIO_FORMAT, keys: Object.keys(a.scenarioData('x', '').S).sort() },
  };
  assert.deepEqual(
    now,
    JSON.parse(fs.readFileSync(RECORD, 'utf8')),
    'What is saved changed. If older data needs a change to be read as it was meant (a key renamed, a meaning ' +
      'changed, a panel that older lists should show), add a step to src/ts/145-saved-formats.ts and raise the ' +
      'format; a new key whose default is right for older data needs no step. Then record the keys and the formats ' +
      'in tests/saved-formats.json.',
  );
});
