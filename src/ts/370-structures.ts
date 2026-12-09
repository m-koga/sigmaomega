// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Feedforward and cascade control: the response with the added structure beside feedback alone ================= */
import { on } from './050-hooks.ts';
import { PLANTS } from './110-kinds.ts';
import { S, refValue } from './130-state.ts';
import {
  delayLine,
  discretize,
  makeSS,
  noiseSource,
  simController,
  simSteps,
  ssOut,
  ssStepD,
} from './160-simulation.ts';

/** The structures: reference feedforward u = C(s)e + K_ff r; disturbance feedforward u = C(s)e − K_d d_m with the
 *  measured disturbance d_m = d/(T_m s + 1); cascade: an actuator P1(s) = K1/(T1 s + 1) before the plant, the
 *  disturbance entering at its input, and an inner loop with the PI controller C1(s) = K_c(1 + 1/(T_i s)) (P with
 *  T_i = 0) on its output y1, the outer controller C(s) giving its reference */
const STRUCT_KINDS = ['ref', 'dist', 'cascade'] as const;
/** The kind of structure shown in the card (one of STRUCT_KINDS, else feedforward of the reference) */
export function setStructKind(k: string, st: State = S) {
  st.ffc.kind = (STRUCT_KINDS as readonly string[]).includes(k) ? (k as State['ffc']['kind']) : 'ref';
}
/** A value of the structure typed in: the feedforward gain (none: 1/P(0), also when it is not a number), or a number
 *  kept when it is one (a time constant at least 0.001 s, a time or a dead time at least 0) */
export function setStructValue(k: Exclude<keyof State['ffc'], 'kind' | 'on'>, x: number | null, st: State = S) {
  if (k === 'kff') st.ffc.kff = x !== null && isFinite(x) ? x : null;
  else if (x !== null && isFinite(x))
    st.ffc[k] = k === 't1' ? Math.max(1e-3, x) : ['tm', 'ti'].includes(k) ? Math.max(0, x) : x;
}
/** Applied: both responses drawn in the time response, with their metrics under it; applying adds the step
 *  disturbance of the settings (System setup › Disturbance d), which the structures are about */
export function setStructApplied(on: boolean, st: State = S) {
  st.ffc.on = on;
  if (on) st.dOn = true;
}
export type StructKind = (typeof STRUCT_KINDS)[number];
/** K_ff that makes the steady-state output follow a step without error by itself: 1/P(0) (null when P(0) is 0 or
 *  infinite) */
export function ffGainAuto(st: State = S): number | null {
  const tf = PLANTS[st.plant].tf(st),
    n0 = tf.num[tf.num.length - 1],
    d0 = tf.den[tf.den.length - 1];
  return Math.abs(n0) > 1e-12 && Math.abs(d0) > 1e-12 ? d0 / n0 : null;
}
/** The step disturbance of the settings (System setup › Disturbance d): d from t_d, when it is on */
const distAt = (t: number, st: State) => (st.dOn && t >= st.td ? st.d : 0);
/** One response: with the structure (on) or feedback alone (off: no feedforward; the same actuator, disturbance and
 *  outer controller without the inner loop); noDist: without the disturbance of the card (to see its effect alone) */
export function simulateStructure(on: boolean, st: State = S, noDist = false) {
  const c = st.ffc,
    tf = PLANTS[st.plant].tf(st),
    { dt, m, h } = simSteps(tf, st),
    NS = Math.round(st.Tsim / dt),
    ps = discretize(makeSS(tf.num, tf.den), h),
    ctrl = simController(st, h),
    delay = delayLine(tf.L / h),
    noise = noiseSource(st),
    cas = c.kind === 'cascade',
    // the actuator of the cascade, and its inner PI controller
    p1 = cas ? discretize(makeSS([c.k1], [c.t1, 1]), h) : null,
    am = c.tm > 0 ? 1 - Math.exp(-h / c.tm) : 1,
    kff = c.kff ?? ffGainAuto(st) ?? 0;
  let x: number[] = new Array(ps.n).fill(0),
    x1: number[] = p1 ? new Array(p1.n).fill(0) : [],
    xi = 0, // integral of the inner error
    dm = 0, // measured (filtered) disturbance
    iae = 0,
    diverged = false;
  const T: number[] = [],
    Y: number[] = [],
    U: number[] = [],
    lim = 1e3 * (Math.abs(st.R) + Math.abs(st.d) + 1);
  const clamp = (u: number) => (st.sat ? Math.max(-st.umax, Math.min(st.umax, u)) : u);
  outer: for (let i = 0; i <= NS; i++) {
    const nz = noise();
    for (let q = 0; q < m; q++) {
      const t = i * dt + q * h,
        y = ssOut(ps, x, 0),
        ym = y + nz,
        r = refValue(t, st),
        d = noDist ? 0 : distAt(t, st),
        uc = ctrl.out(r, ym);
      dm += am * (d - dm);
      let u: number, // the actuator input (after saturation)
        ur: number, // the outer controller's output before saturation, for its anti-windup
        up: number; // the plant input before the dead time
      if (cas) {
        const y1 = ssOut(p1!, x1, 0);
        if (on) {
          // inner loop: C1 on r1 − y1, the PI integral held while the actuator saturates
          const e1 = uc - y1,
            u1 = c.kc * e1 + (c.ti > 0 ? (c.kc / c.ti) * (xi + (e1 * h) / 2) : 0);
          u = clamp(u1);
          if (c.ti > 0 && !(st.sat && u !== u1 && Math.sign(e1) === Math.sign(u1))) xi += e1 * h;
          ur = uc;
          ctrl.step(r, ym, uc, uc);
        } else {
          u = clamp(uc);
          ur = uc;
          ctrl.step(r, ym, ur, u);
        }
        x1 = ssStepD(p1!, x1, u + d);
        up = y1;
      } else {
        const uf = on ? (c.kind === 'ref' ? kff * r : -c.kd * dm) : 0;
        ur = uc + uf;
        u = clamp(ur);
        // the anti-windup of the controller sees its own share of the saturated input
        ctrl.step(r, ym, ur, u);
        up = u;
      }
      if (q === 0) {
        T.push(t);
        Y.push(y);
        U.push(u);
        if (!isFinite(y) || Math.abs(y) > lim) {
          diverged = true;
          break outer;
        }
        if (i === NS) break outer;
      }
      iae += Math.abs(r - y) * h;
      const pin = delay(up) + (cas ? 0 : d);
      x = ssStepD(ps, x, pin);
    }
  }
  return { T, Y, U, iae, diverged };
}
export type StructResponse = ReturnType<typeof simulateStructure>;
/** The effect of the step disturbance: the largest deviation of y from the response without it (s0), and the time
 *  from t_d after which the deviation stays within 2 % of |r| (or 10 % of the largest deviation when r = 0) */
export function structDistMetrics(s: StructResponse, s0: StructResponse, td: number, R: number) {
  const i0 = s.T.findIndex(t => t >= td);
  if (i0 < 0 || s.diverged || s0.diverged) return null;
  const e = (i: number) => Math.abs(s.Y[i] - s0.Y[i]);
  let dev = 0;
  for (let i = i0; i < s.Y.length; i++) dev = Math.max(dev, e(i));
  const band = Math.max(R ? 0.02 * Math.abs(R) : 0.1 * dev, 1e-12);
  let last = -1;
  for (let i = i0; i < s.Y.length; i++) if (e(i) > band) last = i;
  return { dev, rec: last < 0 ? 0 : last < s.Y.length - 1 ? s.T[last + 1] - td : null };
}
// a scenario holds a known structure, positive time constants of the actuator and no negative times
on('settingsLoaded', st => {
  const f = st.ffc;
  f.on = f.on === true;
  if (!(STRUCT_KINDS as readonly string[]).includes(f.kind)) f.kind = 'ref';
  if (f.kff !== null && !isFinite(f.kff)) f.kff = null;
  if (!(f.t1 > 0)) f.t1 = 0.3;
  f.tm = Math.max(0, f.tm);
  f.ti = Math.max(0, f.ti);
  // the disturbance of the card in earlier versions: the disturbance is now that of the settings
  delete (f as Partial<Record<'d' | 'td', number>>).d;
  delete (f as Partial<Record<'d' | 'td', number>>).td;
});
