// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The user manual as Markdown and PDF, in Japanese and English: docs/manual/manual.<lang>.md (written by hand) and
// docs/manual/SigmaOmega-manual.<lang>.pdf (made from it). The Markdown has generated blocks
//   <!-- BEGIN:name --> … <!-- END:name -->
// that this script fills from the built page: the version, the table of contents, and the appendices of the plants,
// the reference signals and the design specifications. Math is TeX between $ … $ (inline) or $$ … $$ (own lines),
// as GitHub shows it; the PDF typesets it with MathJax.
//   npm run manual                 fill the blocks and write the PDFs (Chrome)
//   npm run manual -- --shots      take the screenshots of docs/manual/img first (needs Python 3 with Pillow)
//   node scripts/manual.ts --check exit 1 when a block is out of date (tests/manual.test.ts does the same)
// Uses CHROME_PATH, or /usr/bin/google-chrome when it exists, or Playwright's own Chromium.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fresh } from '../tests/harness.ts';
import { MANUAL_FIGURES, figureSvg } from './manual-figures.ts';
import { exampleBlock } from './manual-examples.ts';
import { COVER_CSS, splitCover } from './manual-cover.ts';

const ROOT = path.join(import.meta.dirname, '..');
export const MANUAL_DIR = path.join(ROOT, 'docs', 'manual');
export const MANUAL_LANGS = ['ja', 'en'] as const;
type MLang = (typeof MANUAL_LANGS)[number];
export const manualPath = (l: MLang) => path.join(MANUAL_DIR, `manual.${l}.md`);
const pdfPath = (l: MLang) => path.join(MANUAL_DIR, `SigmaOmega-manual.${l}.pdf`);

/* ---------------- Generated blocks ---------------- */

/** The anchor of a heading, as GitHub makes it: lower case, punctuation removed, spaces to hyphens */
export const slug = (s: string) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/\$[^$]*\$/g, m => m.slice(1, -1))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M} _-]/gu, '')
    .replace(/ /g, '-');
// \( … \) of the dictionary to $ … $
const texInline = (s: string) => s.replace(/\\\((.*?)\\\)/g, (_, m) => `$${m}$`);
const num = (v: number) => String(+v.toPrecision(6));
type App = ReturnType<typeof fresh>;
const WORDS = {
  ja: {
    version: (v: string, d: string) => `**版 ${v}**（${d}）`,
    name: '名前',
    tf: '伝達関数',
    params: 'パラメータ（既定値、スライダーの範囲）',
    physical: '物理モデル',
    custom: '分子と分母を入力する（10 次まで、厳密にプロパー）。むだ時間 $L$ も加えられる',
    signal: '式',
    spec: '仕様',
    def: '既定値',
    onAtFirst: '最初から使う',
    yes: '○',
    no: '',
  },
  en: {
    version: (v: string, d: string) => `**Version ${v}** (${d})`,
    name: 'Name',
    tf: 'Transfer function',
    params: 'Parameters (default, range of the slider)',
    physical: 'physical model',
    custom: 'numerator and denominator entered (up to degree 10, strictly proper), with a dead time $L$',
    signal: 'Signal',
    spec: 'Specification',
    def: 'Default',
    onAtFirst: 'On at first',
    yes: '✓',
    no: '',
  },
};
function paramText(a: App, k: string, l: MLang): string {
  const d = a.ALL_PARAMS[k as keyof typeof a.ALL_PARAMS] as ParamDef | undefined;
  if (!d) return k;
  const label = texInline(a.T(d.label));
  return l === 'ja'
    ? `${label}：${num(d.val)}（${num(d.min)}〜${num(d.max)}）`
    : `${label}: ${num(d.val)} (${num(d.min)}–${num(d.max)})`;
}
function plantsBlock(a: App, l: MLang): string {
  const w = WORDS[l];
  const rows = Object.values(a.PLANTS).map(p => {
    const tf = p.tex ? `$${p.tex}$` : w.custom;
    const name = a.T(p.name) + (p.model ? ` (${w.physical})` : '');
    return `| ${name} | ${tf} | ${p.p.map(k => paramText(a, k, l)).join('<br>')} |`;
  });
  return [`| ${w.name} | ${w.tf} | ${w.params} |`, '|---|---|---|', ...rows].join('\n');
}
function refsBlock(a: App, l: MLang): string {
  const w = WORDS[l];
  const rows = Object.values(a.REF_TYPES).map(
    r => `| ${a.T(r.name)} | $${r.tex}$ | ${r.p.map(k => paramText(a, k, l)).join('<br>')} |`,
  );
  return [`| ${w.name} | ${w.signal} | ${w.params} |`, '|---|---|---|', ...rows].join('\n');
}
function specsBlock(a: App, l: MLang): string {
  const w = WORDS[l];
  const rows = Object.values(a.SPECS).map(
    s =>
      `| ${a.T(s.label).replace(/\|/g, '\\|')} | ${num(s.v)}${s.unit ? ' ' + s.unit : ''} | ${s.on ? w.yes : w.no} |`,
  );
  return [`| ${w.spec} | ${w.def} | ${w.onAtFirst} |`, '|---|---|---|', ...rows].join('\n');
}
function tocBlock(md: string): string {
  return md
    .split('\n')
    .filter(s => /^#{2,3} /.test(s) && !/^## (目次|Contents)$/.test(s))
    .map(s => {
      const h3 = s.startsWith('### '),
        t = s.replace(/^#+ /, '');
      return h3 && !/^[A-Z0-9]+\.\d/.test(t) ? null : `${h3 ? '  ' : ''}- [${t}](#${slug(t)})`;
    })
    .filter(s => s !== null)
    .join('\n');
}
/** The Markdown with its generated blocks filled in */
export function fillBlocks(md: string, l: MLang, a: App): string {
  const c = a.CHANGELOG[0];
  const blocks: Record<string, () => string> = {
    version: () => WORDS[l].version(c.v, c.d),
    plants: () => plantsBlock(a, l),
    refs: () => refsBlock(a, l),
    specs: () => specsBlock(a, l),
    toc: () => tocBlock(md),
  };
  return md.replace(/<!-- BEGIN:(\w+) -->\n[\s\S]*?<!-- END:\1 -->/g, (m, name: string) => {
    // the worked examples of chapter 8 (manual-examples.ts)
    const body = blocks[name] ? blocks[name]() : exampleBlock(name, a, l);
    return body === null ? m : `<!-- BEGIN:${name} -->\n${body}\n<!-- END:${name} -->`;
  });
}
/** The app in a language, for the generated blocks */
export function appIn(l: MLang): App {
  const a = fresh();
  a.setLang(l);
  return a;
}

/* ---------------- Markdown to HTML (the subset the manual uses) ---------------- */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// inline: code, math (kept for MathJax), images, links (also <https://…>), bold, italic, \| and \*; raw HTML tags pass through
function inline(s: string, math: string[]): string {
  const keep: string[] = [];
  const hold = (h: string) => `\u0000${keep.push(h) - 1}\u0000`;
  s = s.replace(/`([^`]+)`/g, (_, c) => hold(`<code>${esc(c)}</code>`));
  // autolinks <https://…> (GitHub shows them as links; as raw HTML they would vanish)
  s = s.replace(/<(https?:\/\/[^>\s]+)>/g, (_, u) => hold(`<a class="url" href="${u}">${esc(u)}</a>`));
  s = s.replace(/\$([^$\n]+?)\$/g, (_, m) => hold(`\\(${esc(m)}\\)`));
  s = s.replace(/\u0001(\d+)\u0001/g, (_, i) => hold(`\\[${esc(math[+i])}\\]`));
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => hold(`<img src="${src}" alt="${esc(alt)}">`));
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\\])\*([^*\s](?:[^*]*?[^*\s])?)\*/g, '$1<em>$2</em>');
  s = s.replace(/\\([|*_$\\])/g, '$1');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[+i]);
}
const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map(c => c.trim());
/** HTML of the Markdown: headings (with GitHub's anchors), paragraphs, lists (nested by indentation), tables,
 *  block quotes, rules, code blocks, and a paragraph of only an image as a figure */
export function mdToHtml(md: string): string {
  const math: string[] = [];
  md = md
    .replace(/<!--[\s\S]*?-->\n?/g, '')
    .replace(/^\$\$\n?([\s\S]*?)\n?\$\$$/gm, (_, m) => `\u0001${math.push(m) - 1}\u0001`);
  const lines = md.split('\n'),
    out: string[] = [],
    il = (s: string) => inline(s, math);
  let i = 0;
  const isList = (s: string) => /^\s*([-*]|\d+\.)\s/.test(s);
  const isBlockStart = (s: string) => /^(#{1,6} |\||> |```|---\s*$)/.test(s) || isList(s);
  function list(indent: number): string {
    const ordered = /^\s*\d+\./.test(lines[i]),
      start = ordered ? parseInt(lines[i].trim(), 10) : 1;
    let h = ordered ? `<ol${start !== 1 ? ` start="${start}"` : ''}>` : '<ul>';
    while (i < lines.length && isList(lines[i])) {
      const ind = lines[i].match(/^\s*/)![0].length;
      if (ind < indent || (ind === indent && /^\s*\d+\./.test(lines[i]) !== ordered)) break;
      if (ind > indent) {
        h = h.replace(/<\/li>$/, '') + list(ind) + '</li>';
        continue;
      }
      let text = lines[i].replace(/^\s*([-*]|\d+\.)\s+/, '');
      i++;
      while (i < lines.length && lines[i].trim() && !isList(lines[i]) && /^\s/.test(lines[i]))
        text += ' ' + lines[i++].trim();
      h += `<li>${il(text)}</li>`;
      if (i < lines.length && !lines[i].trim() && i + 1 < lines.length && isList(lines[i + 1])) i++;
    }
    return h + (ordered ? '</ol>' : '</ul>');
  }
  while (i < lines.length) {
    const s = lines[i];
    if (!s.trim()) {
      i++;
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = s.match(/^(#{1,6}) (.*)$/))) {
      out.push(`<h${m[1].length} id="${slug(m[2])}">${il(m[2])}</h${m[1].length}>`);
      i++;
    } else if (s.startsWith('```')) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
    } else if (/^---\s*$/.test(s)) {
      out.push('<hr>');
      i++;
    } else if (s.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|?$/.test(lines[i + 1])) {
      const head = cells(s);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(cells(lines[i++]));
      out.push(
        `<table><thead><tr>${head.map(c => `<th>${il(c)}</th>`).join('')}</tr></thead><tbody>` +
          rows.map(r => `<tr>${r.map(c => `<td>${il(c)}</td>`).join('')}</tr>`).join('') +
          '</tbody></table>',
      );
    } else if (s.startsWith('> ')) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) q.push(lines[i++].replace(/^> ?/, ''));
      out.push(`<blockquote>${mdToHtml(q.join('\n'))}</blockquote>`);
    } else if (isList(s)) {
      out.push(list(s.match(/^\s*/)![0].length));
    } else if (/^\u0001\d+\u0001$/.test(s.trim())) {
      out.push(`<div class="math">${il(s.trim())}</div>`);
      i++;
    } else {
      const p: string[] = [];
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) p.push(lines[i++]);
      const text = p.map(x => (x.endsWith('  ') ? x.trimEnd() + '<br>' : x.trim())).join(' ');
      out.push(/^!\[[^\]]*\]\([^)]+\)$/.test(text) ? `<figure>${il(text)}</figure>` : `<p>${il(text)}</p>`);
    }
  }
  return out.join('\n');
}

/* ---------------- PDF ---------------- */

const CSS = `
@page { size: A4; margin: 16mm 16mm 18mm 16mm; }
body { font-family: 'Noto Sans CJK JP', 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif; font-size: 10pt;
  line-height: 1.6; color: #1b1d22; }
h1 { font-size: 22pt; margin: 30mm 0 6mm; color: #1f5fbf; }
h2 { font-size: 15pt; border-bottom: 2px solid #1f5fbf; padding-bottom: 2pt; margin-top: 0; break-before: page; }
h3 { font-size: 12pt; margin: 14pt 0 4pt; break-after: avoid; }
h4 { font-size: 10.5pt; margin: 10pt 0 2pt; break-after: avoid; }
p, li { orphans: 2; widows: 2; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 8.8pt; break-inside: auto; }
th, td { border: 1px solid #c9c6be; padding: 3pt 5pt; vertical-align: top; text-align: left; }
th { background: #f1f0ec; }
tr { break-inside: avoid; }
figure { margin: 8pt 0 2pt; text-align: center; break-inside: avoid; }
figure img { max-width: 100%; max-height: 120mm; border: 1px solid #e4e2dc; }
figure + p { text-align: center; font-size: 9pt; color: #444; margin-top: 2pt; }
code { font-family: 'DejaVu Sans Mono', monospace; font-size: 9pt; background: #f3f2ee; padding: 0 2pt; }
pre { background: #f3f2ee; padding: 6pt; font-size: 8.5pt; white-space: pre-wrap; }
blockquote { margin: 6pt 0; padding: 4pt 10pt; border-left: 4px solid #1f5fbf; background: #f4f7fc; }
.kbd { border: 1px solid #999; border-radius: 3px; padding: 0 3pt; font-size: 8.5pt; }
a { color: #1f5fbf; text-decoration: none; }
a.url { overflow-wrap: anywhere; }
.math { margin: 6pt 0; }
mjx-container[display="true"] { margin: 4pt 0 !important; }
#toc + ul, h2#目次 + ul { columns: 1; }
`;
/* The screenshots go into the PDF as JPEG at most 1400 pixels wide (Chrome would store the WebP pictures without loss,
   which makes the file several times larger); the HTML refers to these copies in a temporary folder. */
const PDF_IMG_DIR = path.join(os.tmpdir(), 'sigmaomega-manual-img');
function pdfPictures(html: string): string {
  fs.mkdirSync(PDF_IMG_DIR, { recursive: true });
  const pairs: string[] = [];
  const out = html.replace(/<img src="([^"]+\.webp)"/g, (_, src: string) => {
    const jpg = path.join(PDF_IMG_DIR, src.replace(/[/.]+/g, '_') + '.jpg');
    pairs.push(path.join(MANUAL_DIR, src), jpg);
    // the screenshots of the manual are taken at twice the size of the page: shown at their size on the screen
    return `<img src="file://${jpg}"${src.startsWith('img/') ? ' data-half' : ''}`;
  });
  execFileSync('python3', [
    '-c',
    `import sys
from PIL import Image
a = sys.argv[1:]
for i in range(0, len(a), 2):
    im = Image.open(a[i]).convert('RGB')
    w = min(im.width, 1400)
    im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(a[i + 1], 'JPEG', quality=85, optimize=True)`,
    ...pairs,
  ]);
  return out;
}
/* Chrome prints the footer on every page: the two covers are printed again without it and laid over the first two
   pages (Python with pypdf; without it the covers keep the footer) */
async function coverWithoutFooter(page: import('@playwright/test').Page, pdf: string) {
  const cover = path.join(os.tmpdir(), 'sigmaomega-cover.pdf');
  await page.pdf({ path: cover, pageRanges: '1-2', printBackground: true, preferCSSPageSize: true });
  try {
    execFileSync('python3', [
      '-c',
      `import sys
from pypdf import PdfReader, PdfWriter
w = PdfWriter(clone_from=sys.argv[1])
for i, p in enumerate(PdfReader(sys.argv[2]).pages):
    w.pages[i].merge_page(p, over=True)
w.write(sys.argv[1])`,
      pdf,
      cover,
    ]);
  } catch {
    console.warn('pypdf (Python) is not available: the covers keep the footer');
  } finally {
    fs.rmSync(cover, { force: true });
  }
}
async function writePdfs() {
  const { chromium } = await import('@playwright/test');
  const chrome =
    process.env.CHROME_PATH || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
  const browser = await chromium.launch(chrome ? { executablePath: chrome } : {});
  const mathjax = fs.readFileSync(path.join(ROOT, 'node_modules/mathjax/es5/tex-svg.js'), 'utf8');
  for (const l of MANUAL_LANGS) {
    const md = fs.readFileSync(manualPath(l), 'utf8'),
      title = (md.match(/^# (.*)$/m) ?? ['', 'SigmaOmega'])[1];
    const { cover, body } = splitCover(md);
    // the page is written next to the Markdown, so that the relative paths of the pictures hold
    const html = `<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>${CSS}${COVER_CSS}</style>
<script>window.MathJax = { tex: { inlineMath: [['\\\\(', '\\\\)']], displayMath: [['\\\\[', '\\\\]']] },
  svg: { fontCache: 'global' }, startup: { typeset: true } };</script>
<script>${mathjax}</script></head><body>${cover}${mdToHtml(body)}</body></html>`;
    const tmp = path.join(MANUAL_DIR, `.manual.${l}.html`);
    fs.writeFileSync(tmp, pdfPictures(html));
    const page = await browser.newPage();
    try {
      await page.goto('file://' + tmp);
      await page.waitForFunction(() => (window as any).MathJax?.startup?.promise);
      await page.evaluate(() => (window as any).MathJax.startup.promise);
      await page.evaluate(() => Promise.all([...document.images].map(im => im.decode().catch(() => {}))));
      await page.evaluate(() =>
        document
          .querySelectorAll<HTMLImageElement>('img[data-half]')
          // at their size on the screen, but no higher than 120 mm (453 px), keeping the ratio of width to height
          .forEach(
            im => (im.style.width = `${Math.min(im.naturalWidth / 2, (453 * im.naturalWidth) / im.naturalHeight)}px`),
          ),
      );
      await page.pdf({
        path: pdfPath(l),
        format: 'A4',
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<span></span>',
        footerTemplate: `<div style="font-size:8px;width:100%;text-align:center;color:#666">${esc(title)} — <span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
        // the margins are those of the CSS (@page), so that the cover has none
        preferCSSPageSize: true,
      });
      await coverWithoutFooter(page, pdfPath(l));
    } finally {
      await page.close();
      fs.rmSync(tmp);
    }
    console.log(`${path.relative(ROOT, pdfPath(l))}: ${(fs.statSync(pdfPath(l)).size / 1024).toFixed(0)} KB`);
  }
  await browser.close();
}

/* ---------------- Screenshots ---------------- */

/** A screenshot of the manual: the settings changed in the page (code run in it, with the names of the page's
 *  script), and the element captured (none: the whole window) */
interface ManualShot {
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
interface Mark {
  sel: string;
  at?: [number, number];
  /** a point of a plot in the units of its axes (x, y), for a canvas drawn by plot() (45-plot.ts): an arrow to it */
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
const EX1 = `S.plant = 'third'; S.mode = 'PID'; S.Kp = 1; S.Ki = 0.4; S.Kd = 0.5; S.spec.show = true;
  S.spec.os = { on: true, v: 12 }; S.spec.ts = { on: true, v: 10 }; emit('settingsReplaced');`;
export const MANUAL_SHOTS: ManualShot[] = [
  // the whole screen as it opens
  {
    name: 'overview',
    code: '',
    width: 1400,
    height: 860,
    marks: [
      { sel: '#menubar', at: [0.25, 0.5], side: 'bottom', len: 40 },
      { sel: '.side .card:visible', side: 'right' },
      { sel: '#panel-diag', at: [0.3, 0.5], side: 'left', len: 20 },
      { sel: '#panel-time', at: [0.01, 0.03], side: 'left', len: 14 },
      { sel: '#panel-tf', at: [0.01, 0.07], side: 'left', len: 14 },
      { sel: '#verBtn', side: 'left' },
      { sel: '#langSel', side: 'left' },
    ],
  },
  // a physical model in the plant card
  {
    name: 'plant-card',
    code: `S.plant = 'pendulum'; emit('settingsReplaced'); setSideCard('plant'); update();`,
    target: '.side .card:visible',
    marks: [
      { sel: '#plant', side: 'right', len: 16 },
      { sel: '.plant-model', side: 'right', len: 16 },
      { sel: '.plant-fig', side: 'right', len: 16 },
      { sel: '.plant-tf', side: 'right', len: 16 },
      { sel: '#plant-params input[type=range] >> nth=0', side: 'right', len: 16 },
    ],
  },
  // the Bode plot with the tab "Gain and phase" for the non-minimum-phase model
  {
    name: 'bode-gainphase',
    code: `S.plant = 'nmp'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5; emit('settingsReplaced'); shownPanels = new Set(['bode']);
      panelsChanged(); update(); document.getElementById('itab-gainphase').click();
      document.querySelector('input[name=gpSys][value=L]').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#gpWrap .sine-row', side: 'right', len: 20 },
      { sel: '#cvGPm', at: [0.7, 0.45], side: 'top', len: 30 },
      { sel: '#cvGPp', at: [0.5, 0.52], side: 'bottom', len: 60 },
      { sel: '#cvGPp', at: [0.62, 0.3], side: 'top', len: 40 },
      { sel: '#gpInfo', side: 'left', len: 10 },
    ],
  },
  // the root locus with its construction rules
  {
    name: 'pz-rules',
    code: `S.plant = 'third'; S.mode = 'P'; emit('settingsReplaced'); shownPanels = new Set(['pz']); panelsChanged();
      const c = document.getElementById('pzRules'); c.checked = true; c.dispatchEvent(new Event('change')); update();
      document.getElementById('itab-pzrules').click();`,
    target: '#panel-pz',
    marks: [
      { sel: '#cvPZ', at: [0.6, 0.2], side: 'left', len: 60 },
      { sel: '#cvPZ', at: [0.62, 0.38], side: 'right', len: 60 },
      { sel: '#pzRulesBox', side: 'left', len: 10 },
    ],
  },
  // the Nyquist plot with the criterion
  {
    name: 'nyq-crit',
    code: `S.plant = 'unstable'; S.mode = 'PI'; S.Kp = 3; S.Ki = 1; emit('settingsReplaced'); shownPanels = new Set(['nyq']);
      panelsChanged(); update(); document.getElementById('itab-nyqcrit').click();`,
    target: '#panel-nyq',
    marks: [
      { sel: '#cvN', at: [0.52, 0.5], side: 'top', len: 60 },
      { sel: '#nyqCrit', side: 'right', len: 14 },
    ],
  },
  // exercise 1 (third-order plant, PID) with the specifications: the metrics, the second-order approximation, modes
  {
    name: 'time-metrics',
    code: `${EX1} shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', at: [0.3, 0.33], side: 'right', len: 60 },
      { sel: '#cvY', at: [0.62, 0.09], side: 'bottom', len: 50 },
      { sel: '#cvU', at: [0.09, 0.2], side: 'right', len: 60 },
      { sel: '#tinfo .ptabs', side: 'right', len: 20 },
      { sel: '#metrics', at: [0.85, 0.25], side: 'bottom', len: 20 },
    ],
  },
  {
    name: 'time-so2',
    code: `${EX1} shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-so2').click();`,
    target: '#panel-time',
  },
  {
    name: 'time-modes',
    code: `${EX1} shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-modes').click();`,
    target: '#panel-time',
  },
  // the asymptotes of L = 10/((s + 1)(0.1s + 1)) with the factors and the table of break frequencies
  {
    name: 'bode-asym',
    code: `S.plant = 'custom'; S.L = 0; S.cNumStr = '10'; S.cDenStr = '(s+1)(0.1s+1)'; S.cNum = parsePoly(S.cNumStr);
      S.cDen = parsePoly(S.cDenStr); S.mode = 'P'; S.Kp = 1; emit('settingsReplaced'); shownPanels = new Set(['bode']);
      panelsChanged(); for (const id of ['bodeA', 'bodeAc']) { const c = document.getElementById(id); c.checked = true;
      c.dispatchEvent(new Event('change')); } update(); document.getElementById('itab-bodeasym').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', at: [0.62, 0.3], side: 'bottom', len: 50 },
      { sel: '#cvPh', at: [0.6, 0.45], side: 'bottom', len: 50 },
      { sel: '#bodeAsym', side: 'left', len: 10 },
    ],
  },
  // a sine at ω = 1 into the feedback loop of a second-order plant
  {
    name: 'bode-sine',
    code: `S.plant = 'second'; S.zeta = 0.3; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.5; emit('settingsReplaced');
      shownPanels = new Set(['time', 'bode']); panelsChanged(); update(); document.getElementById('itab-sinein').click();
      const w = document.getElementById('sineW'); w.value = '1'; w.dispatchEvent(new Event('change'));
      document.getElementById('sineUse').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#sineW', side: 'bottom', len: 30 },
      { sel: '#sineUse', side: 'bottom', len: 30 },
      { sel: '#sineSl', side: 'bottom', len: 20 },
      { sel: '#bodeSine', side: 'right', len: 14 },
    ],
  },
  // the standard second-order loop 1/(s(s + 1)) with P control: frequency and time response
  {
    name: 'bode-freqtime',
    code: `S.plant = 'integ'; S.K = 1; S.T = 1; S.mode = 'P'; S.Kp = 1; emit('settingsReplaced'); shownPanels = new Set(['bode']);
      panelsChanged(); update(); document.getElementById('itab-freqtime').click();`,
    target: '#panel-bode',
  },
  // the Routh table, the steady-state errors and the loop transfer functions
  {
    name: 'routh',
    code: `S.plant = 'third'; S.mode = 'P'; S.Kp = 2; emit('settingsReplaced'); shownPanels = new Set(['routh']); panelsChanged(); update(); for (const e of [document.getElementById('panel-routh'), document.getElementById('routhBox')]) { e.style.height = 'auto'; e.style.maxHeight = 'none'; e.style.overflow = 'visible'; }`,
    target: '#panel-routh',
    marks: [
      { sel: '#routhBox table.pzt >> nth=0', side: 'left', len: 10 },
      { sel: '#routhBox p.verdict >> nth=0', side: 'left', len: 10 },
      { sel: '#routhBox table.pzt >> nth=1', side: 'left', len: 10 },
      { sel: '#routhBox p.verdict >> nth=1', side: 'left', len: 10 },
    ],
  },
  {
    name: 'sse',
    code: `S.plant = 'integ'; S.K = 1; S.T = 1; S.mode = 'P'; S.Kp = 2; emit('settingsReplaced'); shownPanels = new Set(['sse']);
      panelsChanged(); update(); for (const e of [document.getElementById('panel-sse'), document.getElementById('sseBox')]) { e.style.height = 'auto'; e.style.maxHeight = 'none'; e.style.overflow = 'visible'; }`,
    target: '#panel-sse',
    marks: [
      { sel: '#sseBox p >> nth=0', side: 'left', len: 10 },
      { sel: '#sseBox table.pzt >> nth=0', side: 'left', len: 10 },
      { sel: '#sseBox table.pzt >> nth=1', side: 'left', len: 10 },
      { sel: '#sseBox table.pzt >> nth=2', side: 'left', len: 10 },
    ],
  },
  {
    name: 'loop-tf',
    code: `${EX1} shownPanels = new Set(['loop']); panelsChanged(); update();`,
    target: '#panel-loop',
  },
  // the Nichols chart of exercise 1
  {
    name: 'nichols',
    code: `${EX1} shownPanels = new Set(['nich']); panelsChanged(); update();`,
    target: '#panel-nich',
  },
  // the Nyquist contour mapping, part of the way along the contour
  {
    name: 'nyq-map',
    code: `S.plant = 'unstable'; S.mode = 'PI'; S.Kp = 3; S.Ki = 1; emit('settingsReplaced'); shownPanels = new Set(['nyq']);
      panelsChanged(); update(); document.getElementById('itab-nyqmap').click(); const p = document.getElementById('nyqMapPos');
      p.value = '380'; p.dispatchEvent(new Event('input'));`,
    target: '#panel-nyq',
  },
  // the parameter root locus over K_I
  {
    name: 'pz-param',
    code: `S.plant = 'third'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.3; emit('settingsReplaced'); shownPanels = new Set(['pz']);
      panelsChanged(); update(); const q = document.getElementById('pzParam'); q.value = 'Ki'; q.dispatchEvent(new Event('change'));
      update(); document.getElementById('itab-pzrange').click();`,
    target: '#panel-pz',
  },
  // the sweep of K_P over exercise 1
  {
    name: 'sweep',
    code: `${EX1} S.sweep = { on: true, p: 'Kp', vals: [0.5, 1, 2, 4] }; emit('settingsReplaced'); shownPanels = new Set(['time']);
      panelsChanged(); update();`,
    target: '#panel-time',
  },
  // the cards of design: auto-tuning, the lead compensator, disturbance feedforward
  {
    name: 'tune-card',
    code: `${EX1} S.tune = { method: 'chr-sp0', type: 'PID', lam: null }; emit('settingsReplaced'); setSideCard('tune'); update();`,
    target: '.side .card:visible',
    marks: [
      { sel: '.side .card:visible', at: [0.95, 0.22], side: 'right', len: 16 },
      { sel: '.side .card:visible', at: [0.95, 0.37], side: 'right', len: 16 },
      { sel: '.side .card:visible', at: [0.95, 0.58], side: 'right', len: 16 },
      { sel: '#ctrl-tune button >> nth=0', side: 'right', len: 16 },
    ],
  },
  {
    name: 'comp-card',
    code: `S.plant = 'integ'; S.K = 1; S.T = 1; S.comp = { method: 'lead', pm: 50, kc: 10, theta: 5, wc: null, zeta: 0.5, wn: 2 };
      emit('settingsReplaced'); setSideCard('comp'); update();`,
    target: '.side .card:visible',
    marks: [
      { sel: '#comp-card select >> nth=0', side: 'right', len: 16 },
      { sel: '#comp-card ol', side: 'right', len: 16 },
      { sel: '#comp-card button >> nth=0', side: 'right', len: 16 },
    ],
  },
  {
    name: 'ff-card',
    code: `S.plant = 'third'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.4; S.ffc.kind = 'dist'; emit('settingsReplaced'); setSideCard('ff');
      update(); emit('cardShown', 'ff');`,
    target: '.side .card:visible',
  },
  // the cards of the exercises: estimation (step response) and the design task
  {
    name: 'ex-step',
    code: `S.ex = { n: 5, kind: 'step' }; setSideCard('ex'); update(); emit('cardShown', 'ex');`,
    targets: ['#cvEx'],
    marks: [
      { sel: '#cvEx', data: [0.7, 0], side: 'top', len: 40 },
      { sel: '#cvEx', data: [4.7, 1.428], side: 'top', len: 40 },
      { sel: '#cvEx', data: [20, 2.26], side: 'bottom', len: 40 },
    ],
  },
  {
    name: 'task-card',
    code: `S.task = { n: 2, kind: 'time' }; setSideCard('task'); update(); emit('cardShown', 'task');`,
    target: '.side .card:visible',
    marks: [
      { sel: '#dtN', side: 'right', len: 16 },
      { sel: '#dtTask', side: 'right', len: 16 },
      { sel: '#dtStart', side: 'bottom', len: 20 },
      { sel: '#dtGrade', side: 'bottom', len: 20 },
      { sel: '#dtExample', side: 'bottom', len: 20 },
    ],
  },
  // the card of saving and loading
  {
    name: 'scen-card',
    code: `setSideCard('scen'); update(); emit('cardShown', 'scen');`,
    target: '.side .card:visible',
    marks: [
      { sel: '#sc-name', side: 'right', len: 16 },
      { sel: '#sc-save', side: 'left', len: 10 },
      { sel: '#sc-link', side: 'right', len: 16 },
      { sel: '#sc-export', side: 'bottom', len: 16 },
      { sel: '#sc-list', side: 'right', len: 16 },
    ],
  },
  // the block diagram exercise
  {
    name: 'quiz-blocks',
    code: `S.quiz.kind = 'blocks'; S.quiz.n = 3; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask', '#qzDiag'],
    pad: 30,
    marks: [
      { sel: '#qzTask', side: 'right', len: 10 },
      { sel: '#qzDiag', side: 'right', len: 10 },
    ],
  },
  // the examples of chapter 8 whose problems are figures: the card of exercise 1 of each kind (its numbers in the text)
  {
    name: 'ex-bode',
    code: `S.ex.n = 1; const k = document.getElementById('exKind'); k.value = 'bode'; k.dispatchEvent(new Event('change'));
      setSideCard('ex'); update(); emit('cardShown', 'ex');`,
    targets: ['#cvEx', '#cvEx2'],
    height: 1400,
    marks: [
      { sel: '#cvEx', data: [0.02, 8.53], side: 'bottom', len: 30 },
      { sel: '#cvEx', data: [0.2941, 5.52], side: 'top', len: 30 },
      { sel: '#cvEx2', data: [0.2941, -55.95], side: 'bottom', len: 30 },
    ],
  },
  {
    name: 'quiz-physical',
    code: `S.quiz.kind = 'physical'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask'],
    pad: 30,
    marks: [
      { sel: '#qzTask figure', side: 'right', len: 10 },
      { sel: '#qzTask ul', side: 'right', len: 10 },
    ],
  },
  {
    name: 'quiz-poles',
    code: `S.quiz.kind = 'poles'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#cvQz', '#cvQz2'],
    height: 1400,
    marks: [
      { sel: '#cvQz', data: [-0.15, 0.9887], side: 'top', len: 30 },
      { sel: '#cvQz2', data: [3.18, 1.62], side: 'top', len: 30 },
    ],
  },
  {
    name: 'quiz-nyquist',
    code: `S.quiz.kind = 'nyquist'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask', '#cvQz'],
    pad: 30,
    marks: [
      { sel: '#qzTask', side: 'right', len: 10 },
      { sel: '#cvQz', data: [-1, 0], side: 'bottom', len: 30 },
    ],
  },
  {
    name: 'quiz-margins',
    code: `S.quiz.kind = 'margins'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#cvQz', '#cvQz2'],
    height: 1400,
    marks: [
      { sel: '#cvQz', data: [0.9843, 0], side: 'top', len: 30 },
      { sel: '#cvQz2', data: [0.9843, -155], side: 'top', len: 30 },
      { sel: '#cvQz2', data: [1.537, -180], side: 'bottom', len: 30 },
      { sel: '#cvQz', data: [1.537, -7.525], side: 'bottom', len: 30 },
    ],
  },
  {
    name: 'quiz-locus',
    code: `S.quiz.kind = 'locus'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask', '#cvQz'],
    pad: 30,
    marks: [
      { sel: '#qzTask', side: 'right', len: 10 },
      { sel: '#cvQz', data: [-4, 0], side: 'top', len: 30 },
    ],
  },
  // the figures of the examples of chapter 8 (the systems of the exercises in the simulator, their values in the text)
  {
    name: 'ex-bode-lags',
    code: `S.ex.n = 2; const k = document.getElementById('exKind'); k.value = 'bode'; k.dispatchEvent(new Event('change'));
      setSideCard('ex'); update(); emit('cardShown', 'ex');`,
    targets: ['#cvEx', '#cvEx2'],
    height: 1400,
    marks: [
      { sel: '#cvEx', data: [0.02, 11.43], side: 'bottom', len: 30 },
      { sel: '#cvEx', data: [0.1111, 8.38], side: 'top', len: 30 },
      { sel: '#cvEx', data: [1.111, -11.62], side: 'top', len: 30 },
    ],
  },
  {
    name: 'ex-bode-second',
    code: `S.ex.n = 5; const k = document.getElementById('exKind'); k.value = 'bode'; k.dispatchEvent(new Event('change'));
      setSideCard('ex'); update(); emit('cardShown', 'ex');`,
    targets: ['#cvEx', '#cvEx2'],
    height: 1400,
    marks: [
      { sel: '#cvEx', data: [0.05, -4.15], side: 'bottom', len: 30 },
      { sel: '#cvEx', data: [6.9, -4.98], side: 'top', len: 30 },
      { sel: '#cvEx2', data: [6.9, -90], side: 'top', len: 30 },
    ],
  },
  {
    name: 'quiz-second',
    code: `S.quiz.kind = 'second'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');
      document.getElementById('qzShow').click(); document.getElementById('qzUse').click(); 
      shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [0.857, 1.254], side: 'top', len: 40 },
      { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
      { sel: '#metrics .m >> nth=2', side: 'left', len: 14 },
    ],
  },
  {
    name: 'quiz-pfrac',
    code: `S.quiz.kind = 'pfrac'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');
      document.getElementById('qzShow').click(); document.getElementById('qzUse').click(); 
      shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [1, 6.039], side: 'right', len: 40 },
      { sel: '#cvY', data: [8, 9], side: 'bottom', len: 40 },
    ],
  },
  {
    name: 'quiz-sine',
    code: `S.quiz.kind = 'sine'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');
      document.getElementById('qzShow').click(); document.getElementById('qzUse').click(); 
      shownPanels = new Set(['bode']); panelsChanged(); update(); document.getElementById('itab-sinein').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', data: [0.5, 13.0], side: 'top', len: 40 },
      { sel: '#cvPh', data: [0.5, -29.43], side: 'bottom', len: 40 },
      { sel: '#bodeSine', side: 'left', len: 14 },
    ],
  },
  {
    name: 'quiz-asym',
    code: `S.quiz.kind = 'asym'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');
      document.getElementById('qzShow').click(); document.getElementById('qzUse').click(); const c = document.getElementById('bodeA'); c.checked = true; c.dispatchEvent(new Event('change'));
      shownPanels = new Set(['bode']); panelsChanged(); update(); document.getElementById('itab-bodeasym').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', data: [0.1, 60], side: 'top', len: 40 },
      { sel: '#cvG', data: [1, 20], side: 'top', len: 40 },
      { sel: '#cvG', data: [5, 6.02], side: 'top', len: 40 },
      { sel: '#bodeAsym', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-time',
    code: `S.task = { n: 2, kind: 'time' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['time']); panelsChanged(); document.getElementById('dtExample').click(); update(); 
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [5.025, 1.156], side: 'top', len: 40 },
      { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
      { sel: '#metrics .m >> nth=2', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-margins',
    code: `S.task = { n: 1, kind: 'margins' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['bode']); panelsChanged(); document.getElementById('dtExample').click(); update(); 
      document.getElementById('itab-margins').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', data: [2.092, 0], side: 'top', len: 40 },
      { sel: '#cvPh', data: [2.092, -125.03], side: 'bottom', len: 40 },
      { sel: '#cvPh', data: [5.258, -180], side: 'bottom', len: 40 },
      { sel: '#cvG', data: [5.258, -7.98], side: 'bottom', len: 40 },
    ],
  },
  {
    name: 'task-comp',
    code: `S.task = { n: 1, kind: 'comp' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['bode']); panelsChanged(); document.getElementById('dtExample').click(); update(); 
      document.getElementById('itab-margins').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', data: [15.06, 0], side: 'top', len: 40 },
      { sel: '#cvPh', data: [15.06, -128.44], side: 'bottom', len: 40 },
      { sel: '#margins', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-dist',
    code: `S.task = { n: 1, kind: 'dist' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['time']); panelsChanged(); document.getElementById('dtExample').click(); update(); const keep = { Kp: S.Kp, Ki: S.Ki, Kd: S.Kd }; S.Kp = 1; S.Ki = 0; S.Kd = 0; emit('settingsReplaced'); update();
      document.getElementById('hold').click(); Object.assign(S, keep); emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [21.91, 1.149], side: 'top', len: 40 },
      { sel: '#cvY', data: [20.63, 1.096], side: 'bottom', len: 40 },
      { sel: '#metrics .m >> nth=6', side: 'left', len: 14 },
      { sel: '#metrics .m >> nth=7', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-unstable',
    code: `S.task = { n: 1, kind: 'unstable' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['time']); panelsChanged(); document.getElementById('dtExample').click(); update(); const keep = { bw: S.bw, cw: S.cw }; S.bw = 1; S.cw = 1; emit('settingsReplaced'); update();
      document.getElementById('hold').click(); Object.assign(S, keep); emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [0.109, 1.302], side: 'right', len: 40 },
      { sel: '#cvY', data: [0.842, 1.004], side: 'bottom', len: 40 },
      { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-sat',
    code: `S.task = { n: 1, kind: 'sat' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['time']); panelsChanged(); document.getElementById('dtExample').click(); update(); const keep = { aw: S.aw }; S.aw = false; emit('settingsReplaced'); update();
      document.getElementById('hold').click(); Object.assign(S, keep); emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [8.355, 1.173], side: 'top', len: 40 },
      { sel: '#cvU', data: [1, 1.2], side: 'bottom', len: 30 },
      { sel: '#metrics .m >> nth=2', side: 'left', len: 14 },
    ],
  },
  // the exercise on the gain on the root locus: the locus with the line of ζ, the answer where they meet
  {
    name: 'quiz-rlgain',
    code: `S.quiz.kind = 'rlgain'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask', '#cvQz'],
    pad: 30,
    marks: [
      { sel: '#qzTask', side: 'right', len: 10 },
      { sel: '#cvQz', data: [-0.2873, 0.6583], side: 'right', len: 30 },
    ],
  },
  // the 2-DOF design task: the example PID with b = c = 1 (held, grey) and with its weights (blue)
  {
    name: 'task-tdof',
    code: `S.task = { n: 1, kind: 'tdof' }; setSideCard('task'); update(); emit('cardShown', 'task');
      document.getElementById('dtExample').click(); S.bw = 1; S.cw = 1; emit('settingsReplaced');
      shownPanels = new Set(['time']); panelsChanged(); update();
      document.getElementById('hold').click(); S.bw = 0; S.cw = 0; emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [1.63, 1.508], side: 'right', len: 50 },
      { sel: '#cvY', data: [2.83, 1.095], side: 'bottom', len: 50 },
      { sel: '#cvY', data: [51.48, 1.109], side: 'top', len: 40 },
    ],
  },
  // chapter 17 (feature reference): one picture for each section, its numbers written in the rows of the table
  {
    name: 'ref-header',
    code: `const e = SC_EXAMPLES[0]; applyScenario({ name: T(e.name), note: T(e.note), S: JSON.parse(JSON.stringify(e.S)) },
      { layout: true });`,
    width: 1400,
    height: 760,
    marks: [
      { sel: '#langSel', side: 'left' },
      { sel: '#verBtn', side: 'left', len: 16 },
      { sel: '#helpBtn', side: 'left', len: 70 },
      { sel: '.side .card:visible', side: 'right' },
      { sel: '#taskBanner', side: 'bottom', len: 20 },
    ],
  },
  {
    name: 'ref-file',
    code: `setSideCard('scen'); update(); emit('cardShown', 'scen');`,
    target: '.side .card:visible',
    marks: [
      { sel: '#sc-name', side: 'right', len: 16 },
      { sel: '#sc-save', side: 'left', len: 10 },
      { sel: '#sc-copy', side: 'right', len: 16 },
      { sel: '#sc-link', side: 'right', len: 16 },
      { sel: '#sc-export', side: 'bottom', len: 16 },
      { sel: '#sc-withLayout', side: 'left', len: 10 },
      { sel: '#sc-list', side: 'right', len: 16 },
    ],
  },
  {
    name: 'ref-panels',
    code: `document.getElementById('panelBtn').click();`,
    target: '#panelList',
    pad: 50,
    marks: [0, 1, 2, 3, 4, 5, 6, 7, 8]
      .map(i => ({ sel: `#panelList .tab >> nth=${i}`, side: 'right' as const, len: 14 }))
      .concat([{ sel: '#panelsAll', side: 'right', len: 14 }]),
  },
  {
    name: 'ref-system',
    code: `document.getElementById('smenuBtn-sys').click();`,
    target: '#smenuList-sys',
    pad: 50,
    marks: [0, 1, 2, 3].map(i => ({ sel: `#smenuList-sys .vb-opt >> nth=${i}`, side: 'right' as const, len: 14 })),
  },
  {
    name: 'ref-ana',
    code: `document.getElementById('smenuBtn-ana').click();`,
    target: '#smenuList-ana',
    pad: 50,
    marks: [0, 1, 2, 3, 4]
      .map(i => ({ sel: `#smenuList-ana .vb-opt >> nth=${i}`, side: 'right' as const, len: 14 }))
      .concat([0, 1].map(i => ({ sel: `#smenuList-ana .tab >> nth=${i}`, side: 'right' as const, len: 14 }))),
  },
  {
    name: 'ref-exer',
    code: `document.getElementById('smenuBtn-exer').click();`,
    target: '#smenuList-exer',
    pad: 50,
    marks: [
      { sel: '#smenuList-exer .vb-ddhead >> nth=1', side: 'left', len: 14 },
      { sel: '#smenuList-exer .vb-opt[data-card=ex][data-v=step]', side: 'left', len: 14 },
      { sel: '#smenuList-exer .vb-opt[data-card=quiz][data-v=second]', side: 'left', len: 14 },
      { sel: '#smenuList-exer .vb-opt[data-card=task][data-v=time]', side: 'right', len: 14 },
    ],
  },
  {
    name: 'ref-view',
    code: `document.getElementById('viewBtn').click();`,
    target: '#viewList',
    pad: 50,
    marks: [
      { sel: '#viewList .vb-opt >> nth=0', side: 'right', len: 14 },
      { sel: '#viewList .vb-opt >> nth=3', side: 'right', len: 14 },
      { sel: '#viewList .vb-opt >> nth=4', side: 'right', len: 14 },
      { sel: '#viewList .vb-ddhead >> nth=1', side: 'right', len: 14 },
    ],
  },
  // the plots of chapter 10: a response held (grey) and the one after a change (blue), with the points to compare
  ...(
    [
      [
        'ex1-bode',
        `S.plant = 'third'; S.mode = 'PID'; S.Kp = 1; S.Ki = 0.3; S.Kd = 0.5;`,
        '',
        'bode',
        [
          { sel: '#cvG', data: [0.359, 0], side: 'top', len: 40 },
          { sel: '#cvPh', data: [0.359, -92.4], side: 'bottom', len: 40 },
          { sel: '#cvPh', data: [4.857, -180], side: 'top', len: 40 },
          { sel: '#cvG', data: [4.857, -33], side: 'top', len: 40 },
          { sel: '#margins', side: 'left', len: 10 },
        ],
      ],
      [
        'ex2-time',
        `S.plant = 'dead'; S.K = 1; S.T = 2; S.L = 1; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.2; S.Tsim = 40;`,
        `S.Kp = 0.7; S.Ki = 0.4;`,
        'time',
        [
          { sel: '#cvY', data: [8, 0.826], side: 'right', len: 50 },
          { sel: '#cvY', data: [4, 0.867], side: 'left', len: 50 },
          { sel: '#metrics .m >> nth=2', side: 'left', len: 14 },
        ],
      ],
      [
        'ex4-time-p',
        `S.plant = 'unstable'; S.K = 1; S.T = 1; S.mode = 'P'; S.Kp = 5; S.Tsim = 10;`,
        `S.Kp = 2;`,
        'time',
        [
          { sel: '#cvY', data: [8, 2], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [7, 1.25], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [6, 1], side: 'bottom', len: 40 },
        ],
      ],
      [
        'ex4-time-ki',
        `S.plant = 'unstable'; S.K = 1; S.T = 1; S.mode = 'PI'; S.Kp = 3; S.Ki = 2; S.Tsim = 10;`,
        `S.Ki = 1;`,
        'time',
        [
          { sel: '#cvY', data: [1, 1.422], side: 'left', len: 50 },
          { sel: '#cvY', data: [2, 1.406], side: 'right', len: 50 },
          { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
        ],
      ],
      [
        'ex5-time',
        `S.plant = 'nmp'; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.3; S.Tsim = 30;`,
        `S.Kp = 1.5; S.Ki = 0.75;`,
        'time',
        [
          { sel: '#cvY', data: [0.6, -0.13], side: 'top', len: 50 },
          { sel: '#cvY', data: [0.64, -0.476], side: 'right', len: 50 },
          { sel: '#cvY', data: [3.26, 1.77], side: 'right', len: 50 },
        ],
      ],
      [
        'ex6-time-p',
        `S.plant = 'motorA'; S.mode = 'P'; S.Kp = 1; S.Tsim = 10;`,
        `S.Kp = 5;`,
        'time',
        [
          { sel: '#cvY', data: [0.94, 1.595], side: 'right', len: 50 },
          { sel: '#cvY', data: [2.32, 1.142], side: 'right', len: 50 },
          { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
        ],
      ],
      [
        'ex6-time-j',
        `S.plant = 'motorA'; S.mode = 'PD'; S.Kp = 5; S.Kd = 2; S.dOnMeas = true; S.Tsim = 10;`,
        `S.motJ = 0.5;`,
        'time',
        [
          { sel: '#cvY', data: [2.1, 1.248], side: 'right', len: 50 },
          { sel: '#cvY', data: [1, 0.88], side: 'left', len: 50 },
          { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
        ],
      ],
      [
        'ex6-ramp',
        `S.plant = 'motorA'; S.mode = 'PD'; S.Kp = 5; S.Kd = 2; S.refType = 'ramp'; S.Tsim = 10;`,
        `S.dOnMeas = true; PLOT_VIEWS.cvY = { x: [8.5, 10], y: [7.8, 9.8] };`,
        'time',
        [
          { sel: '#cvY', data: [9.2, 8.66], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [9.5, 9.36], side: 'right', len: 40 },
          { sel: '#cvY', data: [8.8, 8.8], side: 'top', len: 40 },
          { sel: '#metrics .m >> nth=0', side: 'left', len: 14 },
        ],
      ],
      [
        'ex7-time-n',
        `S.plant = 'maglev'; S.mode = 'PD'; S.Kp = 180; S.Kd = 3.6; S.N = 20; S.R = 0.001; S.Tsim = 0.5;`,
        `S.N = 500;`,
        'time',
        [
          { sel: '#cvY', data: [0.051, 0.00241], side: 'right', len: 50 },
          { sel: '#cvY', data: [0.25, 0.001385], side: 'top', len: 40 },
          { sel: '#cvY', data: [0.4, 0.001], side: 'bottom', len: 40 },
        ],
      ],
      [
        'ex7-time-pid',
        `S.plant = 'maglev'; S.mode = 'PD'; S.Kp = 180; S.Kd = 3.6; S.N = 500; S.R = 0.001; S.Tsim = 0.5;`,
        `S.mode = 'PID'; S.Ki = 1000;`,
        'time',
        [
          { sel: '#cvY', data: [0.4, 0.001385], side: 'top', len: 40 },
          { sel: '#cvY', data: [0.4, 0.001], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [0.0474, 0.00158], side: 'right', len: 50 },
        ],
      ],
      [
        'ex8-time-p',
        `S.plant = 'pendulum'; S.mode = 'P'; S.Kp = 15; S.R = 0; S.dOn = true; S.d = 0.5; S.td = 1; S.Tsim = 5;`,
        '',
        'time',
        [
          { sel: '#cvY', data: [4.25, 0.241], side: 'left', len: 50 },
          { sel: '#cvY', data: [3.165, 0], side: 'bottom', len: 40 },
        ],
      ],
      [
        'ex9-time-p',
        `S.plant = 'tanks'; S.mode = 'P'; S.Kp = 2; S.Tsim = 30;`,
        `S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5;`,
        'time',
        [
          { sel: '#cvY', data: [25, 0.667], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [25, 1], side: 'top', len: 40 },
          { sel: '#metrics .m >> nth=3', side: 'left', len: 14 },
        ],
      ],
    ] as [string, string, string, string, Mark[]][]
  ).map(([name, first, then, panel, marks]) => ({
    name,
    code: `${first} emit('settingsReplaced'); shownPanels = new Set(['${panel}']); panelsChanged(); update();
      ${then ? `document.getElementById('hold').click(); ${then} emit('settingsReplaced'); update();` : ''}
      document.getElementById('itab-${panel === 'bode' ? 'margins' : 'metrics'}').click();`,
    target: `#panel-${panel}`,
    marks,
  })),
  // exercise 5: the tab "Gain and phase" with the open loop L(s)
  {
    name: 'ex5-gainphase',
    code: `S.plant = 'nmp'; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.3; emit('settingsReplaced'); shownPanels = new Set(['bode']);
      panelsChanged(); update(); document.getElementById('itab-gainphase').click();
      document.querySelector('input[name=gpSys][value=L]').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#gpWrap .sine-row', side: 'right', len: 20 },
      { sel: '#cvGPp', data: [0.297, -119.4], side: 'bottom', len: 50 },
      { sel: '#cvGPp', data: [0.297, -86.4], side: 'top', len: 50 },
      { sel: '#gpInfo', side: 'left', len: 10 },
    ],
  },
  // exercise 9: the zero of the PI on the slow pole of the tanks
  {
    name: 'ex9-pz',
    code: `S.plant = 'tanks'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5; emit('settingsReplaced'); shownPanels = new Set(['pz']);
      panelsChanged(); const c = document.getElementById('pzCtrl'); c.checked = true; c.dispatchEvent(new Event('change'));
      update(); pzView = { cx: -0.6, cy: 0, k: 220 }; update(); document.getElementById('itab-pztable').click();`,
    target: '#panel-pz',
    marks: [
      { sel: '#cvPZ', at: [0.542, 0.474], side: 'bottom', len: 50 },
      { sel: '#cvPZ', at: [0.542, 0.215], side: 'right', len: 50 },
      { sel: '#cvPZ', at: [0.432, 0.474], side: 'bottom', len: 40 },
      { sel: '#cvPZ', at: [0.653, 0.474], side: 'bottom', len: 40 },
    ],
  },
  // the block diagram of each exercise of chapter 10 (the settings of its scenario, or of its last controller)
  ...(
    [
      ['ex1', `exampleS(0);`],
      ['ex2', `exampleS(1);`],
      ['ex3', `exampleS(2);`],
      ['ex4', `exampleS(3); S.mode = 'PI'; S.Kp = 3; S.Ki = 2;`],
      ['ex5', `S.plant = 'nmp'; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.3;`],
      ['ex6', `S.plant = 'motorA'; S.mode = 'PD'; S.Kp = 5; S.Kd = 2; S.dOnMeas = true;`],
      ['ex7', `S.plant = 'maglev'; S.mode = 'PID'; S.Kp = 180; S.Ki = 1000; S.Kd = 3.6; S.N = 500;`],
      [
        'ex8',
        `S.plant = 'pendulum'; S.mode = 'PID'; S.Kp = 30; S.Ki = 30; S.Kd = 4; S.R = 0; S.dOn = true; S.d = 0.5;
        S.td = 1;`,
      ],
      ['ex9', `S.plant = 'tanks'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5;`],
    ] as const
  ).map(([n, set]) => ({
    name: `diag-${n}`,
    code: `const exampleS = i => applyScenario({ name: '', note: '', S: JSON.parse(JSON.stringify(SC_EXAMPLES[i].S)) }, {}); ${set}
      emit('settingsReplaced'); shownPanels = new Set(['diag']); panelsChanged(); update();`,
    target: '#diagBox svg',
  })),
  // the figures of the physical models of exercises 5 to 9, as drawn in the plant card
  ...['nmp', 'motorA', 'maglev', 'pendulum', 'tanks'].map(k => ({
    name: `model-${k}`,
    code: `S.plant = '${k}'; emit('settingsReplaced'); setSideCard('plant'); update();`,
    target: '.side .card:visible .plant-fig',
  })),
  // exercise 6: PD control of the angle of the DC motor; derivative on the output only (blue) against the held PD (grey)
  {
    name: 'ex6-motor',
    code: `S.plant = 'motorA'; S.mode = 'PD'; S.Kp = 5; S.Kd = 2; S.Tsim = 5; S.spec.show = true; S.spec.ts = { on: true, v: 2 };
      emit('settingsReplaced'); shownPanels = new Set(['time']); panelsChanged(); update();
      document.getElementById('hold').click(); S.dOnMeas = true; emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', at: [0.153, 0.113], side: 'right', len: 50 },
      { sel: '#cvY', at: [0.248, 0.273], side: 'bottom', len: 50 },
      { sel: '#cvU', at: [0.07, 0.08], side: 'right', len: 50 },
      { sel: '#metrics .m >> nth=5', side: 'left', len: 14 },
    ],
  },
  // exercise 7: magnetic levitation with P control: the root locus stays on the axes
  {
    name: 'ex7-maglev',
    code: `S.plant = 'maglev'; S.mode = 'P'; S.Kp = 60; S.R = 0.001; S.Tsim = 0.5; emit('settingsReplaced');
      shownPanels = new Set(['pz']); panelsChanged(); update(); document.getElementById('itab-pzrange').click();`,
    target: '#panel-pz',
    marks: [
      { sel: '#cvPZ', at: [0.576, 0.46], side: 'top', len: 40 },
      { sel: '#cvPZ', at: [0.521, 0.405], side: 'left', len: 50 },
      { sel: '#pzRange', side: 'right', len: 10 },
    ],
  },
  // exercise 8: the inverted pendulum pushed at t = 1 s: PID (blue) against the held PD (grey)
  {
    name: 'ex8-pendulum',
    code: `S.plant = 'pendulum'; S.mode = 'PD'; S.Kp = 30; S.Kd = 4; S.R = 0; S.dOn = true; S.d = 0.5; S.td = 1;
      S.Tsim = 5; emit('settingsReplaced'); shownPanels = new Set(['time']); panelsChanged(); update();
      document.getElementById('hold').click(); S.mode = 'PID'; S.Ki = 30; emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', at: [0.248, 0.48], side: 'left', len: 40 },
      { sel: '#cvY', at: [0.7, 0.07], side: 'bottom', len: 50 },
      { sel: '#cvY', at: [0.475, 0.66], side: 'right', len: 50 },
      { sel: '#cvU', at: [0.79, 0.42], side: 'bottom', len: 30 },
      { sel: '#metrics .m >> nth=7', side: 'left', len: 14 },
    ],
  },
  // exercise 9: the two tanks with a larger tank 2: PI redesigned (blue) against the first PI (grey)
  {
    name: 'ex9-tanks',
    code: `S.plant = 'tanks'; S.tankA2 = 4; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5; S.spec.show = true; S.Tsim = 30;
      emit('settingsReplaced'); shownPanels = new Set(['time']); panelsChanged(); update();
      document.getElementById('hold').click(); S.Kp = 2; S.Ki = 0.5; emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', at: [0.32, 0.113], side: 'right', len: 40 },
      { sel: '#cvY', at: [0.141, 0.38], side: 'right', len: 50 },
      { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
    ],
  },
  {
    name: 'ref-plot',
    code: `S.plant = 'third'; S.mode = 'P'; S.Kp = 2; emit('settingsReplaced'); shownPanels = new Set(['pz']); panelsChanged();
      update(); document.getElementById('itab-pzopts').click();`,
    target: '#panel-pz',
    hover: '#cvPZ',
    marks: [
      { sel: '#pzTools', side: 'left', len: 20 },
      { sel: '#panel-pz .h2row button.tool', side: 'bottom', len: 16 },
      { sel: '#panel-pz .pmove', side: 'bottom', len: 16 },
      { sel: '#pinfo .ptabs', side: 'right', len: 16 },
      { sel: '#pzOpts', side: 'left', len: 10 },
    ],
  },
];
async function takeShots(only?: string[]) {
  const { chromium } = await import('@playwright/test');
  const chrome =
    process.env.CHROME_PATH || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
  const browser = await chromium.launch(chrome ? { executablePath: chrome } : {});
  const mathjax = fs.readFileSync(path.join(ROOT, 'node_modules/mathjax/es5/tex-svg.js'));
  const out = path.join(MANUAL_DIR, 'img');
  fs.mkdirSync(out, { recursive: true });
  for (const l of MANUAL_LANGS)
    for (const s of MANUAL_SHOTS.filter(s => !only || only.includes(s.name))) {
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
      await page.evaluate(`setLang('${l}'); ${s.code}; renderTeX();`);
      await page.waitForTimeout(600);
      await page.evaluate(() => (window as any).MathJax?.startup?.promise);
      await page.waitForTimeout(400);
      const png = path.join(os.tmpdir(), `${s.name}.${l}.png`),
        file = path.join(out, `${s.name}.${l}.webp`);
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
      if (s.marks)
        execFileSync('python3', ['-c', DRAW_MARKS, png, png, JSON.stringify(await markPlaces(page, s, box, 2))]);
      // at most 1600 pixels wide, as WebP
      execFileSync('python3', [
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
  await browser.close();
}

if (process.argv[1] === import.meta.filename) {
  const check = process.argv.includes('--check');
  let stale = false;
  const only = process.argv
    .find(a => a.startsWith('--shots='))
    ?.slice(8)
    .split(',');
  if (process.argv.includes('--shots') || only) await takeShots(only);
  // the explanatory figures (docs/manual/fig)
  const figDir = path.join(MANUAL_DIR, 'fig');
  fs.mkdirSync(figDir, { recursive: true });
  for (const name of Object.keys(MANUAL_FIGURES))
    for (const l of MANUAL_LANGS) {
      const file = path.join(figDir, `${name}.${l}.svg`),
        svg = figureSvg(name, l);
      if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === svg) continue;
      if (check) {
        console.error(`${path.relative(ROOT, file)}: out of date (npm run manual)`);
        stale = true;
      } else fs.writeFileSync(file, svg);
    }
  for (const l of MANUAL_LANGS) {
    const md = fs.readFileSync(manualPath(l), 'utf8'),
      filled = fillBlocks(md, l, appIn(l));
    if (filled === md) continue;
    if (check) {
      console.error(`${path.relative(ROOT, manualPath(l))}: generated blocks out of date (npm run manual)`);
      stale = true;
    } else fs.writeFileSync(manualPath(l), filled);
  }
  if (check) process.exit(stale ? 1 : 0);
  await writePdfs();
}
