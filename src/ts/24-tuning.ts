// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Tuning rules: plant models from the step and the ultimate gain, and the PID gains ================= */
import { T } from './02-i18n.ts';
import { lastOf, polyRoots, trimPoly } from './03-math.ts';
import { PLANTS } from './10-definitions.ts';
import { S } from './11-state.ts';
import { bodeSeries, evalPr, freqRange } from './15-frequency.ts';
import { discretize, makeSS, ssOut, ssStepD } from './16-simulation.ts';

/** A tuning rule or plant model that cannot be applied: why (a code for tuneErr) */
interface TuneFail {
  err: string;
}
/** Reaction-curve model: max slope R, apparent dead time L, gain K and time constant T (null with an integrator), sign, time scale */
interface StepModel {
  err?: undefined;
  kind: 'step';
  R: number;
  L: number;
  K: number | null;
  T: number | null;
  sgn: number;
  tau: number;
}
/** Ultimate gain Ku, period Pu and frequency wu, sign of the DC gain */
interface UltimateModel {
  err?: undefined;
  kind: 'ult';
  Ku: number;
  Pu: number;
  wu: number;
  sgn: number;
}
/** Second-order + dead time model by the half rule of SIMC (from the transfer function): gain k (k′ with an
 *  integrator), the time constants τ1 (null with an integrator) and τ2, the effective dead time θ; or, for a plant
 *  whose poles are one complex pair, its τ0 = 1/ωn and ζ; sign of the gain */
interface HalfModel {
  err?: undefined;
  kind: 'half';
  k: number;
  tau1: number | null;
  tau2: number;
  theta: number;
  osc: { tau0: number; zeta: number } | null;
  sgn: number;
}
type PlantModel = StepModel | UltimateModel | HalfModel;
/** Gains of the standard form (Kp, Ti, Td) and the tuning parameter of the rule (λ of IMC, τc of SIMC) */
interface TuneGains {
  Kp: number;
  Ti?: number;
  Td?: number;
  lam?: number;
}
/** Result of a tuning rule, with the model it used (or why it cannot be applied) */
export type TuneResult =
  (TuneGains & { err?: undefined; model: PlantModel }) | { err: string; model: PlantModel | TuneFail };
/* ---- Tuning rules ----
   To add a rule, add an entry to TUNE_RULES with its menu name (and its translations in i18n.json), the plant
   model it uses and its gains for each controller type; the menu, the checks and the result follow from it. */
type TuneType = 'P' | 'PI' | 'PID';
export const TUNE_TYPES: TuneType[] = ['P', 'PI', 'PID'];
interface RuleBase {
  /** name in the menu (English; translated) */
  label: string;
  /** the rule needs the time constant T of the model (not defined for a plant with an integrator) */
  needT?: boolean;
  /** the rule needs an apparent dead time L > 0 (its gain is infinite without one) */
  needDead?: boolean;
  /** the rule has a tuning parameter (the closed-loop time constant: λ of IMC, τc of SIMC; S.tune.lam, null when
   *  automatic): the name of its input and the line that shows its value {l} (English; translated) */
  param?: { label: string; value: string };
}
/** A rule from the reaction-curve model (StepModel) or from the ultimate gain and period (UltimateModel):
    gains of the standard form for the controller type (positive DC gain; the sign is applied by tuneRule),
    or why the rule cannot give that type. lam: IMC filter time constant (null: automatic) */
type TuneRuleDef =
  | (RuleBase & {
      model: 'step';
      gains: (m: StepModel, type: TuneType, lam: number | null) => TuneGains | TuneFail;
      /** PID from the second-order model of the half rule (HalfModel) instead (SIMC) */
      pid?: (h: HalfModel, lam: number | null) => TuneGains | TuneFail;
    })
  | (RuleBase & { model: 'ult'; gains: (m: UltimateModel, type: TuneType) => TuneGains | TuneFail });
// Rule given as a table of rows [P: Kp·R·L], [PI: Kp·R·L, Ti], [PID: Kp·R·L, Ti, Td] (Ti, Td from L and T)
const reactionRule =
  (rows: (L: number, T: number) => number[][]) =>
  (m: StepModel, type: TuneType): TuneGains => {
    const tab = rows(m.L, m.T ?? 0)[TUNE_TYPES.indexOf(type)], // T is used only by rules that need it (checked)
      r: TuneGains = { Kp: tab[0] / (m.R * m.L) };
    if (tab[1] !== undefined) r.Ti = tab[1];
    if (tab[2] !== undefined) r.Td = tab[2];
    return r;
  };
export const TUNE_RULES: Record<string, TuneRuleDef> = {
  'zn-step': {
    label: 'Ziegler–Nichols (step response)',
    model: 'step',
    needDead: true,
    gains: reactionRule(L => [[1], [0.9, (10 * L) / 3], [1.2, 2 * L, 0.5 * L]]),
  },
  'zn-ult': {
    label: 'Ziegler–Nichols (ultimate sensitivity)',
    model: 'ult',
    gains: (u, type) =>
      type === 'P'
        ? { Kp: 0.5 * u.Ku }
        : type === 'PI'
          ? { Kp: 0.45 * u.Ku, Ti: u.Pu / 1.2 }
          : { Kp: 0.6 * u.Ku, Ti: u.Pu / 2, Td: u.Pu / 8 },
  },
  'chr-sp0': {
    label: 'CHR (set-point, 0% overshoot)',
    model: 'step',
    needDead: true,
    needT: true,
    gains: reactionRule((L, T) => [[0.3], [0.35, 1.2 * T], [0.6, T, 0.5 * L]]),
  },
  'chr-sp20': {
    label: 'CHR (set-point, 20% overshoot)',
    model: 'step',
    needDead: true,
    needT: true,
    gains: reactionRule((L, T) => [[0.7], [0.6, T], [0.95, 1.4 * T, 0.47 * L]]),
  },
  'chr-ld0': {
    label: 'CHR (disturbance, 0% overshoot)',
    model: 'step',
    needDead: true,
    gains: reactionRule(L => [[0.3], [0.6, 4 * L], [0.95, 2.4 * L, 0.42 * L]]),
  },
  'chr-ld20': {
    label: 'CHR (disturbance, 20% overshoot)',
    model: 'step',
    needDead: true,
    gains: reactionRule(L => [[0.7], [0.7, 2.3 * L], [1.2, 2 * L, 0.42 * L]]),
  },
  imc: {
    label: 'IMC (first-order lag + dead time model)',
    model: 'step',
    needT: true,
    param: { label: 'IMC filter time constant λ', value: 'λ = {l} (automatic value when blank)' },
    gains: (m, type, lam) => {
      if (type === 'P') return { err: 'noP' };
      const K = m.K ?? 0, // K and T are defined: the rule needs T (checked by tuneRule)
        T = m.T ?? 0,
        L = m.L,
        l = lam !== null && lam > 0 ? lam : Math.max(type === 'PI' ? 1.7 * L : 0.8 * L, 0.25 * T),
        r: TuneGains =
          type === 'PI'
            ? { Kp: (2 * T + L) / (2 * K * l), Ti: T + L / 2 }
            : { Kp: (2 * T + L) / (K * (2 * l + L)), Ti: T + L / 2, Td: (T * L) / (2 * T + L) };
      r.lam = l;
      return r;
    },
  },
  // Skogestad, J. Process Control 13 (2003) 291–309: for k e^{−θs}/(τ1 s + 1), Kc = τ1/(k(τc + θ)),
  // τI = min(τ1, 4(τc + θ)), τc = θ by default. k/τ1 is the slope R of the model (also with an integrator, τ1 = ∞).
  // PI from the reaction curve; PID from the second-order model of the half rule, τD = τ2 (series form).
  simc: {
    label: 'SIMC (Skogestad)',
    model: 'step',
    param: { label: 'Closed-loop time constant τc', value: 'τc = {l} (the dead time of the model when blank)' },
    gains: (m, type, lam) => {
      if (type === 'P') return { err: 'simcP' };
      const tc = lam !== null && lam > 0 ? lam : m.L,
        s = tc + m.L;
      // without dead time τc = L = 0 gives an infinite gain: τc is then set by hand
      if (s < 1e-3 * m.tau) return { err: 'simcDead' };
      return { Kp: 1 / (m.R * s), Ti: m.T === null ? 4 * s : Math.min(m.T, 4 * s), lam: tc };
    },
    pid: (h, lam) => {
      const tc = lam !== null && lam > 0 ? lam : h.theta,
        s = tc + h.theta;
      if (!(s > 0)) return { err: 'simcDead' };
      // a complex pair (ζ < 1): the ideal form 2τ0ζ/(k(τc + θ)), 2τ0ζ, τ0/(2ζ)
      if (h.osc) {
        const { tau0, zeta } = h.osc;
        return { Kp: (2 * tau0 * zeta) / (h.k * s), Ti: 2 * tau0 * zeta, Td: tau0 / (2 * zeta), lam: tc };
      }
      // the series form Kc (τI s + 1)/(τI s) (τD s + 1) as the ideal form
      const Kc = (h.tau1 ?? 1) / (h.k * s),
        tI = h.tau1 === null ? 4 * s : Math.min(h.tau1, 4 * s),
        tD = h.tau2;
      return { Kp: Kc * (1 + tD / tI), Ti: tI + tD, Td: (tI * tD) / (tI + tD), lam: tc };
    },
  },
};
export const TUNE_METHODS = Object.keys(TUNE_RULES);
export const tuneLabel = (m: string) => T(TUNE_RULES[m].label);
export function tuneErr(code: string): string {
  switch (code) {
    case 'unstable':
      return T('Not applicable: the plant is unstable.');
    case 'dc0':
      return T('Not applicable: the DC gain of the plant is zero.');
    case 'noDead':
      return T(
        'Not applicable: the apparent dead time L is almost zero, so this rule gives an infinite gain. Try IMC, or a plant of higher order or with dead time.',
      );
    case 'needT':
      return T(
        'Not applicable: this rule needs the time constant T, which is not defined for a plant with an integrator.',
      );
    case 'noCross':
      return T('Not applicable: the phase of P(jω) does not reach −180°, so the ultimate gain is infinite.');
    case 'simcDead':
      return T(
        'Not applicable: the dead time of the model is almost zero, so the automatic τc gives an infinite gain. Set the closed-loop time constant τc.',
      );
    case 'simcP':
      return T('SIMC gives PI or PID controllers. Select PI or PID.');
    case 'simcZero':
      return T(
        'Not applicable: SIMC (PID) makes its model by the half rule, which here takes no zero in the left half-plane. Try PI.',
      );
    case 'simcModel':
      return T(
        'Not applicable: SIMC (PID) needs real poles, or a single complex pair as the only poles. Try PI, or IMC.',
      );
    default:
      return T('IMC tuning gives PI or PID controllers. Select PI or PID.');
  }
}
// Plant poles: unstable (Re > 0, or on the imaginary axis other than a single integrator), integrator, slowest stable pole
function plantPoleInfo(tf: TF): { unstable: boolean; integ: boolean; smin: number | null } {
  const rs = polyRoots(trimPoly(tf.den)),
    tiny = (z: Complex) => Math.hypot(z[0], z[1]) < 1e-9;
  const nz = rs.filter(tiny).length,
    others = rs.filter(z => !tiny(z));
  const unstable = nz > 1 || others.some(z => z[0] > -1e-9);
  return { unstable, integ: nz === 1, smin: others.length ? Math.min(...others.map(z => -z[0])) : null };
}
// Second-order + dead time model by the half rule (Skogestad 2003): of the time constants τ(1) ≥ τ(2) ≥ … of the
// real poles, τ1 = τ(1) and τ2 = τ(2) + τ(3)/2; the effective dead time θ is the dead time, the time constants
// 1/z of the zeros in the right half-plane (inverse response), τ(3)/2 and all smaller time constants. With an
// integrator, it takes the place of τ1 (τ2 = τ(1) + τ(2)/2, …). A plant whose poles are one complex pair keeps it.
function plantHalfModel(st: State = S): HalfModel | TuneFail {
  const tf = PLANTS[st.plant].tf(st),
    num = trimPoly(tf.num),
    den = trimPoly(tf.den),
    pi = plantPoleInfo(tf);
  if (pi.unstable) return { err: 'unstable' };
  const c0 = lastOf(num),
    // the gain: P(0), or lim s P(s) with an integrator (den = s·den′)
    k = c0 / (pi.integ ? den[den.length - 2] : lastOf(den));
  if (!(Math.abs(k) > 0) || !isFinite(k)) return { err: 'dc0' };
  // a root counts as real when its imaginary part is tiny (repeated roots come out slightly complex)
  const real = (z: Complex) => Math.abs(z[1]) <= 1e-4 * Math.hypot(z[0], z[1]);
  const zeros = num.length > 1 ? polyRoots(num) : [];
  if (zeros.some(z => !real(z) || z[0] < 0)) return { err: 'simcZero' };
  const inverse = zeros.reduce((a, z) => a + 1 / z[0], 0),
    poles = polyRoots(den).filter(z => Math.hypot(z[0], z[1]) >= 1e-9),
    complex = poles.filter(z => !real(z)),
    taus = poles
      .filter(real)
      .map(z => -1 / z[0])
      .sort((a, b) => b - a);
  const sgn = Math.sign(k),
    kk = Math.abs(k),
    L = tf.L + inverse;
  if (complex.length) {
    if (complex.length !== 2 || taus.length || pi.integ) return { err: 'simcModel' };
    const wn = Math.hypot(complex[0][0], complex[0][1]);
    return {
      kind: 'half',
      k: kk,
      tau1: null,
      tau2: 0,
      theta: L,
      osc: { tau0: 1 / wn, zeta: -complex[0][0] / wn },
      sgn,
    };
  }
  const t = (i: number) => taus[i] ?? 0,
    // the time constants kept: τ1 (none with an integrator) and τ2
    i2 = pi.integ ? 0 : 1,
    rest = taus.slice(i2 + 2).reduce((a, v) => a + v, 0);
  return {
    kind: 'half',
    k: kk,
    tau1: pi.integ ? null : t(0),
    tau2: t(i2) + t(i2 + 1) / 2,
    theta: L + t(i2 + 1) / 2 + rest,
    osc: null,
    sgn,
  };
}
// Reaction-curve model from the unit step response of P(s): tangent at the steepest point
// returns {R (max slope), L (apparent dead time, including the plant dead time), K, T (null with an integrator), sgn}
export function plantStepModel(st: State = S): StepModel | TuneFail {
  const tf = PLANTS[st.plant].tf(st),
    num = trimPoly(tf.num),
    den = trimPoly(tf.den),
    pi = plantPoleInfo(tf);
  if (pi.unstable) return { err: 'unstable' };
  if (pi.smin === null) return { err: 'noDead' };
  const K = pi.integ ? null : lastOf(num) / lastOf(den);
  if (K !== null && Math.abs(K) < 1e-12) return { err: 'dc0' };
  const N = 4000,
    h = 12 / pi.smin / N,
    ss = discretize(makeSS(num, den), h);
  let x = new Array(ss.n).fill(0);
  const y = [ssOut(ss, x, 1)];
  for (let i = 1; i <= N; i++) {
    x = ssStepD(ss, x, 1);
    y.push(ssOut(ss, x, 1));
  }
  const sgn = K !== null ? Math.sign(K) : Math.sign(y[N] - y[N - 1]) || 1;
  let R = -Infinity,
    ti = 0,
    yi = 0;
  for (let i = 0; i < N; i++) {
    const s = (sgn * (y[i + 1] - y[i])) / h;
    if (s > R) {
      R = s;
      ti = (i + 0.5) * h;
      yi = (sgn * (y[i] + y[i + 1])) / 2;
    }
  }
  if (!(R > 0)) return { err: 'dc0' };
  const L0 = Math.max(0, ti - yi / R),
    L = L0 + tf.L,
    tau = K !== null ? Math.abs(K) / R : 1 / pi.smin;
  return { kind: 'step', R, L, K: K !== null ? Math.abs(K) : null, T: K !== null ? Math.abs(K) / R : null, sgn, tau };
}
// Ultimate gain and period: the frequency where the phase of P(jω) (including dead time) reaches −180°
function plantUltimate(st: State = S): UltimateModel | TuneFail {
  const tf = PLANTS[st.plant].tf(st),
    pi = plantPoleInfo(tf);
  if (pi.unstable) return { err: 'unstable' };
  const num = trimPoly(tf.num),
    den = trimPoly(tf.den);
  const g0 = pi.integ ? lastOf(num) / lastOf(den, 2) : lastOf(num) / lastOf(den);
  if (Math.abs(g0) < 1e-12) return { err: 'dc0' };
  const sgn = Math.sign(g0),
    [a, b] = freqRange(tf, st),
    lo = a - 2,
    hi = b + 2,
    NW = Math.round(400 * (hi - lo));
  const W: number[] = [];
  for (let i = 0; i < NW; i++) W.push(Math.pow(10, lo + ((hi - lo) * i) / (NW - 1)));
  const sr = bodeSeries(
    W,
    (w): Complex => {
      const p = evalPr(w, tf);
      return [sgn * p[0], sgn * p[1]];
    },
    tf.L,
  );
  for (let i = 1; i < NW; i++) {
    if (sr.ph[i - 1] > -180 && sr.ph[i] <= -180) {
      const t = (sr.ph[i - 1] + 180) / (sr.ph[i - 1] - sr.ph[i]);
      const wu = Math.pow(10, Math.log10(W[i - 1]) + t * (Math.log10(W[i]) - Math.log10(W[i - 1])));
      const md = sr.mag[i - 1] + t * (sr.mag[i] - sr.mag[i - 1]);
      return { kind: 'ult', Ku: Math.pow(10, -md / 20), Pu: (2 * Math.PI) / wu, wu, sgn };
    }
  }
  return { err: 'noCross' };
}
// Apply a tuning rule. type: 'P' | 'PI' | 'PID'; lam: IMC filter time constant (null = automatic)
// returns {Kp, Ti, Td, lam, model} or {err, model}
export function tuneRule(method: string, type: string, lam: number | null = null, st: State = S): TuneResult {
  const rule = TUNE_RULES[method],
    tt = (TUNE_TYPES as string[]).includes(type) ? (type as TuneType) : 'PID';
  let r: TuneGains | TuneFail, m: PlantModel;
  if (rule.model === 'ult') {
    const u = plantUltimate(st);
    if (u.err !== undefined) return { err: u.err, model: u };
    m = u;
    r = rule.gains(u, tt);
  } else {
    const sm = plantStepModel(st);
    if (sm.err !== undefined) return { err: sm.err, model: sm };
    m = sm;
    if (rule.needDead && sm.L < 1e-3 * sm.tau) return { err: 'noDead', model: m };
    if (rule.needT && sm.T === null) return { err: 'needT', model: m };
    if (tt === 'PID' && rule.pid) {
      const h = plantHalfModel(st);
      if (h.err !== undefined) return { err: h.err, model: h };
      m = h;
      r = rule.pid(h, lam);
    } else r = rule.gains(sm, tt, lam);
  }
  if ('err' in r) return { err: r.err, model: m };
  r.Kp *= m.sgn;
  return { ...r, model: m };
}
// Gains of the parallel form C(s) = KP + KI/s + KD s/(s/N+1)
export const tuneGains = (r: TuneGains) => ({ Kp: r.Kp, Ki: r.Ti ? r.Kp / r.Ti : 0, Kd: r.Td ? r.Kp * r.Td : 0 });
