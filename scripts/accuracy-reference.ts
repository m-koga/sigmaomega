// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Numerical accuracy (scripts/accuracy.ts): the independent references the results are compared with, computed
// far more accurately than the simulator, and the app with the settings of a case.
import { fresh } from '../tests/harness.ts';

export type C = [number, number];
export type App = ReturnType<typeof fresh>;
export type Settings = Record<string, unknown>;

// ---------- polynomial helpers (descending powers) ----------
export const pAdd = (a: number[], b: number[]): number[] => {
  const n = Math.max(a.length, b.length),
    r = new Array(n).fill(0);
  a.forEach((v, i) => (r[n - a.length + i] += v));
  b.forEach((v, i) => (r[n - b.length + i] += v));
  return r;
};
export const pMul = (a: number[], b: number[]): number[] => {
  const r = new Array(a.length + b.length - 1).fill(0);
  a.forEach((x, i) => b.forEach((y, j) => (r[i + j] += x * y)));
  return r;
};

// ---------- references ----------
/** Step response of num/den (proper, no dead time) at the given times: classical RK4 with a step of at most H
 *  (independent of the simulator's own discretization; its own error is below 1e-11 for the cases used) */
export function refStep(num: number[], den: number[], times: number[], H = 1e-4): number[] {
  const a0 = den[0],
    d = den.map(v => v / a0),
    n = d.length - 1,
    b = new Array(n + 1).fill(0);
  num.forEach((v, i) => (b[n + 1 - num.length + i] = v / a0));
  const D = b[0],
    c = Array.from({ length: n }, (_, k) => b[n - k] - D * d[n - k]);
  const f = (x: number[]) => {
    const dx = new Array(n);
    for (let k = 0; k < n - 1; k++) dx[k] = x[k + 1];
    let s = 1;
    for (let k = 0; k < n; k++) s -= d[n - k] * x[k];
    dx[n - 1] = s;
    return dx;
  };
  let x = new Array(n).fill(0),
    t = 0;
  const ys: number[] = [];
  for (const tt of times) {
    while (t < tt - 1e-12) {
      const h = Math.min(H, tt - t);
      const k1 = f(x),
        k2 = f(x.map((v, i) => v + (h / 2) * k1[i])),
        k3 = f(x.map((v, i) => v + (h / 2) * k2[i])),
        k4 = f(x.map((v, i) => v + h * k3[i]));
      x = x.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
      t += h;
    }
    let y = D;
    for (let k = 0; k < n; k++) y += c[k] * x[k];
    ys.push(y);
  }
  return ys;
}
/** Closed loop with a continuous PID (filtered derivative, set-point weights) and a plant with an input dead
 *  time L, for a unit step at t = 0: RK4 with the step H, the delayed input interpolated linearly in its history.
 *  Returns the output on the grid k·H. */
export function refDeadPID(a: App, tEnd: number, H = 1e-4): number[] {
  const S = a.S,
    tf = a.PLANTS[S.plant].tf(S);
  const a0 = tf.den[0],
    d = tf.den.map((v: number) => v / a0),
    n = d.length - 1,
    nm = new Array(n + 1).fill(0);
  tf.num.forEach((v: number, i: number) => (nm[n + 1 - tf.num.length + i] = v / a0));
  const c = Array.from({ length: n }, (_, k) => nm[n - k] - nm[0] * d[n - k]);
  const useD = S.mode === 'PID' || S.mode === 'PD',
    useI = S.mode === 'PID' || S.mode === 'PI';
  const { b, c: cw } = a.spWeights(S),
    N = S.N,
    nL = Math.round(tf.L / H);
  const out = (x: number[]) => c.reduce((s, ck, k) => s + ck * x[k], 0);
  const ctrl = (x: number[], xi: number, xf: number) => {
    const y = out(x);
    return S.Kp * (b - y) + (useI ? S.Ki * xi : 0) + (useD ? S.Kd * N * (cw - y - xf) : 0);
  };
  const f = (x: number[], xf: number, u: number): [number[], number, number] => {
    const y = out(x),
      dx = new Array(n);
    for (let k = 0; k < n - 1; k++) dx[k] = x[k + 1];
    let s = u;
    for (let k = 0; k < n; k++) s -= d[n - k] * x[k];
    dx[n - 1] = s;
    return [dx, 1 - y, N * (cw - y - xf)];
  };
  const uh: number[] = [],
    Y: number[] = [];
  let x = new Array(n).fill(0),
    xi = 0,
    xf = 0;
  const steps = Math.round(tEnd / H);
  for (let i = 0; i <= steps; i++) {
    Y.push(out(x));
    uh[i] = ctrl(x, xi, xf);
    if (i === steps) break;
    const u0 = i - nL >= 0 ? uh[i - nL] : 0,
      u1 = i + 1 - nL >= 0 ? uh[i + 1 - nL] : 0,
      um = (u0 + u1) / 2;
    const add = (v: number[], dv: number[], h: number) => v.map((q, k) => q + h * dv[k]);
    const k1 = f(x, xf, u0),
      k2 = f(add(x, k1[0], H / 2), xf + (H / 2) * k1[2], um),
      k3 = f(add(x, k2[0], H / 2), xf + (H / 2) * k2[2], um),
      k4 = f(add(x, k3[0], H), xf + H * k3[2], u1);
    x = x.map((v, k) => v + (H / 6) * (k1[0][k] + 2 * k2[0][k] + 2 * k3[0][k] + k4[0][k]));
    xi += (H / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    xf += (H / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
  }
  return Y;
}
/** Overshoot [%], 10–90 % rise time and 2 % settling time of a unit-step response sampled finely on T: the crossings
 *  by linear interpolation between the points, the peak by a parabola through the largest point and its neighbours
 *  (errors of the order of the square of the spacing) */
export function refMetrics(T: number[], y: number[]) {
  let k = 0,
    t10: number | null = null,
    t90: number | null = null,
    lo = -1;
  const at = (i: number, v: number) =>
    i === 0 ? T[0] : T[i - 1] + ((v - y[i - 1]) / (y[i] - y[i - 1])) * (T[i] - T[i - 1]);
  y.forEach((v, i) => {
    if (t10 === null && v >= 0.1) t10 = at(i, 0.1);
    if (t90 === null && v >= 0.9) t90 = at(i, 0.9);
    if (v > y[k]) k = i;
    if (Math.abs(v - 1) > 0.02) lo = i;
  });
  let mx = y[k];
  if (k > 0 && k < y.length - 1) {
    const c = y[k + 1] - 2 * y[k] + y[k - 1];
    if (c < 0) mx = y[k] - (y[k + 1] - y[k - 1]) ** 2 / (8 * c);
  }
  const lv = lo >= 0 && y[lo] > 1 ? 1.02 : 0.98;
  return {
    os: Math.max(0, (mx - 1) * 100),
    rise: t10 !== null && t90 !== null ? t90 - t10 : null,
    ts: lo < y.length - 1 ? (lo < 0 ? 0 : T[lo] + ((y[lo] - lv) / (y[lo] - y[lo + 1])) * (T[lo + 1] - T[lo])) : null,
  };
}
/** Exact margins and peak sensitivity: dense scan of L(jω) (dead time exact, 5000 points per decade over
 *  1e-4 … 1e4 rad/s), crossings refined
 *  by bisection, Ms as the largest 1/|1 + L| on the scan refined by golden-section search */
export function refFreq(a: App) {
  const tf = a.PLANTS[a.S.plant].tf(a.S);
  const L = (w: number): C => {
    const z = a.evalCP(w, tf, a.S),
      p = -w * tf.L;
    return [z[0] * Math.cos(p) - z[1] * Math.sin(p), z[0] * Math.sin(p) + z[1] * Math.cos(p)];
  };
  const mag = (w: number) => Math.hypot(...L(w)),
    sens = (w: number) => 1 / Math.hypot(1 + L(w)[0], L(w)[1]);
  const M = 40000,
    ws = Array.from({ length: M + 1 }, (_, i) => Math.pow(10, -4 + (8 * i) / M)),
    Lz = ws.map(L),
    mz = Lz.map(z => Math.hypot(z[0], z[1])),
    sz = Lz.map(z => 1 / Math.hypot(1 + z[0], z[1]));
  const bisect = (lo: number, hi: number, below: (w: number) => boolean) => {
    for (let k = 0; k < 200; k++) {
      const m = Math.sqrt(lo * hi);
      if (below(m)) hi = m;
      else lo = m;
    }
    return Math.sqrt(lo * hi);
  };
  // continuous phase, on the same branch as the app (first value at most 90°)
  let prev: number | null = null,
    off = 0;
  const ph = Lz.map(z => {
    const p = (Math.atan2(z[1], z[0]) * 180) / Math.PI;
    if (prev !== null) {
      while (p + off - prev > 180) off -= 360;
      while (p + off - prev < -180) off += 360;
    }
    prev = p + off;
    return prev;
  });
  const shift = ph[0] > 90 ? -360 : 0;
  const phase = (w: number, i: number) => {
    const z = L(w);
    let p = (Math.atan2(z[1], z[0]) * 180) / Math.PI + shift;
    while (p - (ph[i] + shift) > 180) p -= 360;
    while (p - (ph[i] + shift) < -180) p += 360;
    return p;
  };
  let wgc: number | null = null,
    pm: number | null = null,
    wpc: number | null = null,
    gm: number | null = null;
  for (let i = 1; i <= M; i++) {
    if (wgc === null && mz[i - 1] >= 1 && mz[i] < 1) {
      wgc = bisect(ws[i - 1], ws[i], w => mag(w) < 1);
      pm = 180 + phase(wgc, i);
    }
    if (wpc === null && ph[i - 1] + shift > -180 && ph[i] + shift <= -180) {
      wpc = bisect(ws[i - 1], ws[i], w => phase(w, i) <= -180);
      gm = -20 * Math.log10(mag(wpc));
    }
  }
  let im = 0;
  sz.forEach((v, i) => {
    if (v > sz[im]) im = i;
  });
  const ms = a.refinePeak(ws, im, sens)[0];
  return { wgc, pm, wpc, gm, ms };
}

export const app = (set: Settings) => {
  const a = fresh();
  Object.assign(a.S, { refType: 'step', R: 1, rT0: 0, dOn: false, sat: false, noise: 0, tdof: false }, set);
  return a;
};
