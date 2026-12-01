// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* Cover page of the PDF manual: the lines before the first chapter of the Markdown (title, subtitle, version, author
   and the note) become a full-page cover with the icon and a picture of the s-plane and step responses drawn here. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// **bold** and `code` of the version line and the note
const inl = (s: string) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');

// damping ratios of the picture, from the most oscillating (red, as the omega of the icon) to the critical one (blue)
const ZETAS = [0.15, 0.3, 0.5, 0.7, 1];
const COLS = ['#ff5a52', '#ff9a3c', '#f2d04b', '#5fd3a4', '#5aa7ff'];

// unit step response of wn^2 / (s^2 + 2 zeta wn s + wn^2) with wn = 1
function step(z: number, t: number): number {
  if (z >= 1) return 1 - Math.exp(-t) * (1 + t);
  const wd = Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * t) * (Math.cos(wd * t) + (z / wd) * Math.sin(wd * t));
}

// s-plane (left) with the poles on the unit circle and the step responses (right), in a 760 x 330 box
function picture(): string {
  const g: string[] = [];
  const sx = (x: number) => 190 + x * 120,
    sy = (y: number) => 165 - y * 120;
  // grid of the s-plane, the unit circle and the axes
  for (let k = -3; k <= 3; k++)
    g.push(`<path d="M${sx(-1.5)} ${sy(k / 2)}H${sx(0.75)}M${sx(k / 2)} ${sy(-1.3)}V${sy(1.3)}" stroke="#ffffff10"/>`);
  g.push(`<circle cx="${sx(0)}" cy="${sy(0)}" r="120" fill="none" stroke="#ffffff30" stroke-dasharray="3 5"/>`);
  g.push(
    `<path d="M${sx(-1.5)} ${sy(0)}H${sx(0.75)}M${sx(0)} ${sy(-1.3)}V${sy(1.3)}" stroke="#8a93ab" stroke-width="1.4"/>`,
  );
  ZETAS.forEach((z, i) => {
    const wd = Math.sqrt(Math.max(0, 1 - z * z));
    // rays of constant damping and the poles -zeta +- j wd
    g.push(
      `<path d="M${sx(0)} ${sy(0)}L${sx(-z * 1.25)} ${sy(wd * 1.25)}M${sx(0)} ${sy(0)}L${sx(-z * 1.25)} ${sy(-wd * 1.25)}" stroke="${COLS[i]}" stroke-opacity=".28"/>`,
    );
    for (const y of z < 1 ? [wd, -wd] : [0]) {
      const cx = sx(-z),
        cy = sy(y);
      g.push(
        `<path d="M${cx - 7} ${cy - 7}L${cx + 7} ${cy + 7}M${cx - 7} ${cy + 7}L${cx + 7} ${cy - 7}" stroke="${COLS[i]}" stroke-width="3" stroke-linecap="round"/>`,
      );
    }
  });
  // step responses for 0 <= t <= 14
  const tx = (t: number) => 380 + t * 26,
    ty = (y: number) => 290 - y * 150;
  for (let k = 0; k <= 4; k++) g.push(`<path d="M${tx(0)} ${ty(k / 2)}H${tx(14)}" stroke="#ffffff10"/>`);
  g.push(`<path d="M${tx(0)} ${ty(1)}H${tx(14)}" stroke="#ffffff50" stroke-dasharray="6 5"/>`);
  g.push(
    `<path d="M${tx(0)} ${ty(-0.05)}V${ty(1.85)}M${tx(0)} ${ty(0)}H${tx(14)}" stroke="#8a93ab" stroke-width="1.4"/>`,
  );
  ZETAS.forEach((z, i) => {
    const pts: string[] = [];
    for (let k = 0; k <= 280; k++) pts.push(`${tx(k / 20).toFixed(1)} ${ty(step(z, k / 20)).toFixed(1)}`);
    g.push(`<path d="M${pts.join('L')}" fill="none" stroke="${COLS[i]}" stroke-width="2.6" stroke-linejoin="round"/>`);
  });
  const lbl = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" fill="#8a93ab" font-size="15" font-style="italic" font-family="'DejaVu Serif',serif">${s}</text>`;
  g.push(lbl(sx(0.62), sy(0) - 8, 'σ'), lbl(sx(0) + 8, sy(1.22), 'jω'), lbl(tx(14) - 8, ty(0) - 8, 't'));
  g.push(lbl(tx(0) + 8, ty(1.8), 'y(t)'));
  return `<svg class="cv-pic" viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" fill="none">${g.join('')}</svg>`;
}

// the icon without its comments, with its own id of the gradient
function icon(): string {
  return fs
    .readFileSync(path.join(ROOT, 'src/icon.svg'), 'utf8')
    .replace(/<!--[\s\S]*?-->\n?/g, '')
    .replace('<svg ', '<svg class="cv-icon" ');
}

export const COVER_CSS = `
@page :first { margin: 0; }
/* the width is that of the first page (no fixed width: a wider box makes Chrome shrink every page); the margins
   cancel those of the body */
.cover { position: relative; height: 297mm; box-sizing: border-box; padding: 26mm 22mm 20mm;
  margin: -8px -8px 0; overflow: hidden; color: #e9ecf3; break-after: page;
  background: radial-gradient(120% 70% at 85% 0%, #34405c 0%, #222a3b 45%, #141821 100%); }
.cover::before { content: ''; position: absolute; left: 0; top: 0; width: 6mm; height: 100%;
  background: linear-gradient(#ff5a52, #f2d04b 50%, #5aa7ff); }
.cv-brand { display: flex; align-items: center; gap: 7mm; }
.cv-icon { width: 30mm; height: 30mm; filter: drop-shadow(0 2mm 4mm #0008); }
.cv-name { font-size: 40pt; font-weight: 800; letter-spacing: .5pt; color: #fff; line-height: 1; }
.cv-name span { color: #ff5a52; }
.cv-sub { font-size: 12.5pt; color: #aab3c8; margin-top: 3mm; letter-spacing: 1pt; }
.cv-pic { display: block; width: 166mm; margin: 22mm 0 0 -2mm; }
.cv-title { font-size: 30pt; font-weight: 800; color: #fff; margin: 16mm 0 0; line-height: 1.2; }
.cv-rule { width: 40mm; height: 1.6mm; margin: 6mm 0 0; border-radius: 1mm;
  background: linear-gradient(90deg, #ff5a52, #f2d04b, #5aa7ff); }
.cv-foot { position: absolute; left: 22mm; right: 22mm; bottom: 20mm; }
.cv-ver { font-size: 13pt; color: #fff; }
.cv-ver b { font-weight: 700; }
.cv-author { font-size: 11pt; color: #c6ccda; margin-top: 2mm; }
.cv-note { font-size: 8.5pt; line-height: 1.55; color: #8a93ab; margin-top: 8mm; padding-top: 4mm;
  border-top: 1px solid #ffffff22; }
.cv-note code { background: #ffffff14; color: #c6ccda; }
`;

/* Splits the Markdown at its first chapter: returns the cover and the rest. The preamble is
   "# <name> <title>", the subtitle, the version (between the version markers), the author, the links and the note. */
export function splitCover(md: string): { cover: string; body: string } {
  const at = md.search(/^## /m),
    head = md.slice(0, at).replace(/<!--[\s\S]*?-->\n?/g, '');
  const lines = head.split('\n').map(s => s.trim());
  const title = (lines.find(s => s.startsWith('# ')) ?? '# SigmaOmega').slice(2),
    [, ...rest] = title.split(' ');
  const paras = lines.filter(s => s && !s.startsWith('#') && !s.startsWith('>'));
  const [sub = '', ver = '', author = ''] = paras;
  const note = lines
    .filter(s => s.startsWith('>'))
    .map(s => s.replace(/^> ?/, ''))
    .join(' ');
  const cover = `<section class="cover">
<div class="cv-brand">${icon()}<div><div class="cv-name">Sigma<span>Omega</span></div>
<div class="cv-sub">${esc(sub)}</div></div></div>
${picture()}
<div class="cv-title">${esc(rest.join(' '))}</div><div class="cv-rule"></div>
<div class="cv-foot"><div class="cv-ver">${inl(ver)}</div><div class="cv-author">${esc(author)}</div>
${note ? `<div class="cv-note">${inl(note)}</div>` : ''}</div>
</section>`;
  return { cover, body: md.slice(at) };
}
