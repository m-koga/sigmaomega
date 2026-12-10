// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The user manual as Markdown and PDF, in the ten languages of the page: docs/manual/manual.<lang>.md (written by hand)
// and docs/manual/SigmaOmega-manual.<lang>.pdf (made from it; not committed: the Release workflow attaches the PDFs
// to the GitHub release of each version tag, and the Markdown links to those of the latest release). The Markdown
// has generated blocks
//   <!-- BEGIN:name --> … <!-- END:name -->
// that this script fills from the built page: the version, the table of contents, and the appendices of the plants,
// the reference signals and the design specifications. Math is TeX between $ … $ (inline) or $$ … $$ (own lines),
// as GitHub shows it; the PDF typesets it with MathJax. The script also numbers the chapters, sections, figures and
// tables in order and writes the number of each reference, a link to the heading or to the anchor of the caption:
//   section [7.3](#73-tuning-rules)   Figure [5.8](#fig-bode-asym)   <a id="fig-bode-asym"></a>**Figure 5.8** …
// (scripts/manual-refs.ts): a new section or figure needs no renumbering by hand.
//   npm run manual                 fill the blocks and write the explanatory figures
//   npm run manual -- --pdf        also write the PDFs (Chrome; fonts for Japanese, Chinese, Korean and Thai)
//   npm run manual -- --shots      take the screenshots of docs/manual/img first (needs Python 3 with Pillow)
//   node scripts/manual.ts --check exit 1 when a block is out of date (tests/manual.test.ts does the same)
// Uses CHROME_PATH, or /usr/bin/google-chrome when it exists, or Playwright's own Chromium.
import fs from 'node:fs';
import path from 'node:path';
import { fresh } from '../tests/harness.ts';
import { MANUAL_FIGURES, figureSvg } from './manual-figures.ts';
import { exampleBlock } from './manual-examples.ts';

import { MANUAL_DIR, MANUAL_LANGS, ROOT, manualPath, type MLang } from './manual-paths.ts';
import { slug } from './manual-html.ts';
import { numberManual } from './manual-refs.ts';
import { writePdfs } from './manual-pdf.ts';
import { MANUAL_TEXT } from './manual-text.ts';
import { takeShots } from './manual-shots.ts';

export { MANUAL_LANGS, manualPath, slug };
export { MANUAL_SHOTS } from './manual-shots.ts';
export { mdToHtml } from './manual-html.ts';

/* ---------------- Generated blocks ---------------- */

// \( … \) of the dictionary to $ … $
const texInline = (s: string) => s.replace(/\\\((.*?)\\\)/g, (_, m) => `$${m}$`);
const num = (v: number) => String(+v.toPrecision(6));
type App = ReturnType<typeof fresh>;
function paramText(a: App, k: string, l: MLang): string {
  const d = a.ALL_PARAMS[k as keyof typeof a.ALL_PARAMS] as ParamDef | undefined;
  if (!d) return k;
  const label = texInline(a.T(d.label));
  return MANUAL_TEXT[l].words.param(label, num(d.val), num(d.min), num(d.max));
}
function plantsBlock(a: App, l: MLang): string {
  const w = MANUAL_TEXT[l].words;
  const rows = Object.values(a.PLANTS).map(p => {
    const tf = p.tex ? `$${p.tex}$` : w.custom;
    const name = a.T(p.name) + (p.model ? ` (${w.physical})` : '');
    return `| ${name} | ${tf} | ${p.p.map(k => paramText(a, k, l)).join('<br>')} |`;
  });
  return [`| ${w.name} | ${w.tf} | ${w.params} |`, '|---|---|---|', ...rows].join('\n');
}
function refsBlock(a: App, l: MLang): string {
  const w = MANUAL_TEXT[l].words;
  const rows = Object.values(a.REF_TYPES).map(
    r => `| ${a.T(r.name)} | $${r.tex}$ | ${r.p.map(k => paramText(a, k, l)).join('<br>')} |`,
  );
  return [`| ${w.name} | ${w.signal} | ${w.params} |`, '|---|---|---|', ...rows].join('\n');
}
function specsBlock(a: App, l: MLang): string {
  const w = MANUAL_TEXT[l].words;
  const rows = Object.values(a.SPECS).map(
    s =>
      `| ${a.T(s.label).replace(/\|/g, '\\|')} | ${num(s.v)}${s.unit ? ' ' + s.unit : ''} | ${s.on ? w.yes : w.no} |`,
  );
  return [`| ${w.spec} | ${w.def} | ${w.onAtFirst} |`, '|---|---|---|', ...rows].join('\n');
}
// the headings of the tables of contents, in every language
const CONTENTS = new Set(Object.values(MANUAL_TEXT).map(t => t.contents));
function tocBlock(md: string): string {
  return md
    .split('\n')
    .filter(s => /^#{2,3} /.test(s) && !CONTENTS.has(s.slice(3)))
    .map(s => {
      const h3 = s.startsWith('### '),
        t = s.replace(/^#+ /, '');
      return h3 && !/^[A-Z0-9]+\.\d/.test(t) ? null : `${h3 ? '  ' : ''}- [${t}](#${slug(t)})`;
    })
    .filter(s => s !== null)
    .join('\n');
}
/** Where the Release workflow puts the PDFs: the files of the latest GitHub release */
export const PDF_URL = 'https://github.com/m-koga/sigmaomega/releases/latest/download/';
/** Links to the manual in the other languages and to the PDF of this one */
function langsBlock(a: App, l: MLang): string {
  const links = MANUAL_LANGS.map(k => (k === l ? a.LANGUAGES[k].name : `[${a.LANGUAGES[k].name}](manual.${k}.md)`));
  const pdf = `SigmaOmega-manual.${l}.pdf`;
  return `${links.join(' | ')} · PDF: [${pdf}](${PDF_URL}${pdf})`;
}
/** The Markdown numbered (scripts/manual-refs.ts) and with its generated blocks filled in */
export function fillBlocks(md: string, l: MLang, a: App): string {
  md = numberManual(md);
  const c = a.CHANGELOG[0];
  const blocks: Record<string, () => string> = {
    version: () => MANUAL_TEXT[l].words.version(c.v, c.d),
    plants: () => plantsBlock(a, l),
    refs: () => refsBlock(a, l),
    specs: () => specsBlock(a, l),
    toc: () => tocBlock(md),
    langs: () => langsBlock(a, l),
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
  if (process.argv.includes('--pdf')) await writePdfs();
}
