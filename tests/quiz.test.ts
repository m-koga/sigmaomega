// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Self-check exercises: the same number gives the same problem; the answers against closed forms (the ultimate gain
// of the margins, the Routh table of s(s + a)(s + b) + K, the rules of 1/(s(s + a)(s + b))) and the checking of entries
import test from 'node:test';
import assert from 'node:assert/strict';
import { fresh, plain } from './harness.ts';

const a = fresh();
const near = (x: number, y: number, tol: number) => Math.abs(x - y) <= tol * (1 + Math.abs(y));
const val = (ans: { key: string; v: unknown }[], k: string) => ans.find(x => x.key === k)!.v;

test('the same exercise number gives the same problem; others differ', () => {
  for (const kind of a.QUIZ_KINDS) {
    assert.deepEqual(plain(a.quizLoop(kind, 7)), plain(a.quizLoop(kind, 7)));
    const dens = new Set(Array.from({ length: 20 }, (_, i) => JSON.stringify(plain(a.quizLoop(kind, i + 1).den))));
    assert.ok(dens.size > 5, `${kind}: ${dens.size} different problems`);
  }
});

test('stability margins: a stable loop with both margins, the gain margin as chosen (4 … 16 dB, K to 2 digits)', () => {
  for (let n = 1; n <= 30; n++) {
    const q = a.quizLoop('margins', n),
      ans = a.quizAnswers('margins', q);
    const gm = val(ans, 'gm') as number,
      pm = val(ans, 'pm') as number;
    assert.ok(gm > 3 && gm < 17 && pm > 0 && pm < 180, `${n}: GM ${gm}, PM ${pm}`);
    // the closed loop is stable, and |L| = 1/GM at the phase crossover
    assert.ok(
      a.computePZ(a.quizState(q)).cl.every(z => z[0] < 0),
      String(n),
    );
    const w = val(ans, 'wpc') as number,
      l = a.quizBode(q, [w / 100, w]);
    assert.ok(near(-l.db[1], gm, 1e-3) && near(l.ph[1], -180, 1e-3), `${n}: ${l.db[1]} dB, ${l.ph[1]}°`);
  }
});

test('Routh table: the first column of s(s + a)(s + b) + K and the stable range K < ab(a + b) in closed form', () => {
  let seen = 0;
  for (let n = 1; n <= 60; n++) {
    const q = a.quizLoop('routh', n);
    if (q.den.length !== 4 || q.den[3] !== 0) continue;
    seen++;
    const [, s1, s0] = q.den, // s³ + (a + b)s² + ab s
      k = q.k0!,
      r = a.routhAnswers(q);
    assert.deepEqual(
      plain(r.col.map(x => +x.toFixed(9))),
      [1, s1, (s1 * s0 - k) / s1, k].map(x => +x.toFixed(9)),
    );
    assert.ok(near(r.kmax, s1 * s0, 1e-9), `${r.kmax}`);
    assert.equal(r.changes, k > s1 * s0 ? 2 : 0);
  }
  assert.ok(seen > 5);
});

test('root-locus rules: 1/(s(s + a)(s + b)): centroid −(a + b)/3, ±60° and 180°, crossing at √(ab) with K = ab(a + b)', () => {
  let seen = 0;
  for (let n = 1; n <= 60; n++) {
    const q = a.quizLoop('locus', n);
    if (q.den.length !== 4 || q.num.length !== 1) continue;
    seen++;
    const [, s1, s0] = q.den,
      ans = a.quizAnswers('locus', q);
    assert.ok(near(val(ans, 'centroid') as number, -s1 / 3, 1e-9));
    assert.deepEqual(
      plain((val(ans, 'angles') as number[]).map(x => Math.round(x)).sort((x, y) => x - y)),
      [-60, 60, 180],
    );
    assert.ok(near(val(ans, 'cw') as number, Math.sqrt(s0), 1e-6) && near(val(ans, 'ck') as number, s1 * s0, 1e-6));
    // the breakaway point: the root of 3s² + 2(a + b)s + ab between 0 and the first pole
    const bp = val(ans, 'breakaway') as number[];
    assert.equal(bp.length, 1);
    assert.ok(near(bp[0], (-s1 + Math.sqrt(s1 * s1 - 3 * s0)) / 3, 1e-6));
  }
  assert.ok(seen > 5);
});

test('checking entries: within the tolerance, lists as sets (angles modulo 360°), none as an empty entry', () => {
  assert.ok(a.quizOk({ key: 'gm', v: 7.5, abs: 1 }, [8.2]));
  assert.ok(!a.quizOk({ key: 'gm', v: 7.5, abs: 1 }, [8.6]));
  assert.ok(a.quizOk({ key: 'wgc', v: 2, rel: 0.1 }, [2.15]) && !a.quizOk({ key: 'wgc', v: 2, rel: 0.1 }, [2.3]));
  assert.ok(a.quizOk({ key: 'angles', v: [60, 180, -60], abs: 1 }, [300, 60, -180]));
  assert.ok(!a.quizOk({ key: 'angles', v: [60, 180, -60], abs: 1 }, [60, 180]));
  assert.ok(a.quizOk({ key: 'breakaway', v: [-3.33, -0.39], abs: 0.02, rel: 0.02 }, [-0.39, -3.32]));
  assert.ok(a.quizOk({ key: 'cw', v: null, rel: 0.03 }, []) && !a.quizOk({ key: 'cw', v: null, rel: 0.03 }, [1]));
  assert.ok(!a.quizOk({ key: 'cw', v: 1.07, rel: 0.03 }, []));
  assert.ok(a.quizOk({ key: 'changes', v: 2, abs: 0 }, [2]) && !a.quizOk({ key: 'changes', v: 2, abs: 0 }, [1]));
});

// the closed-loop characteristic polynomial den + num of a loop
const chr = (q: { num: number[]; den: number[] }) =>
  q.den.map((v, i) => v + (q.num[i - (q.den.length - q.num.length)] ?? 0));

test('steady-state error: a stable closed loop; the type and the errors 1/(1 + Kp), 1/Kv, 1/Ka', () => {
  const types = new Set<number>();
  for (let n = 1; n <= 300; n++) {
    const q = a.quizLoop('sse', n),
      ans = a.quizAnswers('sse', q),
      type = val(ans, 'type') as number,
      K = q.num.at(-1)! / q.den[q.den.length - 1 - type];
    types.add(type);
    assert.equal(a.routhArray(chr(q)).changes, 0, `${n}: stable`);
    const want = [0, 1, 2].map(i => (i < type ? 0 : i === type ? (type === 0 ? 1 / (1 + K) : 1 / K) : Infinity));
    want.forEach((w, i) => {
      const v = val(ans, `e${i}`) as number;
      assert.ok(isFinite(w) ? near(v, w, 1e-9) : v === Infinity, `${n}: e${i} = ${v}, not ${w}`);
    });
  }
  assert.deepEqual([...types].sort(), [0, 1, 2]);
  // ∞ is entered as ∞
  assert.ok(a.quizOk({ key: 'e1', v: Infinity, rel: 0.02 }, [Infinity]));
  assert.ok(!a.quizOk({ key: 'e1', v: Infinity, rel: 0.02 }, [1e9]));
  assert.ok(!a.quizOk({ key: 'e1', v: 0.5, rel: 0.02 }, [Infinity]));
});

test('second order: ζ and ωn in their ranges; overshoot, peak time and settling time against the step response', () => {
  for (let n = 1; n <= 100; n++) {
    const q = a.quizLoop('second', n),
      ans = a.quizAnswers('second', q),
      z = q.zeta!,
      w = q.wn!;
    assert.ok(z >= 0.1 && z <= 0.8 && Number.isInteger(w) && w >= 1 && w <= 10);
    // the closed loop of the loop ωn²/(s(s + 2ζωn)) is ωn²/(s² + 2ζωn s + ωn²)
    assert.deepEqual(
      plain(chr(q)).map(x => +x.toFixed(9)),
      [1, +(2 * z * w).toFixed(9), w * w],
    );
    // the peak of the step response at the peak time, with the overshoot
    const tp = val(ans, 'tp') as number,
      ypk = a.secondStep(z, w, tp);
    assert.ok(near(100 * (ypk - 1), val(ans, 'mp') as number, 1e-9));
    assert.ok(a.secondStep(z, w, tp * 0.98) < ypk && a.secondStep(z, w, tp * 1.02) < ypk);
    assert.ok(near(val(ans, 'ts') as number, 4 / (z * w), 1e-12));
  }
});

test('Nyquist criterion: P from the loop, Z from the Routh table of the closed loop, N = Z − P; both outcomes occur', () => {
  const seen = new Set<string>();
  for (let n = 1; n <= 200; n++) {
    const q = a.quizLoop('nyquist', n),
      ans = a.quizAnswers('nyquist', q),
      [P, N, Z] = ['P', 'N', 'Z'].map(k => val(ans, k) as number);
    assert.equal(P, q.den.length === 3 ? 1 : 0, `${n}: P`);
    assert.equal(Z, a.routhArray(chr(q)).changes, `${n}: Z`);
    assert.equal(N, Z - P, `${n}: N`);
    seen.add(`${P}${Z > 0}`);
  }
  assert.equal(seen.size, 4, [...seen].join(' '));
});

test('poles and step responses: four different systems, the answer is the one drawn, each place as often', () => {
  const at = [0, 0, 0, 0];
  for (let n = 1; n <= 400; n++) {
    const q = a.quizLoop('poles', n),
      c = q.cands!;
    assert.equal(new Set(c.map(x => `${x.zeta},${x.wn}`)).size, 4);
    assert.deepEqual(plain(a.quizAnswers('poles', q).map(x => x.v)), [q.target! + 1]);
    assert.deepEqual(plain(q.den), [1, 2 * c[q.target!].zeta * c[q.target!].wn, 0]);
    at[q.target!]++;
  }
  at.forEach(k => assert.ok(k > 70, `${at}`));
  // the poles: complex below ζ = 1, real above; the step response settles at 1
  assert.ok(
    plain(a.secondPoles(0.5, 2)).every(
      (p: number[]) => near(p[0], -1, 1e-12) && near(Math.abs(p[1]), Math.sqrt(3), 1e-12),
    ),
  );
  const [[p1, i1], [p2, i2]] = plain(a.secondPoles(1.25, 4));
  assert.ok(i1 === 0 && i2 === 0 && near(p1 * p2, 16, 1e-12) && near(p1 + p2, -10, 1e-12));
  for (const [z, w] of [
    [0.15, 1],
    [1.5, 3],
  ]) {
    assert.ok(Math.abs(a.secondStep(z, w, 0)) < 1e-12);
    assert.ok(Math.abs(a.secondStep(z, w, 200) - 1) < 1e-9);
  }
});

test('transfer function of a physical model: the answers against P(s) of the model with those parameters', () => {
  for (let n = 1; n <= 40; n++) {
    const q = a.quizLoop('physical', n),
      ans = a.quizAnswers('physical', q),
      { num, den } = q,
      dc = num[num.length - 1] / den[den.length - 1],
      m = q.phys!.model;
    if (m === 'motorW') {
      ['a2', 'a1', 'a0'].forEach((k, i) => assert.ok(near(val(ans, k) as number, den[i], 1e-9), `${n} ${k}`));
      assert.ok(near(val(ans, 'K') as number, dc, 1e-9));
    } else if (m === 'tanks') {
      assert.ok(near(val(ans, 'K') as number, dc, 1e-9));
      const T = [val(ans, 'T1') as number, val(ans, 'T2') as number];
      assert.ok(near(T[0] * T[1], den[0] / den[2], 1e-9) && near(T[0] + T[1], den[1] / den[2], 1e-9), `${n} tanks`);
    } else {
      const wn = val(ans, 'wn') as number,
        z = val(ans, 'zeta') as number;
      assert.ok(near(val(ans, 'K') as number, dc, 1e-9), `${n} K`);
      assert.ok(near(wn * wn, den[2] / den[0], 1e-9) && near(2 * z * wn, den[1] / den[0], 1e-9), `${n} ${m}`);
      assert.ok(z > 0.04 && z < 1.3, `${n} ζ = ${z}`);
    }
  }
});

test('asymptotes of the Bode plot: the break frequencies are the roots, the slopes and the gain at ω = 1 follow', () => {
  for (let n = 1; n <= 40; n++) {
    const q = a.quizLoop('asym', n),
      ans = a.quizAnswers('asym', q),
      roots = (p: number[]) => (p.length > 1 ? a.polyRoots(p).map((z: number[]) => -z[0]) : []),
      breaks = [...roots(q.num), ...roots(q.den)].filter(w => w > 1e-9).sort((x, y) => x - y),
      origin = roots(q.den).filter(w => Math.abs(w) < 1e-9).length;
    assert.deepEqual(
      plain((val(ans, 'breaks') as number[]).map(w => +w.toPrecision(6))),
      breaks.map(w => +w.toPrecision(6)),
    );
    assert.equal(val(ans, 'slope0'), -20 * origin);
    assert.equal(val(ans, 'slope1'), -20 * (q.den.length - q.num.length));
    // the low-frequency asymptote K/ω^m at ω = 1 is the gain at a frequency far below the breaks, moved to ω = 1
    const w = Math.min(...breaks) / 1e4,
      g = a.polyval(q.num, [0, w]),
      p = a.polyval(q.den, [0, w]),
      db = 20 * Math.log10(Math.hypot(g[0], g[1]) / Math.hypot(p[0], p[1])) + 20 * origin * Math.log10(w);
    assert.ok(Math.abs(db - (val(ans, 'g1') as number)) < 0.01, `${n}: ${db}`);
  }
});

test('steady-state response to a sine: |G(jω)|, A|G(jω)| and the phase, also from a simulation', () => {
  for (let n = 1; n <= 30; n++) {
    const q = a.quizLoop('sine', n),
      ans = a.quizAnswers('sine', q),
      { w, A } = q.sine!,
      g = a.polyval(q.num, [0, w]),
      p = a.polyval(q.den, [0, w]),
      mag = Math.hypot(g[0], g[1]) / Math.hypot(p[0], p[1]),
      ph = (Math.atan2(g[1] * p[0] - g[0] * p[1], g[0] * p[0] + g[1] * p[1]) * 180) / Math.PI;
    assert.ok(near(val(ans, 'mag') as number, mag, 1e-9));
    assert.ok(near(val(ans, 'amp') as number, A * mag, 1e-9));
    const d = (val(ans, 'ph') as number) - ph;
    assert.ok(Math.abs(d - 360 * Math.round(d / 360)) < 1e-6 && (val(ans, 'ph') as number) <= 0, `${n} phase`);
  }
});

test('gain on the root locus: the pole lies on the line of ζ and is a root of D(s) + K N(s)', () => {
  for (let n = 1; n <= 40; n++) {
    const q = a.quizLoop('rlgain', n),
      [sg, wd, K] = a.quizAnswers('rlgain', q).map(x => x.v as number),
      chr = q.den.map((c: number, i: number) => (i === q.den.length - 1 ? c + K * q.num[0] : c)),
      v = a.polyval(chr, [sg, wd]);
    assert.ok(Math.abs(-sg / Math.hypot(sg, wd) - q.zeta!) < 1e-9 && wd > 0, `${n}: on the line`);
    assert.ok(Math.hypot(v[0], v[1]) < 1e-6 * (1 + K), `${n}: a closed-loop pole`);
    assert.ok(near(q.k0!, K, 0.05), `${n}: k0`);
  }
});

test('partial fractions: A0/s + A1/(s + a) + A2/(s + b) is G(s)/s, and y(0) = 0', () => {
  for (let n = 1; n <= 40; n++) {
    const q = a.quizLoop('pfrac', n),
      ans = a.quizAnswers('pfrac', q).map(x => x.v as number),
      [p, r] = q.pf!,
      s = 0.7;
    const sum = ans[0] / s + ans[1] / (s + p) + ans[2] / (s + r),
      g = a.polyval(q.num, [s, 0])[0] / a.polyval(q.den, [s, 0])[0] / s;
    assert.ok(near(sum, g, 1e-9), `${n}: Y(s)`);
    assert.ok(Math.abs(ans[0] + ans[1] + ans[2]) < 1e-9, `${n}: y(0)`);
    assert.ok(near(ans[3], ans[0] + ans[1] * Math.exp(-p) + ans[2] * Math.exp(-r), 1e-12), `${n}: y(1)`);
  }
});
