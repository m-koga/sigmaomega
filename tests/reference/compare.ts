// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= SigmaOmega against python-control =================
   The results of the simulator for the cases of cases.ts against those of python-control and slycot in values.json
   (make.py): the errors of each quantity (relative, except the margins in dB and degrees and the overshoot in
   percentage points). Used by tests/reference.test.ts and npm run accuracy. */
import { readFileSync } from 'node:fs';
import { fresh } from '../harness.ts';
import { REF_CASES } from './cases.ts';

type Pair = [number, number];
interface RefCase {
  name: string;
  gm: number | null;
  wpc: number | null;
  pm: number | null;
  wgc: number | null;
  ms: number;
  mt: number;
  poles: Pair[];
  sse: number;
  step: { os: number; rise: number | null; ts: number | null; dt: number };
}
export const REF: { versions: Record<string, string>; cases: RefCase[] } = JSON.parse(
  readFileSync(new URL('./values.json', import.meta.url), 'utf8'),
);

const rel = (x: number | null | undefined, r: number | null) =>
  r === null
    ? x === null || x === undefined
      ? undefined
      : Infinity
    : Math.abs((x ?? NaN) - r) / Math.max(Math.abs(r), 1e-300);
const abs = (x: number | null | undefined, r: number | null) =>
  r === null ? (x === null || x === undefined ? undefined : Infinity) : Math.abs((x ?? NaN) - r);
/** Two sets of complex numbers: each of the reference matched with the nearest one left, the largest distance relative
 *  to max(1, |z|) */
function relSet(xs: Pair[], rs: Pair[]): number {
  const left = xs.slice(),
    d = (a: Pair, b: Pair) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  let worst = 0;
  for (const r of rs) {
    let k = 0;
    left.forEach((z, i) => (d(z, r) < d(left[k], r) ? (k = i) : 0));
    worst = Math.max(worst, d(left[k], r) / Math.max(1, Math.hypot(r[0], r[1])));
    left.splice(k, 1);
  }
  return worst;
}

/** The errors of every case */
export function referenceErrors() {
  return REF_CASES.map(k => {
    const ref = REF.cases.find(c => c.name === k.name)!,
      a = fresh();
    Object.assign(a.S, { refType: 'step', R: 1, rT0: 0 }, k.set);
    const f = a.freqResp(),
      sim = a.simulate(),
      m = a.stepMetrics(sim)!;
    return {
      name: k.name,
      exact: !!sim.exact,
      gm: abs(f.gm, ref.gm),
      pm: abs(f.pm, ref.pm),
      crossovers: Math.max(rel(f.wgc, ref.wgc) ?? 0, rel(f.wpc, ref.wpc) ?? 0),
      ms: rel(f.ms, ref.ms),
      mt: rel(f.mt, ref.mt),
      poles: relSet(a.computePZ().cl as Pair[], ref.poles),
      sse: Math.abs(m.sse - ref.sse),
      os: abs(m.os, ref.step.os),
      rise: rel(m.rise, ref.step.rise),
      ts: rel(m.ts, ref.step.ts),
      grid: ref.step.dt / (ref.step.ts ?? ref.step.rise ?? 1),
    };
  });
}
