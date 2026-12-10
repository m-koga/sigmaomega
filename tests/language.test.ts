// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Adding a language (scripts/language.ts): its entry and the words of its manual are written in place, the blocks
// still in English are found, and every language of the page is complete
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { addEntry, addManualText, status, untranslated } from '../scripts/language.ts';
import { LANGUAGES } from '../src/ts/015-languages.ts';

const ROOT = path.join(import.meta.dirname, '..');
const read = (...p: string[]) => fs.readFileSync(path.join(ROOT, ...p), 'utf8');

test('a new language: its entry at the end of LANGUAGES, and its words of the manual in MANUAL_TEXT', () => {
  const src = read('src', 'ts', '015-languages.ts'),
    added = addEntry(src, 'it', 'it', 'Italiano');
  assert.match(added, /  ru: \{[^\n]*\n  it: \{ tag: 'it', name: 'Italiano', font: [^\n]*docs: 'en' \},\n\} as const/);
  assert.throws(() => addEntry(src, 'ja', 'ja', '日本語'), /already a language/);
  assert.throws(() => addEntry(src, 'IT', 'it', 'Italiano'), /small letters/);
  const text = addManualText(read('scripts', 'manual-text.ts'), 'it');
  assert.match(text, /import \{ TEXT_IT \} from '\.\/manual-text-it\.ts';\n/);
  assert.match(text, /  it: TEXT_IT,\n\} satisfies Record<MLang, ManualText>;/);
});

test('the blocks still in English: paragraphs of English words, not those that every translation keeps', () => {
  const en = '<p>The plant and the controller.</p><p>Åström and Murray, Feedback Systems.</p><p>K = 1</p>',
    ja = '<p>制御対象と制御器。</p><p>Åström and Murray, Feedback Systems.</p><p>K = 1</p>';
  assert.equal(untranslated(en, en, true, ja), 1);
  assert.equal(untranslated(en, ja, true, ja), 0);
  const md = 'The first line of the text.\n$$\n\\frac{a}{b} and the rest\n$$\nanother line in English here\n';
  assert.equal(untranslated(md, md, false, 'a\n$$\nx\n$$\nb\n'), 2);
});

test('every language of the page is complete: dictionary, manuals, words of the manual, screenshots, font', () => {
  for (const l of Object.keys(LANGUAGES)) assert.deepEqual(status(l), [], l);
});
