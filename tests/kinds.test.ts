// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Kinds of plant and controller: every entry of PLANTS and CONTROLLERS is complete and works with every other,
// so that a new kind added to the tables is checked without writing new tests; likewise the tables of parameters,
// design specifications and languages
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { expandPanels } from '../scripts/panels.ts';
import path from 'node:path';
import { fresh, load, near, plain } from './harness.ts';

const a = fresh();
const plants = Object.keys(a.PLANTS),
  ctrls = Object.keys(a.CONTROLLERS);

test('kinds of plant: parameters are defined, with ranges for typed values; formulas have numbers', () => {
  for (const k of plants) {
    const pl = a.PLANTS[k];
    assert.ok(pl.name, `${k}: name`);
    for (const p of pl.p) {
      assert.ok(p in a.PARAMS, `${k}: parameter ${p} is in PARAMS`);
      assert.ok(a.paramDef(p)?.hard, `${k}: parameter ${p} has a definition with its limits hard`);
    }
    const b = fresh();
    b.S.plant = k;
    const tf = pl.tf(b.S),
      tex = pl.texNum(b.S);
    assert.ok(tf.den.length >= tf.num.length && tf.den[0] !== 0, `${k}: proper transfer function`);
    assert.ok(!/undefined|NaN/.test(tex), `${k}: formula ${tex}`);
  }
});

test('kinds of controller: parameters, gains and formulas are complete', () => {
  for (const k of ctrls) {
    const c = a.CONTROLLERS[k];
    assert.ok(c.label && c.name, `${k}: label and name`);
    assert.ok(c.kind === 'pid' || c.texNum, `${k}: a transfer-function kind has a formula`);
    for (const p of c.p) {
      assert.ok(p in a.CTRL, `${k}: parameter ${p} is in CTRL`);
      assert.ok(a.paramDef(p)?.hard, `${k}: parameter ${p} has a definition with its limits hard`);
    }
    for (const p of c.gain) assert.ok(c.p.includes(p), `${k}: gain ${p} is one of its parameters`);
    const b = fresh();
    b.S.mode = k;
    if (c.texNum) assert.ok(!/undefined|NaN/.test(c.texNum(b.S)), `${k}: formula`);
  }
});

test('kinds of controller: the transfer function of a PID-type kind matches its frequency response', () => {
  for (const k of ctrls.filter(k => a.CONTROLLERS[k].kind === 'pid')) {
    const b = fresh();
    b.S.mode = k;
    const r = a.CONTROLLERS[k].rational(b.S);
    for (const w of [0.1, 1, 10]) {
      const s: [number, number] = [0, w],
        fromTF = b.cdiv(b.polyval(r.num, s), b.polyval(r.den, s)),
        C = b.evalC(w, b.S);
      assert.ok(near(fromTF[0], C[0], 1e-9 * (1 + Math.abs(C[0]))), `${k} Re C(j${w})`);
      assert.ok(near(fromTF[1], C[1], 1e-9 * (1 + Math.abs(C[1]))), `${k} Im C(j${w})`);
    }
  }
});

test('kinds of controller: the kind without D is a PID-type kind with the same C(s) when K_D = 0, and C(s) of the loop uses it', () => {
  for (const k of ctrls.filter(k => a.CONTROLLERS[k].withoutD)) {
    const m = a.CONTROLLERS[k].withoutD!,
      b = fresh();
    assert.equal(a.CONTROLLERS[m]?.kind, 'pid', `${k}: ${m}`);
    b.S.mode = k;
    b.S.Kd = 0;
    const full = a.CONTROLLERS[k].rational(b.S),
      reduced = a.CONTROLLERS[m].rational(b.S);
    for (const w of [0.1, 1, 10]) {
      const s: [number, number] = [0, w],
        x = b.cdiv(b.polyval(full.num, s), b.polyval(full.den, s)),
        y = b.cdiv(b.polyval(reduced.num, s), b.polyval(reduced.den, s));
      assert.ok(near(x[0], y[0], 1e-9 * (1 + Math.abs(y[0]))) && near(x[1], y[1], 1e-9 * (1 + Math.abs(y[1]))), `${k}`);
    }
    assert.deepEqual(plain(b.ctrlTF(b.S).den), plain(reduced.den), `${k}: no pole of the filter`);
  }
});

test('kinds of controller: changing the loop gain scales C(s)', () => {
  for (const k of ctrls) {
    const b = fresh();
    b.S.mode = k;
    const before = b.evalC(1, b.S);
    b.applyLoopGain(2);
    const after = b.evalC(1, b.S);
    assert.ok(near(after[0], 2 * before[0], 1e-5 * (1 + Math.abs(before[0]))), `${k} Re`);
    assert.ok(near(after[1], 2 * before[1], 1e-5 * (1 + Math.abs(before[1]))), `${k} Im`);
  }
});

test('every kind of plant with every kind of controller simulates and has a frequency response', () => {
  for (const pk of plants)
    for (const ck of ctrls) {
      const b = fresh();
      Object.assign(b.S, { plant: pk, mode: ck, Tsim: 10 });
      const sim = b.simulate(),
        fr = b.freqResp();
      assert.ok(sim.Y.length > 10, `${pk} × ${ck}: simulated`);
      assert.ok(sim.Y.every(Number.isFinite) || sim.diverged, `${pk} × ${ck}: finite or reported as diverged`);
      assert.ok(fr.mag.length > 10 && fr.mag.every(Number.isFinite), `${pk} × ${ck}: frequency response`);
    }
});

test('tuning rules: every rule gives gains for a first-order lag + dead time plant, for each controller type', () => {
  const b = fresh();
  b.S.plant = 'dead';
  for (const [k, rule] of Object.entries(b.TUNE_RULES)) {
    assert.ok(rule.label, `${k}: label`);
    for (const type of b.TUNE_TYPES) {
      const r = b.tuneRule(k, type);
      if (r.err !== undefined) {
        // IMC and SIMC give PI and PID
        assert.ok(['imc P noP', 'simc P simcP'].includes(`${k} ${type} ${r.err}`), `${k} ${type} ${r.err}`);
        continue;
      }
      assert.ok(r.Kp > 0 && Number.isFinite(r.Kp), `${k} ${type}: Kp`);
      assert.equal(r.Ti !== undefined, type !== 'P', `${k} ${type}: Ti only with an integral term`);
      assert.equal(r.Td !== undefined, type === 'PID', `${k} ${type}: Td only with a derivative term`);
      // the model of the rule (SIMC: the half rule for PID)
      assert.equal(r.model.kind, type === 'PID' && 'pid' in rule ? 'half' : rule.model, `${k}: uses its model`);
    }
  }
});

test('tuning rules: what a rule needs is checked before its gains are computed', () => {
  const b = fresh();
  b.S.plant = 'integ'; // no time constant T in the model
  for (const [k, rule] of Object.entries(b.TUNE_RULES))
    if (rule.needT) assert.equal(b.tuneRule(k, 'PI').err, 'needT', k);
  b.S.plant = 'first'; // no apparent dead time
  for (const [k, rule] of Object.entries(b.TUNE_RULES))
    if (rule.needDead) assert.equal(b.tuneRule(k, 'PI').err, 'noDead', k);
});

test('plots: every plot has a PNG file name and a label; linked plots link back', () => {
  for (const [k, p] of Object.entries(a.PLOTS)) {
    assert.ok(p.label && p.file, k);
    assert.equal(a.PNG_NAMES[k], p.file);
    assert.equal(a.AREA_LABELS[k], p.label);
    if (p.linkX) assert.equal(a.PLOTS[p.linkX].linkX, k, `${k} and ${p.linkX} share the horizontal axis`);
  }
});

test('kinds of controller: their own initial values are among their parameters and in range', () => {
  for (const [k, c] of Object.entries(a.CONTROLLERS))
    for (const [p, v] of Object.entries(c.defaults ?? {})) {
      assert.ok(c.p.includes(p as NumKey), `${k}: ${p} is one of its parameters`);
      const d = a.paramDef(p);
      assert.ok(v >= d.min && v <= d.max, `${k}: ${p} = ${v} within the slider`);
    }
  assert.equal(a.ctrlDefault('P', 'Kp'), 1);
  assert.equal(a.ctrlDefault('PID', 'Kp'), a.CTRL.Kp.val);
});

test('switching the kind of controller: a value at its initial value follows, a changed value is kept', () => {
  const b = fresh();
  assert.equal(b.S.Kp, 2); // PID
  b.switchDefaults('PID', 'P');
  assert.equal(b.S.Kp, 1);
  b.switchDefaults('P', 'PI');
  assert.equal(b.S.Kp, 2);
  b.S.Kp = 3.5; // changed by hand
  b.switchDefaults('PI', 'P');
  assert.equal(b.S.Kp, 3.5);
  b.switchDefaults('P', 'lead'); // other parameters are not touched
  assert.equal(b.S.Kp, 3.5);
});

test('parameters: every one has limits for typed values around its slider, and its sweep values within them', () => {
  for (const [k, d] of Object.entries(a.ALL_PARAMS as ParamDefs)) {
    const [lo, hi] = d.hard;
    assert.ok(lo < hi, `${k}: limits in order`);
    assert.ok(
      lo <= d.min && d.max <= hi && lo <= d.val && d.val <= hi,
      `${k}: slider and initial value within the limits`,
    );
    for (const v of d.sweep ?? []) assert.ok(v >= lo && v <= hi, `${k}: sweep value ${v} within the limits`);
    assert.equal(a.paramSym(k), d.sym ?? k);
  }
});

test('design specifications: each has a measurement and a default limit that can be typed', () => {
  const b = fresh();
  assert.deepEqual(Object.keys(b.SPEC_MEASURES), [...b.SPEC_KEYS]);
  assert.equal(JSON.stringify(Object.keys(b.S.spec)), JSON.stringify([...b.SPEC_KEYS, 'show']));
  const ev = b.evalSpecs();
  for (const k of b.SPEC_KEYS) {
    const d = b.SPECS[k];
    assert.ok(d.v >= d.low, `${k}: default limit ≥ the smallest limit`);
    assert.deepEqual({ ...b.S.spec[k] }, { on: d.on, v: d.v });
    assert.equal(ev[k].key, k);
  }
  // the bound decides the direction of the check
  b.S.spec.os.v = 10;
  assert.equal(b.specMet('os', { value: 9 }), true);
  assert.equal(b.specMet('os', { value: 11 }), false);
  b.S.spec.pm.v = 45;
  assert.equal(b.specMet('pm', { value: 50 }), true);
  assert.equal(b.specMet('pm', { value: null, noneOk: true }), true);
  assert.equal(b.specMet('ts', { value: null }), false);
  assert.equal(b.specMet('ms', { value: 1.2, fail: true }), false);
});

test('languages: the menu lists every language of the table; each has its font and the language of its manual', () => {
  const b = fresh();
  assert.deepEqual(
    [...b.langOptions().matchAll(/value="(\w+)"/g)].map(m => m[1]),
    Object.keys(b.LANGUAGES),
  );
  for (const [l, d] of Object.entries(b.LANGUAGES)) {
    b.setLang(l as 'ja');
    assert.equal(b.UIFONT(), d.font);
    assert.equal(b.docsLang(), d.docs);
    assert.equal(b.docsTranslated(), d.docs === l);
  }
});

// the page with its panels made from their tables (scripts/panels.ts)
const pageHTML = expandPanels(fs.readFileSync(path.join(import.meta.dirname, '..', 'src', 'index.html'), 'utf8'));

test('panels: each has its card with a title row in the page, and the CSV buttons match the CSV exports', () => {
  for (const k of a.PANELS) {
    const at = pageHTML.indexOf(`id="panel-${k}"`);
    assert.ok(at > 0, `${k}: <div id="panel-${k}"> in the page`);
    const next = pageHTML.indexOf('id="panel-', at + 1);
    assert.ok(pageHTML.slice(at, next < 0 ? undefined : next).includes('class="h2row"'), `${k}: its title row`);
    assert.ok(['plots', 'ana'].includes(a.PANEL_DEFS[k].menu), `${k}: its menu`);
  }
  const buttons = [...pageHTML.matchAll(/data-csv="(\w+)"/g)].map(m => m[1]).sort();
  assert.deepEqual(buttons, Object.keys(a.CSV_EXPORTS).sort());
  for (const k of buttons) assert.ok((a.PANELS as string[]).includes(k), `CSV ${k} belongs to a panel`);
  // the items of the menus are made from the table, not written in the page
  assert.ok(!/data-tab=/.test(pageHTML));
});

test('panels and plots are made from their tables: every canvas of PLOTS is once in the page, with its handle', () => {
  const src = fs.readFileSync(path.join(import.meta.dirname, '..', 'src', 'index.html'), 'utf8');
  for (const [id, p] of Object.entries(a.PLOTS)) {
    assert.equal(pageHTML.split(`<canvas id="${id}" class="${p.cls}"`).length, 2, `${id}: its canvas once`);
    assert.ok(pageHTML.includes(`data-target="${id}" data-min="${p.h[0]}" data-max="${p.h[1]}"`), `${id}: its handle`);
  }
  // the cards of the panels are not written by hand
  assert.ok(!/class="card tabpanel/.test(src.replace(/<!--[\s\S]*?-->/g, '')));
  // a new panel needs only its entry: a panel with two plots and a tab with its box
  const page = expandPanels(src);
  for (const [k, d] of Object.entries(a.PANEL_DEFS) as [string, PanelDef][]) {
    for (const c of d.plots ?? []) assert.ok(page.includes(`<canvas id="${c}"`), `${k}: ${c}`);
    if (d.box) assert.ok(page.includes(`id="${d.box[0]}"`), `${k}: its box`);
    if (d.info) assert.ok(page.includes(`data-area="${d.info}"`), `${k}: its area`);
  }
  assert.throws(() => expandPanels(src.replace('<!--@@PANELS@@-->', '')), /must appear once/);
  assert.throws(() => expandPanels(src + '<template data-part="sec:nothing">x</template>\n'), /no place: sec:nothing/);
});

test('compensator designs: each sets its kind of controller, with parameters it has', () => {
  for (const [m, d] of Object.entries(a.COMP_METHODS)) {
    const c = a.CONTROLLERS[d.ctrl];
    assert.ok(c, `${m}: a kind of controller`);
    for (const p of [...d.params, 'Kc']) assert.ok(c.p.includes(p as NumKey), `${m}: ${p} is a parameter of it`);
  }
  // each kind designs a compensator for a third-order lag with K_c = 4 (phase margin short of 50°), and the phase
  // margin grows (a single lead may stay short of the target for this plant: that is the method, not an error)
  const b = fresh();
  Object.assign(b.S, { plant: 'third', mode: 'P' });
  for (const m of Object.keys(b.COMP_METHODS).filter(k => !b.COMP_METHODS[k as 'lead'].locus)) {
    const d = b.compDesign({ method: m, pm: 50, kc: 4, theta: 5, wc: null });
    assert.equal(d.err, undefined, `${m}: ${d.err}`);
    for (const p of b.COMP_METHODS[m as 'lead'].params) {
      const v = d[p as 'T1'];
      assert.ok(v !== undefined && isFinite(v) && v > 0, `${m}: ${p} = ${v}`);
    }
    assert.ok(d.pm !== null && d.pm0 !== null && d.pm > d.pm0, `${m}: phase margin ${d.pm0} → ${d.pm}`);
  }
});

test('parameters: every one of the tables is a number of the settings, starting at its initial value', () => {
  a.defaults();
  for (const [k, d] of Object.entries(a.ALL_PARAMS as ParamDefs)) {
    const v = a.S[k as NumKey];
    assert.equal(typeof v, 'number', `${k} is a setting`);
    if (!['Kp', 'Ki', 'Kd', 'R'].includes(k)) assert.equal(v, d.val, `${k} starts at its initial value`);
  }
});

test('areas under the plots: every tab has its section in the page, and its handle scales an element that exists', () => {
  const { html } = load();
  // scaled by their own setting (secScale in 790-layout.ts) instead of CSS zoom
  const own = ['metrics', 'margins', 'tsim'];
  for (const [area, d] of Object.entries(a.INFO_AREAS))
    for (const [k, , zoom] of d.tabs) {
      assert.ok(html.includes(`data-sec="${k}"`), `${area}: the section of ${k}`);
      if (zoom) assert.ok(html.includes(`id="${zoom}"`), `${area}: ${k} scales #${zoom}`);
      else assert.ok(own.includes(k), `${area}: ${k} has an element to scale`);
      assert.equal(a.ZOOM_AREAS[k], zoom, `${k}: ZOOM_AREAS follows the tabs`);
    }
});

test('kinds of reference: every entry of REF_TYPES is complete, and its Laplace transform matches its values', () => {
  const kinds = ['step', 'ramp', 'parab', 'impulse', 'sine', 'error'];
  for (const [k, r] of Object.entries(a.REF_TYPES)) {
    assert.ok(r.name && r.R && r.tex, `${k}: name, label of R, formula`);
    assert.ok(kinds.includes(r.metrics), `${k}: metrics ${r.metrics}`);
    for (const p of r.p) assert.ok(p in a.REFP, `${k}: parameter ${p} is in REFP`);
    assert.equal(!!r.W, r.p.includes('rW'), `${k}: a label of the width W exactly when it has the width rW`);
    if (r.periodic) assert.ok(r.p.includes('rPer'), `${k}: periodic with the period rPer`);
    const st = { ...fresh().S, R: 1.5, rW: 2, rPer: 3 };
    assert.ok(Number.isFinite(r.value(0.7, st)), `${k}: value`);
    // the transform at s = 2 against ∫ e^(−2τ) r(τ) dτ (the impulse is applied by the simulation, not a value)
    if (r.transform && r.metrics !== 'impulse') {
      const [num, den] = r.transform(st),
        ev = (p: number[], s: number) => p.reduce((acc, c) => acc * s + c, 0),
        h = 1e-3;
      let integral = 0;
      for (let tau = h / 2; tau < 30; tau += h) integral += Math.exp(-2 * tau) * r.value(tau, st) * h;
      assert.ok(
        near(integral, ev(num, 2) / ev(den, 2), 1e-5),
        `${k}: transform ${integral} vs ${ev(num, 2) / ev(den, 2)}`,
      );
    }
  }
  // the kind of an unknown name (a scenario of a later version) is a step
  const b = fresh();
  b.S.refType = 'unknown';
  assert.equal(b.refKind(b.S), b.REF_TYPES.step);
});

test('cards of the settings panel: one per key in the page, and a stored card of an earlier version is still shown', () => {
  const a = fresh(),
    html = fs.readFileSync(path.join(import.meta.dirname, '../src/index.html'), 'utf8'),
    side = html.slice(html.indexOf('class="side"'));
  assert.equal(side.match(/<div class="card">/g)?.length, a.CARD_KEYS.length, 'a card in the page for every key');
  for (const k of a.CARD_KEYS) {
    assert.ok(a.CARD_GROUP[k], `${k} has its menu`);
    assert.equal(a.sideCardOf(k), k);
  }
  // the reference, disturbance and noise card (input) became three cards in 1.131.0
  assert.equal(a.sideCardOf('input'), 'ref');
  assert.equal(a.sideCardOf('nothing', 'sys'), 'plant');
});
