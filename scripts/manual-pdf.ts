// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The user manual as PDF: its HTML printed by Chrome, with MathJax, the screenshots as JPEG and the covers (scripts/manual.ts)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { launchBrowser } from './browser.ts';
import { COVER_CSS, splitCover } from './manual-cover.ts';
import { esc, mdToHtml } from './manual-html.ts';
import { MANUAL_DIR, MANUAL_LANGS, ROOT, manualPath, pdfPath } from './manual-paths.ts';

const CSS = `
@page { size: A4; margin: 16mm 16mm 18mm 16mm; }
body { font-family: 'Noto Sans CJK JP', 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif; font-size: 10pt;
  line-height: 1.6; color: #1b1d22; }
/* the Chinese and Korean forms of the CJK glyphs, and a Thai typeface */
:lang(zh) body { font-family: 'Noto Sans CJK SC', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif; }
:lang(ko) body { font-family: 'Noto Sans CJK KR', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; }
:lang(th) body { font-family: 'Noto Sans Thai', 'Noto Sans CJK JP', 'Leelawadee UI', 'Thonburi', sans-serif; line-height: 1.75; }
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
export async function writePdfs() {
  const browser = await launchBrowser();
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
