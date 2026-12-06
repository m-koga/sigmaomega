// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Pole-zero map: the construction rules of the root locus drawn on it ================= */
import { on } from './050-hooks.ts';
import { numStr } from './030-math.ts';
import type { LocusRules } from './210-root-locus-rules.ts';
import { COLORS } from './410-view.ts';
import { strokeLine } from './450-plot.ts';
import { pzDiamond } from './500-pole-zero-map.ts';
import type { PZFrame } from './500-pole-zero-map.ts';

// Construction rules of the root locus under the poles and zeros: the real-axis segments (a wide band), the
// asymptotes (dashed, from the centroid), the breakaway and break-in points (squares) and the imaginary-axis
// crossings (diamonds)
function drawLocusRules(f: PZFrame, r: LocusRules) {
  const { g, X, Y, xmin, xmax } = f,
    far = 4 * (f.pw + f.ph);
  g.save();
  g.lineCap = 'butt';
  g.strokeStyle = COLORS.locusAxis;
  g.lineWidth = 7;
  r.segments.forEach(([a, b]) => {
    const x1 = X(Math.max(a, xmin - 1)),
      x2 = X(Math.min(b, xmax + 1));
    if (x2 > x1) strokeLine(g, x1, Y(0), x2, Y(0));
  });
  g.strokeStyle = g.fillStyle = COLORS.locusRules;
  if (r.centroid !== null) {
    const cx = X(r.centroid),
      cy = Y(0);
    g.lineWidth = 1.3;
    g.setLineDash([7, 5]);
    r.asymAngles.forEach(a => {
      const t = (a * Math.PI) / 180;
      strokeLine(g, cx, cy, cx + far * Math.cos(t), cy - far * Math.sin(t));
    });
    g.setLineDash([]);
    g.beginPath();
    g.arc(cx, cy, 3.5, 0, 2 * Math.PI);
    g.fill();
  }
  g.lineWidth = 2;
  r.breakaway.forEach(b => {
    [1, -1].forEach(sg => {
      if (sg < 0 && b.s[1] === 0) return;
      g.strokeRect(X(b.s[0]) - 5, Y(sg * b.s[1]) - 5, 10, 10);
    });
  });
  r.crossings.forEach(c => {
    [1, -1].forEach(sg => {
      if (sg < 0 && c.w === 0) return;
      pzDiamond(g, X(0), Y(sg * c.w), 6.5);
      g.stroke();
    });
  });
  g.restore();
}
// Departure angles (arrows leaving the poles) and arrival angles (arrows into the zeros), with their values in
// degrees; a complex pole or zero and its conjugate (mirrored)
function drawRuleAngles(f: PZFrame, r: LocusRules) {
  const { g, X, Y, m, pw, ph } = f,
    len = 34;
  g.save();
  g.beginPath();
  g.rect(m.l, m.t, pw, ph);
  g.clip();
  g.strokeStyle = g.fillStyle = COLORS.locusRules;
  g.lineWidth = 1.6;
  g.font = '11px "JetBrains Mono", monospace';
  g.textAlign = 'center';
  const arrow = (x0: number, y0: number, x1: number, y1: number) => {
    strokeLine(g, x0, y0, x1, y1);
    const t = Math.atan2(y1 - y0, x1 - x0);
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x1 - 7 * Math.cos(t - 0.45), y1 - 7 * Math.sin(t - 0.45));
    g.lineTo(x1 - 7 * Math.cos(t + 0.45), y1 - 7 * Math.sin(t + 0.45));
    g.closePath();
    g.fill();
  };
  const draw = (list: LocusRules['departures'], out: boolean) =>
    list.forEach(({ at, angles }) =>
      [1, -1].forEach(sg => {
        if (sg < 0 && at[1] === 0) return;
        const px = X(at[0]),
          py = Y(sg * at[1]);
        angles.forEach(a0 => {
          const a = sg * a0,
            t = (a * Math.PI) / 180,
            ex = px + len * Math.cos(t),
            ey = py - len * Math.sin(t),
            sx = px + 8 * Math.cos(t),
            sy = py - 8 * Math.sin(t);
          if (out) arrow(sx, sy, ex, ey);
          else arrow(ex, ey, sx, sy);
          const lx = px + (len + 16) * Math.cos(t),
            ly = py - (len + 16) * Math.sin(t) + 4,
            label = `${numStr(a)}°`;
          g.lineWidth = 3;
          g.strokeStyle = COLORS.white;
          g.strokeText(label, lx, ly);
          g.fillText(label, lx, ly);
          g.lineWidth = 1.6;
          g.strokeStyle = COLORS.locusRules;
        });
      }),
    );
  draw(r.departures, true);
  draw(r.arrivals, false);
  g.restore();
}
on('pzUnder', drawLocusRules);
on('pzOver', drawRuleAngles);
