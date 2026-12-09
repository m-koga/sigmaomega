// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Feedforward and cascade card: the structure and its parameters, applied in the time response ================= */
import { on } from './050-hooks.ts';
import { T } from './020-i18n.ts';
import { numStr } from './030-math.ts';
import { svgDot } from './070-svg-parts.ts';
import { S } from './130-state.ts';
import { ffGainAuto, setStructApplied, setStructKind, setStructValue } from './370-structures.ts';
import type { StructKind } from './370-structures.ts';
import { $ } from './400-dom.ts';
import { cardShown } from './420-layout.ts';
import { diagramLink, setStructDiagram } from './530-block-diagram.ts';
import { update } from './620-update.ts';
import { openSideCard } from './790-layout.ts';
import { svgArrow, svgBox, svgDiagram, svgSum, svgText } from './660-block-svg.ts';

const FF_HINT: Record<StructKind, string> = {
  ref: 'Reference feedforward adds K_ff·r to the controller output, so that the plant gets the input it needs for the reference without waiting for an error. K_ff = 1/P(0) gives the steady state by itself; the feedback corrects what remains.',
  dist: 'Disturbance feedforward measures the step disturbance d (through a sensor lag T_m) and subtracts K_d·d from the controller output before it reaches the plant. With K_d = 1 it cancels the disturbance, except for the dead time and the sensor lag; the feedback corrects what remains.',
  cascade:
    'Cascade control: an actuator P1(s) = K1/(T1 s + 1) before the plant, the disturbance entering at its input. An inner loop with C1(s) = K_c(1 + 1/(T_i s)) (P control with T_i = 0) controls its output y1, and the controller C(s) gives the reference of the inner loop. The inner loop removes the disturbance before it reaches the plant.',
};
// the parameters of each structure: [key of S.ffc, label]
const FF_PARAMS: Record<StructKind, [Exclude<keyof State['ffc'], 'kind' | 'on'>, string][]> = {
  ref: [['kff', 'Feedforward gain K_ff']],
  dist: [
    ['kd', 'Feedforward gain K_d'],
    ['tm', 'Sensor lag T_m [s]'],
  ],
  cascade: [
    ['k1', 'Actuator gain K1'],
    ['t1', 'Actuator time constant T1 [s]'],
    ['kc', 'Inner gain K_c'],
    ['ti', 'Inner integral time T_i [s] (0: P)'],
  ],
};
/* ---- The block diagram of the structure (SVG) ---- */
// the parts of each diagram (in a viewBox 520 wide)
const FF_DIAGRAMS: Record<StructKind, () => string[]> = {
  ref: () => [
    svgText(14, 86, 'r'),
    svgArrow('22,90 83,90'),
    svgSum(90, 90, svgText(80, 82, '+') + svgText(98, 110, '−')),
    svgArrow('97,90 150,90'),
    svgBox(150, 90, 70, 'C(s)'),
    svgArrow('220,90 273,90'),
    svgSum(280, 90, svgText(270, 82, '+') + svgText(290, 78, '+')),
    svgArrow('287,90 340,90'),
    svgBox(340, 90, 70, 'P(s)'),
    svgArrow('410,90 500,90'),
    svgText(506, 94, 'y', 'start'),
    svgArrow('50,90 50,34 150,34'),
    svgBox(150, 34, 70, 'K<tspan font-size="10" dy="3">ff</tspan>'),
    svgArrow('220,34 280,34 280,83'),
    svgArrow('460,90 460,128 90,128 90,97'),
  ],
  // the feedforward block sits between the measuring point of d and the summing point of u, so that its path
  // has a single corner: d → K_d/(T_m s + 1) (right to left) → down into the summing point
  dist: () => [
    svgText(14, 96, 'r'),
    svgArrow('22,100 63,100'),
    svgSum(70, 100, svgText(60, 92, '+') + svgText(78, 120, '−')),
    svgArrow('77,100 115,100'),
    svgBox(115, 100, 64, 'C(s)'),
    svgArrow('179,100 213,100'),
    svgSum(220, 100, svgText(210, 92, '+') + svgText(230, 88, '−')),
    svgArrow('227,100 323,100'),
    svgSum(330, 100, svgText(320, 92, '+') + svgText(340, 88, '+')),
    svgArrow('337,100 370,100'),
    svgBox(370, 100, 64, 'P(s)'),
    svgArrow('434,100 500,100'),
    svgText(506, 104, 'y', 'start'),
    svgText(330, 14, 'd'),
    svgArrow('330,20 330,93'),
    svgDot(330, 45),
    svgArrow('330,45 305,45'),
    `<rect x="245" y="31" width="60" height="28" rx="3" fill="#fff" stroke="currentColor"/>`,
    svgText(275, 43, 'K<tspan font-size="9" dy="2">d</tspan>'),
    svgText(275, 55, '/(T<tspan font-size="9" dy="2">m</tspan><tspan dy="-2">s+1)</tspan>'),
    svgArrow('245,45 220,45 220,93'),
    svgArrow('460,100 460,132 70,132 70,107'),
  ],
  cascade: () => [
    svgText(10, 66, 'r'),
    svgArrow('18,70 45,70'),
    svgSum(52, 70, svgText(42, 62, '+') + svgText(60, 90, '−')),
    svgArrow('59,70 80,70'),
    svgBox(80, 70, 52, 'C(s)'),
    svgArrow('132,70 160,70'),
    svgSum(167, 70, svgText(157, 62, '+') + svgText(175, 90, '−')),
    svgArrow('174,70 196,70'),
    svgBox(196, 70, 54, 'C₁(s)'),
    svgArrow('250,70 276,70'),
    svgSum(283, 70, svgText(273, 62, '+') + svgText(293, 58, '+')),
    svgArrow('290,70 312,70'),
    svgBox(312, 70, 54, 'P₁(s)'),
    svgArrow('366,70 404,70'),
    svgText(380, 62, 'y₁'),
    svgBox(404, 70, 54, 'P(s)'),
    svgArrow('458,70 505,70'),
    svgText(510, 74, 'y', 'start'),
    svgText(283, 22, 'd'),
    svgArrow('283,28 283,63'),
    svgArrow('388,70 388,106 167,106 167,77'),
    svgArrow('482,70 482,134 52,134 52,77'),
    svgText(300, 102, T('inner loop')),
    svgText(300, 130, T('outer loop')),
  ],
};
// the parts that open a card: [x, y, w, h, card, name] in each drawing; those of the structure itself (K_ff,
// K_d/(T_m s + 1), C1(s) and P1(s)) open the card of the structure
const FF_CARD = 'Feedforward and cascade control';
const FF_LINKS: Record<StructKind, [number, number, number, number, string, string][]> = {
  ref: [
    [4, 72, 22, 26, 'ref', 'Reference r(t)'],
    [150, 76, 70, 28, 'ctrl', 'Controller C(s)'],
    [340, 76, 70, 28, 'plant', 'Plant P(s)'],
    [150, 20, 70, 28, 'ff', FF_CARD],
  ],
  dist: [
    [4, 82, 22, 26, 'ref', 'Reference r(t)'],
    [115, 86, 64, 28, 'ctrl', 'Controller C(s)'],
    [370, 86, 64, 28, 'plant', 'Plant P(s)'],
    [318, 0, 24, 22, 'dist', 'Disturbance d'],
    [245, 31, 60, 28, 'ff', FF_CARD],
  ],
  cascade: [
    [0, 52, 22, 26, 'ref', 'Reference r(t)'],
    [80, 56, 52, 28, 'ctrl', 'Controller C(s)'],
    [404, 56, 54, 28, 'plant', 'Plant P(s)'],
    [271, 8, 24, 22, 'dist', 'Disturbance d'],
    [196, 56, 54, 28, 'ff', FF_CARD],
    [312, 56, 54, 28, 'ff', FF_CARD],
  ],
};
/** The drawing of the structure, with the parts that open the cards of System setup (in the block diagram panel) */
function ffDiagram(kind: StructKind, id = 'ff'): string {
  const links = FF_LINKS[kind].map(l => diagramLink(...l)).join('');
  return svgDiagram(id, kind === 'cascade' ? 150 : 140, [...FF_DIAGRAMS[kind](), links]);
}
setStructDiagram(st => ffDiagram(st.ffc.kind, 'ffp'));
/* ---- Contents ---- */
let ffOn = '';
// The parameter inputs of the structure
function buildFFParams() {
  const kind = S.ffc.kind,
    box = $('ffParams');
  box.innerHTML = '';
  FF_PARAMS[kind].forEach(([k, label]) => {
    const id = `ff-${k}`,
      lab = document.createElement('label'),
      inp = document.createElement('input');
    lab.htmlFor = id;
    lab.textContent = T(label);
    inp.type = 'number';
    inp.id = id;
    inp.step = 'any';
    const v = S.ffc[k];
    inp.value = k === 'kff' && v === null ? '' : String(v);
    if (k === 'kff') inp.placeholder = `1/P(0) = ${numStr(ffGainAuto() ?? NaN)}`;
    inp.onchange = () => {
      const x = parseFloat(inp.value);
      setStructValue(k, x);
      ffChanged();
    };
    box.append(lab, inp);
  });
  if (kind === 'ref') {
    const b = document.createElement('button');
    b.className = 'chip';
    b.id = 'ffAuto';
    b.textContent = T('Use 1/P(0)');
    b.onclick = () => {
      setStructValue('kff', null);
      buildFFParams();
      ffChanged();
    };
    box.append(document.createElement('span'), b);
  }
}
/** The card: the check box Apply, the structure, the hint, the diagram and the parameters (the responses and their
 *  metrics are drawn in the time response when applied) */
function renderFF() {
  if (!cardShown('ff')) return;
  const kind = S.ffc.kind;
  $('ffKind').value = kind;
  $('ffApply').checked = S.ffc.on;
  if (ffOn !== `${kind}:${T('Structure')}`) {
    ffOn = `${kind}:${T('Structure')}`;
    $('ffHint').textContent = T(FF_HINT[kind]);
    $('ffDiag').innerHTML = ffDiagram(kind);
    buildFFParams();
  }
  // the disturbance of disturbance feedforward and of the cascade: that of System setup
  $('ffDist').hidden = kind === 'ref';
  $('ffDistState').textContent = S.dOn
    ? T('Disturbance d = {d} from t = {t} s (System setup › Disturbance d).', { d: numStr(S.d), t: numStr(S.td) })
    : T('No disturbance: turn it on in System setup › Disturbance d.');
}
/** After a change in the card: the time response follows when the structure is applied, else only the card */
function ffChanged() {
  if (S.ffc.on) update();
  else renderFF();
}
$('ffDistOpen').onclick = () => openSideCard('dist');
$('ffKind').onchange = () => {
  setStructKind($('ffKind').value);
  ffChanged();
};
// applied: both responses in the time response, and the table of their metrics under it
$('ffApply').onchange = () => {
  setStructApplied($('ffApply').checked);
  update();
};
on('cardShown', card => {
  if (card !== 'ff') return;
  ffOn = '';
  renderFF();
});
on('computed', () => {
  ffOn = ffOn && `${S.ffc.kind}:${T('Structure')}` === ffOn ? ffOn : '';
  renderFF();
});
