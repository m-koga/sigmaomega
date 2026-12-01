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
    keys = Object.keys(t.specs) as (keyof typeof ev)[];
  return { stable: pz.cl.every((z: number[]) => z[0] < 0), ok: keys.map(k => ev[k].ok) };
}

test('the same number gives the same task; every task has a reference design that meets it', () => {
  for (const kind of a.DESIGN_KINDS)
    for (let n = 1; n <= 15; n++) {
      const t = a.designTask(kind, n);
      assert.ok(t, `${kind} ${n}`);
      assert.deepEqual(plain(a.designTask(kind, n)), plain(t));
      assert.deepEqual(Object.keys(t.specs).sort(), [...a.DESIGN_SPECS[kind]].sort());
      const g = grade(t, { ...t.ref, N: 10 });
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
