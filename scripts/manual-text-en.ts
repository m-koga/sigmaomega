// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The words of the generated parts of the user manual in English (scripts/manual-text.ts)
import type { ManualText } from './manual-text.ts';

export const TEXT_EN: ManualText = {
  contents: 'Contents',
  words: {
    version: (v: string, d: string) => `**Version ${v}** (${d})`,
    name: 'Name',
    tf: 'Transfer function',
    params: 'Parameters (default, range of the slider)',
    physical: 'physical model',
    custom: 'numerator and denominator entered (up to degree 10, strictly proper), with a dead time $L$',
    signal: 'Signal',
    spec: 'Specification',
    def: 'Default',
    onAtFirst: 'On at first',
    yes: '✓',
    no: '',
    param: (label: string, v: string, min: string, max: string) => `${label}: ${v} (${min}–${max})`,
  },
  ex: {
    head: (n: number) => `**Example** (exercise number ${n})`,
    problem: '**Problem**',
    step: (i: number) => `**Step ${i}.** `,
    answers: '**Answers** ',
    none: 'none',
    sep: ', ',
    hidden: 'The card draws the Bode plot of this loop (without its formula).',
    cands: (c: string) => `(ζ, ω<sub>n</sub>) of the four systems: ${c}. The poles drawn: `,
    blocks: 'The blocks (the diagram is in the figure below): ',
    yform: 'The form of the answer: ',
    setup: 'Right after Set up the task',
    example: 'The example design',
    then: (h: string, c: string) => `**${h}**: ${c}. Grading:`,
    unstable: 'the closed loop is unstable (all fail)',
    dist: (d: string, td: string) => `a step disturbance *d* = ${d} at the plant input at ${td} s`,
    sat: (u: string) => `the input limited to \\|*u*\\| ≤ ${u}, the anti-windup off`,
    tdof: 'the 2-DOF PID on with *b* = *c* = 1',
    specs: 'Specifications: ',
    colon: ': ',
  },
  est: {
    step: (K: string, T: string, L: string, y: string, t: string) =>
      `The hidden plant is $P(s)=\\dfrac{${K}}{${T}s+1}e^{-${L}s}$. The response starts to move at *t* = ${L} s (*L* = ${L} s) and settles at ${K} (*K* = ${K}). It reaches 63.2 % of the final value (*y* = ${y}) at *t* = ${t} s, so *T* = ${t} − ${L} = ${T} s.`,
    lags: (K: string, db: string, w1: string, w2: string, T1: string, T2: string) =>
      `The hidden plant is $K/((T_1s+1)(T_2s+1))$. The low-frequency gain ${db} dB gives *K* = 10<sup>${db}/20</sup> = ${K}. The first break, where the gain starts to fall (the phase near −45°), at ω = ${w1} rad/s gives *T*<sub>1</sub> = 1/${w1} = ${T1} s, and the second, where the slope becomes −40 dB/dec, at ω = ${w2} rad/s gives *T*<sub>2</sub> = ${T2} s.`,
    dead: (K: string, db: string, w1: string, T: string, ph: string, L: string) =>
      `The hidden plant is $Ke^{-Ls}/(Ts+1)$. The low-frequency gain ${db} dB gives *K* = ${K}, and the break where the gain is 3 dB down, at ω = ${w1} rad/s, gives *T* = ${T} s. The phase there would be −45° for the lag alone, but it is ${ph}°: the extra lag ω*L* gives *L* = ${L} s.`,
    second: (K: string, db: string, wn: string, pk: string, z: string) =>
      `The hidden plant is $K\\omega_n^2/(s^2+2\\zeta\\omega_n s+\\omega_n^2)$. The low-frequency gain ${db} dB gives *K* = ${K}, and ω<sub>n</sub> is where the phase is −90°: ω = ${wn} rad/s. The gain at ω<sub>n</sub> minus the low-frequency gain, ${pk} dB, equals 20 log<sub>10</sub>(1/(2ζ)), which gives ζ = ${z} (for ζ below 0.5 the difference is positive: a resonant peak).`,
  },
  fig: {},
};
