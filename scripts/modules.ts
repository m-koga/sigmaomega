// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The modules of src/ts: their layers, what each imports and who uses it, and the elements of the page each reads or
// writes; MODULES.md is made from them (npm run docs; tests/modules.test.ts checks that it is up to date and that the
// rules hold).
//   node scripts/modules.ts           write MODULES.md
//   node scripts/modules.ts --check   exit 1 when MODULES.md is out of date
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
export const DIR = path.join(ROOT, 'src', 'ts');
export const MODULES_MD = path.join(ROOT, 'MODULES.md');
/** The modules, in their order */
export const files = (): string[] =>
  fs
    .readdirSync(DIR)
    .filter(f => /^\d{3}-[\w-]+\.ts$/.test(f))
    .sort();
export const num = (f: string) => Number(f.slice(0, 3));
/* The layers, from the bottom: the numbers of their files (three digits; the files were numbered in tens, so that
   there is room for new files between any two), and whether they may use the page. A new file gets a free number in
   its layer, between the files it belongs with (as 785 between 780 and 790), and the other numbers do not change. */
export const LAYERS = [
  { name: 'basics', first: 10, last: 99, page: false }, // change log, translation, math, parser
  { name: 'model', first: 100, last: 149, page: false }, // definitions, settings
  { name: 'computing', first: 150, last: 399, page: false }, // responses, analyses of the loop, tuning, specs, sweep
  { name: 'page basics', first: 400, last: 449, page: true }, // elements, files, messages; view state
  { name: 'showing', first: 450, last: 699, page: true }, // plots, panels, formulas, update() and redraw()
  { name: 'controls', first: 700, last: 989, page: true }, // settings panel, interaction, layout, scenarios, help
  { name: 'start-up', first: 990, last: 999, page: true },
];
export const layerOf = (f: string) => LAYERS.find(l => num(f) >= l.first && num(f) <= l.last);
const source = (f: string) => fs.readFileSync(path.join(DIR, f), 'utf8');
/** The files a file imports from */
export const importsOf = (f: string) => [
  ...new Set([...source(f).matchAll(/^import (?:type )?\{[^}]*\} from '\.\/([\w.-]+\.ts)';/gm)].map(m => m[1])),
];
/** The title of a file: what it holds (the line after the license) */
export const titleOf = (f: string) =>
  source(f)
    .split('\n')[2]
    .replace(/^\/\*\s*=+\s*/, '')
    .replace(/\s*=+\s*(\*\/)?\s*$/, '');
/** The elements of the page a file reads or writes by their id ($('id'), byId('id'), qs('#id …'),
 *  document.getElementById('id')); ids built in the script are left out */
export function elementsOf(f: string): string[] {
  const s = source(f),
    ids = [
      ...s.matchAll(/(?:\$|byId(?:<[^>()]*>)?|getElementById)\(\s*['"`]([A-Za-z][\w-]*)['"`]\s*\)/g),
      ...s.matchAll(/(?:qs|qsAll|querySelector|querySelectorAll)(?:<[^>()]*>)?\(\s*['"`]#([A-Za-z][\w-]*)/g),
    ].map(m => m[1]);
  return [...new Set(ids)];
}
// the code of a file without its comments, and also without its strings (for the assignments it makes)
const noComments = (f: string) =>
  source(f)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1');
const code = (f: string) => noComments(f).replace(/'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g, "''");
/** The items of the layout (420-layout.ts) a file changes: assigned, deleted or changed in place (layout.h[id] = …).
 *  The items named by a variable (layout[k] = …) are the sizes of the formulas and of the metrics, which the file of
 *  the sizes changes: DYNAMIC_LAYOUT gives them. */
export const DYNAMIC_LAYOUT: Record<string, string[]> = { '980-sizes.ts': ['texFs', 'loopFs', 'ms', 'msb'] };
export function layoutWrites(f: string): string[] {
  const c = code(f),
    named = [
      ...c.matchAll(/\blayout\.(\w+)(?:\.\w+|\[[^\]]*\])*\s*(?:[-+*/?|&]{0,2}=(?!=)|\+\+|--)/g),
      ...c.matchAll(/\bdelete\s+layout\.(\w+)/g),
      ...c.matchAll(/\blayout\.(\w+)\.(?:push|splice|pop|shift|unshift)\(/g),
    ].map(m => m[1]),
    byVariable = /\blayout\[[^\]]+\]\s*=(?!=)/.test(c);
  if (byVariable && !DYNAMIC_LAYOUT[f]) named.push('[…]');
  return [...new Set([...named, ...(byVariable ? (DYNAMIC_LAYOUT[f] ?? []) : [])])];
}
/** Each item of the layout and the files that change it (420-layout.ts, which makes and reads the layout, left out) */
export function layoutWriters(): Map<string, string[]> {
  const w = new Map<string, string[]>();
  for (const f of files().filter(g => g !== '420-layout.ts'))
    for (const k of layoutWrites(f)) w.set(k, [...(w.get(k) ?? []), f]);
  return new Map([...w].sort((a, b) => a[0].localeCompare(b[0])));
}
/** Each hook (Hooks, 050-hooks.ts): the files that run it (emit) and those that add to it (on) */
export function hookUses(): Map<string, { emit: string[]; on: string[] }> {
  const hooks = [
    ...(source('050-hooks.ts').match(/interface Hooks \{([\s\S]*?)\n\}/)?.[1] ?? '').matchAll(/^  (\w+):/gm),
  ].map(m => m[1]);
  const uses = new Map(hooks.map(h => [h, { emit: [] as string[], on: [] as string[] }]));
  for (const f of files())
    for (const m of noComments(f).matchAll(/\b(emit|on)\(\s*'(\w+)'/g)) {
      const u = uses.get(m[2]) ?? { emit: [], on: [] };
      uses.set(m[2], u);
      if (!u[m[1] as 'emit' | 'on'].includes(f)) u[m[1] as 'emit' | 'on'].push(f);
    }
  return uses;
}
/** Each element of the page and the files that read or write it */
export function elementUsers(): Map<string, string[]> {
  const users = new Map<string, string[]>();
  for (const f of files()) for (const id of elementsOf(f)) users.set(id, [...(users.get(id) ?? []), f]);
  return users;
}

// the imports between the layers, as a Mermaid graph: an arrow from a layer to a layer it imports from, with the
// number of imports
function layerGraph(all: string[]): string[] {
  const count = new Map<string, number>();
  for (const f of all)
    for (const g of importsOf(f)) {
      const a = layerOf(f)!.name,
        b = layerOf(g)!.name;
      if (a !== b) count.set(`${a}|${b}`, (count.get(`${a}|${b}`) ?? 0) + 1);
    }
  const id = (n: string) => n.replace(/\W/g, '');
  return [
    '```mermaid',
    'flowchart TD',
    ...LAYERS.map(
      l => `  ${id(l.name)}["${l.name} ${String(l.first).padStart(3, '0')}–${String(l.last).padStart(3, '0')}"]`,
    ),
    ...[...count].map(([k, n]) => {
      const [a, b] = k.split('|');
      return `  ${id(a)} -->|${n}| ${id(b)}`;
    }),
    '```',
  ];
}
/** The text of MODULES.md */
export function modulesMd(): string {
  const all = files(),
    short = (f: string) => f.slice(0, 3),
    usedBy = (f: string) => {
      // the files that use it (a count when they are many)
      const u = all.filter(g => importsOf(g).includes(f)).map(short);
      return u.length > 12 ? [`${u.length} files`] : u;
    };
  const out = [
    '# Modules of SigmaOmega',
    '',
    '> Made by `npm run docs` (`scripts/modules.ts`) from the files of `src/ts`: do not edit it. The rules (a file',
    '> imports only from files with lower numbers; the files below 400 do not touch the page; at most 14 files',
    '> imported and 16 names exported by a file; an element of the page read or written by',
    '> one file, or by the one that shows it (below 700) and the one that handles its events (700–989); an item of',
    '> the layout changed by one file; every hook run and added to) are',
    '> checked by `tests/modules.test.ts`. The layers and the files are described in `README.md`.',
    '',
    '## Layers',
    '',
    'An arrow goes from a layer to a layer it imports from, with the number of imports.',
    '',
    ...layerGraph(all),
  ];
  for (const l of LAYERS) {
    const own = all.filter(f => layerOf(f) === l);
    out.push(
      '',
      `## ${l.name} (${String(l.first).padStart(3, '0')}–${String(l.last).padStart(3, '0')}${l.page ? ', the page' : ''})`,
      '',
      '| File | What it holds | Imports from | Used by |',
      '|---|---|---|---|',
      ...own.map(
        f =>
          `| \`${f}\` | ${titleOf(f).replace(/\|/g, '\\|')} | ${importsOf(f).map(short).sort().join(' ')} | ${usedBy(f).join(' ')} |`,
      ),
    );
  }
  const shared = [...elementUsers()].filter(([, u]) => u.length > 1).sort((a, b) => a[0].localeCompare(b[0]));
  out.push(
    '',
    '## Hooks',
    '',
    'A file adds what it does at a moment that another file runs (`050-hooks.ts`): the files that run each hook',
    '(`emit`) and those that add to it (`on`, in the order of the files).',
    '',
    '| Hook | Run by | Added to by |',
    '|---|---|---|',
    ...[...hookUses()].map(([h, u]) => `| \`${h}\` | ${u.emit.map(short).join(' ')} | ${u.on.map(short).join(' ')} |`),
  );
  out.push(
    '',
    '## The items of the layout and the file that changes each',
    '',
    'The layout (`420-layout.ts`: what is shown where, and the sizes) is made and read there; each of its items is',
    'changed by one file, and the others call its functions.',
    '',
    '| Item | File |',
    '|---|---|',
    ...[...layoutWriters()].map(([k, u]) => `| \`${k}\` | ${u.map(f => `\`${f}\``).join(', ')} |`),
  );
  out.push(
    '',
    '## Elements of the page shown by one file and handled by another',
    '',
    'Each is shown by the first file (below 700) and handled by the second (the controls); every other element with an id is read and written by one file only (the ids built in the script are not listed).',
    '',
    '| Element | Files |',
    '|---|---|',
    ...shared.map(([id, u]) => `| \`#${id}\` | ${u.map(f => `\`${f}\``).join(', ')} |`),
    '',
  );
  return out.join('\n');
}

if (process.argv[1] === import.meta.filename) {
  const text = modulesMd(),
    cur = fs.existsSync(MODULES_MD) ? fs.readFileSync(MODULES_MD, 'utf8') : '';
  if (process.argv.includes('--check')) {
    if (cur !== text) {
      console.error('MODULES.md is out of date (npm run docs)');
      process.exitCode = 1;
    }
  } else if (cur !== text) fs.writeFileSync(MODULES_MD, text);
}
