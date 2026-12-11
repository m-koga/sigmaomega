// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Build sigmaomega-core.js: the computing layers of SigmaOmega (the files of src/ts below 400, which do not touch the
// page, and CORE_EXTRA) as one script for other pages, such as the Web edition of the textbook "Hands-On Classical Control". It is
// an IIFE that sets globalThis.SigmaOmegaCore: every exported name of those files (read live, as on the page:
// S is the current settings), and version, the version of SigmaOmega it was built from. The same numbers as the
// simulator: the same modules, bundled by esbuild in the same order (the texts in English only).
//   Usage: npm run core                 (writes core/sigmaomega-core.js; not committed, a file of each release)
//          node scripts/build-core.ts --out <file>
import fs from 'node:fs';
import path from 'node:path';
import * as esbuild from 'esbuild';
import { CHANGELOG_OLD_MARK, I18N_MARK, buildScript, scriptFiles } from './build.ts';

const ROOT = path.join(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'src');
// the files of the computing layers: their number is below the first layer of the page (400, scripts/modules.ts);
// with them, files of the page that other pages need and that only build text from the computing layers (they import
// nothing of the page and touch no element): the SVG of the block diagrams of the reduction exercise
export const CORE_EXTRA = ['660-block-svg.ts'];
export const coreFiles = () => {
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
};

// the entry: every file in order, then their exported names on the object SigmaOmegaCore (getters, read live)
function entry(files: string[], version: string): string {
  return `${files.map((f, i) => `import * as m${i} from './${f}';`).join('\n')}
const core = { version: ${JSON.stringify(version)} };
for (const [file, m] of [${files.map((f, i) => `['${f}', m${i}]`).join(', ')}])
  for (const name of Object.keys(m)) {
    if (name in core) throw new Error(name + ' is exported twice (' + file + ')');
    Object.defineProperty(core, name, { get: () => m[name], enumerable: true });
  }
globalThis.SigmaOmegaCore = core;
`;
}

/** The script of the core and the version of SigmaOmega */
export function buildCore(): { js: string; version: string } {
  const { version } = buildScript({ withInit: false }),
    files = coreFiles();
  const out = esbuild.buildSync({
    stdin: {
      contents: entry(files, version),
      resolveDir: path.join(SRC, 'ts'),
      sourcefile: 'core-entry.js',
      loader: 'js',
    },
    bundle: true,
    format: 'iife',
    target: 'es2022',
    charset: 'utf8',
    legalComments: 'none',
    // a smaller file to download (the names of the API stay: they are the keys of SigmaOmegaCore)
    minify: true,
    write: false,
    logLevel: 'silent',
  });
  let js = out.outputFiles[0].text;
  // without the dictionary of the texts (T() gives the English text) and the old versions of the change log: the core
  // is for numbers (the other placeholders are in files of the page)
  for (const mark of [I18N_MARK, CHANGELOG_OLD_MARK]) {
    if (js.split(mark).length !== 2) throw new Error(`the placeholder ${mark} must appear exactly once in the core`);
    js = js.replace(mark, mark === I18N_MARK ? '{}' : '[]');
  }
  const head = `// SigmaOmega ${version}: the computing layers (sigmaomega-core). SPDX-License-Identifier: Apache-2.0\n// Copyright 2026 Masanobu Koga. Built by scripts/build-core.ts from https://github.com/m-koga/sigmaomega\n`;
  return { js: head + js, version };
}

if (process.argv[1] === import.meta.filename) {
  // run as a program (not imported)
  const i = process.argv.indexOf('--out'),
    file = i > 0 ? path.resolve(process.argv[i + 1]) : path.join(ROOT, 'core', 'sigmaomega-core.js');
  const { js, version } = buildCore();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, js);
  console.log(
    `${path.relative(process.cwd(), file)}: SigmaOmega ${version}, ${coreFiles().length} files, ${Math.round(js.length / 1024)} KiB`,
  );
}
