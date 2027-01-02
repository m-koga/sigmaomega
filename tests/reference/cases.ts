// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= The cases compared with python-control =================
   Loops of the simulator without dead time (python-control has no exact delay) and with the set-point weights 1:
   lags with P, PI and PID control, a lightly damped loop, a lead compensator, a non-minimum-phase plant and a
   plant of type 1. scripts/reference.ts writes their open loops L(s) = C(s) P(s) (the rational functions of the app,
   PID with its derivative filter) into tests/reference/cases.json; tests/reference/make.py computes with
   python-control: the margins, the peaks Ms and Mt, the closed-loop poles, the steady-state error and the measures of
   the unit step response of T = L/(1 + L) relative to r (on 2 000 001 points). */
export const REF_CASES: { name: string; set: Record<string, unknown> }[] = [
  { name: '1st-order lag + PI', set: { plant: 'first', K: 1, T: 1, mode: 'PI', Kp: 1, Ki: 1, Tsim: 10 } },
  {
    name: '1st-order lag + PID',
    set: { plant: 'first', K: 1, T: 1, mode: 'PID', Kp: 2, Ki: 1, Kd: 1, N: 20, Tsim: 20 },
  },
  { name: '2nd-order (ζ = 0.2) + P', set: { plant: 'second', K: 1, zeta: 0.2, wn: 1, mode: 'P', Kp: 1, Tsim: 60 } },
  {
    name: '3rd-order lag + PID',
    set: { plant: 'third', K: 1, T: 1, mode: 'PID', Kp: 4, Ki: 1, Kd: 4, N: 10, Tsim: 20 },
  },
  { name: '3rd-order lag + lead', set: { plant: 'third', K: 1, T: 1, mode: 'lead', Tsim: 30 } },
  {
    name: 'Integrator + lag + P, ζ = 0.05',
    set: { plant: 'integ', K: 1, T: 1, mode: 'P', Kp: 100, Tsim: 30 },
  },
  {
    name: 'Non-minimum phase + PI',
    set: { plant: 'custom', cNum: [-0.5, 1], cDen: [1, 2, 1], L: 0, mode: 'PI', Kp: 0.5, Ki: 0.3, Tsim: 40 },
  },
  {
    name: 'Type 1 + PD',
    set: { plant: 'custom', cNum: [1, 2], cDen: [1, 4, 3, 0], L: 0, mode: 'PD', Kp: 2, Kd: 0.5, N: 20, Tsim: 20 },
  },
];
