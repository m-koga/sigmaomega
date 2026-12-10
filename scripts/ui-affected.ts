// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The browser tests that a change can affect, run alone (much quicker than all of them; CI runs all of them):
//   npm run test:ui:affected                 the changes not committed yet
//   npm run test:ui:affected -- origin/main  the changes since a commit (and those not committed)
//   npm run test:ui:affected -- --list       only list the tests
// A test file is chosen when it changed, or when it uses a name that a changed script of src/ts exports or an id
// of the page that it uses ($('id'), byId('id')) (for a script below the page, also those of the scripts that
// import it); a change of the styles or of the page adds the measured layout
// (layout-check), of the dictionary the languages (i18n), of the user manual its tests (help). A change of the shared
// parts of the tests runs all of them. The smoke tests (SMOKE) always run.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
const UI = path.join(ROOT, 'ui');
/** Run with every choice: the start of the page, the panels and the menus */
const SMOKE = ['panels.spec.ts', 'menubar.spec.ts'];
/** Files whose change concerns every browser test */
const SHARED = ['ui/fixtures.ts', 'ui/global-setup.ts', 'playwright.config.ts', 'scripts/build.ts'];

const git = (...a: string[]) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' });
/** The files changed since base (and the new files not yet added) */
export function changedFiles(base = 'HEAD'): string[] {
  const out = git('diff', '--name-only', base) + git('ls-files', '--others', '--exclude-standard');
  return [...new Set(out.split('\n').filter(Boolean))];
}
// The names that a script of src/ts gives to the others and to the tests: its exports and the ids it looks up
function namesOf(file: string): string[] {
  if (!fs.existsSync(path.join(ROOT, file))) return [];
  const s = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const exports = [...s.matchAll(/^export (?:async )?(?:function|const|let|class)\s+(\w+)/gm)].map(m => m[1]);
  const lists = [...s.matchAll(/^export const \{([^}]*)\}/gm)].flatMap(m => m[1].split(',').map(x => x.trim()));
  const ids = [...s.matchAll(/(?:\$|byId(?:<[^>]*>)?)\(\s*'([\w-]+)'/g)].map(m => m[1]);
  return [...new Set([...exports, ...lists, ...ids])].filter(n => n.length > 2);
}
// The scripts of src/ts that import file
function importers(file: string): string[] {
  const dir = path.join(ROOT, 'src', 'ts'),
    base = path.basename(file);
  return fs
    .readdirSync(dir)
    .filter(f => /^\d{3}-/.test(f) && fs.readFileSync(path.join(dir, f), 'utf8').includes(`from './${base}'`))
    .map(f => `src/ts/${f}`);
}
/** The test files of ui/ that the changed files can affect (all of them when null) */
export function affectedSpecs(changed: string[]): string[] | null {
  const specs = fs.readdirSync(UI).filter(f => f.endsWith('.spec.ts'));
  if (changed.some(f => SHARED.includes(f))) return null;
  const chosen = new Set<string>(SMOKE);
  const text = new Map(specs.map(f => [f, fs.readFileSync(path.join(UI, f), 'utf8')]));
  for (const f of changed) {
    if (f.startsWith('ui/') && f.endsWith('.spec.ts')) chosen.add(path.basename(f));
    else if (['ui/layout-problems.ts', 'src/index.html'].includes(f) || f.startsWith('src/css/'))
      chosen.add('layout-check.spec.ts');
    else if (f === 'src/i18n.json') chosen.add('i18n.spec.ts');
    else if (f.startsWith('src/help/') || f.startsWith('src/help-img/')) chosen.add('help.spec.ts');
    else if (/^src\/ts\/\d{3}-[\w-]+\.ts$/.test(f)) {
      // a file below the page (computing, model) is seen in the tests through the files of the page that use it
      const names = [f, ...(Number(path.basename(f).slice(0, 3)) < 400 ? importers(f) : [])].flatMap(namesOf);
      if (!names.length) continue;
      const re = new RegExp(`\\b(?:${names.map(n => n.replace(/[$]/g, '\\$')).join('|')})\\b`);
      for (const [spec, t] of text) if (re.test(t)) chosen.add(spec);
    }
  }
  return [...chosen].filter(f => text.has(f)).sort();
}

if (process.argv[1] === import.meta.filename) {
  const args = process.argv.slice(2),
    base = args.find(a => !a.startsWith('--')),
    changed = changedFiles(base),
    specs = affectedSpecs(changed);
  console.log(`changed: ${changed.length} files; tests: ${specs ? specs.join(' ') : 'all (a shared part changed)'}`);
  if (args.includes('--list')) process.exit(0);
  const r = spawnSync('npx', ['playwright', 'test', ...(specs ?? []).map(f => `ui/${f}`)], {
    cwd: ROOT,
    stdio: 'inherit',
  });
  process.exit(r.status ?? 1);
}
