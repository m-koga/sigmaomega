// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The explanatory figures of the user manual (docs/manual/fig/<name>.<lang>.svg): the feedback loop, the metrics of a
// step response, second-order responses, poles and their responses, margins on the Bode and Nyquist plots, the
// asymptotes of a first-order lag, Bode's gain-phase relation and the error to a ramp. They are computed here from
// their formulas and drawn as SVG with the labels of each language; scripts/manual.ts writes them, and
// tests/manual.test.ts checks that the files are up to date.

type Lang = 'ja' | 'en';
type Pt = [number, number];
const FONT = "'Noto Sans CJK JP', 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', 'Segoe UI', sans-serif";
const C = {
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
const PALETTE = ['#1f5fbf', '#d9822b', '#2e7d32', '#8e24aa', '#c62828', '#00897b'];
const f = (v: number) => +v.toFixed(2);

/* ---------------- A small SVG plotter ---------------- */

interface Axes {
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
const px = (a: Axes, v: number) =>
  a.x +
  (a.xlog
    ? (Math.log10(v) - Math.log10(a.xmin)) / (Math.log10(a.xmax) - Math.log10(a.xmin))
    : (v - a.xmin) / (a.xmax - a.xmin)) *
    a.w;
const py = (a: Axes, v: number) => a.y + a.h - ((v - a.ymin) / (a.ymax - a.ymin)) * a.h;
const P = (a: Axes, x: number, y: number): Pt => [px(a, x), py(a, y)];

class Svg {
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
const sub = (s: string) => `<tspan baseline-shift="sub" font-size="70%">${s}</tspan>`;
const it = (s: string) => `<tspan font-style="italic">${s}</tspan>`;
const logTicks = (a: number, b: number) => {
  const t: number[] = [];
  for (let e = Math.ceil(Math.log10(a) - 1e-9); e <= Math.floor(Math.log10(b) + 1e-9); e++) t.push(10 ** e);
  return t;
};
const tickLabel = (v: number) =>
  Math.abs(v) >= 1e4 || (v !== 0 && Math.abs(v) < 1e-2) ? v.toExponential(0) : String(+v.toPrecision(4));
/** the frame of a plot: grid, ticks with their labels, the names of the axes */
function frame(s: Svg, a: Axes, xt: number[], yt: number[], xlabel: string, ylabel: string) {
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
const range = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const logRange = (a: number, b: number, n: number) => range(Math.log10(a), Math.log10(b), n).map(v => 10 ** v);
function legend(s: Svg, [x, y]: Pt, items: { name: string; color: string; dash?: string }[]) {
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
function step2(z: number, wn: number, t: number) {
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
function loopAt(K: number, Ts: number[], w: number) {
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
function solve(g: (w: number) => number, a: number, b: number) {
  for (let i = 0; i < 200; i++) {
    const m = Math.sqrt(a * b);
    if (g(a) * g(m) <= 0) b = m;
    else a = m;
  }
  return Math.sqrt(a * b);
}

/* ---------------- The figures ---------------- */

const L10N = <T>(l: Lang, ja: T, en: T) => (l === 'ja' ? ja : en);

/** The feedback loop with its signals */
function figLoop(l: Lang) {
  const s = new Svg(660, 250);
  const box = (x: number, y: number, label: string) => {
    s.rect(x, y, 80, 46, '#f4f7fc', C.blue, 4);
    s.text([x + 40, y + 29], label, { anchor: 'middle', size: 16 });
  };
  const sum = (c: Pt) => {
    s.circle(c, 12, '#fff', C.ink, 1.4);
  };
  const y0 = 90;
  s.text([20, y0 - 10], it('r'), { size: 16 });
  s.arrow([20, y0], [98, y0]);
  sum([110, y0]);
  s.text([92, y0 - 14], '+', { size: 13 });
  s.text([114, y0 + 30], '−', { size: 15 });
  s.arrow([122, y0], [190, y0]);
  s.text([150, y0 - 10], it('e'), { size: 16 });
  box(190, y0 - 23, `${it('C')}(${it('s')})`);
  s.arrow([270, y0], [348, y0]);
  s.text([300, y0 - 10], it('u'), { size: 16 });
  sum([360, y0]);
  s.text([342, y0 - 14], '+', { size: 13 });
  s.text([366, y0 - 20], '+', { size: 13 });
  s.arrow([360, 20], [360, y0 - 12]);
  s.text([368, 32], it('d'), { size: 16 });
  s.arrow([372, y0], [420, y0]);
  box(420, y0 - 23, `${it('P')}(${it('s')})`);
  s.arrow([500, y0], [630, y0]);
  s.text([632, y0 + 5], it('y'), { size: 16 });
  // feedback through the measurement with noise
  s.line([560, y0], [560, 180]);
  s.circle([560, y0], 3, C.ink);
  s.arrow([560, 180], [372, 180]);
  sum([360, 180]);
  s.text([366, 170], '+', { size: 13 });
  s.text([372, 205], '+', { size: 13 });
  s.arrow([360, 240], [360, 192]);
  s.text([368, 236], it('n'), { size: 16 });
  s.line([348, 180], [110, 180]);
  s.arrow([110, 180], [110, y0 + 12]);
  const lab = (x: number, y: number, t: string) => s.text([x, y], t, { size: 11.5, color: '#555', anchor: 'middle' });
  lab(40, y0 + 22, L10N(l, '目標値', 'reference'));
  lab(156, y0 + 22, L10N(l, '偏差', 'error'));
  lab(230, y0 + 44, L10N(l, '制御器', 'controller'));
  lab(306, y0 + 22, L10N(l, '操作量', 'control input'));
  lab(400, 22, L10N(l, '外乱', 'disturbance'));
  lab(460, y0 + 44, L10N(l, '制御対象', 'plant'));
  lab(612, y0 + 22, L10N(l, '出力', 'output'));
  lab(410, 236, L10N(l, '測定ノイズ', 'noise'));
  lab(230, 172, L10N(l, '測定値をフィードバック', 'measured output fed back'));
  return s;
}

/** The metrics of a step response, on ζ = 0.4, ωn = 1 */
function figStepMetrics(l: Lang) {
  const z = 0.4,
    wn = 1,
    T = range(0, 16, 800),
    Y = T.map(t => step2(z, wn, t));
  const s = new Svg(660, 330),
    a: Axes = { x: 60, y: 20, w: 570, h: 250, xmin: 0, xmax: 16, ymin: 0, ymax: 1.4 };
  frame(s, a, range(0, 16, 9), [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4], L10N(l, '時間 t [s]', 'time t [s]'), 'y(t)');
  s.rect(a.x, py(a, 1.02), a.w, py(a, 0.98) - py(a, 1.02), C.band);
  s.line(P(a, 0, 1), P(a, 16, 1), C.gray, 1, '5 4');
  s.poly(
    T.map((t, i) => P(a, t, Y[i])),
    C.blue,
    2.2,
  );
  const cross = (v: number) => T[Y.findIndex(y => y >= v)];
  const t10 = cross(0.1),
    t90 = cross(0.9),
    tp = Math.PI / (wn * Math.sqrt(1 - z * z)),
    mp = step2(z, wn, tp);
  let ts = 0;
  for (let i = T.length - 1; i >= 0; i--)
    if (Math.abs(Y[i] - 1) > 0.02) {
      ts = T[i + 1];
      break;
    }
  // rise time
  s.line(P(a, t10, 0), P(a, t10, 0.1), C.orange, 1, '3 3');
  s.line(P(a, t90, 0), P(a, t90, 0.9), C.orange, 1, '3 3');
  s.arrow(P(a, t10, 0.05), P(a, t90, 0.05), C.orange, 1.4, true);
  s.text([px(a, t90) + 6, py(a, 0.05) + 4], L10N(l, '立ち上がり時間 t', 'rise time t') + sub('r'), {
    size: 11.5,
    color: C.orange,
  });
  // overshoot and peak time
  s.arrow(P(a, tp, 1), P(a, tp, mp), C.red, 1.4, true);
  s.text([px(a, tp) + 6, py(a, (1 + mp) / 2) + 4], L10N(l, 'オーバーシュート M', 'overshoot M') + sub('p'), {
    size: 11.5,
    color: C.red,
  });
  s.line(P(a, tp, 0), P(a, tp, 1), C.red, 1, '3 3');
  s.text([px(a, tp), py(a, mp) - 8], 't' + sub('p'), { size: 11.5, color: C.red, anchor: 'middle' });
  // settling time
  s.line(P(a, ts, 0), P(a, ts, 1.02), C.green, 1.2, '3 3');
  s.text([px(a, ts) + 4, py(a, 0.25)], L10N(l, '整定時間 t', 'settling time t') + sub('s'), {
    size: 11.5,
    color: C.green,
  });
  s.text([px(a, 13.2), py(a, 1.02) - 5], L10N(l, '最終値の ±2 %', '±2 % of the final value'), {
    size: 11,
    color: C.green,
    anchor: 'middle',
  });
  s.text([px(a, 15.8), py(a, 1) + 14], L10N(l, '最終値', 'final value'), { size: 11, color: '#555', anchor: 'end' });
  s.text(
    [a.x, 318],
    L10N(
      l,
      `ζ = 0.4、ω${sub('n')} = 1 rad/s の 2 次系（M${sub('p')} ≈ ${(100 * (mp - 1)).toFixed(1)} %、t${sub('p')} ≈ ${tp.toFixed(2)} s、t${sub('s')} ≈ ${ts.toFixed(1)} s）`,
      `Second-order system, ζ = 0.4, ω${sub('n')} = 1 rad/s (M${sub('p')} ≈ ${(100 * (mp - 1)).toFixed(1)} %, t${sub('p')} ≈ ${tp.toFixed(2)} s, t${sub('s')} ≈ ${ts.toFixed(1)} s)`,
    ),
    { size: 11.5, color: '#444' },
  );
  return s;
}

/** Step responses of ωn²/(s² + 2ζωn s + ωn²) for several ζ */
function figZeta(l: Lang) {
  const zs = [0.1, 0.3, 0.5, 0.7, 1, 2],
    T = range(0, 20, 600);
  const s = new Svg(660, 300),
    a: Axes = { x: 60, y: 15, w: 570, h: 240, xmin: 0, xmax: 20, ymin: 0, ymax: 1.8 };
  frame(s, a, range(0, 20, 11), [0, 0.4, 0.8, 1.2, 1.6], L10N(l, '時間 ω', 'time ω') + sub('n') + 't', 'y(t)');
  s.line(P(a, 0, 1), P(a, 20, 1), C.gray, 1, '5 4');
  zs.forEach((z, k) =>
    s.poly(
      T.map(t => P(a, t, step2(z, 1, t))),
      PALETTE[k],
      2,
    ),
  );
  legend(
    s,
    [a.x + a.w - 110, a.y + a.h - 122],
    zs.map((z, k) => ({ name: `ζ = ${z}`, color: PALETTE[k] })),
  );
  return s;
}

/** Where the poles are and the responses they give */
function figPoles(l: Lang) {
  const cases: { p: Pt; label: string }[] = [
    { p: [-2, 0], label: L10N(l, '速く減衰', 'fast decay') },
    { p: [-0.5, 0], label: L10N(l, 'ゆっくり減衰', 'slow decay') },
    { p: [0.3, 0], label: L10N(l, '発散', 'grows') },
    { p: [-0.4, 2], label: L10N(l, '減衰振動', 'decaying oscillation') },
    { p: [0, 2], label: L10N(l, '持続振動', 'sustained oscillation') },
    { p: [0.25, 1.3], label: L10N(l, '発散振動', 'growing oscillation') },
  ];
  const s = new Svg(660, 330),
    a: Axes = { x: 40, y: 20, w: 250, h: 270, xmin: -2.5, xmax: 1, ymin: -3, ymax: 3 };
  s.rect(px(a, 0), a.y, a.w - (px(a, 0) - a.x), a.h, 'rgba(198,40,40,.07)');
  s.rect(a.x, a.y, a.w, a.h, 'none', C.axis);
  s.line(P(a, -2.5, 0), P(a, 1, 0), C.axis, 1);
  s.line(P(a, 0, -3), P(a, 0, 3), C.axis, 1);
  s.text([a.x + a.w - 4, py(a, 0) - 6], 'Re', { size: 11, anchor: 'end', color: '#555' });
  s.text([px(a, 0) + 5, a.y + 14], 'Im', { size: 11, color: '#555' });
  s.text([px(a, 0.5), a.y + a.h - 8], L10N(l, '不安定', 'unstable'), { size: 11, color: C.red, anchor: 'middle' });
  s.text([px(a, -1.25), a.y + a.h - 8], L10N(l, '安定（左半平面）', 'stable (left half-plane)'), {
    size: 11,
    color: C.green,
    anchor: 'middle',
  });
  cases.forEach((c, k) => {
    const col = PALETTE[k];
    const mark = (q: Pt) => {
      const [x, y] = P(a, q[0], q[1]);
      s.line([x - 5, y - 5], [x + 5, y + 5], col, 2.2).line([x - 5, y + 5], [x + 5, y - 5], col, 2.2);
    };
    mark(c.p);
    if (c.p[1]) mark([c.p[0], -c.p[1]]);
    const [x, y] = P(a, c.p[0], c.p[1]);
    s.text([x + 7, y - 6], String(k + 1), { size: 12, bold: true, color: col });
    // its response (impulse response, normalized)
    const col2 = k % 2,
      row = Math.floor(k / 2),
      b: Axes = { x: 330 + col2 * 168, y: 20 + row * 100, w: 150, h: 70, xmin: 0, xmax: 10, ymin: -1.2, ymax: 1.2 };
    const T = range(0, 10, 300),
      Y = T.map(t => Math.exp(c.p[0] * t) * (c.p[1] ? Math.sin(c.p[1] * t) : 1));
    const m = Math.max(...Y.map(Math.abs));
    s.rect(b.x, b.y, b.w, b.h, '#fff', C.axis);
    s.line(P(b, 0, 0), P(b, 10, 0), C.grid, 1);
    s.poly(
      T.map((t, i) => P(b, t, Y[i] / m)),
      col,
      1.8,
    );
    s.text([b.x, b.y + b.h + 14], `${k + 1}. ${c.label}`, { size: 11.5, color: col, bold: true });
  });
  s.text(
    [40, 322],
    L10N(
      l,
      '× は極（複素数の極は共役の対）。右の図は各極によるインパルス応答の形（大きさは揃えてある）。',
      '× marks the poles (complex poles in conjugate pairs). Right: the shape of the impulse response of each (scaled).',
    ),
    { size: 11, color: '#444' },
  );
  return s;
}

const L1 = { K: 1, Ts: [1, 0.5] }; // L(s) = 1/(s(s + 1)(0.5s + 1))
function marginsOf(K: number, Ts: number[]) {
  const wgc = solve(w => loopAt(K, Ts, w).db, 1e-3, 1e3),
    wpc = solve(w => loopAt(K, Ts, w).ph + 180, 1e-3, 1e3);
  return { wgc, wpc, pm: 180 + loopAt(K, Ts, wgc).ph, gm: -loopAt(K, Ts, wpc).db };
}

/** Gain and phase margins on the Bode plot */
function figBodeMargins(l: Lang) {
  const W = logRange(0.05, 20, 400),
    R = W.map(w => loopAt(L1.K, L1.Ts, w)),
    m = marginsOf(L1.K, L1.Ts);
  const s = new Svg(660, 470),
    g: Axes = { x: 70, y: 15, w: 560, h: 190, xmin: 0.05, xmax: 20, ymin: -60, ymax: 40, xlog: true },
    p: Axes = { x: 70, y: 245, w: 560, h: 180, xmin: 0.05, xmax: 20, ymin: -270, ymax: -90, xlog: true };
  frame(s, g, [0.1, 1, 10], [-60, -40, -20, 0, 20, 40], '', L10N(l, 'ゲイン [dB]', 'gain [dB]'));
  frame(
    s,
    p,
    [0.1, 1, 10],
    [-270, -225, -180, -135, -90],
    L10N(l, '角周波数 ω [rad/s]', 'angular frequency ω [rad/s]'),
    L10N(l, '位相 [deg]', 'phase [deg]'),
  );
  s.line(P(g, 0.05, 0), P(g, 20, 0), C.gray, 1.2, '5 4');
  s.line(P(p, 0.05, -180), P(p, 20, -180), C.gray, 1.2, '5 4');
  s.clipTo(g).poly(
    W.map((w, i) => P(g, w, R[i].db)),
    C.blue,
    2.2,
  );
  s.unclip();
  s.poly(
    W.map((w, i) => P(p, w, R[i].ph)),
    C.blue,
    2.2,
  );
  // crossovers
  s.line(P(g, m.wgc, -60), P(g, m.wgc, 40), C.red, 1, '3 3').line(P(p, m.wgc, -270), P(p, m.wgc, -90), C.red, 1, '3 3');
  s.line(P(g, m.wpc, -60), P(g, m.wpc, 40), C.green, 1, '3 3').line(
    P(p, m.wpc, -270),
    P(p, m.wpc, -90),
    C.green,
    1,
    '3 3',
  );
  s.arrow(P(g, m.wpc, -m.gm), P(g, m.wpc, 0), C.green, 1.8, true);
  s.text(
    [px(g, m.wpc) + 8, py(g, -m.gm / 2) + 4],
    L10N(l, `ゲイン余裕 GM = ${m.gm.toFixed(1)} dB`, `gain margin GM = ${m.gm.toFixed(1)} dB`),
    { size: 12, color: C.green },
  );
  s.arrow(P(p, m.wgc, -180), P(p, m.wgc, -180 + m.pm), C.red, 1.8, true);
  s.text(
    [px(p, m.wgc) - 8, py(p, -180 + m.pm / 2) + 4],
    L10N(l, `位相余裕 PM = ${m.pm.toFixed(1)}°`, `phase margin PM = ${m.pm.toFixed(1)}°`),
    { size: 12, color: C.red, anchor: 'end' },
  );
  s.text([px(g, m.wgc) - 4, g.y + 14], `ω${sub('gc')} = ${m.wgc.toFixed(2)}`, {
    size: 11.5,
    color: C.red,
    anchor: 'end',
  });
  s.text([px(p, m.wpc) + 4, p.y + p.h - 8], `ω${sub('pc')} = ${m.wpc.toFixed(2)}`, { size: 11.5, color: C.green });
  s.text([70, 462], `L(s) = 1/(s(s + 1)(0.5s + 1))`, { size: 11.5, color: '#444' });
  return s;
}

/** Bode plot of 1/(Ts + 1) and its asymptotes */
function figFirstOrder(l: Lang) {
  const W = logRange(0.01, 100, 400);
  const s = new Svg(660, 450),
    g: Axes = { x: 70, y: 15, w: 560, h: 180, xmin: 0.01, xmax: 100, ymin: -40, ymax: 5, xlog: true },
    p: Axes = { x: 70, y: 235, w: 560, h: 170, xmin: 0.01, xmax: 100, ymin: -100, ymax: 5, xlog: true };
  frame(s, g, [0.01, 0.1, 1, 10, 100], [-40, -30, -20, -10, 0], '', L10N(l, 'ゲイン [dB]', 'gain [dB]'));
  frame(
    s,
    p,
    [0.01, 0.1, 1, 10, 100],
    [-90, -45, 0],
    L10N(l, 'ωT（角周波数 × 時定数）', 'ωT (angular frequency × time constant)'),
    L10N(l, '位相 [deg]', 'phase [deg]'),
  );
  s.poly(
    W.map(w => P(g, w, -10 * Math.log10(1 + w * w))),
    C.blue,
    2.2,
  );
  s.poly([P(g, 0.01, 0), P(g, 1, 0), P(g, 100, -40)], C.orange, 2, '6 4');
  s.poly(
    W.map(w => P(p, w, (-Math.atan(w) * 180) / Math.PI)),
    C.blue,
    2.2,
  );
  s.poly([P(p, 0.01, 0), P(p, 0.1, 0), P(p, 10, -90), P(p, 100, -90)], C.orange, 2, '6 4');
  s.circle(P(g, 1, -3.01), 4, C.red);
  s.text([px(g, 1) - 8, py(g, -3) + 20], L10N(l, '折れ点 ω = 1/T で −3 dB', '−3 dB at the break ω = 1/T'), {
    size: 12,
    color: C.red,
    anchor: 'end',
  });
  s.text([px(g, 10) + 6, py(g, -20) - 8], '−20 dB/dec', { size: 12, color: C.orange });
  s.circle(P(p, 1, -45), 4, C.red);
  s.text([px(p, 1) + 8, py(p, -45) - 6], L10N(l, '折れ点で −45°', '−45° at the break'), { size: 12, color: C.red });
  s.text([px(p, 0.1), py(p, 0) + 16], '0.1/T', { size: 11, color: C.orange, anchor: 'middle' });
  s.text([px(p, 10), py(p, -90) - 8], '10/T', { size: 11, color: C.orange, anchor: 'middle' });
  legend(
    s,
    [g.x + 8, g.y + g.h - 52],
    [
      { name: L10N(l, '実際の値', 'exact'), color: C.blue },
      { name: L10N(l, '折れ線近似', 'asymptote'), color: C.orange, dash: '6 4' },
    ],
  );
  s.text([70, 442], `G(s) = 1/(Ts + 1)`, { size: 11.5, color: '#444' });
  return s;
}

/** Gain margin, phase margin and Ms on the Nyquist plot */
function figNyquist(l: Lang) {
  const W = logRange(0.2, 50, 600),
    R = W.map(w => loopAt(L1.K, L1.Ts, w)),
    m = marginsOf(L1.K, L1.Ts);
  let ms = 0;
  for (const r of R) ms = Math.max(ms, 1 / Math.hypot(1 + r.re, r.im));
  const s = new Svg(660, 470),
    a: Axes = { x: 110, y: 15, w: 440, h: 400, xmin: -2.2, xmax: 0.8, ymin: -2.2, ymax: 0.53 };
  frame(s, a, [-2, -1.5, -1, -0.5, 0, 0.5], [-2, -1.5, -1, -0.5, 0, 0.5], 'Re L(jω)', 'Im L(jω)');
  s.line(P(a, -2.2, 0), P(a, 0.8, 0), C.axis, 1).line(P(a, 0, -2.2), P(a, 0, 0.53), C.axis, 1);
  // unit circle
  const circ = (cx: number, cy: number, r: number) =>
    range(0, 2 * Math.PI, 200).map(t => P(a, cx + r * Math.cos(t), cy + r * Math.sin(t)));
  s.clipTo(a).poly(circ(0, 0, 1), C.gray, 1, '4 4');
  s.poly(circ(-1, 0, 1 / ms), C.purple, 1.4, '6 4');
  s.poly(
    R.map(r => P(a, r.re, r.im)),
    C.blue,
    2.4,
  );
  s.unclip();
  s.line([px(a, -1) - 6, py(a, 0) - 6], [px(a, -1) + 6, py(a, 0) + 6], C.red, 2.4).line(
    [px(a, -1) - 6, py(a, 0) + 6],
    [px(a, -1) + 6, py(a, 0) - 6],
    C.red,
    2.4,
  );
  s.text([px(a, -1) - 8, py(a, 0) - 10], '−1', { size: 13, color: C.red, anchor: 'end' });
  // gain margin: the crossing at −1/GM
  const xg = -(10 ** (-m.gm / 20));
  s.circle(P(a, xg, 0), 4, C.green);
  s.arrow(P(a, xg, 0.12), P(a, 0, 0.12), C.green, 1.4, true);
  s.text([px(a, xg / 2), py(a, 0.12) - 8], `1/GM = ${(-xg).toFixed(3)}`, {
    size: 12,
    color: C.green,
    anchor: 'middle',
  });
  // phase margin: the angle at the unit circle
  const pg = loopAt(L1.K, L1.Ts, m.wgc),
    arc = range(Math.PI, Math.PI + (m.pm * Math.PI) / 180, 40).map(t => P(a, 0.55 * Math.cos(t), 0.55 * Math.sin(t)));
  s.poly(arc, C.red, 1.6);
  s.line(P(a, 0, 0), P(a, pg.re, pg.im), C.red, 1.2, '3 3');
  s.circle(P(a, pg.re, pg.im), 4, C.red);
  s.text([px(a, -0.36), py(a, -0.5)], `PM = ${m.pm.toFixed(1)}°`, { size: 12, color: C.red });
  s.line(P(a, -1, 0), P(a, -1 - 1 / ms / Math.SQRT2, -1 / ms / Math.SQRT2), C.purple, 1.2);
  s.text(
    [px(a, -1 - 1 / ms / Math.SQRT2) - 4, py(a, -1 / ms / Math.SQRT2) + 14],
    `1/M${sub('s')} = ${(1 / ms).toFixed(2)}`,
    {
      size: 12,
      color: C.purple,
      anchor: 'end',
    },
  );
  legend(
    s,
    [a.x + a.w - 262, a.y + a.h - 66],
    [
      { name: L10N(l, 'L(jω)（ω > 0）', 'L(jω) (ω > 0)'), color: C.blue },
      { name: L10N(l, '単位円', 'unit circle'), color: C.gray, dash: '4 4' },
      {
        name: L10N(l, '−1 を中心とする半径 1/Ms の円', 'circle of radius 1/Ms about −1'),
        color: C.purple,
        dash: '6 4',
      },
    ],
  );
  s.text([110, 462], `L(s) = 1/(s(s + 1)(0.5s + 1))`, { size: 11.5, color: '#444' });
  return s;
}

/** Bode's gain-phase relation: the phase of a minimum-phase system against 90° × the slope of its gain */
function figGainPhase(l: Lang) {
  // G(s) = (s + 1)/(s(10s + 1)(0.1s + 1)): slopes −1, −2, −1, −2 (× 20 dB/dec)
  const W = logRange(0.001, 1000, 500);
  const gain = (w: number) => 20 * Math.log10(Math.hypot(1, w) / (w * Math.hypot(1, 10 * w) * Math.hypot(1, 0.1 * w)));
  const phase = (w: number) => ((Math.atan(w) - Math.PI / 2 - Math.atan(10 * w) - Math.atan(0.1 * w)) * 180) / Math.PI;
  const slope = (w: number) => (gain(w * 1.001) - gain(w / 1.001)) / (2 * Math.log10(1.001)) / 20;
  const s = new Svg(660, 460),
    g: Axes = { x: 70, y: 15, w: 560, h: 180, xmin: 0.001, xmax: 1000, ymin: -120, ymax: 60, xlog: true },
    p: Axes = { x: 70, y: 235, w: 560, h: 170, xmin: 0.001, xmax: 1000, ymin: -200, ymax: -60, xlog: true };
  frame(s, g, logTicks(0.001, 1000), [-120, -80, -40, 0, 40], '', L10N(l, 'ゲイン [dB]', 'gain [dB]'));
  frame(
    s,
    p,
    logTicks(0.001, 1000),
    [-180, -135, -90],
    L10N(l, '角周波数 ω [rad/s]', 'angular frequency ω [rad/s]'),
    L10N(l, '位相 [deg]', 'phase [deg]'),
  );
  s.poly(
    W.map(w => P(g, w, gain(w))),
    C.blue,
    2.2,
  );
  for (const [w, t] of [
    [0.01, '−20 dB/dec'],
    [0.3, '−40'],
    [3, '−20'],
    [100, '−40'],
  ] as [number, string][])
    s.text([px(g, w) + 4, py(g, gain(w)) - 8], t, { size: 11.5, color: C.orange });
  s.poly(
    W.map(w => P(p, w, phase(w))),
    C.blue,
    2.2,
  );
  s.poly(
    W.map(w => P(p, w, 90 * slope(w))),
    C.red,
    1.6,
    '6 4',
  );
  legend(
    s,
    [p.x + p.w - 270, p.y + 8],
    [
      { name: L10N(l, '位相（最小位相系）', 'phase (minimum-phase)'), color: C.blue },
      { name: L10N(l, '90° × 傾き /（20 dB/dec）', '90° × slope / (20 dB/dec)'), color: C.red, dash: '6 4' },
    ],
  );
  s.text([70, 452], 'G(s) = (s + 1)/(s(10s + 1)(0.1s + 1))', { size: 11.5, color: '#444' });
  return s;
}

/** The error of a type-1 loop to a ramp: e(∞) = 1/Kv */
function figRamp(l: Lang) {
  // L(s) = 2/(s(s + 1)), Kv = 2; closed loop y'' + y' + 2y = 2r with r = t
  const h = 0.002,
    n = 5000,
    T: number[] = [],
    Y: number[] = [];
  let y = 0,
    v = 0;
  for (let i = 0; i <= n; i++) {
    const t = i * h;
    T.push(t);
    Y.push(y);
    const acc = (tt: number, yy: number, vv: number) => 2 * tt - vv - 2 * yy;
    const k1y = v,
      k1v = acc(t, y, v),
      k2y = v + (h / 2) * k1v,
      k2v = acc(t + h / 2, y + (h / 2) * k1y, v + (h / 2) * k1v),
      k3y = v + (h / 2) * k2v,
      k3v = acc(t + h / 2, y + (h / 2) * k2y, v + (h / 2) * k2v),
      k4y = v + h * k3v,
      k4v = acc(t + h, y + h * k3y, v + h * k3v);
    y += (h / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
    v += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
  }
  const s = new Svg(660, 330),
    a: Axes = { x: 60, y: 15, w: 570, h: 260, xmin: 0, xmax: 10, ymin: 0, ymax: 10 };
  frame(s, a, range(0, 10, 11), [0, 2, 4, 6, 8, 10], L10N(l, '時間 t [s]', 'time t [s]'), 'r, y');
  s.poly([P(a, 0, 0), P(a, 10, 10)], C.gray, 1.6, '6 4');
  s.poly(
    T.map((t, i) => P(a, t, Y[i])),
    C.blue,
    2.2,
  );
  s.arrow(P(a, 8, 8 - 0.5 + 0.02), P(a, 8, 8), C.red, 1.6, true);
  s.text(
    [px(a, 9.9), py(a, 3)],
    L10N(l, '定常偏差 e(∞) = 1/K', 'steady-state error e(∞) = 1/K') + sub('v') + ' = 0.5',
    { size: 12, color: C.red, anchor: 'end' },
  );
  legend(
    s,
    [a.x + 10, a.y + 10],
    [
      { name: L10N(l, '目標値 r = t', 'reference r = t'), color: C.gray, dash: '6 4' },
      { name: L10N(l, '出力 y', 'output y'), color: C.blue },
    ],
  );
  s.text(
    [60, 322],
    L10N(l, `L(s) = 2/(s(s + 1))（1 型、K${sub('v')} = 2）`, `L(s) = 2/(s(s + 1)) (type 1, K${sub('v')} = 2)`),
    { size: 11.5, color: '#444' },
  );
  return s;
}

/** The figures, by name (docs/manual/fig/<name>.<lang>.svg) */
export const MANUAL_FIGURES: Record<string, (l: Lang) => Svg> = {
  loop: figLoop,
  'step-metrics': figStepMetrics,
  zeta: figZeta,
  poles: figPoles,
  'bode-margins': figBodeMargins,
  'first-order': figFirstOrder,
  'nyquist-margins': figNyquist,
  'gain-phase': figGainPhase,
  ramp: figRamp,
};
export const figureSvg = (name: string, l: Lang) => MANUAL_FIGURES[name](l).toString();
