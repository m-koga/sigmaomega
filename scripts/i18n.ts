// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The dictionary src/i18n.json: one entry a line, "English key": {"ja": …, "zh": …, …}, the languages in the order
// of LANG_ORDER, the entries in the order they were added.
//   npm run i18n -- format            rewrite the dictionary in this form
//   npm run i18n -- add <file.json>   add the entries of a file ({"key": {"ja": …, …}, …}); a key already there is an error
//   npm run i18n -- set <file.json>   add or replace the entries of a file
//   npm run i18n -- translate <lang> <file.json>   set the translations of one language ({"English": "…", …})
//   npm run i18n -- remove <key> …    remove entries
//   npm run i18n -- unused            list the keys no source file uses (to review before removing them)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGUAGES } from '../src/ts/015-languages.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const DICT = join(ROOT, 'src', 'i18n.json');
/** The languages of the dictionary, in the order of each entry: those of the page but English, the key */
export const LANG_ORDER = (Object.keys(LANGUAGES) as (keyof typeof LANGUAGES)[]).filter(l => l !== 'en');
export type Dict = Record<string, Record<string, string>>;

/** The dictionary as text in its one form: each entry on its own line, its languages in LANG_ORDER */
export function formatDict(d: Dict): string {
  const lines = Object.entries(d).map(([k, tr]) => {
    // a language being added may still lack translations (npm run language lists them; the tests ask for all)
    const extra = Object.keys(tr).filter(l => !(LANG_ORDER as readonly string[]).includes(l));
    if (extra.length) throw new Error(`"${k}": unknown ${extra.join(', ')}`);
    const ordered = Object.fromEntries(LANG_ORDER.filter(l => typeof tr[l] === 'string').map(l => [l, tr[l]]));
    return `${JSON.stringify(k)}: ${JSON.stringify(ordered)}`;
  });
  return `{\n${lines.join(',\n')}\n}\n`;
}
export const readDict = (): Dict => JSON.parse(readFileSync(DICT, 'utf8'));
const writeDict = (d: Dict) => writeFileSync(DICT, formatDict(d));
const readEntries = (file: string): Dict => JSON.parse(readFileSync(file, 'utf8'));

// The keys no source file uses: a key is used when its text appears (as written in JSON, or with the escapes of a
// TypeScript string) in a source, HTML or test file
function unused(d: Dict): string[] {
  const files = [
    ...readdirSync(join(ROOT, 'src', 'ts')).map(f => join(ROOT, 'src', 'ts', f)),
    join(ROOT, 'src', 'index.html'),
    ...readdirSync(join(ROOT, 'tests')).map(f => join(ROOT, 'tests', f)),
  ].filter(f => /\.(ts|html)$/.test(f) && !f.endsWith('010-changelog.ts'));
  const text = files.map(f => readFileSync(f, 'utf8')).join('\n'),
    plain = text.replace(/\\\\/g, '\\').replace(/\\'/g, "'");
  return Object.keys(d).filter(k => !text.includes(k) && !plain.includes(k));
}

function main(argv: string[]) {
  const [cmd, ...args] = argv,
    d = readDict();
  if (cmd === 'format') writeDict(d);
  else if (cmd === 'add' || cmd === 'set') {
    const add = readEntries(args[0]);
    for (const [k, tr] of Object.entries(add)) {
      if (cmd === 'add' && k in d) throw new Error(`"${k}" is already in the dictionary (use set to replace it)`);
      d[k] = tr;
    }
    writeDict(d);
    console.log(`${Object.keys(add).length} entries ${cmd === 'add' ? 'added' : 'set'}`);
  } else if (cmd === 'translate') {
    // the translations of one language for entries already there: {"English": "translation", …}
    const [lang, file] = args,
      tr = JSON.parse(readFileSync(file, 'utf8')) as Record<string, string>;
    if (!(LANG_ORDER as readonly string[]).includes(lang)) throw new Error(`${lang} is not a language of the page`);
    for (const [k, t] of Object.entries(tr)) {
      if (!(k in d)) throw new Error(`"${k}" is not in the dictionary`);
      d[k][lang] = t;
    }
    writeDict(d);
    console.log(`${Object.keys(tr).length} translations into ${lang} set`);
  } else if (cmd === 'remove') {
    for (const k of args) {
      if (!(k in d)) throw new Error(`"${k}" is not in the dictionary`);
      delete d[k];
    }
    writeDict(d);
    console.log(`${args.length} entries removed`);
  } else if (cmd === 'unused') console.log(unused(d).join('\n'));
  else {
    console.error(
      'usage: npm run i18n -- format | add <file.json> | set <file.json> | translate <lang> <file.json> | remove <key> … | unused',
    );
    process.exitCode = 2;
  }
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main(process.argv.slice(2));
