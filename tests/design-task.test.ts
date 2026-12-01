// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Design tasks: the same number gives the same task; the reference design meets every specification of its task
// (checked as the card grades: the simulation, frequency response and closed-loop poles of the settings); a weak
// controller does not; the plant check and the specifications set for the card "Design specifications"
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh, plain } from './harness.ts';

const a = fresh();
// the evaluation of the task's specifications for the settings with a controller
function grade(t: NonNullable<ReturnType<typeof a.designTask>>, ctrl: Record<string, unknown>) {
  const st = a.taskState(t, ctrl as never),
    sim = a.simulate(st),
    fr = a.freqResp(st),
    pz = a.computePZ(st),
    ev = a.evalSpecs(sim, fr, pz, { ...st, spec: a.taskSpecs(t, st) }),
    keys = Object.keys(t.specs) as (keyof typeof ev)[],
    ok = keys.map(k => ev[k].ok);
  // the deviation and the recovery after the disturbance
  if (t.dist) {
    const dm = a.distMetrics(sim, st);
    ok.push(!!dm && dm.dev <= t.dist.dev, !!dm && dm.rec !== null && dm.rec <= t.dist.rec);
  }
  return { stable: pz.cl.every((z: number[]) => z[0] < 0), ok };
}

test('the same number gives the same task; every task has a reference design that meets it', () => {
  for (const kind of a.DESIGN_KINDS)
    for (let n = 1; n <= 15; n++) {
      const t = a.designTask(kind, n);
      assert.ok(t, `${kind} ${n}`);
      assert.deepEqual(plain(a.designTask(kind, n)), plain(t));
      assert.deepEqual(Object.keys(t.specs).sort(), [...a.DESIGN_SPECS[kind]].sort());
      const g = grade(t, { N: 10, ...t.ref });
      assert.ok(g.stable && g.ok.every(Boolean), `${kind} ${n}: ${JSON.stringify(g)} for ${JSON.stringify(t)}`);
    }
});

test('a weak controller fails; the plant check; the specifications of the card', () => {
  const t = a.designTask('time', 1)!,
    g = grade(t, { mode: 'P', Kp: 0.2 });
  assert.ok(g.ok.includes(false));
  const st = a.taskState(t, {});
  assert.ok(a.samePlant(t, st));
  assert.ok(!a.samePlant(t, { ...st, L: st.L + 0.1 }));
  assert.ok(!a.samePlant(t, { ...st, cDen: [...st.cDen, 1] }));
  assert.ok(!a.samePlant(t, { ...st, plant: 'first' }));
  const sp = a.taskSpecs(t, st);
  for (const k of a.SPEC_KEYS)
    (assert.equal(sp[k].on, t.specs[k] !== undefined, k),
      t.specs[k] !== undefined && assert.equal(sp[k].v, t.specs[k]));
});

test('compensator tasks: a type 1 plant, Kv and the phase margin met by the lead of the reference design', () => {
  for (let n = 1; n <= 25; n++) {
    const t = a.designTask('comp', n);
    assert.ok(t, `task ${n}`);
    assert.equal(t!.den[t!.den.length - 1], 0, 'a pole at the origin');
    const st = a.taskState(t!, { mode: 'lead', Kc: t!.ref.Kc, T1: t!.ref.T1, alpha: t!.ref.alpha }),
      fr = a.freqResp(st);
    assert.ok(t!.ref.alpha! < 1 && fr.pm! >= t!.specs.pm!, `${n}: PM ${fr.pm}`);
    assert.ok(a.errorConstants(st).Kv >= t!.kv! - 1e-9, `${n}: Kv`);
    // the gain alone (the lead taken away) misses the phase margin: the task needs a compensator
    const k = a.freqResp(a.taskState(t!, { mode: 'P', Kp: t!.ref.Kc }));
    assert.ok(k.pm === null || k.pm < t!.specs.pm!, `${n}: PM of Kc P ${k.pm}`);
  }
});

test('disturbance, 2-DOF, unstable and saturation tasks: the conditions of each, and what the reference design needs', () => {
  for (let n = 1; n <= 8; n++) {
    // the disturbance at the plant input after the reference has settled, with limits on its deviation and recovery
    const d = a.designTask('dist', n)!;
    assert.ok(d.setup!.dOn && d.setup!.td! < d.Tsim && d.dist!.dev > 0 && d.dist!.rec > 0, `dist ${n}`);
    assert.ok(grade(d, { mode: 'P', Kp: 0.1 }).ok.includes(false), `dist ${n}: a weak P`);
    // 2-DOF: the same PID with b = c = 1 overshoots beyond the limit, the weights of the reference design do not
    const w = a.designTask('tdof', n)!;
    assert.ok(w.setup!.tdof && w.ref.bw !== undefined, `tdof ${n}`);
    assert.ok(grade(w, { ...w.ref, bw: 1, cw: 1 }).ok[0] === false, `tdof ${n}: b = c = 1`);
    // an unstable physical model: open-loop pole in the right half-plane, stabilized by the reference PID
    const u = a.designTask('unstable', n)!;
    assert.ok(['maglev', 'pendulum'].includes(u.phys!.model) && u.den[2] < 0, `unstable ${n}`);
    assert.ok(!grade(u, { mode: 'P', Kp: 1 }).stable, `unstable ${n}: P with K_P = 1`);
    // the zeros of the PID: b = c = 1 overshoots beyond the limit, the weights of the reference design do not
    assert.ok(u.setup!.tdof && u.ref.bw !== undefined && u.ref.cw === 0, `unstable ${n}: 2-DOF`);
    assert.ok(grade(u, { ...u.ref, bw: 1, cw: 1 }).ok[0] === false, `unstable ${n}: b = c = 1`);
    assert.ok(a.samePlant(u, a.taskState(u, {})) && !a.samePlant(u, { ...a.taskState(u, {}), pendL: 7, magY0: 7 }));
    // saturation: the reference PI meets the task with the anti-windup and not without it
    const s = a.designTask('sat', n)!;
    assert.ok(s.setup!.sat && s.setup!.aw === false && s.ref.aw === true, `sat ${n}`);
    assert.ok(grade(s, { ...s.ref, aw: false }).ok.includes(false), `sat ${n}: without the anti-windup`);
    // the conditions: the settings of the task, with the controller, the weights and the anti-windup free
    const st = a.taskState(s, s.ref);
    assert.ok(a.taskConditions(s, st) && a.taskConditions(s, { ...st, aw: true, Kp: 9 }));
    assert.ok(!a.taskConditions(s, { ...st, sat: false }) && !a.taskConditions(s, { ...st, umax: 99 }));
  }
});
