// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Figures of the physical models (SVG in the plant card) and the parts they are drawn with ================= */
/* ---- The figures (SVG, shown in the plant card): the input u in the colour of u(t), the output y
   in the colour of y(t); symbols only, so they need no translation ---- */
// An arrowhead at (x, y) pointing in the direction a [rad]
export const pfHead = (x: number, y: number, a: number, cls: string) => {
  const p = (r: number, t: number) => `${(x + r * Math.cos(a + t)).toFixed(1)},${(y + r * Math.sin(a + t)).toFixed(1)}`;
  return `<polygon class="${cls}" points="${x},${y} ${p(-9, -0.4)} ${p(-9, 0.4)}"/>`;
};
// A line from (x0, y0) to (x1, y1) with an arrowhead at its end
export const pfArrow = (x0: number, y0: number, x1: number, y1: number, cls = 'pf-line') =>
  `<line class="${cls}" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"/>` +
  pfHead(x1, y1, Math.atan2(y1 - y0, x1 - x0), cls === 'pf-line' ? 'pf-fill' : cls);
// A label in italics (sub: a subscript)
export const pfLab = (x: number, y: number, t: string, cls = '', sub = '') =>
  `<text class="pf-t ${cls}" x="${x}" y="${y}">${t}${sub ? `<tspan class="pf-sub" dy="4">${sub}</tspan>` : ''}</text>`;
// A zigzag (spring or resistor) along x from x0 to x1 at y, with n teeth of height h
export const pfZigzag = (x0: number, x1: number, y: number, n: number, h: number) => {
  const d = (x1 - x0) / (2 * n);
  let p = `M${x0},${y}`;
  for (let i = 0; i < 2 * n; i++) p += ` L${(x0 + d * (i + 0.5)).toFixed(1)},${y + (i % 2 ? h : -h)}`;
  return `<path class="pf-line" d="${p} L${x1},${y}"/>`;
};
// A coil (inductor) along x from x0 to x1 at y, with n loops
export const pfCoil = (x0: number, x1: number, y: number, n: number) => {
  const d = (x1 - x0) / n;
  let p = `M${x0},${y}`;
  for (let i = 0; i < n; i++) p += ` a${d / 2},${d / 2} 0 0 1 ${d},0`;
  return `<path class="pf-line" d="${p}"/>`;
};
// A voltage source at (x, y) of radius 13, with + above, and the label u
export const pfSource = (x: number, y: number) =>
  `<circle class="pf-line" cx="${x}" cy="${y}" r="13"/>${pfLab(x - 4, y - 2, '+', 'pf-sign')}${pfLab(x - 3, y + 9, '−', 'pf-sign')}${pfLab(x - 30, y + 5, 'u', 'pf-u')}`;
export const pfSvg = (w: number, h: number, body: string) =>
  `<svg class="plant-svg" viewBox="0 0 ${w} ${h}" role="img">${body}</svg>`;
// Mass–spring–damper: a wall, the spring k and the damper c in parallel, the mass m on the ground, the force u and the
// position y
export const msdFigure = pfSvg(
  300,
  135,
  `<line class="pf-line" x1="20" y1="22" x2="20" y2="102"/>` +
    [30, 46, 62, 78, 94].map(y => `<line class="pf-thin" x1="20" y1="${y}" x2="11" y2="${y + 8}"/>`).join('') +
    `<line class="pf-line" x1="20" y1="102" x2="290" y2="102"/>` +
    [40, 70, 100, 130, 160, 190, 220, 250, 280]
      .map(x => `<line class="pf-thin" x1="${x}" y1="102" x2="${x - 8}" y2="110"/>`)
      .join('') +
    `<line class="pf-line" x1="20" y1="45" x2="45" y2="45"/>${pfZigzag(45, 145, 45, 6, 7)}<line class="pf-line" x1="145" y1="45" x2="170" y2="45"/>` +
    `<line class="pf-line" x1="20" y1="78" x2="75" y2="78"/><path class="pf-line" d="M115,68 H75 V88 H115"/>` +
    `<line class="pf-line" x1="100" y1="71" x2="100" y2="85"/><line class="pf-line" x1="100" y1="78" x2="170" y2="78"/>` +
    `<rect class="pf-line pf-body" x="170" y="30" width="60" height="68"/>${pfLab(193, 69, 'm')}` +
    pfLab(91, 32, 'k') +
    pfLab(90, 64, 'c') +
    pfArrow(232, 55, 282, 55, 'pf-u') +
    pfLab(252, 47, 'u', 'pf-u') +
    `<line class="pf-y" x1="170" y1="114" x2="170" y2="130"/>` +
    pfArrow(170, 122, 215, 122, 'pf-y') +
    pfLab(221, 127, 'y', 'pf-y'),
);
// RLC circuit: the source u, R, L and C in series, the output y across C
export const rlcFigure = pfSvg(
  300,
  130,
  pfSource(40, 65) +
    `<path class="pf-line" d="M40,52 V25 H70"/>${pfZigzag(70, 120, 25, 4, 7)}<line class="pf-line" x1="120" y1="25" x2="150" y2="25"/>` +
    `${pfCoil(150, 200, 25, 4)}<path class="pf-line" d="M200,25 H245 V58"/>` +
    `<line class="pf-line" x1="230" y1="58" x2="260" y2="58"/><line class="pf-line" x1="230" y1="68" x2="260" y2="68"/>` +
    `<path class="pf-line" d="M245,68 V105 H40 V78"/>` +
    pfLab(90, 14, 'R') +
    pfLab(170, 14, 'L') +
    pfLab(214, 70, 'C') +
    pfLab(271, 54, '+', 'pf-y pf-sign') +
    pfLab(272, 88, '−', 'pf-y pf-sign') +
    pfLab(284, 72, 'y', 'pf-y') +
    `<line class="pf-y pf-dash" x1="245" y1="40" x2="278" y2="40"/><line class="pf-y pf-dash" x1="245" y1="92" x2="278" y2="92"/>`,
);
// DC motor: the armature circuit (the source u, Ra, La and the motor M with its back emf), the shaft with the inertia J
// and the friction b, and the output: the speed ω or the angle θ
export const motorFigure = (out: 'ω' | 'θ') =>
  pfSvg(
    320,
    130,
    pfSource(35, 65) +
      `<path class="pf-line" d="M35,52 V25 H55"/>${pfZigzag(55, 95, 25, 3, 6)}<line class="pf-line" x1="95" y1="25" x2="110" y2="25"/>` +
      `${pfCoil(110, 150, 25, 3)}<path class="pf-line" d="M150,25 H180 V47"/><path class="pf-line" d="M180,83 V105 H35 V78"/>` +
      `<circle class="pf-line pf-body" cx="180" cy="65" r="18"/>${pfLab(172, 70, 'M')}` +
      pfLab(68, 11, 'R', '', 'a') +
      pfLab(122, 11, 'L', '', 'a') +
      pfLab(186, 100, 'K', '', 'm') +
      pfArrow(158, 25, 172, 25) +
      pfLab(160, 40, 'i') +
      `<line class="pf-line" x1="198" y1="65" x2="246" y2="65"/><rect class="pf-line pf-body" x="246" y="30" width="14" height="70"/>` +
      `<line class="pf-line" x1="260" y1="65" x2="272" y2="65"/>` +
      pfLab(246, 22, 'J') +
      `<rect class="pf-thin" x="222" y="69" width="16" height="8"/><line class="pf-thin" x1="222" y1="77" x2="238" y2="69"/>` +
      pfLab(226, 94, 'b') +
      `<path class="pf-y" d="M279,48 A18,18 0 0 1 279,82"/>` +
      pfHead(276, 83, 2.4, 'pf-y') +
      pfLab(292, 70, out, 'pf-y') +
      pfLab(262, 124, `y = ${out}`, 'pf-y'),
  );
// Two water tanks: the inflow u into tank 1, its outflow through R1 falling into tank 2, and the outflow of tank 2
// through R2; y = h2
export const pfValve = (x: number, y: number) =>
  `<path class="pf-line pf-body" d="M${x - 7},${y - 6} L${x + 7},${y + 6} L${x + 7},${y - 6} L${x - 7},${y + 6} Z"/>`;
export const tanksFigure = pfSvg(
  300,
  140,
  `<rect class="pf-water" x="30" y="38" width="70" height="32"/><path class="pf-line" d="M30,18 V70 H100 V18"/>` +
    `<rect class="pf-water" x="140" y="100" width="90" height="30"/><path class="pf-line" d="M140,75 V130 H230 V75"/>` +
    pfArrow(65, 0, 65, 30, 'pf-u') +
    pfLab(72, 14, 'u', 'pf-u') +
    `<line class="pf-line" x1="100" y1="64" x2="168" y2="64"/>${pfValve(130, 64)}` +
    pfArrow(168, 64, 168, 92) +
    pfLab(124, 54, 'R', '', '1') +
    `<line class="pf-line" x1="230" y1="124" x2="284" y2="124"/>${pfValve(255, 124)}` +
    pfHead(293, 124, 0, 'pf-fill') +
    pfLab(249, 114, 'R', '', '2') +
    pfLab(54, 60, 'A', '', '1') +
    pfLab(178, 120, 'A', '', '2') +
    pfLab(4, 44, 'h', '', '1') +
    `<line class="pf-thin pf-dash" x1="18" y1="38" x2="30" y2="38"/>` +
    pfLab(238, 97, 'y = h', 'pf-y', '2') +
    `<line class="pf-y pf-dash" x1="230" y1="100" x2="238" y2="100"/>`,
);
// Inverted pendulum on a cart: the force u pushes the cart M; the pendulum (a mass m at the distance l from the pivot)
// leans by the angle y from upright, positive against the direction of u
export const pendulumFigure = pfSvg(
  300,
  150,
  `<line class="pf-line" x1="10" y1="132" x2="290" y2="132"/>` +
    [30, 60, 90, 120, 150, 180, 210, 240, 270]
      .map(x => `<line class="pf-thin" x1="${x}" y1="132" x2="${x - 8}" y2="140"/>`)
      .join('') +
    `<rect class="pf-line pf-body" x="110" y="96" width="80" height="26"/>${pfLab(144, 114, 'M')}` +
    `<circle class="pf-line" cx="128" cy="126" r="6"/><circle class="pf-line" cx="172" cy="126" r="6"/>` +
    // the pole leaning to the left (against u) by the angle y
    `<line class="pf-line" x1="150" y1="96" x2="112" y2="22"/><circle class="pf-line pf-body" cx="109" cy="16" r="8"/>` +
    pfLab(92, 12, 'm') +
    pfLab(118, 58, 'l') +
    `<line class="pf-thin pf-dash" x1="150" y1="96" x2="150" y2="14"/>` +
    `<path class="pf-y" d="M150,52 A44,44 0 0 0 130,57"/>` +
    pfHead(130, 57, 2.75, 'pf-y') +
    pfLab(152, 48, 'y', 'pf-y') +
    pfArrow(200, 109, 250, 109, 'pf-u') +
    pfLab(220, 101, 'u', 'pf-u'),
);
// Magnetic levitation: the electromagnet with the current u holds the steel ball at the gap y0 below it; y is the
// height of the ball above the operating point
export const maglevFigure = pfSvg(
  300,
  150,
  `<line class="pf-line" x1="60" y1="10" x2="240" y2="10"/>` +
    [70, 100, 130, 160, 190, 220].map(x => `<line class="pf-thin" x1="${x}" y1="10" x2="${x - 8}" y2="2"/>`).join('') +
    `<rect class="pf-line pf-body" x="120" y="10" width="60" height="30"/>` +
    [128, 140, 152, 164].map(x => `<line class="pf-thin" x1="${x}" y1="14" x2="${x + 8}" y2="36"/>`).join('') +
    `<path class="pf-line" d="M120,25 H70 V60"/>${pfArrow(70, 40, 70, 30, 'pf-u')}` +
    pfLab(52, 46, 'u', 'pf-u') +
    `<path class="pf-line" d="M180,25 H230 V60"/>` +
    `<circle class="pf-line pf-body" cx="150" cy="100" r="16"/>${pfLab(144, 105, 'm')}` +
    `<line class="pf-thin pf-dash" x1="100" y1="84" x2="200" y2="84"/>` +
    pfArrow(110, 62, 110, 42) +
    pfArrow(110, 62, 110, 84) +
    pfLab(86, 68, 'y', '', '0') +
    pfArrow(212, 100, 212, 72, 'pf-y') +
    `<line class="pf-y" x1="204" y1="100" x2="220" y2="100"/>` +
    pfLab(222, 86, 'y', 'pf-y') +
    pfArrow(150, 118, 150, 142) +
    pfLab(158, 140, 'mg'),
);
// Inverse response: the output y of a step input u first moves the other way, then settles in the direction of u
export const nmpFigure = pfSvg(
  300,
  130,
  `<line class="pf-thin" x1="30" y1="70" x2="290" y2="70"/>${pfHead(292, 70, 0, 'pf-fill')}` +
    `<line class="pf-thin" x1="30" y1="122" x2="30" y2="8"/>${pfHead(30, 6, -Math.PI / 2, 'pf-fill')}` +
    pfLab(278, 88, 't') +
    `<path class="pf-u" fill="none" stroke-width="1.8" d="M30,70 H60 V40 H286"/>` +
    pfLab(64, 34, 'u', 'pf-u') +
    `<path class="pf-y" fill="none" stroke-width="2" d="M60,70 C72,104 92,110 112,86 C134,58 170,30 286,24"/>` +
    pfLab(92, 122, 'y', 'pf-y') +
    `<line class="pf-thin pf-dash" x1="60" y1="24" x2="286" y2="24"/>`,
);
