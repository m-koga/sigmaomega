// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Build the single-file index.html from the sources in src/
//   src/index.html     page template (placeholders: @@VERSION@@, /*@@CSS@@*/, //@@JS@@)
//   src/css/*.css      style sheet, one file for each part of the page, joined in the order of their numbers
//   src/i18n.json      translation dictionary (keys are the English strings)
//   src/changelog-old.json  the versions of the change log before 1.100.0 (put at /*@@CHANGELOG_OLD@@*/[] of
//                      010-changelog.ts)
//   src/ts/*.ts        script in TypeScript, one ES module per topic, bundled by esbuild into one script of the page
//                      (an IIFE: the names of each module stay its own). The entry imports every file in file-name
//                      order, which is the order in which their top-level code runs (each file imports only files
//                      with a lower number); 990-init.ts builds the page and is left out when the unit tests load
//                      the script. The data are put at placeholder strings: '@@I18N@@' in 020-i18n.ts (src/i18n.json),
//                      '@@CHANGELOG_OLD@@' in 010-changelog.ts (src/changelog-old.json), '@@HELP@@' in 840-help.ts.
//                      The exported names are also reachable on the page (window), read live, for the tests, the
//                      scripts that take screenshots and the console (PAGE_API below).
// Type checking is separate: npm run typecheck.
// The build also writes src/ts/element-ids.d.ts (the element type of every id; scripts/gen-element-ids.ts).
// The version number in <meta name="version"> is taken from the first entry of CHANGELOG.
//   Usage: npm run build            (writes index.html)
//          npm run build -- --check (fails if index.html is not up to date)
import fs from 'node:fs';
import * as esbuild from 'esbuild';
import * as ids from './gen-element-ids.ts'; // element type of every id, for $(id) (src/ts/element-ids.d.ts)
import path from 'node:path';
import { expandPanels } from './panels.ts'; // the panels of the plot area, from their tables

const ROOT = path.join(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'index.html');
const INIT_FILE = '990-init.ts';
// The placeholders of the data in the script (string literals, as esbuild writes them)
const I18N_MARK = '"@@I18N@@"';
// the old versions of the change log (src/changelog-old.json) in 010-changelog.ts
const CHANGELOG_OLD_MARK = '"@@CHANGELOG_OLD@@"';
// The user manual, one file per language (src/help/<lang>.html: one <section id="…" title="…"> per chapter), put
// into the script at this placeholder of src/ts/840-help.ts as {lang: [[id, title, HTML], …]}, one chapter per line
const HELP_MARK = '"@@HELP@@"';
const HELP_DIR = path.join(SRC, 'help');
// Screenshots of the user manual (scripts/help-shots.ts), put into the page at the placeholder <!--@@HELPIMG@@-->
// of src/index.html: one <script type="text/plain" data-help-img="<name>.<lang>"> per picture, holding the WebP
// file in base64 on lines of 120 characters (so that a change elsewhere never touches a long line). data-w is the
// width at which the manual shows it: pictures narrower than SHOT_WIDTH were kept at twice their size on the screen.
const HELP_IMG_DIR = path.join(SRC, 'help-img');
const HELP_IMG_MARK = '<!--@@HELPIMG@@-->\n';
// The icon (src/icon.svg): inline in the header at @@ICON@@ (without its comments and line breaks) and as the
// favicon at @@ICON_URI@@ (a data: URI)
export function icon() {
  const svg = read('icon.svg')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/>\s+</g, '><')
    .trim();
  return { svg, uri: 'data:image/svg+xml,' + encodeURIComponent(svg).replace(/%20/g, ' ') };
}
// The home-screen icon src/icon-180.png (made from src/icon.svg by npm run icon), at @@TOUCH_ICON@@ as a data: URI
export const touchIcon = () =>
  'data:image/png;base64,' + fs.readFileSync(path.join(SRC, 'icon-180.png')).toString('base64');
export const SHOT_WIDTH = 760;
// Width of a WebP picture (simple lossy, lossless or extended format)
function webpWidth(b: Buffer): number {
  const kind = b.toString('latin1', 12, 16);
  if (b.toString('latin1', 0, 4) !== 'RIFF' || b.toString('latin1', 8, 12) !== 'WEBP') throw new Error('not WebP');
  if (kind === 'VP8 ') return b.readUInt16LE(26) & 0x3fff;
  if (kind === 'VP8L') return 1 + (b.readUInt16LE(21) & 0x3fff);
  if (kind === 'VP8X') return 1 + b.readUIntLE(24, 3);
  throw new Error('unknown WebP format');
}
export function helpImages(): { key: string; w: number; b64: string }[] {
  if (!fs.existsSync(HELP_IMG_DIR)) return [];
  return fs
    .readdirSync(HELP_IMG_DIR)
    .filter(f => f.endsWith('.webp'))
    .sort()
    .map(f => {
      const b = fs.readFileSync(path.join(HELP_IMG_DIR, f)),
        w = webpWidth(b);
      return { key: f.replace(/\.webp$/, ''), w: w < SHOT_WIDTH ? Math.round(w / 2) : w, b64: b.toString('base64') };
    });
}

const read = (f: string) => fs.readFileSync(path.join(SRC, f), 'utf8');
/** The files of the style sheet (src/css), in the order of their numbers: a later rule wins over an earlier one of
 *  the same weight, so the order is that of the files */
export const cssFiles = () =>
  fs
    .readdirSync(path.join(SRC, 'css'))
    .filter(f => /^\d{3}-[\w-]+\.css$/.test(f))
    .sort();
// the style sheet of the page: its files joined, each without its license lines (written once, at the top)
function styleSheet(): string {
  const [license, ...parts] = cssFiles().map(f => read(`css/${f}`));
  return [license, ...parts.map(t => t.split('\n').slice(2).join('\n'))].join('');
}

// The script files of the page in file-name order (withInit: false leaves out the start-up file, for the unit tests)
export function scriptFiles({ withInit = true } = {}): string[] {
  return fs
    .readdirSync(path.join(SRC, 'ts'))
    .filter(f => /^\d{3}-[\w-]+\.ts$/.test(f))
    .sort()
    .filter(f => withInit || f !== INIT_FILE);
}

// The module variables that the tests and the scripts may set from outside (on the page), with the function of the
// module that sets each; the other exported names can only be read there
const PAGE_SETTERS: Record<string, [string, string]> = {
  shownPanels: ['420-layout.ts', 'setShownPanels'],
  LANG: ['020-i18n.ts', 'setLangCode'],
  scDownloads: ['400-dom.ts', 'setDownloads'],
};
// The entry of the bundle: every file in order, then their exported names put on the page (PAGE_API): a getter
// reads the module's current value (a variable may be given a new value), a setter exists only for PAGE_SETTERS.
// Two modules may not export the same name.
function entry(files: string[]): string {
  const mods = files.map((f, i) => `import * as m${i} from './${f}';`).join('\n');
  return `${mods}
const mods = [${files.map((f, i) => `['${f}', m${i}]`).join(', ')}];
const setters = { ${Object.entries(PAGE_SETTERS)
    .map(([n, [f, fn]]) => `${n}: m${files.indexOf(f)}?.${fn}`)
    .join(', ')} };
const seen = {};
for (const [file, m] of mods)
  for (const name of Object.keys(m)) {
    if (seen[name]) throw new Error(name + ' is exported by both ' + seen[name] + ' and ' + file);
    seen[name] = file;
    const set = setters[name];
    Object.defineProperty(globalThis, name, {
      get: () => m[name],
      set: set ? v => set(v) : () => { throw new TypeError(name + ' cannot be set from outside its module'); },
      configurable: true,
      enumerable: true,
    });
  }
`;
}

// The data put into the page script at placeholders of src/ts: the dictionary, the old versions of the change log
// and the user manual
function scriptData(): { name: string; mark: string; text: () => string }[] {
  const json = (f: string) => () => {
    const t = read(f).replace(/\s+$/, '');
    JSON.parse(t); // fail early on a broken file
    return t;
  };
  return [
    { name: 'dictionary (src/i18n.json)', mark: I18N_MARK, text: json('i18n.json') },
    { name: 'old change log (src/changelog-old.json)', mark: CHANGELOG_OLD_MARK, text: json('changelog-old.json') },
    { name: 'user manual (src/help)', mark: HELP_MARK, text: helpText },
  ];
}

/** A place where data was put into the script: at offset at (of the script with the data), the mark of length
 *  mark was replaced by length characters */
export interface Inserted {
  at: number;
  mark: number;
  length: number;
}
// The page script: the modules bundled by esbuild, with the data put at the placeholders. withInit: false leaves out
// the start-up file (the unit tests); sourceMap: also the source map of the bundle before the data were put in (raw),
// and the places of the data (the coverage, scripts/coverage.ts)
function buildScript({ withInit = true, sourceMap = false } = {}) {
  const files = scriptFiles({ withInit }),
    out = esbuild.buildSync({
      stdin: { contents: entry(files), resolveDir: path.join(SRC, 'ts'), sourcefile: 'page-entry.js', loader: 'js' },
      bundle: true,
      format: 'iife',
      target: 'es2022',
      charset: 'utf8',
      legalComments: 'none',
      write: false,
      outfile: path.join(ROOT, 'page.js'),
      sourcemap: sourceMap ? 'external' : false,
      sourcesContent: false,
      logLevel: 'silent',
    });
  const raw = out.outputFiles.find(o => o.path.endsWith('.js'))!.text;
  let js = raw;
  const map = sourceMap ? out.outputFiles.find(o => o.path.endsWith('.map'))!.text : null;
  // the data, each at its placeholder (exactly once), in the order of the placeholders in the script
  const data = scriptData().map(d => {
    if (js.split(d.mark).length !== 2)
      throw new Error(`the placeholder of the ${d.name} must appear exactly once in src/ts`);
    return { ...d, index: js.indexOf(d.mark) };
  });
  const inserted: Inserted[] = [];
  let shift = 0;
  for (const d of data.sort((a, b) => a.index - b.index)) {
    const v = d.text(),
      at = d.index + shift;
    js = js.slice(0, at) + v + js.slice(at + d.mark.length);
    inserted.push({ at, mark: d.mark.length, length: v.length });
    shift += v.length - d.mark.length;
  }
  return { js, files, version: version(), raw, map, inserted };
}
// The version number: the first entry of CHANGELOG in 010-changelog.ts
function version(): string {
  const m = read('ts/010-changelog.ts').match(/const CHANGELOG\b[^=]*=\s*\[[\s\S]*?\bv: *'([^']+)'/);
  if (!m) throw new Error('the version number was not found in the first entry of CHANGELOG');
  return m[1];
}

// The chapters of the user manual in each language (src/help/<lang>.html), as the text of an object literal
export function helpChapters(): Record<string, [string, string, string][]> {
  const out: Record<string, [string, string, string][]> = {};
  for (const f of fs
    .readdirSync(HELP_DIR)
    .filter(f => f.endsWith('.html'))
    .sort()) {
    const text = fs.readFileSync(path.join(HELP_DIR, f), 'utf8'),
      ch = [...text.matchAll(/^<section id="([\w-]+)" title="([^"]+)">\n([\s\S]*?)\n<\/section>$/gm)].map(
        m => [m[1], m[2], m[3]] as [string, string, string],
      );
    if (!ch.length) throw new Error(`src/help/${f}: no <section id="…" title="…"> found`);
    out[f.replace(/\.html$/, '')] = ch;
  }
  return out;
}
function helpText(): string {
  const h = helpChapters();
  return (
    '{\n' +
    Object.entries(h)
      .map(([l, ch]) => `${JSON.stringify(l)}: [\n${ch.map(c => JSON.stringify(c)).join(',\n')}\n]`)
      .join(',\n') +
    '\n}'
  );
}

// Licenses known to the build (the SPDX id in package.json → its name and text)
const LICENSES: Record<string, { name: string; url: string }> = {
  'Apache-2.0': { name: 'Apache License 2.0', url: 'https://www.apache.org/licenses/LICENSE-2.0' },
};
// The copyright notice: the author in package.json, and the years from the first to the last entry of CHANGELOG;
// and the license of package.json
export function copyright(js: string) {
  const { author, license } = JSON.parse(read('../package.json')) as { author?: string; license?: string };
  if (!author) throw new Error('package.json has no author');
  const lic = LICENSES[license ?? ''];
  if (!lic) throw new Error(`package.json: unknown license ${license}`);
  // the dates of the entries: d: '…' in 010-changelog.ts, "d": "…" in the old change log
  const years = [...js.matchAll(/\bd"?: *['"](\d{4})-\d\d-\d\d['"]/g)].map(m => Number(m[1]));
  if (!years.length) throw new Error('no dates found in CHANGELOG');
  const [y0, y1] = [Math.min(...years), Math.max(...years)];
  return { author, notice: `Copyright © ${y0 === y1 ? y0 : `${y0}–${y1}`} ${author}`, license: lic };
}

// The page
function build() {
  const { js, files, version } = buildScript();
  let html = expandPanels(read('index.html'));
  for (const ph of [
    '@@VERSION@@',
    '/*@@CSS@@*/\n',
    '//@@JS@@\n',
    HELP_IMG_MARK,
    '@@ICON@@',
    '@@ICON_URI@@',
    '@@TOUCH_ICON@@',
    '@@AUTHOR@@',
  ]) {
    if (html.split(ph).length !== 2)
      throw new Error(`the placeholder ${ph.trim()} must appear exactly once in src/index.html`);
  }
  const ic = icon(),
    cr = copyright(js);
  // the notice appears in the source, under the change log and under the manual
  for (const ph of ['@@COPYRIGHT@@', '@@LICENSE@@', '@@LICENSE_URL@@'])
    if (html.split(ph).length !== 4) throw new Error(`${ph} must appear 3 times in src/index.html`);
  html = html
    .replaceAll('@@COPYRIGHT@@', cr.notice)
    .replaceAll('@@LICENSE_URL@@', cr.license.url)
    .replaceAll('@@LICENSE@@', cr.license.name)
    .replace('@@AUTHOR@@', cr.author)
    .replace('@@VERSION@@', version)
    .replace('@@ICON_URI@@', () => ic.uri)
    .replace('@@TOUCH_ICON@@', touchIcon)
    .replace('@@ICON@@', () => ic.svg)
    .replace('/*@@CSS@@*/\n', () => styleSheet())
    .replace('//@@JS@@\n', () => js)
    .replace(HELP_IMG_MARK, () =>
      helpImages()
        .map(
          i =>
            `<script type="text/plain" data-help-img="${i.key}" data-w="${i.w}">\n` +
            i.b64.replace(/.{1,120}/g, '$&\n') +
            '</script>\n',
        )
        .join(''),
    );
  return { html, version, files: files.length };
}

if (process.argv[1] === import.meta.filename) {
  // run as a program (not imported)
  const { html, version, files } = build();
  if (process.argv.includes('--check')) {
    if (!ids.update({ check: true })) {
      console.error('src/ts/element-ids.d.ts is not up to date with the ids of the page. Run: npm run build');
      process.exit(1);
    }
    const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (cur !== html) {
      console.error('index.html is not up to date with src/. Run: npm run build');
      process.exit(1);
    }
    console.log(`index.html is up to date (v${version})`);
  } else {
    ids.update();
    fs.writeFileSync(OUT, html);
    console.log(
      `index.html built: v${version}, ${files} script files, ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`,
    );
  }
}

export { build, buildScript, INIT_FILE, I18N_MARK, CHANGELOG_OLD_MARK, version };
