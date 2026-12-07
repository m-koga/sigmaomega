// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The screenshots of the user manual (docs/manual/img): taken in Chrome and marked with numbers (scripts/manual.ts);
// the list of them is in manual-shots-*.ts
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { inPool, JOBS, launchBrowser, settled } from './browser.ts';
import { MANUAL_DIR, MANUAL_LANGS, ROOT } from './manual-paths.ts';
import { SHOTS_SCREEN } from './manual-shots-screen.ts';
import { SHOTS_EXAMPLES } from './manual-shots-examples.ts';
import { SHOTS_CHAPTER10 } from './manual-shots-chapter10.ts';

// Python (with Pillow) run without blocking the other pages: argv as for python3
const python3 = (args: string[]) => promisify(execFile)('python3', args);

/** A screenshot of the manual: the settings changed in the page (code run in it, with the names of the page's
 *  script), and the element captured (none: the whole window) */
export interface ManualShot {
  name: string;
  code: string;
  target?: string;
  /** parts of the page captured together (the smallest box around them, with pad or 12 px at the sides, 5 px
   *  above and 8 px below): the plots of an exercise card without the rest of the card */
  targets?: string[];
  width?: number;
  height?: number;
  /** a margin around the target [px], to capture it with what lies around it (a menu opened over the page) */
  pad?: number;
  /** an element the pointer rests on before the picture is taken (to show the buttons that appear on hovering) */
  hover?: string;
  /** numbered marks ①②… drawn on the picture, in their order (the manual explains them under the figure) */
  marks?: Mark[];
}
/** A numbered mark: the element it points to (a Playwright selector, the first visible match); a point in it as
 *  fractions of its width and height (an arrow to that point), or none (a frame around the element and an arrow to the
 *  middle of its side); the side of the point or frame where the number goes (default left); the length of the arrow
 *  (in pixels of the page, default 34); or a point of a plot in its own units (data) */
export interface Mark {
  sel: string;
  at?: [number, number];
  /** a point of a plot in the units of its axes (x, y), for a canvas drawn by plot() (450-plot.ts): an arrow to it */
  data?: [number, number];
  side?: 'left' | 'right' | 'top' | 'bottom';
  len?: number;
}
// Draws the marks on a screenshot (Python with Pillow): argv = picture in, picture out, marks as JSON in its pixels
const DRAW_MARKS = `import sys, json
from PIL import Image, ImageDraw, ImageFont
im = Image.open(sys.argv[1]).convert('RGB')
marks = json.loads(sys.argv[3])
d = ImageDraw.Draw(im)
W, H = im.size
r = max(22, round(W / 64))
red = (211, 47, 47)
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', round(r * 1.25))
except OSError:
    font = ImageFont.load_default(size=round(r * 1.25))
# frames first, so that no arrow or number is hidden under one
for m in marks:
    if m['box']:
        x, y, w, h = m['x'], m['y'], m['w'], m['h']
        d.rounded_rectangle([x - 4, y - 4, x + w + 4, y + h + 4], radius=8, outline=red, width=max(4, r // 5))
for m in marks:
    ax, ay = m['ax'], m['ay']
    dx, dy = {'left': (-1, 0), 'right': (1, 0), 'top': (0, -1), 'bottom': (0, 1)}[m['side']]
    cx = min(max(ax + dx * m['len'], r + 4), W - r - 4)
    cy = min(max(ay + dy * m['len'], r + 4), H - r - 4)
    vx, vy = ax - cx, ay - cy
    n = (vx * vx + vy * vy) ** 0.5
    if n > r + 6:
        ux, uy = vx / n, vy / n
        hl = r * 0.8
        bx, by = ax - ux * hl, ay - uy * hl
        d.line([cx + ux * r, cy + uy * r, bx, by], fill=red, width=max(5, r // 4))
        px, py = -uy, ux
        d.polygon([(ax, ay), (bx + px * hl * 0.55, by + py * hl * 0.55), (bx - px * hl * 0.55, by - py * hl * 0.55)], fill=red)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=red, outline=(255, 255, 255), width=max(3, r // 7))
    d.text((cx, cy), str(m['n']), fill=(255, 255, 255), font=font, anchor='mm')
im.save(sys.argv[2])`;
/** The places of the marks in the screenshot of the element at box (scale: pixels of the picture per pixel of the page) */
// A point of a plot (in the units of its axes) as fractions of the width and height of its canvas
function plotPoint(page: import('@playwright/test').Page, sel: string, [x, y]: [number, number]) {
  return page
    .locator(sel)
    .first()
    .evaluate(
      (cv: any, [x, y]) => {
        const t = cv._tf,
          r = cv.getBoundingClientRect();
        if (!t) throw new Error('no plot transform');
        const fx = t.lx
          ? (Math.log10(x) - Math.log10(t.xmin)) / (Math.log10(t.xmax) - Math.log10(t.xmin))
          : (x - t.xmin) / (t.xmax - t.xmin);
        return [(t.m.l + fx * t.pw) / r.width, (t.m.t + (1 - (y - t.ymin) / (t.ymax - t.ymin)) * t.ph) / r.height] as [
          number,
          number,
        ];
      },
      [x, y],
    );
}
async function markPlaces(
  page: import('@playwright/test').Page,
  s: ManualShot,
  box: { x: number; y: number },
  scale: number,
) {
  const out = [];
  for (const [i, m] of (s.marks ?? []).entries()) {
    const b = await page.locator(m.sel).first().boundingBox();
    if (!b) throw new Error(`${s.name}: mark ${i + 1} (${m.sel}) not found`);
    const x = (b.x - box.x) * scale,
      y = (b.y - box.y) * scale,
      w = b.width * scale,
      h = b.height * scale,
      side = m.side ?? 'left';
    const edge = { left: [0, 0.5], right: [1, 0.5], top: [0.5, 0], bottom: [0.5, 1] }[side];
    const at = m.data ? await plotPoint(page, m.sel, m.data) : m.at;
    const [fx, fy] = at ?? edge;
    out.push({ n: i + 1, x, y, w, h, box: !at, side, ax: x + w * fx, ay: y + h * fy, len: (m.len ?? 34) * scale });
  }
  return out;
}
// exercise 1 of the manual: the third-order plant with PID control and the specifications shown
/** Takes the picture of a shot into png (the target, the parts or the whole window); returns the top left corner of
 *  what was captured in the page, to place the marks */
async function capture(page: import('@playwright/test').Page, s: ManualShot, png: string) {
  let box = { x: 0, y: 0 };
  if (s.hover) await page.hover(s.hover);
  if (s.target && s.pad) {
    const b = (await page.locator(s.target).first().boundingBox())!,
      vp = page.viewportSize()!;
    const x = Math.max(0, b.x - s.pad),
      y = Math.max(0, b.y - s.pad);
    box = { x, y };
    await page.screenshot({
      path: png,
      animations: 'disabled',
      clip: {
        x,
        y,
        width: Math.min(vp.width - x, b.width + 2 * s.pad),
        height: Math.min(vp.height - y, b.height + 2 * s.pad),
      },
    });
  } else if (s.targets) {
    await page.locator(s.targets[0]).first().scrollIntoViewIfNeeded();
    const bs = await Promise.all(s.targets.map(async t => (await page.locator(t).first().boundingBox())!)),
      pad = s.pad ?? 12,
      vp = page.viewportSize()!,
      x = Math.max(0, Math.min(...bs.map(b => b.x)) - pad),
      // above and below only a little: the pad is for the numbers beside the parts
      y = Math.max(0, Math.min(...bs.map(b => b.y)) - 5),
      r = Math.min(vp.width, Math.max(...bs.map(b => b.x + b.width)) + pad),
      btm = Math.min(vp.height, Math.max(...bs.map(b => b.y + b.height)) + 8);
    box = { x, y };
    await page.screenshot({ path: png, animations: 'disabled', clip: { x, y, width: r - x, height: btm - y } });
  } else if (s.target) {
    const loc = page.locator(s.target).first();
    await loc.scrollIntoViewIfNeeded();
    box = (await loc.boundingBox())!;
    await loc.screenshot({ path: png, animations: 'disabled' });
  } else await page.screenshot({ path: png, animations: 'disabled' });
  return box;
}
/** Every screenshot of the manual, in the order they are taken */
export const MANUAL_SHOTS: ManualShot[] = [...SHOTS_SCREEN, ...SHOTS_EXAMPLES, ...SHOTS_CHAPTER10];
export async function takeShots(only?: string[]) {
  const browser = await launchBrowser();
  const mathjax = fs.readFileSync(path.join(ROOT, 'node_modules/mathjax/es5/tex-svg.js'));
  const out = path.join(MANUAL_DIR, 'img');
  fs.mkdirSync(out, { recursive: true });
  // every shot in every language, JOBS at a time
  const jobs = MANUAL_LANGS.flatMap(l => MANUAL_SHOTS.filter(s => !only || only.includes(s.name)).map(s => ({ l, s })));
  await inPool(jobs, JOBS, async ({ l, s }) => {
    {
      const page = await browser.newPage({
        viewport: { width: s.width ?? 1400, height: s.height ?? 1800 },
        deviceScaleFactor: 2,
        locale: l,
      });
      await page.route('**/*', r => {
        const u = r.request().url();
        if (u.includes('mathjax')) return r.fulfill({ body: mathjax, contentType: 'text/javascript' });
        if (u.includes('fonts.g')) return r.fulfill({ body: '', contentType: 'text/css' });
        return r.continue();
      });
      await page.goto('file://' + path.join(ROOT, 'index.html'));
      await page.waitForFunction(() => document.querySelector('#tex-C svg'));
      // strict: a name that the page does not export is an error, not a new global variable
      await page.evaluate(`'use strict'; setLang('${l}'); ${s.code}; renderTeX();`);
      await settled(page);
      const png = path.join(os.tmpdir(), `${s.name}.${l}.png`),
        file = path.join(out, `${s.name}.${l}.webp`);
      const box = await capture(page, s, png);
      if (s.marks) await python3(['-c', DRAW_MARKS, png, png, JSON.stringify(await markPlaces(page, s, box, 2))]);
      // at most 1600 pixels wide, as WebP
      await python3([
        '-c',
        `import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB')
w = min(im.width, 1600)
im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
im.save(sys.argv[2], 'WEBP', quality=82, method=6)`,
        png,
        file,
      ]);
      console.log(`${path.relative(ROOT, file)}: ${(fs.statSync(file).size / 1024).toFixed(1)} KB`);
      await page.close();
    }
  });
  await browser.close();
}
