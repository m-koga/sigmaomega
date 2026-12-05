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
import path from 'node:path';
import { fresh } from '../tests/harness.ts';
import { MANUAL_FIGURES, figureSvg } from './manual-figures.ts';
import { exampleBlock } from './manual-examples.ts';

import { MANUAL_DIR, MANUAL_LANGS, ROOT, manualPath, type MLang } from './manual-paths.ts';
import { slug } from './manual-html.ts';
import { writePdfs } from './manual-pdf.ts';
import { takeShots } from './manual-shots.ts';

export { MANUAL_LANGS, manualPath, slug };
export { MANUAL_SHOTS } from './manual-shots.ts';
export { mdToHtml } from './manual-html.ts';

/* ---------------- Generated blocks ---------------- */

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
