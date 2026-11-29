// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Feedforward and cascade card: the structure, its parameters, and its response beside feedback alone ================= */
import { T } from './02-i18n.ts';
import { numStr } from './03-math.ts';
import { S, refValue } from './11-state.ts';
import { stepMetrics } from './16-simulation.ts';
import { STRUCT_KINDS, ffGainAuto, simulateStructure, structDistMetrics } from './37-structures.ts';
import type { StructKind, StructResponse } from './37-structures.ts';
import { $ } from './40-dom.ts';
import { COLORS, layout } from './41-view.ts';
import { fmtNum, plot } from './45-plot.ts';
import { AFTER_UPDATE } from './62-update.ts';
import { CARD_SHOWN } from './79-layout.ts';

const FF_HINT: Record<StructKind, string> = {
  ref: 'Reference feedforward adds K_ff·r to the controller output, so that the plant gets the input it needs for the reference without waiting for an error. K_ff = 1/P(0) gives the steady state by itself; the feedback corrects what remains.',
  dist: 'Disturbance feedforward measures the step disturbance d (through a sensor lag T_m) and subtracts K_d·d from the controller output before it reaches the plant. With K_d = 1 it cancels the disturbance, except for the dead time and the sensor lag; the feedback corrects what remains.',
  cascade:
    'Cascade control: an actuator P1(s) = K1/(T1 s + 1) before the plant, the disturbance entering at its input. An inner loop with C1(s) = K_c(1 + 1/(T_i s)) (P control with T_i = 0) controls its output y1, and the controller C(s) gives the reference of the inner loop. The inner loop removes the disturbance before it reaches the plant.',
};
// the parameters of each structure: [key of S.ffc, label]
const FF_PARAMS: Record<StructKind, [keyof State['ffc'], string][]> = {
  ref: [['kff', 'Feedforward gain K_ff']],
  dist: [
    ['kd', 'Feedforward gain K_d'],
    ['tm', 'Sensor lag T_m [s]'],
    ['d', 'Disturbance d'],
    ['td', 'Disturbance time t_d [s]'],
  ],
  cascade: [
    ['k1', 'Actuator gain K1'],
    ['t1', 'Actuator time constant T1 [s]'],
    ['kc', 'Inner gain K_c'],
    ['ti', 'Inner integral time T_i [s] (0: P)'],
    ['d', 'Disturbance d'],
    ['td', 'Disturbance time t_d [s]'],
  ],
};
/* ---- The block diagram of the structure (SVG) ---- */
const svgBox = (x: number, y: number, w: number, label: string) =>
  `<rect x="${x}" y="${y - 14}" width="${w}" height="28" rx="3" fill="#fff" stroke="currentColor"/><text x="${x + w / 2}" y="${y + 4}" text-anchor="middle" font-style="italic">${label}</text>`;
const svgSum = (x: number, y: number, signs = '') =>
  `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="currentColor"/>${signs}`;
const svgArrow = (pts: string) =>
  `<polyline points="${pts}" fill="none" stroke="currentColor" marker-end="url(#ffArr)"/>`;
const svgText = (x: number, y: number, t: string, a = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${a}" font-size="11">${t}</text>`;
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
  dist: () => [
    svgText(14, 96, 'r'),
    svgArrow('22,100 63,100'),
    svgSum(70, 100, svgText(60, 92, '+') + svgText(78, 120, '−')),
    svgArrow('77,100 115,100'),
    svgBox(115, 100, 64, 'C(s)'),
    svgArrow('179,100 233,100'),
    svgSum(240, 100, svgText(230, 92, '+') + svgText(250, 88, '−')),
    svgArrow('247,100 303,100'),
    svgSum(310, 100, svgText(300, 92, '+') + svgText(320, 88, '+')),
    svgArrow('317,100 360,100'),
    svgBox(360, 100, 64, 'P(s)'),
    svgArrow('424,100 500,100'),
    svgText(506, 104, 'y', 'start'),
    svgText(310, 14, 'd'),
    svgArrow('310,20 310,93'),
    svgArrow('310,40 290,40 290,52 176,52'),
    `<rect x="116" y="38" width="60" height="28" rx="3" fill="#fff" stroke="currentColor"/>`,
    svgText(146, 50, 'K<tspan font-size="9" dy="2">d</tspan>'),
    svgText(146, 62, '/(T<tspan font-size="9" dy="2">m</tspan><tspan dy="-2">s+1)</tspan>'),
    svgArrow('116,52 100,52 100,70 240,70 240,93'),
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
function ffDiagram(kind: StructKind): string {
  return (
    `<svg viewBox="0 0 520 ${kind === 'cascade' ? 150 : 140}" width="100%" role="img" aria-label="${T('Block diagram')}">` +
    '<defs><marker id="ffArr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">' +
    '<path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs><g font-size="13" fill="currentColor">' +
    FF_DIAGRAMS[kind]().join('') +
    '</g></svg>'
  );
}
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
      if (k === 'kff') S.ffc.kff = isFinite(x) ? x : null;
      else if (isFinite(x))
        (S.ffc[k] as number) = k === 't1' ? Math.max(1e-3, x) : ['tm', 'ti', 'td'].includes(k) ? Math.max(0, x) : x;
      renderFF();
    };
    box.append(lab, inp);
  });
  if (kind === 'ref') {
    const b = document.createElement('button');
    b.className = 'chip';
    b.id = 'ffAuto';
    b.textContent = T('Use 1/P(0)');
    b.onclick = () => {
      S.ffc.kff = null;
      buildFFParams();
      renderFF();
    };
    box.append(document.createElement('span'), b);
  }
}
// a metric of both responses with the better one marked
const pair = (a: number | null | undefined, b: number | null | undefined, d: number, u = '') =>
  [a, b].map(v => (v === null || v === undefined || !isFinite(v) ? '—' : fmtNum(v, d, u)));
/** The card: the hint, the diagram, the two responses (y and u) and a table of their metrics */
export function renderFF() {
  if (layout.scard !== 'ff') return;
  const kind = S.ffc.kind;
  $('ffKind').value = kind;
  if (ffOn !== `${kind}:${T('Structure')}`) {
    ffOn = `${kind}:${T('Structure')}`;
    $('ffHint').textContent = T(FF_HINT[kind]);
    $('ffDiag').innerHTML = ffDiagram(kind);
    buildFFParams();
  }
  const base = simulateStructure(false),
    withS = simulateStructure(true),
    name = T(kind === 'cascade' ? 'Cascade control' : 'With feedforward'),
    series = (k: 'Y' | 'U') => [
      { x: base.T, y: base[k], color: COLORS.plant, width: 1.8, dash: [6, 4], name: T('Feedback alone') },
      { x: withS.T, y: withS[k], color: COLORS.output, width: 2.2, name },
    ];
  plot($('cvFF'), {
    series: [
      { x: base.T, y: base.T.map(t => refValue(t)), color: COLORS.reference, width: 1.2, dash: [3, 3] },
      ...series('Y'),
    ],
    xmin: 0,
    xmax: S.Tsim,
    xlabel: T('Time t [s]'),
    ylabel: 'y',
  });
  plot($('cvFF2'), { series: series('U'), xmin: 0, xmax: S.Tsim, xlabel: T('Time t [s]'), ylabel: 'u' });
  $('ffOut').innerHTML = ffTable(kind, base, withS, name);
}
function ffTable(kind: StructKind, a: StructResponse, b: StructResponse, name: string): string {
  const rows: [string, string[]][] = [];
  if (a.diverged || b.diverged) return `<p class="note">${T('A response diverged.')}</p>`;
  if (kind === 'ref') {
    const m = (s: StructResponse) =>
      S.refType === 'step'
        ? stepMetrics({ T: s.T, R: s.T.map(() => S.R), Y: s.Y, U: s.U, iae: s.iae, diverged: false, substeps: 1 })
        : null;
    const ma = m(a),
      mb = m(b);
    rows.push([T('Overshoot [%]'), pair(ma?.os, mb?.os, 1)]);
    rows.push([T('Settling time (2 %) [s]'), pair(ma?.ts, mb?.ts, 3)]);
    rows.push([T('Rise time (10–90 %) [s]'), pair(ma?.rise, mb?.rise, 3)]);
  } else {
    const da = structDistMetrics(a, simulateStructure(false, S, true), S.ffc.td, S.R),
      db = structDistMetrics(b, simulateStructure(true, S, true), S.ffc.td, S.R);
    rows.push([T('Largest deviation by the disturbance'), pair(da?.dev, db?.dev, 4)]);
    rows.push([T('Recovery time [s]'), pair(da?.rec, db?.rec, 3)]);
  }
  rows.push(['IAE ∫|r − y| dt', pair(a.iae, b.iae, 4)]);
  return (
    `<table class="ft-table"><thead><tr><th></th><th>${T('Feedback alone')}</th><th>${name}</th></tr></thead><tbody>` +
    rows.map(([l, v]) => `<tr><td>${l}</td><td>${v[0]}</td><td>${v[1]}</td></tr>`).join('') +
    '</tbody></table>' +
    (kind !== 'ref' && S.ffc.td >= S.Tsim
      ? `<p class="note">${T('The disturbance time is after the simulation time.')}</p>`
      : '')
  );
}
$('ffKind').onchange = () => {
  const k = $('ffKind').value as StructKind;
  S.ffc.kind = (STRUCT_KINDS as readonly string[]).includes(k) ? k : 'ref';
  renderFF();
};
CARD_SHOWN.ff = () => {
  ffOn = '';
  renderFF();
};
AFTER_UPDATE.push(() => {
  ffOn = ffOn && `${S.ffc.kind}:${T('Structure')}` === ffOn ? ffOn : '';
  renderFF();
});
