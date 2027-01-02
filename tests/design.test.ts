// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Design aids: specifications, tuning rules, parameter sweep, 2-DOF PID, disturbance metrics
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh, near, defined, success } from './harness.ts';

test('design specifications: pass/fail matches the computed metrics and margins', () => {
  const a = fresh();
  a.update();
  const ev = a.evalSpecs();
  const mt = defined(a.stepMetrics(a.simulate())),
    fr = a.freqResp();
  assert.equal(ev.os.ok, mt.os <= a.S.spec.os.v);
  assert.ok(near(defined(ev.os.value), mt.os, 1e-9));
  assert.equal(ev.pm.ok, fr.pm === null || fr.pm >= a.S.spec.pm.v);
  a.S.spec.os.v = Math.max(0, mt.os - 1);
  a.S.spec.pm.v = 179;
  const e2 = a.evalSpecs();
  assert.equal(e2.os.ok, mt.os <= a.S.spec.os.v);
  assert.equal(e2.pm.ok, fr.pm === null);
  // time-domain specifications do not apply to a sine reference
  a.S.refType = 'sine';
  a.update();
  assert.equal(a.evalSpecs().os.applicable, false);
});

test('tuning: the reaction curve of K e^{-Ls}/(Ts+1) recovers K, T and L, and Ziegler–Nichols PID follows', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'dead', K: 2, T: 1, L: 0.5 });
  const m = success(a.plantStepModel());
  assert.ok(near(defined(m.K), 2, 1e-9) && near(defined(m.T), 1, 0.01) && near(m.L, 0.5, 0.01), JSON.stringify(m));
  const r = success(a.tuneRule('zn-step', 'PID'));
  assert.ok(
    near(r.Kp, (1.2 * 1) / (2 * 0.5), 0.01) && near(defined(r.Ti), 1, 0.01) && near(defined(r.Td), 0.25, 0.01),
    JSON.stringify(r),
  );
  const g = a.tuneGains(r);
  assert.ok(near(g.Ki, r.Kp / defined(r.Ti), 1e-12) && near(g.Kd, r.Kp * defined(r.Td), 1e-12));
  const c = success(a.tuneRule('chr-sp0', 'PI')); // Kp = 0.35 T/(K L), Ti = 1.2 T
  assert.ok(near(c.Kp, 0.35, 0.01) && near(defined(c.Ti), 1.2, 0.01) && c.Td === undefined, JSON.stringify(c));
});

test('tuning: ultimate sensitivity of 1/(s+1)³ gives Ku = 8, Pu = 2π/√3', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'third', K: 1, T: 1 });
  const r = success(a.tuneRule('zn-ult', 'PID')),
    Pu = (2 * Math.PI) / Math.sqrt(3);
  assert.ok(r.model.kind === 'ult');
  assert.ok(near(r.model.Ku, 8, 1e-3) && near(r.model.Pu, Pu, 1e-3), JSON.stringify(r.model));
  assert.ok(
    near(r.Kp, 4.8, 1e-3) && near(defined(r.Ti), Pu / 2, 1e-3) && near(defined(r.Td), Pu / 8, 1e-3),
    JSON.stringify(r),
  );
  assert.ok(near(success(a.tuneRule('zn-ult', 'P')).Kp, 4, 1e-3));
});

test('tuning: IMC PID for a first-order lag with dead time', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'dead', K: 1, T: 1, L: 0.5 });
  const r = success(a.tuneRule('imc', 'PID', 0.5)); // Kp = (2T+L)/(K(2λ+L)), Ti = T+L/2, Td = TL/(2T+L)
  assert.ok(
    near(r.Kp, 2.5 / 1.5, 0.01) && near(defined(r.Ti), 1.25, 0.01) && near(defined(r.Td), 0.2, 0.01),
    JSON.stringify(r),
  );
  assert.ok(defined(success(a.tuneRule('imc', 'PI')).lam) >= 1.7 * 0.5 - 0.01); // automatic λ
  assert.equal(a.tuneRule('imc', 'P').err, 'noP');
});

test('tuning: rules report when they are not applicable', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'first', K: 1, T: 1 });
  assert.equal(a.tuneRule('zn-step', 'PID').err, 'noDead'); // no apparent dead time
  assert.equal(a.tuneRule('zn-ult', 'PID').err, 'noCross'); // phase never reaches −180°
  assert.ok(!a.tuneRule('imc', 'PI').err);
  Object.assign(a.S, { plant: 'unstable' });
  assert.equal(a.tuneRule('zn-step', 'PID').err, 'unstable');
  Object.assign(a.S, { plant: 'integ', K: 1, T: 1 });
  const r = success(a.tuneRule('zn-step', 'PI')); // works with an integrator (slope R)
  assert.ok(r.model.kind === 'step');
  assert.ok(r.model.K === null && near(r.model.R, 1, 0.01) && near(r.model.L, 1, 0.02), JSON.stringify(r));
  assert.equal(a.tuneRule('chr-sp0', 'PI').err, 'needT');
  // negative plant gain gives negative controller gains
  Object.assign(a.S, { plant: 'dead', K: -1, T: 1, L: 0.5 });
  assert.ok(success(a.tuneRule('zn-step', 'PID')).Kp < 0 && success(a.tuneRule('zn-ult', 'PID')).Kp < 0);
});

test('tuning: Ziegler–Nichols PID stabilizes 1/(s+1)³ with closed-loop poles in the left half-plane', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'third', K: 1, T: 1, mode: 'PID', N: 1000 });
  for (const m of ['zn-step', 'zn-ult', 'chr-sp0', 'imc']) {
    Object.assign(a.S, a.tuneGains(success(a.tuneRule(m, 'PID'))));
    assert.ok(
      a.computePZ().cl.every(z => z[0] < 0),
      `${m}: ${JSON.stringify(a.computePZ().cl)}`,
    );
  }
});

test('sweep: each run matches a separate computation with that value, and the setting is restored', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'third', K: 1, T: 1, mode: 'P', Kp: 2 });
  a.S.sweep = { on: true, p: 'Kp', vals: [1, 4, 8, 10] };
  const runs = defined(a.sweepRuns());
  assert.equal(runs.length, 4);
  assert.equal(a.S.Kp, 2);
  assert.deepEqual(JSON.parse(JSON.stringify(runs.map(r => r.stable))), [true, true, false, false]); // 1/(s+1)³ is stable for Kp < 8
  const b = fresh();
  Object.assign(b.S, { plant: 'third', K: 1, T: 1, mode: 'P', Kp: 4 });
  assert.ok(
    near(defined(runs[1].fr.pm), defined(b.freqResp().pm), 1e-9) &&
      near(defined(runs[1].mt).os, defined(b.stepMetrics(b.simulate())).os, 1e-9),
  );
  assert.ok(near(defined(runs[0].fr.gm), 20 * Math.log10(8), 0.05));
  a.S.sweep.on = false;
  assert.equal(a.sweepRuns(), null);
  a.S.sweep = { on: true, p: 'Kd', vals: [1] };
  assert.equal(a.sweepRuns(), null); // not a parameter of P control
});

test('sweep: parameter list, default values and parsing respect the allowed ranges', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'dead', mode: 'lead', Kc: 2 });
  assert.deepEqual(JSON.parse(JSON.stringify(a.sweepParams())), ['K', 'T', 'L', 'Kc', 'T1', 'alpha']);
  assert.deepEqual(JSON.parse(JSON.stringify(a.sweepDefaults('Kc'))), [1, 2, 4, 8]);
  assert.ok(a.sweepDefaults('alpha').every(v => v > 0 && v < 1));
  a.setSweepParam('alpha');
  a.setSweepText('0.5, 2；3 abc 2, 1.2');
  assert.deepEqual(JSON.parse(JSON.stringify(a.S.sweep.vals)), [0.5, 0.999999]);
  a.setSweepParam('Kp');
  a.setSweepText('1 2 3 4 5 6 7 8 9 10');
  assert.equal(a.S.sweep.vals.length, 8);
  a.setSweepText('abc');
  assert.equal(a.S.sweep.vals.length, 8, 'a text without a number keeps the values');
});

test('sweep settings: the parameter with its values, on and off, default values, following the loop', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'first', mode: 'PI', Kp: 3, Ki: 0 });
  a.setSweepParam('Ki');
  assert.deepEqual(JSON.parse(JSON.stringify([a.S.sweep.p, a.S.sweep.vals, a.S.sweep.on])), [
    'Ki',
    [0.5, 1, 2, 4],
    false,
  ]);
  // the default values of a parameter are around its value in the settings given
  assert.deepEqual(JSON.parse(JSON.stringify(a.sweepDefaults('Kp', { ...a.S, Kp: 1 }))), [0.5, 1, 2, 4]);
  a.setSweepOn(true);
  a.setSweepText('7');
  a.S.Ki = 2;
  a.sweepDefaultValues();
  assert.deepEqual(JSON.parse(JSON.stringify([a.S.sweep.vals, a.S.sweep.on])), [[1, 2, 4, 8], true]);
  a.setSweepOn(false);
  a.sweepDefaultValues();
  assert.equal(a.S.sweep.on, true, '"Default values" turns the sweep on');
  // another controller: the parameter becomes K_P (or K_c), with its default values; one that applies is kept
  a.S.mode = 'P';
  a.fitSweepParam();
  assert.deepEqual(JSON.parse(JSON.stringify([a.S.sweep.p, a.S.sweep.vals])), ['Kp', [1.5, 3, 6, 12]]);
  a.S.mode = 'lead';
  a.fitSweepParam();
  assert.equal(a.S.sweep.p, 'Kc');
  a.setSweepParam('T1');
  a.fitSweepParam();
  assert.equal(a.S.sweep.p, 'T1');
});

test('2-DOF PID: b = c = 1 equals ordinary PID, and PI-D equals c = 0', () => {
  const run = (cfg: Partial<State>) => {
    const a = fresh();
    Object.assign(a.S, { plant: 'second', mode: 'PID', Kp: 3, Ki: 1.5, Kd: 0.8 }, cfg);
    return a.simulate().Y;
  };
  const base = run({}),
    one = run({ tdof: true, bw: 1, cw: 1 });
  assert.ok(base.every((v, i) => Math.abs(v - one[i]) < 1e-12));
  const pid = run({ dOnMeas: true }),
    c0 = run({ tdof: true, bw: 1, cw: 0 });
  assert.ok(pid.every((v, i) => Math.abs(v - c0[i]) < 1e-12));
  const b0 = run({ tdof: true, bw: 0, cw: 0 });
  assert.ok(Math.max(...b0) < Math.max(...base), 'smaller weights reduce the overshoot here');
});

test('2-DOF PID: the set-point weights do not change the response to a disturbance', () => {
  const run = (cfg: Partial<State>) => {
    const a = fresh();
    Object.assign(
      a.S,
      { plant: 'dead', K: 1, T: 1, L: 0.5, mode: 'PID', Kp: 1.9, Ki: 1.583, Kd: 0.399, Tsim: 30, td: 15, d: 0.5 },
      cfg,
    );
    return a.simulate().Y;
  };
  const dpart = (w: Partial<State>) => {
    const y1 = run({ ...w, dOn: true }),
      y0 = run({ ...w, dOn: false });
    return y1.map((v, i) => v - y0[i]);
  };
  const d1 = dpart({ tdof: true, bw: 1, cw: 1 }),
    d2 = dpart({ tdof: true, bw: 0.3, cw: 0 });
  assert.ok(d1.every((v, i) => Math.abs(v - d2[i]) < 1e-9));
  assert.ok(Math.max(...d1.map(Math.abs)) > 0.05);
});

test('disturbance metrics: deviation and recovery of PI control', () => {
  const a = fresh();
  Object.assign(a.S, { plant: 'first', K: 1, T: 1, mode: 'PI', Kp: 2, Ki: 2, Tsim: 30, dOn: true, d: 1, td: 10 });
  const sim = a.simulate(),
    dm = defined(a.distMetrics(sim));
  // the deviation from y at t_d itself (the loop is solved exactly: sim.exact gives y at any time)
  const i0 = sim.T.findIndex(t => t >= 10),
    y0 = sim.exact!(10).y;
  let dev = 0;
  for (let i = i0; i < sim.T.length; i++) dev = Math.max(dev, Math.abs(sim.Y[i] - y0));
  assert.ok(near(dm.dev, dev, 1e-12) && dm.dev > 0.1);
  assert.ok(dm.rec !== null && dm.rec > 0 && dm.rec < 20, String(dm.rec));
  a.S.mode = 'P';
  assert.equal(defined(a.distMetrics(a.simulate())).rec, null); // P control leaves an offset
});

test('tuning: every rule and controller type against the published tables (FOPDT with K = 2, T = 1, L = 0.5)', () => {
  // Step-response rules use a = K·L/T = 1 (Ziegler–Nichols; Chien–Hrones–Reswick, as tabulated by Åström and Hägglund)
  const a = fresh();
  Object.assign(a.S, { plant: 'dead', K: 2, T: 1, L: 0.5 });
  const T = 1,
    L = 0.5,
    want: Record<string, Record<string, number[]>> = {
      // [Kp·a, Ti, Td]
      'zn-step': { P: [1], PI: [0.9, (10 * L) / 3], PID: [1.2, 2 * L, 0.5 * L] },
      'chr-sp0': { P: [0.3], PI: [0.35, 1.2 * T], PID: [0.6, T, 0.5 * L] },
      'chr-sp20': { P: [0.7], PI: [0.6, T], PID: [0.95, 1.4 * T, 0.47 * L] },
      'chr-ld0': { P: [0.3], PI: [0.6, 4 * L], PID: [0.95, 2.4 * L, 0.42 * L] },
      'chr-ld20': { P: [0.7], PI: [0.7, 2.3 * L], PID: [1.2, 2 * L, 0.42 * L] },
    };
  for (const [m, types] of Object.entries(want))
    for (const [ty, [kp, ti, td]] of Object.entries(types)) {
      const r = success(a.tuneRule(m, ty));
      assert.ok(near(r.Kp, kp, 0.01 * kp), `${m}/${ty}: Kp ${r.Kp} vs ${kp}`);
      if (ti === undefined) assert.equal(r.Ti, undefined);
      else assert.ok(near(defined(r.Ti), ti, 0.01 * ti), `${m}/${ty}: Ti ${r.Ti} vs ${ti}`);
      if (td === undefined) assert.equal(r.Td, undefined);
      else assert.ok(near(defined(r.Td), td, 0.01 * td), `${m}/${ty}: Td ${r.Td} vs ${td}`);
    }
});

test('tuning: SIMC (Skogestad 2003) PI settings Kc = τ1/(k(τc + θ)), τI = min(τ1, 4(τc + θ)), τc = θ by default', () => {
  const a = fresh();
  const pi = (K: number, T: number, L: number, lam: number | null = null) => {
    Object.assign(a.S, { plant: 'dead', K, T, L });
    return success(a.tuneRule('simc', 'PI', lam));
  };
  // the example of Skogestad (k = 1, τ1 = 2.5, θ = 1.47, τc = θ): Kc = 0.85, τI = τ1
  let r = pi(1, 2.5, 1.47);
  // (the model from the tangent of the sampled step response is within 1 %, as for the other rules)
  assert.ok(near(r.Kp, 2.5 / (2 * 1.47), 0.0085) && near(r.Kp, 0.85, 0.01), `Kp ${r.Kp}`);
  assert.ok(near(defined(r.Ti), 2.5, 0.025) && near(defined(r.lam), 1.47, 0.015));
  assert.equal(r.Td, undefined);
  // τc set by hand
  r = pi(2, 1, 0.5, 0.25);
  assert.ok(near(r.Kp, 1 / (2 * 0.75), 0.007) && near(defined(r.Ti), 1, 0.01), `Kp ${r.Kp}, Ti ${r.Ti}`);
  // a slow plant: τI = 4(τc + θ) < τ1
  r = pi(1, 20, 0.5);
  assert.ok(near(r.Kp, 20, 0.2) && near(defined(r.Ti), 4, 0.04), `Kp ${r.Kp}, Ti ${r.Ti}`);
  // a negative gain: the sign of the controller follows
  assert.ok(pi(-2, 1, 0.5).Kp < 0);
  // with an integrator (k' = R, τ1 = ∞): Kc = 1/(k'(τc + θ)), τI = 4(τc + θ)
  Object.assign(a.S, { plant: 'integ', K: 2, T: 0.5 });
  r = success(a.tuneRule('simc', 'PI'));
  const m = r.model as { R: number; L: number; T: number | null };
  assert.equal(m.T, null);
  assert.ok(near(r.Kp, 1 / (m.R * 2 * m.L), 1e-9) && near(defined(r.Ti), 8 * m.L, 1e-9));
  // without dead time: τc = L = 0 cannot be used, a τc set by hand can (Kc = τ1/(kτc), τI = min(τ1, 4τc))
  Object.assign(a.S, { plant: 'first', K: 2, T: 1 });
  assert.equal(a.tuneRule('simc', 'PI').err, 'simcDead');
  r = success(a.tuneRule('simc', 'PI', 0.5));
  assert.ok(near(r.Kp, 1 / (2 * 0.5), 0.01) && near(defined(r.Ti), 1, 0.01), `Kp ${r.Kp}, Ti ${r.Ti}`);
  // no P controller
  assert.equal(a.tuneRule('simc', 'P').err, 'simcP');
});

test('tuning: SIMC PID from the second-order model of the half rule, τD = τ2 (series form, shown as the ideal form)', () => {
  const a = fresh();
  // the series form Kc (τI s + 1)/(τI s)(τD s + 1) as the ideal form Kp, Ti, Td
  const ideal = (Kc: number, tI: number, tD: number) => [Kc * (1 + tD / tI), tI + tD, (tI * tD) / (tI + tD)];
  const pid = (num: string, den: string, lam: number | null = null) => {
    a.setPlantTF(num, den, 0);
    const r = success(a.tuneRule('simc', 'PID', lam));
    return { r, m: r.model as { kind: string; k: number; tau1: number | null; tau2: number; theta: number } };
  };
  const close = (got: number[], want: number[], what: string) =>
    got.forEach((v, i) => assert.ok(near(v, want[i], 1e-6 * (1 + Math.abs(want[i]))), `${what}: ${got} vs ${want}`));
  // three real poles: τ1 = 1, τ2 = 0.5 + 0.2/2, θ = 0.2/2; τc = θ
  let { r, m } = pid('1', '(s+1)(0.5s+1)(0.2s+1)');
  close([m.k, defined(m.tau1), m.tau2, m.theta], [1, 1, 0.6, 0.1], 'model');
  close([r.Kp, defined(r.Ti), defined(r.Td)], ideal(1 / 0.2, Math.min(1, 0.8), 0.6), 'gains');
  // inverse response (the example of Skogestad's lectures has τ1 = 2, τ2 = 1.2): θ = 0.3 + 0.4/2
  ({ r, m } = pid('-0.3s+1', '(2s+1)(s+1)(0.4s+1)', 0.5));
  close([m.tau1 ?? 0, m.tau2, m.theta], [2, 1.2, 0.5], 'inverse response');
  close([r.Kp, defined(r.Ti), defined(r.Td)], ideal(2 / 1, Math.min(2, 4), 1.2), 'inverse response gains');
  // a repeated pole is real: (0.05s + 1)^3 adds 0.05/2 + 2·0.05 to θ
  ({ m } = pid('1', '(2s+1)(s+1)(0.05s+1)^3'));
  close([m.tau1 ?? 0, m.tau2, m.theta], [2, 1.025, 0.125], 'repeated poles');
  // a complex pair (ζ < 1): Kp = 2τ0ζ/(k(τc + θ)), Ti = 2τ0ζ, Td = τ0/(2ζ)
  Object.assign(a.S, { plant: 'second', K: 2, wn: 2, zeta: 0.5 });
  r = success(a.tuneRule('simc', 'PID', 0.5));
  close([r.Kp, defined(r.Ti), defined(r.Td)], [(2 * 0.5 * 0.5) / (2 * 0.5), 0.5, 0.5], 'complex pair');
  assert.equal(a.tuneRule('simc', 'PID').err, 'simcDead', 'no dead time: τc = θ = 0 cannot be used');
  // with an integrator: k′ = 2, τ2 = 0.5, Kc = 1/(k′(τc + θ)), τI = 4(τc + θ)
  Object.assign(a.S, { plant: 'integ', K: 2, T: 0.5 });
  r = success(a.tuneRule('simc', 'PID', 1));
  close([r.Kp, defined(r.Ti), defined(r.Td)], ideal(1 / 2, 4, 0.5), 'integrator');
  // what the half rule does not take here
  a.setPlantTF('s+1', '(2s+1)(0.5s+1)(0.1s+1)', 0);
  assert.equal(a.tuneRule('simc', 'PID').err, 'simcZero');
  a.setPlantTF('1', '(s^2+s+1)(0.5s+1)', 0);
  assert.equal(a.tuneRule('simc', 'PID').err, 'simcModel');
  // PI still from the reaction curve
  assert.equal(success(a.tuneRule('simc', 'PI')).model.kind, 'step');
});

test('disturbance metrics: analytical deviation and recovery time (PI cancelling the plant pole)', () => {
  // P = 1/(2s+1), C = 4 + 2/s: a unit step disturbance gives y_d(t) = (e^{−t/2} − e^{−2t})/3
  const a = fresh();
  Object.assign(a.S, { plant: 'first', K: 1, T: 2, mode: 'PI', Kp: 4, Ki: 2, Tsim: 30, dOn: true, d: 1, td: 10 });
  const dm = defined(a.distMetrics(a.simulate())),
    yd = (t: number) => (Math.exp(-t / 2) - Math.exp(-2 * t)) / 3;
  assert.ok(near(dm.dev, yd(Math.log(4) / 1.5), 2e-3), `deviation ${dm.dev}`);
  let lo = 2,
    hi = 20; // last time |y_d| = 0.02 (2 % of r = 1)
  for (let k = 0; k < 60; k++) {
    const m = (lo + hi) / 2;
    if (yd(m) > 0.02) lo = m;
    else hi = m;
  }
  assert.ok(near(defined(dm.rec), lo, 0.05), `recovery ${dm.rec} vs ${lo}`);
});

test('tuning: every reason a rule cannot be applied has its own message', () => {
  const a = fresh();
  const codes = [
    'unstable',
    'dc0',
    'noDead',
    'needT',
    'noCross',
    'imcMode',
    'simcP',
    'simcDead',
    'simcZero',
    'simcModel',
  ];
  const msgs = codes.map(c => a.tuneErr(c));
  assert.equal(new Set(msgs).size, codes.length);
  for (const m of msgs) assert.ok(m.length > 10, m);
});
