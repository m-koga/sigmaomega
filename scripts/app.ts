// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// What the shared development scripts need to know of this app (the one file of them that is the app's own; see
// REUSE.md): its names, its sister app, and how its core is made. The scripts listed in SHARED (scripts/shared.ts)
// are the same file in LambdaPhi and SigmaOmega and take everything particular from here.
import fs from 'node:fs';
import path from 'node:path';
import * as esbuild from 'esbuild';
import { CHANGELOG_OLD_MARK, I18N_MARK, scriptFiles, version } from './build.ts';

const SRC = path.join(import.meta.dirname, '..', 'src');

// the files of the computing layers: their number is below the first layer of the page (400, scripts/modules.ts);
// with them, files of the page that other pages need and that only build text from the computing layers (they import
// nothing of the page and touch no element): the SVG of the block diagrams of the reduction exercise
export const CORE_EXTRA = ['660-block-svg.ts'];
function coreFiles(): string[] {
  const all = scriptFiles({ withInit: false }),
    core = all.filter(f => Number(f.slice(0, 3)) < 400);
  for (const f of CORE_EXTRA) {
    const src = fs.readFileSync(path.join(SRC, 'ts', f), 'utf8'),
      deps = [...src.matchAll(/from '\.\/([^']+)'/g)].map(m => m[1]);
    if (!all.includes(f)) throw new Error(`${f}: no such file`);
    if (deps.some(d => !core.includes(d)) || /\b(document|window|localStorage)\b/.test(src))
      throw new Error(`${f} must import only the computing layers and touch no page to be in the core`);
  }
  return [...core, ...CORE_EXTRA];
}

// the bundle of the core: the modules by esbuild in the same order as the page, minified (the names of the API stay:
// they are the names of the module and the keys of the global), without the dictionary of the texts (T() gives the
// English text) and the old versions of the change log (the core is for numbers)
function coreBundle(entry: string, format: 'iife' | 'esm'): string {
  const out = esbuild.buildSync({
    stdin: { contents: entry, resolveDir: path.join(SRC, 'ts'), sourcefile: 'core-entry.js', loader: 'js' },
    bundle: true,
    format,
    target: 'es2022',
    charset: 'utf8',
    legalComments: 'none',
    minify: true,
    write: false,
    logLevel: 'silent',
  });
  let js = out.outputFiles[0].text;
  for (const mark of [I18N_MARK, CHANGELOG_OLD_MARK]) {
    if (js.split(mark).length !== 2) throw new Error(`the placeholder ${mark} must appear exactly once in the core`);
    js = js.replace(mark, mark === I18N_MARK ? '{}' : '[]');
  }
  return js;
}

export const APP = {
  /** the name of the app, as the page shows it */
  name: 'SigmaOmega',
  /** the title of the page */
  title: 'SigmaOmega — Classical Control Simulator',
  /** its repository on GitHub */
  repo: 'm-koga/sigmaomega',
  /** the folder of the sister app, cloned next to this one */
  sister: 'lambdaphi',
  /** the version of the app (the newest of the change log) */
  version,
  /** the core: the computing layers for other pages and programs (scripts/build-core.ts) */
  core: {
    /** the global the script of the core sets */
    global: 'SigmaOmegaCore',
    /** the name of its files (.js, .mjs, .d.mts, .d.ts) */
    file: 'sigmaomega-core',
    /** the files of src/ts in it, in order */
    files: coreFiles,
    /** the files of global types its declarations need (the types shared by the page script, with no import) */
    globalTypes: ['types.d.ts'],
    /** the bundle of an entry of those files: a script or an ES module */
    bundle: coreBundle,
  },
};
