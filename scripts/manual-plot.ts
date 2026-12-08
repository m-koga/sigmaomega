// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// A small SVG plotter for the explanatory figures of the user manual (scripts/manual-figures.ts): axes, frames,
// legends, and the responses the figures compute from their formulas.

import type { TextLang } from './manual-text.ts';
export type Lang = TextLang;
export type Pt = [number, number];
export const FONT = "'Noto Sans CJK JP', 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', 'Segoe UI', sans-serif";
export const C = {
  ink: '#1b1d22',
  grid: '#e6e4de',
  axis: '#9a968c',
  blue: '#1f5fbf',
  red: '#c62828',
  green: '#2e7d32',
  orange: '#ef6c00',
  purple: '#7b4fa3',
  gray: '#888',
  band: 'rgba(46,125,50,.12)',
};
export const PALETTE = ['#1f5fbf', '#d9822b', '#2e7d32', '#8e24aa', '#c62828', '#00897b'];
export const f = (v: number) => +v.toFixed(2);

/* ---------------- A small SVG plotter ---------------- */

export interface Axes {
  x: number;
  y: number;
  w: number;
  h: number;
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
  xlog?: boolean;
}
export const px = (a: Axes, v: number) =>
  a.x +
  (a.xlog
    ? (Math.log10(v) - Math.log10(a.xmin)) / (Math.log10(a.xmax) - Math.log10(a.xmin))
    : (v - a.xmin) / (a.xmax - a.xmin)) *
    a.w;
export const py = (a: Axes, v: number) => a.y + a.h - ((v - a.ymin) / (a.ymax - a.ymin)) * a.h;
export const P = (a: Axes, x: number, y: number): Pt => [px(a, x), py(a, y)];

export class Svg {
  parts: string[] = [];
  w: number;
  h: number;
  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
  }
  clips = 0;
  /** start drawing clipped to the plot area of a */
  clipTo(a: Axes) {
    const id = `c${++this.clips}`;
    return this.add(
      `<clipPath id="${id}"><rect x="${f(a.x)}" y="${f(a.y)}" width="${f(a.w)}" height="${f(a.h)}"/></clipPath><g clip-path="url(#${id})">`,
    );
  }
  unclip() {
    return this.add('</g>');
  }
  add(s: string) {
    this.parts.push(s);
    return this;
  }
  line([x1, y1]: Pt, [x2, y2]: Pt, color = C.ink, width = 1.2, dash?: string) {
    return this.add(
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`,
    );
  }
  poly(pts: Pt[], color = C.blue, width = 2, dash?: string) {
    const d = pts
      .filter(p => isFinite(p[0]) && isFinite(p[1]))
      .map((p, i) => `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`)
      .join('');
    return this.add(
      `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`,
    );
  }
  rect(x: number, y: number, w: number, h: number, fill: string, stroke = 'none', rx = 0) {
    return this.add(
      `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" stroke="${stroke}" rx="${rx}"/>`,
    );
  }
  circle([x, y]: Pt, r: number, fill: string, stroke = 'none', width = 1.2) {
    return this.add(
      `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`,
    );
  }
  text(
    [x, y]: Pt,
    s: string,
    o: { size?: number; color?: string; anchor?: string; italic?: boolean; bold?: boolean } = {},
  ) {
    return this.add(
      `<text x="${f(x)}" y="${f(y)}" font-size="${o.size ?? 13}" fill="${o.color ?? C.ink}" text-anchor="${o.anchor ?? 'start'}"${o.italic ? ' font-style="italic"' : ''}${o.bold ? ' font-weight="bold"' : ''}>${s}</text>`,
    );
  }
  /** an arrow from a to b (head at b; both heads with both) */
  arrow(a: Pt, b: Pt, color = C.ink, width = 1.4, both = false) {
    const head = (p: Pt, q: Pt) => {
      const ang = Math.atan2(q[1] - p[1], q[0] - p[0]),
        l = 8;
      const p1: Pt = [q[0] - l * Math.cos(ang - 0.4), q[1] - l * Math.sin(ang - 0.4)],
        p2: Pt = [q[0] - l * Math.cos(ang + 0.4), q[1] - l * Math.sin(ang + 0.4)];
      this.add(`<path d="M${f(q[0])} ${f(q[1])}L${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}Z" fill="${color}"/>`);
    };
    this.line(a, b, color, width);
    head(a, b);
    if (both) head(b, a);
    return this;
  }
  toString() {
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${this.h}" width="${this.w}" height="${this.h}" font-family="${FONT}">\n` +
      `<rect width="${this.w}" height="${this.h}" fill="#fff"/>\n` +
      this.parts.join('\n') +
      '\n</svg>\n'
    );
  }
}
export const sub = (s: string) => `<tspan baseline-shift="sub" font-size="70%">${s}</tspan>`;
export const it = (s: string) => `<tspan font-style="italic">${s}</tspan>`;
export const logTicks = (a: number, b: number) => {
  const t: number[] = [];
  for (let e = Math.ceil(Math.log10(a) - 1e-9); e <= Math.floor(Math.log10(b) + 1e-9); e++) t.push(10 ** e);
  return t;
};
export const tickLabel = (v: number) =>
  Math.abs(v) >= 1e4 || (v !== 0 && Math.abs(v) < 1e-2) ? v.toExponential(0) : String(+v.toPrecision(4));
/** the frame of a plot: grid, ticks with their labels, the names of the axes */
export function frame(s: Svg, a: Axes, xt: number[], yt: number[], xlabel: string, ylabel: string) {
  s.rect(a.x, a.y, a.w, a.h, '#fff', C.axis);
  for (const v of xt) {
    s.line(P(a, v, a.ymin), P(a, v, a.ymax), C.grid, 1);
    s.text([px(a, v), a.y + a.h + 15], tickLabel(v), { size: 11, anchor: 'middle', color: '#555' });
  }
  for (const v of yt) {
    s.line(P(a, a.xmin, v), P(a, a.xmax, v), C.grid, 1);
    s.text([a.x - 6, py(a, v) + 4], tickLabel(v), { size: 11, anchor: 'end', color: '#555' });
  }
  s.rect(a.x, a.y, a.w, a.h, 'none', C.axis);
  if (xlabel) s.text([a.x + a.w / 2, a.y + a.h + 32], xlabel, { anchor: 'middle', size: 12 });
  if (ylabel)
    s.add(
      `<text x="${f(a.x - 40)}" y="${f(a.y + a.h / 2)}" font-size="12" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${f(a.x - 40)} ${f(a.y + a.h / 2)})">${ylabel}</text>`,
    );
}
export const range = (a: number, b: number, n: number) =>
  Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
export const logRange = (a: number, b: number, n: number) => range(Math.log10(a), Math.log10(b), n).map(v => 10 ** v);
export function legend(s: Svg, [x, y]: Pt, items: { name: string; color: string; dash?: string }[]) {
  const w = Math.max(...items.map(i => i.name.length)) * 9 + 50;
  s.rect(x, y, w, items.length * 18 + 8, 'rgba(255,255,255,.92)', '#ccc', 3);
  items.forEach((i, k) => {
    const yy = y + 15 + k * 18;
    s.line([x + 8, yy - 4], [x + 32, yy - 4], i.color, 2.2, i.dash);
    s.text([x + 38, yy], i.name, { size: 11.5 });
  });
}

/* ---------------- Responses ---------------- */

/** unit step response of ωn²/(s² + 2ζωn s + ωn²) */
export function step2(z: number, wn: number, t: number) {
  if (z < 1) {
    const wd = wn * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * wn * t) * (Math.cos(wd * t) + ((z * wn) / wd) * Math.sin(wd * t));
  }
  if (z === 1) return 1 - Math.exp(-wn * t) * (1 + wn * t);
  const r = Math.sqrt(z * z - 1),
    p1 = -wn * (z - r),
    p2 = -wn * (z + r);
  return 1 + (p2 * Math.exp(p1 * t) - p1 * Math.exp(p2 * t)) / (p1 - p2);
}
/** L(jω) of K/(s Π(Ti s + 1)): gain [dB] and phase [deg] */
export function loopAt(K: number, Ts: number[], w: number) {
  let mag = K / w,
    ph = -90;
  for (const T of Ts) {
    mag /= Math.hypot(1, w * T);
    ph -= (Math.atan(w * T) * 180) / Math.PI;
  }
  return {
    db: 20 * Math.log10(mag),
    ph,
    re: mag * Math.cos((ph * Math.PI) / 180),
    im: mag * Math.sin((ph * Math.PI) / 180),
  };
}
/** the ω where g(ω) = 0 between a and b (bisection in log ω) */
export function solve(g: (w: number) => number, a: number, b: number) {
  for (let i = 0; i < 200; i++) {
    const m = Math.sqrt(a * b);
    if (g(a) * g(m) <= 0) b = m;
    else a = m;
  }
  return Math.sqrt(a * b);
}
