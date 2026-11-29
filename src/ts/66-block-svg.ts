// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Small block diagrams as SVG: blocks, summing points, arrows, and the block diagram exercises ================= */
import { T } from './02-i18n.ts';

export const svgBox = (x: number, y: number, w: number, label: string) =>
  `<rect x="${x}" y="${y - 14}" width="${w}" height="28" rx="3" fill="#fff" stroke="currentColor"/><text x="${x + w / 2}" y="${y + 4}" text-anchor="middle" font-style="italic">${label}</text>`;
export const svgSum = (x: number, y: number, signs = '') =>
  `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="currentColor"/>${signs}`;
export const svgArrow = (pts: string) =>
  `<polyline points="${pts}" fill="none" stroke="currentColor" marker-end="url(#ffArr)"/>`;
export const svgText = (x: number, y: number, t: string, a = 'middle', size = 11) =>
  `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${size}">${t}</text>`;
// a branch point
const svgDot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="currentColor"/>`;
/** A diagram of the given parts in a viewBox 520 wide, with its own arrowhead (arr-<id>, unique in the page) */
export function svgDiagram(id: string, height: number, parts: string[], size = 13): string {
  return (
    `<svg viewBox="0 0 520 ${height}" width="100%" role="img" aria-label="${T('Block diagram')}">` +
    `<defs><marker id="arr-${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">` +
    '<path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>' +
    `<g font-size="${size}" fill="currentColor">` +
    parts.join('').replaceAll('url(#ffArr)', `url(#arr-${id})`) +
    '</g></svg>'
  );
}
// the texts of the exercise diagrams, larger: they are read in a narrow card
const qt = (x: number, y: number, t: string, a = 'middle') => svgText(x, y, t, a, 16);
// a summing point with + from the left and − from below (feedback)
const sumFb = (x: number, y: number) => svgSum(x, y, qt(x - 10, y - 8, '+') + qt(x + 8, y + 20, '−'));
// a summing point with + from the left and + from above
const sumPP = (x: number, y: number) => svgSum(x, y, qt(x - 10, y - 8, '+') + qt(x + 10, y - 12, '+'));
// a block label with a subscript: G₁
const sub = (n: string) => `${n[0]}<tspan font-size="13" dy="4">${n.slice(1)}</tspan>`;
/** The block diagrams of the reduction exercise (BLOCK_TEMPLATES in 32-quiz.ts, in the same order) */
const BLOCK_SVG: [number, () => string[]][] = [
  // G1 G2 in series inside a loop with H1
  [
    140,
    () => [
      qt(14, 46, 'r'),
      svgArrow('22,50 83,50'),
      sumFb(90, 50),
      svgArrow('97,50 150,50'),
      svgBox(150, 50, 60, sub('G1')),
      svgArrow('210,50 260,50'),
      svgBox(260, 50, 60, sub('G2')),
      svgArrow('320,50 500,50'),
      qt(506, 54, 'y', 'start'),
      svgDot(440, 50),
      svgArrow('440,50 440,110 320,110'),
      svgBox(260, 110, 60, sub('H1')),
      svgArrow('260,110 90,110 90,57'),
    ],
  ],
  // G1 and G2 in parallel inside a loop with H1
  [
    150,
    () => [
      qt(14, 51, 'r'),
      svgArrow('22,55 83,55'),
      sumFb(90, 55),
      svgDot(130, 55),
      svgArrow('97,55 130,55 130,25 200,25'),
      svgArrow('130,55 130,85 200,85'),
      svgBox(200, 25, 60, sub('G1')),
      svgBox(200, 85, 60, sub('G2')),
      svgArrow('260,25 320,25 320,48'),
      svgArrow('260,85 320,85 320,62'),
      svgSum(320, 55, qt(310, 42, '+') + qt(310, 76, '+')),
      svgArrow('327,55 500,55'),
      qt(506, 59, 'y', 'start'),
      svgDot(440, 55),
      svgArrow('440,55 440,130 320,130'),
      svgBox(260, 130, 60, sub('H1')),
      svgArrow('260,130 90,130 90,62'),
    ],
  ],
  // a minor loop (G2 with H1) after G1, inside a unity loop
  [
    150,
    () => [
      qt(14, 46, 'r'),
      svgArrow('22,50 63,50'),
      sumFb(70, 50),
      svgArrow('77,50 110,50'),
      svgBox(110, 50, 60, sub('G1')),
      svgArrow('170,50 213,50'),
      sumFb(220, 50),
      svgArrow('227,50 270,50'),
      svgBox(270, 50, 60, sub('G2')),
      svgArrow('330,50 500,50'),
      qt(506, 54, 'y', 'start'),
      svgDot(380, 50),
      svgArrow('380,50 380,100 330,100'),
      svgBox(270, 100, 60, sub('H1')),
      svgArrow('270,100 220,100 220,57'),
      svgDot(460, 50),
      svgArrow('460,50 460,135 70,135 70,57'),
    ],
  ],
  // two loops in series: G1 with H1, then G2 with H2
  [
    140,
    () => [
      qt(14, 46, 'r'),
      svgArrow('22,50 53,50'),
      sumFb(60, 50),
      svgArrow('67,50 95,50'),
      svgBox(95, 50, 60, sub('G1')),
      svgArrow('155,50 263,50'),
      sumFb(270, 50),
      svgArrow('277,50 305,50'),
      svgBox(305, 50, 60, sub('G2')),
      svgArrow('365,50 500,50'),
      qt(506, 54, 'y', 'start'),
      svgDot(200, 50),
      svgArrow('200,50 200,105 155,105'),
      svgBox(95, 105, 60, sub('H1')),
      svgArrow('95,105 60,105 60,57'),
      svgDot(420, 50),
      svgArrow('420,50 420,105 365,105'),
      svgBox(305, 105, 60, sub('H2')),
      svgArrow('305,105 270,105 270,57'),
    ],
  ],
  // a loop G1 G2 with H1 and a feedforward G3 from r to the input of G2
  [
    150,
    () => [
      qt(14, 56, 'r'),
      svgArrow('22,60 83,60'),
      sumFb(90, 60),
      svgDot(45, 60),
      svgArrow('45,60 45,22 150,22'),
      svgBox(150, 22, 60, sub('G3')),
      svgArrow('210,22 240,22 240,53'),
      svgArrow('97,60 130,60'),
      svgBox(130, 60, 60, sub('G1')),
      svgArrow('190,60 233,60'),
      sumPP(240, 60),
      svgArrow('247,60 280,60'),
      svgBox(280, 60, 60, sub('G2')),
      svgArrow('340,60 500,60'),
      qt(506, 64, 'y', 'start'),
      svgDot(440, 60),
      svgArrow('440,60 440,125 340,125'),
      svgBox(280, 125, 60, sub('H1')),
      svgArrow('280,125 90,125 90,67'),
    ],
  ],
];
/** The block diagram of an arrangement of the reduction exercise */
export function blockQuizSVG(tpl: number): string {
  const [h, parts] = BLOCK_SVG[tpl] ?? BLOCK_SVG[0];
  return svgDiagram('bd', h, parts(), 19);
}
