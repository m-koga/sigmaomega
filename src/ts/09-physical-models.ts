// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Plants that are physical models: their parameters (SI units) and transfer functions ================= */
import { cT, nT, pMul, ratTeX } from './03-math.ts';
import {
  maglevFigure,
  motorFigure,
  msdFigure,
  nmpFigure,
  pendulumFigure,
  rlcFigure,
  tanksFigure,
} from './08-physical-figures.ts';

const PHYS_BIG = 1e6; // the largest value that may be typed (as BIG in 10-definitions.ts)
/** The parameters of the physical models, added to PARAMS (10-definitions.ts): the values give time scales of
 *  seconds, like the other plants */
export const PHYSICAL_PARAMS = {
  mass: { label: 'Mass \\(m\\) [kg]', min: 0.1, max: 10, step: 0.1, val: 1, hard: [1e-6, PHYS_BIG], sym: 'm' },
  damp: {
    label: 'Damping coefficient \\(c\\) [N·s/m]',
    min: 0,
    max: 10,
    step: 0.05,
    val: 1,
    hard: [0, PHYS_BIG],
    sym: 'c',
  },
  spring: { label: 'Spring constant \\(k\\) [N/m]', min: 0, max: 20, step: 0.1, val: 2, hard: [0, PHYS_BIG], sym: 'k' },
  resR: { label: 'Resistance \\(R\\) [Ω]', min: 0, max: 10, step: 0.05, val: 1, hard: [0, PHYS_BIG], sym: 'R' },
  indL: { label: 'Inductance \\(L\\) [H]', min: 0.01, max: 5, step: 0.01, val: 0.5, hard: [1e-9, PHYS_BIG], sym: 'L' },
  capC: { label: 'Capacitance \\(C\\) [F]', min: 0.01, max: 5, step: 0.01, val: 0.5, hard: [1e-9, PHYS_BIG], sym: 'C' },
  motJ: {
    label: 'Moment of inertia \\(J\\) [kg·m²]',
    min: 0.01,
    max: 1,
    step: 0.01,
    val: 0.1,
    hard: [1e-9, PHYS_BIG],
    sym: 'J',
  },
  motB: {
    label: 'Viscous friction \\(b\\) [N·m·s/rad]',
    min: 0,
    max: 1,
    step: 0.01,
    val: 0.05,
    hard: [0, PHYS_BIG],
    sym: 'b',
  },
  motK: {
    label: 'Motor constant \\(K_m\\) [N·m/A]',
    min: 0.01,
    max: 2,
    step: 0.01,
    val: 0.5,
    hard: [1e-9, PHYS_BIG],
    sym: 'Km',
  },
  motR: {
    label: 'Armature resistance \\(R_a\\) [Ω]',
    min: 0.1,
    max: 10,
    step: 0.1,
    val: 2,
    hard: [1e-9, PHYS_BIG],
    sym: 'Ra',
  },
  motL: {
    label: 'Armature inductance \\(L_a\\) [H]',
    min: 0.001,
    max: 1,
    step: 0.001,
    val: 0.1,
    hard: [1e-9, PHYS_BIG],
    sym: 'La',
  },
  tankA1: {
    label: 'Cross-section of tank 1 \\(A_1\\) [m²]',
    min: 0.1,
    max: 10,
    step: 0.1,
    val: 1,
    hard: [1e-9, PHYS_BIG],
    sym: 'A1',
  },
  tankA2: {
    label: 'Cross-section of tank 2 \\(A_2\\) [m²]',
    min: 0.1,
    max: 10,
    step: 0.1,
    val: 2,
    hard: [1e-9, PHYS_BIG],
    sym: 'A2',
  },
  tankR1: {
    label: 'Outflow resistance of tank 1 \\(R_1\\) [s/m²]',
    min: 0.1,
    max: 10,
    step: 0.1,
    val: 1,
    hard: [1e-9, PHYS_BIG],
    sym: 'R1',
  },
  tankR2: {
    label: 'Outflow resistance of tank 2 \\(R_2\\) [s/m²]',
    min: 0.1,
    max: 10,
    step: 0.1,
    val: 1,
    hard: [1e-9, PHYS_BIG],
    sym: 'R2',
  },
  cartM: { label: 'Cart mass \\(M\\) [kg]', min: 0.1, max: 5, step: 0.1, val: 1, hard: [1e-6, PHYS_BIG], sym: 'M' },
  pendM: {
    label: 'Pendulum mass \\(m\\) [kg]',
    min: 0,
    max: 2,
    step: 0.01,
    val: 0.1,
    hard: [0, PHYS_BIG],
    sym: 'm',
  },
  pendL: {
    label: 'Pendulum length \\(l\\) [m]',
    min: 0.05,
    max: 2,
    step: 0.01,
    val: 0.5,
    hard: [1e-6, PHYS_BIG],
    sym: 'l',
  },
  magY0: {
    label: 'Gap at the operating point \\(y_0\\) [m]',
    min: 0.002,
    max: 0.05,
    step: 0.001,
    val: 0.02,
    hard: [1e-9, PHYS_BIG],
    sym: 'y0',
  },
  magI0: {
    label: 'Current at the operating point \\(i_0\\) [A]',
    min: 0.1,
    max: 5,
    step: 0.1,
    val: 1,
    hard: [1e-9, PHYS_BIG],
    sym: 'i0',
  },
  nmpTau: {
    label: 'Time constant of the right half-plane zero \\(\\tau\\) [s]',
    min: 0,
    max: 5,
    step: 0.05,
    val: 1,
    hard: [0, PHYS_BIG],
    sym: 'τ',
  },
  nmpT1: {
    label: 'Time constant \\(T_1\\) [s]',
    min: 0.1,
    max: 10,
    step: 0.1,
    val: 2,
    hard: [1e-6, PHYS_BIG],
    sym: 'T1',
  },
  nmpT2: {
    label: 'Time constant \\(T_2\\) [s]',
    min: 0.1,
    max: 10,
    step: 0.1,
    val: 0.5,
    hard: [1e-6, PHYS_BIG],
    sym: 'T2',
  },
} satisfies ParamDefs;
export const GRAVITY = 9.81; // [m/s²]
// Inverted pendulum 1/(M l s² − (M + m) g), magnetic levitation (2g/i0)/(s² − 2g/y0) and the inverse response
// K(1 − τs)/((T1 s + 1)(T2 s + 1)) as [numerator, denominator]
const pendulumTF = (p: State): [Poly, Poly] => [[1], [p.cartM * p.pendL, 0, -(p.cartM + p.pendM) * GRAVITY]];
const maglevTF = (p: State): [Poly, Poly] => [[(2 * GRAVITY) / p.magI0], [1, 0, (-2 * GRAVITY) / p.magY0]];
const nmpTF = (p: State): [Poly, Poly] => [[-p.K * p.nmpTau, p.K], pMul([p.nmpT1, 1], [p.nmpT2, 1])];
// Mass–spring–damper 1/(ms² + cs + k) and DC motor (speed) K/((Js + b)(L s + R) + K²) as [numerator, denominator]
const msdTF = (p: State): [Poly, Poly] => [[1], [p.mass, p.damp, p.spring]];
const motorTF = (p: State): [Poly, Poly] => [
  [p.motK],
  pMul([p.motJ, p.motB], [p.motL, p.motR]).map((v, i) => (i === 2 ? v + p.motK * p.motK : v)),
];
/** The physical models, added to PLANTS (10-definitions.ts) before "Enter transfer function": the transfer function
 *  follows from the equations of the model */
export const PHYSICAL_PLANTS: Record<string, PlantType> = {
  msd: {
    tfTeX: [
      '(ms^2+cs+k)\\,Y(s)=U(s)',
      'P(s)=\\dfrac{Y(s)}{U(s)}=\\dfrac{1}{ms^2+cs+k}',
      '=\\dfrac{K\\omega_n^2}{s^2+2\\zeta\\omega_n s+\\omega_n^2}',
      'K=\\dfrac{1}{k},\\quad \\omega_n=\\sqrt{\\dfrac{k}{m}},\\quad \\zeta=\\dfrac{c}{2\\sqrt{mk}}',
    ],
    figure: msdFigure,
    name: 'Mass–spring–damper',
    p: ['mass', 'damp', 'spring'],
    tex: 'P(s)=\\dfrac{1}{ms^2+cs+k}',
    texNum: p => ratTeX(...msdTF(p)),
    tf: p => ({ num: msdTF(p)[0], den: msdTF(p)[1], L: 0 }),
    model:
      'A mass \\(m\\) on a spring \\(k\\) and a damper \\(c\\), pushed by the force \\(u\\) [N]; the output \\(y\\) is its position [m]: \\(m\\ddot y+c\\dot y+ky=u\\).',
  },
  rlc: {
    tfTeX: [
      '(LCs^2+RCs+1)\\,Y(s)=U(s)',
      'P(s)=\\dfrac{Y(s)}{U(s)}=\\dfrac{1}{LCs^2+RCs+1}',
      '=\\dfrac{\\omega_n^2}{s^2+2\\zeta\\omega_n s+\\omega_n^2}',
      '\\omega_n=\\dfrac{1}{\\sqrt{LC}},\\quad \\zeta=\\dfrac{R}{2}\\sqrt{\\dfrac{C}{L}}',
    ],
    figure: rlcFigure,
    name: 'RLC circuit',
    p: ['resR', 'indL', 'capC'],
    tex: 'P(s)=\\dfrac{1}{LCs^2+RCs+1}',
    texNum: p => ratTeX([1], [p.indL * p.capC, p.resR * p.capC, 1]),
    tf: p => ({ num: [1], den: [p.indL * p.capC, p.resR * p.capC, 1], L: 0 }),
    model:
      'A resistor \\(R\\), an inductor \\(L\\) and a capacitor \\(C\\) in series, driven by the voltage \\(u\\) [V]; the output \\(y\\) is the voltage of the capacitor [V]: \\(LC\\ddot y+RC\\dot y+y=u\\).',
  },
  motorW: {
    tfTeX: [
      '(L_as+R_a)\\,I(s)=U(s)-K_m\\Omega(s)',
      '(Js+b)\\,\\Omega(s)=K_mI(s)',
      'P(s)=\\dfrac{\\Omega(s)}{U(s)}=\\dfrac{K_m}{(Js+b)(L_as+R_a)+K_m^2}',
      '=\\dfrac{K_m}{JL_as^2+(JR_a+bL_a)s+bR_a+K_m^2}',
      'P(0)=\\dfrac{K_m}{bR_a+K_m^2}',
    ],
    figure: motorFigure('ω'),
    name: 'DC motor (speed)',
    p: ['motJ', 'motB', 'motK', 'motR', 'motL'],
    tex: 'P(s)=\\dfrac{K_m}{(Js+b)(L_as+R_a)+K_m^2}',
    texNum: p => ratTeX(...motorTF(p)),
    tf: p => ({ num: motorTF(p)[0], den: motorTF(p)[1], L: 0 }),
    model:
      'A DC motor driven by the armature voltage \\(u\\) [V]; the output \\(y\\) is its speed \\(\\omega\\) [rad/s]. Armature: \\(L_a\\dot i+R_ai=u-K_m\\omega\\); rotor: \\(J\\dot\\omega+b\\omega=K_mi\\) (the back emf and torque constants are equal in SI units).',
  },
  motorA: {
    tfTeX: [
      '(L_as+R_a)\\,I(s)=U(s)-K_m\\Omega(s)',
      '(Js+b)\\,\\Omega(s)=K_mI(s),\\quad s\\,\\Theta(s)=\\Omega(s)',
      'P(s)=\\dfrac{\\Theta(s)}{U(s)}=\\dfrac{K_m}{s\\{(Js+b)(L_as+R_a)+K_m^2\\}}',
      '=\\dfrac{K_m}{s\\{JL_as^2+(JR_a+bL_a)s+bR_a+K_m^2\\}}',
    ],
    figure: motorFigure('θ'),
    name: 'DC motor (angle)',
    p: ['motJ', 'motB', 'motK', 'motR', 'motL'],
    tex: 'P(s)=\\dfrac{K_m}{s\\{(Js+b)(L_as+R_a)+K_m^2\\}}',
    texNum: p => {
      const [n, d] = motorTF(p);
      return ratTeX(n, [...d, 0]);
    },
    tf: p => ({ num: motorTF(p)[0], den: [...motorTF(p)[1], 0], L: 0 }),
    model:
      'The same DC motor, with its angle \\(\\theta\\) [rad] as the output \\(y\\) (\\(\\dot\\theta=\\omega\\)): the speed integrated, a type 1 plant.',
  },
  tanks: {
    tfTeX: [
      '(A_1R_1s+1)\\,H_1(s)=R_1U(s)',
      '(A_2R_2s+1)\\,H_2(s)=\\dfrac{R_2}{R_1}H_1(s)',
      'P(s)=\\dfrac{H_2(s)}{U(s)}=\\dfrac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}',
      'P(0)=R_2,\\quad T_1=A_1R_1,\\quad T_2=A_2R_2',
    ],
    figure: tanksFigure,
    name: 'Two water tanks in series',
    p: ['tankA1', 'tankA2', 'tankR1', 'tankR2'],
    tex: 'P(s)=\\dfrac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}',
    texNum: p => `\\dfrac{${nT(p.tankR2)}}{(${cT(p.tankA1 * p.tankR1)}s+1)(${cT(p.tankA2 * p.tankR2)}s+1)}`,
    tf: p => ({
      num: [p.tankR2],
      den: pMul([p.tankA1 * p.tankR1, 1], [p.tankA2 * p.tankR2, 1]),
      L: 0,
    }),
    model:
      'Water flows at the rate \\(u\\) [m³/s] into tank 1, from tank 1 into tank 2 and out of tank 2, each outflow in proportion to the level (linearized); the output \\(y\\) is the level of tank 2 [m]: \\(A_1\\dot h_1=u-h_1/R_1\\), \\(A_2\\dot h_2=h_1/R_1-h_2/R_2\\).',
  },
  pendulum: {
    tfTeX: [
      '(M+m)s^2X(s)+mls^2\\Theta(s)=U(s)',
      's^2X(s)+ls^2\\Theta(s)=g\\Theta(s),\\quad \\Theta(s)=-Y(s)',
      '(Mls^2-(M+m)g)\\,Y(s)=U(s)',
      'P(s)=\\dfrac{Y(s)}{U(s)}=\\dfrac{1}{Mls^2-(M+m)g}',
      '\\text{poles}\\ s=\\pm\\sqrt{\\dfrac{(M+m)g}{Ml}}',
    ],
    figure: pendulumFigure,
    name: 'Inverted pendulum on a cart (angle)',
    p: ['cartM', 'pendM', 'pendL'],
    tex: 'P(s)=\\dfrac{1}{Mls^2-(M+m)g}',
    texNum: p => ratTeX(...pendulumTF(p)),
    tf: p => ({ num: pendulumTF(p)[0], den: pendulumTF(p)[1], L: 0 }),
    unstable: () => true,
    model:
      'A pendulum (a mass \\(m\\) at the distance \\(l\\) from its pivot) stands upright on a cart of mass \\(M\\) pushed by the force \\(u\\) [N]; the output \\(y\\) is its angle from upright [rad], positive against the direction of \\(u\\), linearized about upright (\\(g = 9.81\\) m/s²). It has a pole in the right half-plane: without control it falls over. The cart position is not controlled here.',
  },
  maglev: {
    tfTeX: [
      's^2Y(s)=\\dfrac{2g}{y_0}Y(s)+\\dfrac{2g}{i_0}U(s)\\quad(y=y_0-z,\\ u=i-i_0)',
      'P(s)=\\dfrac{Y(s)}{U(s)}=\\dfrac{2g/i_0}{s^2-2g/y_0}',
      '\\text{poles}\\ s=\\pm\\sqrt{\\dfrac{2g}{y_0}}',
    ],
    figure: maglevFigure,
    name: 'Magnetic levitation (ball height)',
    p: ['magY0', 'magI0'],
    tex: 'P(s)=\\dfrac{2g/i_0}{s^2-2g/y_0}',
    texNum: p => ratTeX(...maglevTF(p)),
    tf: p => ({ num: maglevTF(p)[0], den: maglevTF(p)[1], L: 0 }),
    unstable: () => true,
    model:
      'An electromagnet holds a steel ball of mass \\(m\\) at the gap \\(z\\) below it with the force \\(k\\,i^2/z^2\\); at the operating point the gap is \\(y_0\\) and the current \\(i_0\\). The input \\(u\\) is the change of the current [A] and the output \\(y\\) the height of the ball above the operating point [m], linearized (\\(m\\) and \\(k\\) drop out). A pole in the right half-plane: a closer ball is pulled harder.',
  },
  nmp: {
    tfTeX: [
      'P(s)=\\dfrac{K(1-\\tau s)}{(T_1s+1)(T_2s+1)}',
      '\\text{zero}\\ s=\\dfrac{1}{\\tau}>0,\\quad P(0)=K',
      '=\\dfrac{K_a}{T_1s+1}-\\dfrac{K_b}{T_2s+1},\\quad K_a=\\dfrac{K(T_1+\\tau)}{T_1-T_2},\\ K_b=\\dfrac{K(T_2+\\tau)}{T_1-T_2}',
    ],
    figure: nmpFigure,
    name: 'Non-minimum phase (inverse response)',
    p: ['K', 'nmpTau', 'nmpT1', 'nmpT2'],
    tex: 'P(s)=\\dfrac{K(1-\\tau s)}{(T_1s+1)(T_2s+1)}',
    texNum: p => ratTeX(...nmpTF(p)),
    tf: p => ({ num: nmpTF(p)[0], den: nmpTF(p)[1], L: 0 }),
    model:
      'The input acts on the output in two ways with opposite signs: a fast effect moves the output the wrong way first, and a slower, larger one then takes it to its final value \\(K\\), as the water level of a boiler drum swells before it falls. The zero \\(1/\\tau\\) is in the right half-plane, which limits how fast a feedback loop can be made.',
  },
};
