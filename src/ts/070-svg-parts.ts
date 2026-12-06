// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Parts of the small SVG drawings: the drawing itself, arrowheads and branch points ================= */
// (the block diagrams of the cards in 660-block-svg.ts, the figures of the physical models in 080-physical-figures.ts)

/** A drawing of w × h user units (it scales with its box); attrs: its other attributes (class, width, aria-label) */
export const svgDoc = (w: number, h: number, attrs: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" ${attrs}>${body}</svg>`;
/** The points of a filled arrowhead with its tip at (x, y), pointing in the direction a [rad] (length 9) */
export function headPoints(x: number, y: number, a: number): string {
  const p = (r: number, t: number) => `${(x + r * Math.cos(a + t)).toFixed(1)},${(y + r * Math.sin(a + t)).toFixed(1)}`;
  return `${x},${y} ${p(-9, -0.4)} ${p(-9, 0.4)}`;
}
/** An arrowhead marker with the id arr-<name> (for marker-end="url(#arr-<name>)"), in the colour of the text */
export const arrowMarker = (name: string) =>
  `<defs><marker id="arr-${name}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">` +
  '<path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>';
/** A branch point of signal lines at (x, y) */
export const svgDot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="currentColor"/>`;
