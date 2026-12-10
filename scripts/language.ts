// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The languages of the page (src/ts/015-languages.ts): adding one, and what is left to translate in each.
//   npm run language                               what each language still lacks
//   npm run language -- add <code> <tag> <name>    add a language: its entry in LANGUAGES, and its user manual in the
//                                                  app, Markdown manual and words of the generated parts, copied from
//                                                  English (to translate); the steps left are printed
// A language is complete when the tests pass: every dictionary entry, the same structure of the manuals as English,
// its screenshots (npm run shots -- <code>; npm run manual -- --shots) and, for a script other than Latin, its font.
import fs from 'node:fs';
import path from 'node:path';
import { LANGUAGES } from '../src/ts/015-languages.ts';
import { DICT } from './i18n.ts';

const ROOT = path.join(import.meta.dirname, '..');
const at = (...p: string[]) => path.join(ROOT, ...p);
const LANGS_FILE = at('src', 'ts', '015-languages.ts'),
  TEXT_FILE = at('scripts', 'manual-text.ts');
const read = (f: string) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null);
const constName = (code: string) => `TEXT_${code.toUpperCase()}`;

/** The source of 015-languages.ts with a new language at the end of LANGUAGES (the change log in English) */
export function addEntry(src: string, code: string, tag: string, name: string): string {
  if (!/^[a-z]{2,3}$/.test(code)) throw new Error(`the code of a language is two or three small letters: ${code}`);
  if (new RegExp(`^  ${code}: \\{`, 'm').test(src)) throw new Error(`${code} is already a language`);
  const end = src.indexOf('} as const satisfies');
  if (end < 0) throw new Error('the end of LANGUAGES was not found');
  const entry = `  ${code}: { tag: '${tag}', name: '${name.replace(/'/g, "\\'")}', font: '"Noto Sans JP",sans-serif', docs: 'en' },\n`;
  return src.slice(0, end) + entry + src.slice(end);
}
/** The source of manual-text.ts with the words of a new language imported and listed in MANUAL_TEXT */
export function addManualText(src: string, code: string): string {
  const c = constName(code),
    imp = `import { ${c} } from './manual-text-${code}.ts';\n`,
    lastImport = src.lastIndexOf("from './manual-text-");
  const lineEnd = src.indexOf('\n', lastImport) + 1,
    table = src.indexOf('} satisfies Record<MLang, ManualText>;');
  if (lastImport < 0 || table < 0) throw new Error('MANUAL_TEXT was not found in manual-text.ts');
  return src.slice(0, lineEnd) + imp + src.slice(lineEnd, table) + `  ${code}: ${c},\n` + src.slice(table);
}
/** The blocks of a text that are still the English ones: lines (Markdown) or elements (HTML) of at least three
 *  English words that are the same in both, at the same place, and differ in a translation known to be complete
 *  (those it keeps, such as references, need no translation) */
export function untranslated(en: string, other: string, html: boolean, done: string): number {
  const blocks = (s: string) =>
    html
      ? [...s.matchAll(/<(p|li|td|h4|dt|dd|figcaption|caption)\b[^>]*>([\s\S]*?)<\/\1>/g)].map(m => m[2])
      : s
          .replace(/<!-- BEGIN:(\w+) -->[\s\S]*?<!-- END:\1 -->|^\$\$$[\s\S]*?^\$\$$/gm, '')
          .split('\n')
          .filter(x => x.trim() && !/^(!\[|\$\$|\|[-:| ]+\|$|```)/.test(x));
  const a = blocks(en),
    b = blocks(other),
    c = blocks(done);
  const words = (s: string) => (s.replace(/<[^>]+>|\$[^$]*\$|\\[a-zA-Z]+/g, '').match(/\b[a-z]{2,}\b/g) ?? []).length;
  return b.filter((x, i) => x === a[i] && x !== c[i] && words(x) >= 3).length;
}
/** What one language still lacks, one line each (none: complete) */
export function status(code: string): string[] {
  const out: string[] = [];
  const dict = JSON.parse(fs.readFileSync(DICT, 'utf8')) as Record<string, Record<string, string>>;
  if (code !== 'en') {
    const miss = Object.values(dict).filter(t => !t[code]).length;
    if (miss)
      out.push(
        `dictionary: ${miss} of ${Object.keys(dict).length} entries untranslated (npm run i18n -- translate ${code} <file>)`,
      );
  }
  const docs: [string, string, boolean][] = [
    ['src/help', `${code}.html`, true],
    ['docs/manual', `manual.${code}.md`, false],
  ];
  for (const [dir, f, html] of docs) {
    const t = read(at(dir, f));
    if (t === null) out.push(`${dir}/${f}: missing`);
    else if (code !== 'en') {
      // Japanese is the translation known to be complete (for itself, Chinese)
      const other = (l: string) => read(at(dir, f.replace(code, l)))!,
        n = untranslated(other('en'), t, html, other(code === 'ja' ? 'zh' : 'ja'));
      if (n) out.push(`${dir}/${f}: ${n} blocks still in English`);
    }
  }
  if (!read(at('scripts', `manual-text-${code}.ts`))) out.push(`scripts/manual-text-${code}.ts: missing`);
  else if (code !== 'en' && /Contents/.test(read(at('scripts', `manual-text-${code}.ts`))!))
    out.push(`scripts/manual-text-${code}.ts: still in English`);
  for (const [dir, cmd] of [
    ['src/help-img', `npm run shots -- ${code}`],
    ['docs/manual/img', 'npm run manual -- --shots'],
  ]) {
    const n = (l: string) => fs.readdirSync(at(dir)).filter(f => f.endsWith(`.${l}.webp`)).length;
    if (n(code) < n('en')) out.push(`${dir}: ${n(code)} of ${n('en')} screenshots (${cmd})`);
  }
  // a font other than the Japanese one (for a script other than Latin) must be loaded by the page
  const fonts = [...LANGUAGES[code as 'en'].font.matchAll(/"([^"]+)"/g)].map(m => m[1].replace(/ /g, '+'));
  for (const f of fonts)
    if (!read(at('src', 'index.html'))!.includes(`family=${f}:`)) out.push(`font ${f}: not in the Google Fonts link`);
  return out;
}

function add([code, tag, name]: string[]) {
  if (!code || !tag || !name) throw new Error('npm run language -- add <code> <tag> <name>');
  fs.writeFileSync(LANGS_FILE, addEntry(fs.readFileSync(LANGS_FILE, 'utf8'), code, tag, name));
  const copies: [string, string][] = [
    [at('src', 'help', 'en.html'), at('src', 'help', `${code}.html`)],
    [at('docs', 'manual', 'manual.en.md'), at('docs', 'manual', `manual.${code}.md`)],
  ];
  for (const [from, to] of copies) if (!fs.existsSync(to)) fs.copyFileSync(from, to);
  const text = at('scripts', `manual-text-${code}.ts`);
  if (!fs.existsSync(text))
    fs.writeFileSync(
      text,
      fs
        .readFileSync(at('scripts', 'manual-text-en.ts'), 'utf8')
        .replace(/in English/, `in ${name} (from English: to translate)`)
        .replace(/TEXT_EN/g, constName(code)),
    );
  fs.writeFileSync(TEXT_FILE, addManualText(fs.readFileSync(TEXT_FILE, 'utf8'), code));
  console.log(`${code} added. Left to do:
  - the translations of the dictionary: a file {"English": "…", …} for npm run i18n -- translate ${code} <file>
  - src/help/${code}.html, docs/manual/manual.${code}.md and scripts/manual-text-${code}.ts: translate them (copies of English)
  - its font, for a script other than Latin: font in src/ts/015-languages.ts, the Google Fonts link of
    src/index.html and the font of the PDF in scripts/manual-pdf.ts
  - npm run build, then the screenshots: npm run shots -- ${code} and npm run manual -- --shots
  - npm run language shows what is still left; npm test checks it all`);
}

if (process.argv[1] === import.meta.filename) {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === 'add') add(args);
  else {
    let left = 0;
    for (const l of Object.keys(LANGUAGES) as (keyof typeof LANGUAGES)[]) {
      const s = status(l);
      left += s.length;
      console.log(`${l} (${LANGUAGES[l].name}): ${s.length ? '\n  ' + s.join('\n  ') : 'complete'}`);
    }
    process.exitCode = left ? 1 : 0;
  }
}
