// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Parameter root locus: the closed-loop poles as one parameter of the plant or the controller varies ================= */
import { matchRoots, pAddDesc, polyRoots, trimPoly } from './030-math.ts';
import { hardRange, paramDef } from './100-parameters.ts';
import { S } from './130-state.ts';
import { loopRational } from './170-loop.ts';
import { sweepParams } from './280-sweep.ts';

/** The parameters a root locus can be drawn for: those of the plant and of the controller that move the closed-loop
 *  poles (not the set-point weights of the 2-DOF PID, which do not; not the dead time, approximated by Padé) */
export function locusParams(st: State = S): NumKey[] {
  return sweepParams(st).filter(p => p !== 'bw' && p !== 'cw' && p !== 'L');
}
// The number of values on a logarithmic scale over six decades
const PL_N = 480;
/** The values of the parameter p for its root locus: from 1/1000 to 1000 times its current value (or, when it is 0,
 *  around a tenth of its slider range) on a logarithmic scale, with 0 when allowed and the current value itself;
 *  kept within the limits of the parameter, in increasing order */
export function paramValues(p: NumKey, st: State = S): number[] {
  const v0 = st[p],
    [lo, hi] = hardRange(p),
    sign = v0 < 0 ? -1 : 1,
    base = v0 !== 0 ? Math.abs(v0) : Math.abs(paramDef(p).max) / 10 || 1,
    vals = [v0];
  for (let i = 0; i <= PL_N; i++) vals.push(sign * base * 10 ** (-3 + (6 * i) / PL_N));
  if (v0 >= 0 && lo <= 0) vals.push(0);
  return [...new Set(vals.filter(v => v >= lo && v <= hi))].sort((a, b) => a - b);
}
// The characteristic polynomial of the loop with p = v (den + num of the loop)
function chrAt(p: NumKey, v: number, st: State): Poly {
  const { num, den } = loopRational({ ...st, [p]: v });
  return trimPoly(pAddDesc(den, num));
}
/** The closed-loop poles for each value of p (as LocusPoint, k being the value), the branches followed from one value
 *  to the next */
export function paramLocus(p: NumKey, st: State = S, vals: number[] = paramValues(p, st)): LocusPoint[] {
  const out: LocusPoint[] = [];
  let prev: Complex[] | null = null;
  for (const v of vals) {
    let r = polyRoots(chrAt(p, v, st), prev ?? undefined);
    if (prev && prev.length === r.length) r = matchRoots(prev, r);
    out.push({ k: v, r });
    prev = r;
  }
  return out;
}
const isStable = (r: Complex[]) => r.length > 0 && r.every(z => z[0] < 0);
/** The ranges of p (within the values of its locus) for which every closed-loop pole is in the left half-plane; each
 *  end found by bisection between the two values of the locus around it. An end of the values is an end of a range
 *  when the loop is stable there (open: the values go no further) */
export function paramStableRanges(p: NumKey, st: State = S, pts: LocusPoint[] = paramLocus(p, st)): [number, number][] {
  const stable = pts.map(q => isStable(q.r)),
    out: [number, number][] = [];
  const edge = (i: number) => {
    let a = pts[i - 1].k,
      b = pts[i].k;
    for (let n = 0; n < 50; n++) {
      // geometric mean between positive values (they are spaced on a log scale), otherwise the arithmetic mean
      const m = a > 0 && b > 0 ? Math.sqrt(a * b) : (a + b) / 2;
      if (isStable(polyRoots(chrAt(p, m, st))) === stable[i - 1]) a = m;
      else b = m;
    }
    return (a + b) / 2;
  };
  let start: number | null = stable.length && stable[0] ? pts[0].k : null;
  for (let i = 1; i < pts.length; i++) {
    if (stable[i] && !stable[i - 1]) start = edge(i);
    if (!stable[i] && stable[i - 1]) {
      out.push([start ?? pts[0].k, edge(i)]);
      start = null;
    }
  }
  if (start !== null) out.push([start, pts[pts.length - 1].k]);
  return out;
}
// The last parameter locus and its stable ranges, for the settings they were computed with
let plCache: { key: string; pts: LocusPoint[]; ranges?: [number, number][] } | null = null;
const plKey = (p: NumKey) => p + '|' + JSON.stringify(S);
/** The root locus of p for the current settings, computed once per change */
export function currentParamLocus(p: NumKey): LocusPoint[] {
  const key = plKey(p);
  if (plCache?.key !== key) plCache = { key, pts: paramLocus(p) };
  return plCache.pts;
}
/** The stable ranges of p for the current settings, computed once per change */
export function currentParamRanges(p: NumKey): [number, number][] {
  const pts = currentParamLocus(p);
  return (plCache!.ranges ??= paramStableRanges(p, S, pts));
}
