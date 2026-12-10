// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The modules of src/ts are in layers, and the number of a file says its layer (LAYERS): a file imports only from
// files with a lower number, so that there are no cycles and a file can be read (and changed) knowing only the
// files below it. The basics, the model and the computing (math, definitions, state, responses, analyses, tuning,
// specifications, sweep) do not touch the page; the layers from 400 show it. Each file holds one topic, said in its
// title, and is not too long; and no function is too long.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as prettier from 'prettier';
import {
  DIR,
  DYNAMIC_LAYOUT,
  layoutWriters,
  MODULES_MD,
  elementUsers,
  hookUses,
  files as allFiles,
  importsOf,
  layerOf,
  modulesMd,
  num,
} from '../scripts/modules.ts';

const files = allFiles();
// The longest a file may be (lines): a longer one holds more than one topic and is split. The change log is data.
const MAX_FILE_LINES = 600;
const DATA_FILES = ['010-changelog.ts'];
const source = (f: string) => fs.readFileSync(path.join(DIR, f), 'utf8');
// The code without comments and string contents (enough to look for names)
const code = (s: string) =>
  s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:\\])\/\/.*$/gm, '$1')
    .replace(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g, "''");

test('every file has its own number', () => {
  const nums = files.map(num);
  assert.equal(new Set(nums).size, nums.length, files.join(', '));
});

test('every file is in a layer', () => {
  assert.deepEqual(
    files.filter(f => !layerOf(f)),
    [],
  );
  assert.ok(
    files.some(f => num(f) >= 990),
    'the start-up file',
  );
});

test('every file starts with its title (what it holds) after the license lines', () => {
  const bad = files.filter(f => !/^(?:\/\/[^\n]*\n){2}\/\* =+ \S[^\n]* =+/.test(source(f)));
  assert.deepEqual(bad, []);
});

test(`no file is longer than ${MAX_FILE_LINES} lines (one topic per file)`, () => {
  const long = files
    .filter(f => !DATA_FILES.includes(f))
    .map(f => [f, source(f).split('\n').length - 1] as const)
    .filter(([, n]) => n > MAX_FILE_LINES)
    .map(([f, n]) => `${f}: ${n} lines`);
  assert.deepEqual(long, []);
});

test('a file imports only from files with a lower number (no cycles)', () => {
  const bad: string[] = [];
  for (const f of files)
    for (const m of source(f).matchAll(/^import (?:type )?\{[^}]*\} from '\.\/([\w.-]+\.ts)';/gm)) {
      const g = m[1];
      assert.ok(files.includes(g), `${f} imports ${g}, which does not exist`);
      if (num(g) >= num(f)) bad.push(`${f} -> ${g}`);
    }
  assert.deepEqual(bad, [], 'imports from a higher-numbered file:\n' + bad.join('\n'));
});

/* A file that needs many others does too much: it is split by what it does (as the card of the self-check exercises
   into its views 915, its plant 912 and the card 920) */
const MAX_IMPORTS = 14;
test(`no file imports from more than ${MAX_IMPORTS} files`, () => {
  const many = files.map(f => [f, importsOf(f).length] as const).filter(([, n]) => n > MAX_IMPORTS);
  assert.deepEqual(many, []);
});
/* What a file exports is what the others may use; a short list keeps the rest its own. A file with more names is
   split by topic (as the range of the Bode plot 155 from the frequency response 150), or its names that belong
   together are one table (MORE_QUIZ_DEFS). The shared toolkits and the one owner of the changes of the settings
   offer more. */
const MAX_EXPORTS = 16;
const MANY_EXPORTS: Record<string, string> = {
  '030-math.ts': 'the complex numbers, polynomials and numbers that every computation uses',
  '140-settings-changes.ts': 'the one way the page changes the settings: a function for each change',
  '400-dom.ts': 'the elements, files, messages and delayed calls that every file of the page uses',
};
const exportsOf = (f: string) =>
  [...source(f).matchAll(/^export (?:async )?(?:const|let|function|interface|type|class) (\w+)/gm)].map(m => m[1]);
test(`no file exports more than ${MAX_EXPORTS} names, but the shared toolkits`, () => {
  const many = files
    .filter(f => !MANY_EXPORTS[f])
    .map(f => [f, exportsOf(f).length] as const)
    .filter(([, n]) => n > MAX_EXPORTS);
  assert.deepEqual(many, []);
  for (const f of Object.keys(MANY_EXPORTS)) assert.ok(files.includes(f), `${f} exists`);
});

/* An element of the page is read and written by one file, or by two: one that shows it (the page basics or the
   showing, below 700) and one that handles its events (the controls, 700–989). Any other file asks one of them (as
   panelsHost(), 410-view.ts, pzCanvas(), 500-pole-zero-map.ts, or helpDialog(), 840-help.ts) */
test('an element of the page is used by one file, or by the one that shows it and the one that handles it', () => {
  const bad = [...elementUsers()]
    .filter(([, u]) => u.length > 2 || (u.length === 2 && !(num(u[0]) < 700 && num(u[1]) >= 700 && num(u[1]) < 990)))
    .map(([id, u]) => `#${id}: ${u.join(', ')}`);
  assert.deepEqual(bad, []);
});

/* Each item of the layout is changed by one file (as each setting by its owner); the others call its functions (as
   applySideW(w), 790-layout.ts, or choosePreset(mode), 780-tiles.ts). The items named by a variable are those
   DYNAMIC_LAYOUT gives: the sizes of the formulas (FORMULA_PANELS) and of the metrics (METRIC_SCALE). */
test('each item of the layout is changed by one file', () => {
  const writers = layoutWriters(),
    items = [...source('../ts/types.d.ts').matchAll(/^interface Layout \{([\s\S]*?)^\}/gm)][0][1];
  const fields = [...items.matchAll(/^  (\w+)\??:/gm)].map(m => m[1]);
  assert.deepEqual(
    [...writers].filter(([, u]) => u.length > 1).map(([k, u]) => `${k}: ${u.join(', ')}`),
    [],
  );
  for (const k of writers.keys()) assert.ok(fields.includes(k), `layout.${k} is an item of Layout`);
  const dynamic = [
    ...source('545-formula-size.ts').matchAll(/size: '(\w+)'/g),
    ...source('790-layout.ts').matchAll(/: '(ms|msb)'/g),
  ].map(m => m[1]);
  assert.deepEqual([...new Set(dynamic)].sort(), Object.values(DYNAMIC_LAYOUT).flat().sort());
});

// Every hook is run by a file and added to by another (a hook nobody runs, or that nobody adds to, is removed)
test('every hook is run by one file and added to by another', () => {
  for (const [h, u] of hookUses()) {
    assert.ok(u.emit.length, `${h}: run by no file`);
    assert.ok(u.on.length, `${h}: added to by no file`);
    assert.ok(
      u.on.some(f => !u.emit.includes(f)),
      `${h}: only added to by the file that runs it`,
    );
  }
  assert.ok(hookUses().size >= 10);
});

/* The style sheet is one file for each part of the page (src/css), joined in the order of their numbers: a later rule
   wins over an earlier one of the same weight. The rules for the widths of the screen, touch screens and reduced
   motion (@media) are in the last file, so that they override the rules of every part. */
const MAX_CSS_LINES = 200;
test(`the style sheet: one file for each part, at most ${MAX_CSS_LINES} lines, the @media rules in the last`, () => {
  const dir = path.join(DIR, '..', 'css'),
    css = fs.readdirSync(dir).sort();
  assert.ok(css.length >= 5);
  for (const f of css) {
    assert.match(f, /^\d{3}-[a-z-]+\.css$/);
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    assert.match(t.split('\n')[2], /^\/\* \S.*\*\/$/, `${f}: its title on the third line`);
    assert.ok(t.split('\n').length <= MAX_CSS_LINES + 1, `${f}: at most ${MAX_CSS_LINES} lines`);
    if (f !== css.at(-1)) assert.doesNotMatch(t, /^@media/m, `${f}: its @media rules go to ${css.at(-1)}`);
  }
});

test('MODULES.md is up to date (npm run docs)', () => {
  assert.equal(fs.readFileSync(MODULES_MD, 'utf8'), modulesMd());
});

test('imports and exports have the one form the other checks read (named, from ./NNN-name.ts)', () => {
  const bad: string[] = [];
  for (const f of files) {
    const src = source(f),
      all = src.match(/^import\b/gm)?.length ?? 0,
      named = src.match(/^import (?:type )?\{[^}]*\} from '\.\/\d{3}-[\w-]+\.ts';$/gm)?.length ?? 0;
    if (all !== named) bad.push(`${f}: ${all - named} other import(s)`);
    for (const m of src.matchAll(/^export (?:\*|\{|default\b).*/gm)) bad.push(`${f}: ${m[0]}`);
  }
  assert.deepEqual(bad, []);
});

test('the basics, the model and the computing (files 010–390) do not touch the page', () => {
  const bad: string[] = [];
  for (const f of files.filter(f => !layerOf(f)?.page)) {
    const c = code(source(f));
    for (const m of c.matchAll(/\b(document|window)\s*\.|\$\(|\bbyId\(|\bcanvas\b/g)) bad.push(`${f}: ${m[0]}`);
  }
  assert.deepEqual(bad, []);
});

// The longest a function may be: a longer one is split into named parts (each with a comment saying what it does),
// so that every function can be read and tested on its own. Tables of data (the change log, the manual) are not
// functions and are not counted.
const MAX_FUNCTION_LINES = 80;
// The syntax tree of a file, from the parser Prettier formats the sources with (not part of Prettier's typed API)
const parse = (text: string) =>
  (prettier as unknown as { __debug: { parse(t: string, o: object): Promise<{ ast: unknown }> } }).__debug.parse(text, {
    parser: 'babel-ts',
  });
/** The functions of the files longer than MAX_FUNCTION_LINES, as 'file:line name: n lines' */
async function longFunctions(texts: [string, string][]): Promise<string[]> {
  const long: string[] = [];
  const walk = (n: unknown, file: string, name: string) => {
    if (!n || typeof n !== 'object') return;
    const node = n as { type?: string; loc?: { start: { line: number }; end: { line: number } } } & Record<
      string,
      unknown
    >;
    let here = name;
    if (typeof node.type === 'string' && /Function|ObjectMethod|ClassMethod/.test(node.type) && node.loc) {
      const id = (node.id as { name?: string } | undefined)?.name;
      here = id ?? name;
      const lines = node.loc.end.line - node.loc.start.line + 1;
      if (lines > MAX_FUNCTION_LINES)
        long.push(`${file}:${node.loc.start.line} ${here || '(function)'}: ${lines} lines`);
    }
    for (const [k, v] of Object.entries(node)) {
      if (k === 'loc' || k.endsWith('omments')) continue;
      const child =
        node.type === 'VariableDeclarator' && k === 'init' ? ((node.id as { name?: string }).name ?? here) : here;
      if (Array.isArray(v)) v.forEach(c => walk(c, file, child));
      else walk(v, file, child);
    }
  };
  for (const [f, text] of texts) {
    const { ast } = await parse(text);
    walk(ast, f, '');
  }
  return long;
}
test(`no function is longer than ${MAX_FUNCTION_LINES} lines`, async () => {
  const long = await longFunctions(files.map(f => [f, source(f)]));
  assert.deepEqual(long, [], `functions longer than ${MAX_FUNCTION_LINES} lines:\n` + long.join('\n'));
});

/* Settings that go together are changed together, by the file that owns them; the other files call its functions.
   The kind of plant and its dead times, the text, coefficients and unstable flag of an entered transfer function, and
   the kind of controller with the last one used other than an entered transfer function: the changes of the settings
   (140-settings-changes.ts). The parameter sweep (on, its parameter and values): 280-sweep.ts. The range of the Bode
   plot set by hand: 155-bode-range.ts. Every setting starts in defaults() (130-state.ts). */
const OWNED_SETTINGS = [
  {
    fields:
      'plant|L_custom|cNum|cDen|cNumStr|cDenStr|cUnstable|mode|lastPid|ccNum|ccDen|ccNumStr|ccDenStr|ccUnstable|ccTouched',
    owner: '140-settings-changes.ts',
  },
  { fields: 'sweep(?:\\.\\w+)?', owner: '280-sweep.ts' },
  { fields: 'wr(?:\\.\\w+)?', owner: '155-bode-range.ts' },
];
for (const { fields, owner } of OWNED_SETTINGS)
  test(`settings assigned only by their owner: ${owner}`, () => {
    const re = new RegExp(
      `\\.(?:${fields})\\s*=(?!=)|Object\\.assign\\(\\s*S\\s*,\\s*\\{[^}]*\\b(?:${fields})\\b`,
      'g',
    );
    const bad = files
      .filter(f => f !== owner && f !== '130-state.ts')
      .flatMap(f =>
        code(source(f))
          .split('\n')
          .flatMap((l, i) => (l.match(re) ? [`${f}:${i + 1}: ${l.trim()}`] : [])),
      );
    assert.deepEqual(bad, []);
  });

/* The files of the page (400 and above) do not assign the settings S: they call the functions of the file that owns
   them (140-settings-changes.ts and the computing files), so that every change of the settings is made below the page
   and can be tested without it. */
test('the files of the page do not assign the settings: they call the functions of their owners', () => {
  const re =
    /\bS(?:\.\w+|\[[^\]]+\])+\)?\s*(?:=(?![=>])|\+=|-=|\+\+|--)|\(S(?:\.\w+|\[[^\]]+\])+ as [^)]*\)\s*=(?!=)|Object\.assign\(\s*S\b/;
  const bad = files
    .filter(f => layerOf(f)?.page)
    .flatMap(f =>
      code(source(f))
        .split('\n')
        .flatMap((l, i) => (re.test(l) ? [`${f}:${i + 1}: ${l.trim()}`] : [])),
    );
  assert.deepEqual(bad, []);
});

/* The results of update() (130-state.ts) are set only by update() (620-update.ts), which gives them to the panels it
   draws: the files that show them (450–690) take them as arguments of their drawings (onPanel and the hooks 'computed'
   and 'sweepComputed') and never read them themselves; only the controls (700 and above) read them, when the user acts
   (zoom, tooltips, export). */
test('the files that show the results take them as arguments; only update() sets them', () => {
  const imports = (f: string) =>
    [...source(f).matchAll(/^import \{([^}]*)\} from '\.\/130-state\.ts';/gm)].flatMap(m =>
      m[1].split(',').map(x => x.trim()),
    );
  const bad = files.flatMap(f => {
    const names = imports(f),
      out: string[] = [];
    if (names.includes('setResults') && f !== '620-update.ts') out.push(`${f}: setResults`);
    if (names.includes('results') && num(f) >= 450 && num(f) <= 699 && f !== '620-update.ts') out.push(`${f}: results`);
    return out;
  });
  assert.deepEqual(bad, []);
});

/* The options of the plots (the curves and marks chosen with the check boxes of the panels) are kept in 410-view.ts:
   the files that draw (450–690) read them with viewOn(), never from the check boxes, so that a plot depends on the
   results, the settings and the options, not on the page. */
test('the plots read their options with viewOn(), not from the check boxes', () => {
  const bad = files
    .filter(f => num(f) >= 450 && num(f) <= 699)
    .flatMap(f =>
      code(source(f))
        .split('\n')
        .flatMap((l, i) => (/\.checked\b(?!\s*=[^=])/.test(l) ? [`${f}:${i + 1}: ${l.trim()}`] : [])),
    );
  assert.deepEqual(bad, []);
});

/* After a change of the settings, a file calls settingsChanged (620-update.ts) with the parts to build again, and does
   not call the builders of the settings panel and the formulas itself: they are called by their own files (from the
   hooks settingsChanged and settingsReplaced), by settingsChanged, and at the start and on a change of the language. */
test('the parts of the settings panel and the formulas are built again through settingsChanged', () => {
  const builders = /\b(buildPlant|buildRef|buildStatic|buildCtrlCustom|renderTeX)\(\)/,
    allowed = new Set([
      '550-formulas.ts',
      '620-update.ts',
      '700-controls.ts',
      '710-controller-input.ts',
      '730-design-controls.ts',
      '740-settings-panel.ts',
      '850-language.ts',
      '990-init.ts',
    ]);
  const bad = files
    .filter(f => !allowed.has(f))
    .flatMap(f =>
      code(source(f))
        .split('\n')
        .flatMap((l, i) => (builders.test(l) && !/function /.test(l) ? [`${f}:${i + 1}: ${l.trim()}`] : [])),
    );
  assert.deepEqual(bad, []);
});

/* A variable that can be assigned again is read by other files only through the functions of its own file (an
   accessor such as heldResponses(), pzPoints() or tuneShown()); the exceptions are read almost everywhere and set
   only by their setters: the language LANG (setLang), the shown panels (setShownPanels) and the layout (setLayout). */
test('no other file imports a variable that can be assigned again, but the language, the shown panels and the layout', () => {
  const lets = new Map<string, string>();
  for (const f of files) for (const m of source(f).matchAll(/^export let (\w+)/gm)) lets.set(m[1], f);
  const allowed = new Set(['LANG', 'shownPanels', 'layout']);
  const bad = files.flatMap(f =>
    [...source(f).matchAll(/^import \{([^}]*)\} from '\.\/([\w.-]+)';/gm)].flatMap(m =>
      m[1]
        .split(',')
        .map(x => x.trim())
        .filter(n => lets.get(n) === m[2] && !allowed.has(n))
        .map(n => `${f}: ${n} (${m[2]})`),
    ),
  );
  assert.deepEqual(bad, []);
});

/* The shared parts of the page are in 400-dom.ts: a delayed call (debounced) instead of a pair of clearTimeout and
   setTimeout, zoom and pan with the pointer (panZoom) instead of their own listeners of the wheel and the double click,
   the pointer on an element (pointerAt) and the frame of a table (tableHTML). */
// The code without comments, strings kept (to look for event names)
const codeWithStrings = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\\])\/\/.*$/gm, '$1');
test('the delayed calls and the zoom with the wheel use the shared parts of 400-dom.ts', () => {
  // (a double-click on a handle resets its size: those listeners are the handles' own)
  const bad = files
    .filter(f => f !== '400-dom.ts')
    .flatMap(f =>
      codeWithStrings(source(f))
        .split('\n')
        .flatMap((l, i) =>
          /\bclearTimeout\(|addEventListener\(\s*'wheel'/.test(l) ? [`${f}:${i + 1}: ${l.trim()}`] : [],
        ),
    );
  assert.deepEqual(bad, []);
});

// The separate windows have one owner: 420-layout.ts keeps which parts are in them, only 970-panel-windows.ts records
// it (setWindow); the others ask (inWindow, windowOf)
test('only 970-panel-windows.ts records the separate windows', () => {
  const bad = files.filter(
    f => !['420-layout.ts', '970-panel-windows.ts'].includes(f) && /\bsetWindow\b/.test(code(source(f))),
  );
  assert.deepEqual(bad, []);
});

// Whether a card of the settings panel is shown (in the settings panel or in a separate window) is asked with
// cardShown() of 420-layout.ts; only the settings panel itself (790-layout.ts) compares the card chosen there
test('whether a card is shown is asked with cardShown()', () => {
  const bad = files
    .filter(f => !['420-layout.ts', '790-layout.ts'].includes(f))
    .flatMap(f =>
      codeWithStrings(source(f))
        .split('\n')
        .flatMap((l, i) => (/layout\.scard\s*[!=]==?\s*'/.test(l) ? [`${f}:${i + 1}: ${l.trim()}`] : [])),
    );
  assert.deepEqual(bad, []);
});

/* A file exports only what is used outside it: by another file, a test, a browser test or a script. The rest of the
   file is its own, and can be changed without looking elsewhere. */
test('every export is used outside its file', () => {
  const ROOT = path.join(import.meta.dirname, '..');
  const outside = ['tests', 'ui', 'scripts']
    .flatMap(d =>
      fs
        .readdirSync(path.join(ROOT, d))
        .filter(f => f.endsWith('.ts') && f !== 'app-api.d.ts')
        .map(f => fs.readFileSync(path.join(ROOT, d, f), 'utf8')),
    )
    .join('\n');
  // types that an exported value uses, which TypeScript needs exported even when no other file names them
  const NAMED_BY_EXPORTS = ['NyqPathPoint'];
  const unused: string[] = [];
  for (const f of files) {
    const names = [...source(f).matchAll(/^export (?:async )?(?:const|let|function|interface|type|class) (\w+)/gm)];
    for (const [, n] of names) {
      const re = new RegExp(`\\b${n}\\b`);
      if (NAMED_BY_EXPORTS.includes(n)) continue;
      if (!files.some(g => g !== f && re.test(source(g))) && !re.test(outside)) unused.push(`${f}: ${n}`);
    }
  }
  assert.deepEqual(unused, []);
});

/* The development scripts (scripts/*.ts) follow the same rules of size: each starts with its title after the license
   lines, holds one topic in at most MAX_FILE_LINES lines, and has no function longer than MAX_FUNCTION_LINES. They
   start the browser only through scripts/browser.ts. */
const SCRIPTS = path.join(import.meta.dirname, '..', 'scripts');
const scripts = fs
  .readdirSync(SCRIPTS)
  .filter(f => f.endsWith('.ts'))
  .sort();
const script = (f: string) => fs.readFileSync(path.join(SCRIPTS, f), 'utf8');

test('every script starts with its title after the license lines', () => {
  assert.deepEqual(
    scripts.filter(f => !/^(?:\/\/[^\n]*\n){2}(?:\/\/|\/\*) \S/.test(script(f))),
    [],
  );
});

test(`no script is longer than ${MAX_FILE_LINES} lines`, () => {
  const long = scripts
    .map(f => [f, script(f).split('\n').length - 1] as const)
    .filter(([, n]) => n > MAX_FILE_LINES)
    .map(([f, n]) => `${f}: ${n} lines`);
  assert.deepEqual(long, []);
});

test(`no function of a script is longer than ${MAX_FUNCTION_LINES} lines`, async () => {
  const long = await longFunctions(scripts.map(f => [f, script(f)]));
  assert.deepEqual(long, [], `functions longer than ${MAX_FUNCTION_LINES} lines:\n` + long.join('\n'));
});

test('the scripts start the browser through scripts/browser.ts', () => {
  assert.deepEqual(
    scripts.filter(f => f !== 'browser.ts' && /chromium\.launch|CHROME_PATH \|\|/.test(code(script(f)))),
    [],
  );
});
