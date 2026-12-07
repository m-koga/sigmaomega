// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Test coverage of the page script (src/ts/*.ts)
//   npm run coverage            unit tests and browser tests
//   npm run coverage -- --unit  unit tests only (no browser needed)
// The unit tests are run with V8 coverage (NODE_V8_COVERAGE), the browser tests with Playwright's
// JavaScript coverage (COV_DIR, see ui/fixtures.ts). The ranges are mapped back to the source files with the source
// map of the bundle (scripts/build.ts): a piece of the source counts as run when the code built from it ran.
// Output: a table on the console, coverage/summary.json, coverage/uncovered.txt (functions never run) and
// coverage/uncovered-lines.txt (code lines not run, by file, as ranges).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { buildScript, scriptFiles } from './build.ts';

const ROOT = path.join(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'coverage');
const unitOnly = process.argv.includes('--unit');

// ---- run the tests with coverage
function run(cmd: string, args: string[], env: Record<string, string>): boolean {
  const r = spawnSync(cmd, args, {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, ...env },
    shell: process.platform === 'win32',
  });
  return r.status === 0;
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'unit'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'ui'), { recursive: true });
let ok = run(process.execPath, [path.join(import.meta.dirname, 'build.ts')], {});
ok = run(process.execPath, ['--test', 'tests/*.test.ts'], { NODE_V8_COVERAGE: path.join(OUT, 'unit') }) && ok;
if (!unitOnly) {
  ok = run('npx', ['playwright', 'test'], { COV_DIR: path.join(OUT, 'ui') }) && ok;
}

// ---- the page scripts and their source maps
// The unit tests run the script without 990-init.ts, the browser tests the page: two bundles, each with its map.
/** A piece of the bundle built from one place of a source file: [from, to) offsets in the script of the page (with
 *  the data), and the place in the source (file, line from 1, column from 0) */
interface Piece {
  from: number;
  to: number;
  file: string;
  line: number;
  col: number;
}
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
/** The numbers of one segment of a source map (base-64 VLQ) */
function vlq(seg: string): number[] {
  const out: number[] = [];
  let v = 0,
    shift = 0;
  for (const ch of seg) {
    const d = B64.indexOf(ch);
    v += (d & 31) << shift;
    if (d & 32) shift += 5;
    else {
      out.push(v & 1 ? -(v >> 1) : v >> 1);
      v = shift = 0;
    }
  }
  return out;
}
/** The pieces of a bundle, in the order of the script (only those built from src/ts/NNN-*.ts) */
function pieces(withInit: boolean): { js: string; pieces: Piece[] } {
  const b = buildScript({ withInit, sourceMap: true }),
    map = JSON.parse(b.map!) as { sources: string[]; mappings: string },
    names = map.sources.map(s => path.basename(s)),
    files = new Set(scriptFiles()),
    lineStart = [0];
  for (let i = 0; i < b.raw.length; i++) if (b.raw[i] === '\n') lineStart.push(i + 1);
  // an offset of the bundle before the data were put in → the offset in the script (null: in a placeholder)
  const shifted = (o: number): number | null => {
    let d = 0;
    for (const x of b.inserted) {
      const at = x.at - d; // the place of the placeholder before the data
      if (o >= at + x.mark) d += x.length - x.mark;
      else if (o >= at) return null;
    }
    return o + d;
  };
  const raw: { at: number; file: string; line: number; col: number }[] = [];
  let src = 0,
    line = 0,
    col = 0;
  map.mappings.split(';').forEach((l, gl) => {
    let gc = 0;
    for (const seg of l.split(',')) {
      if (!seg) continue;
      const v = vlq(seg);
      gc += v[0];
      if (v.length < 4) continue;
      src += v[1];
      line += v[2];
      col += v[3];
      raw.push({ at: lineStart[gl] + gc, file: names[src], line: line + 1, col });
    }
  });
  const out: Piece[] = [];
  raw.forEach((r, k) => {
    const from = shifted(r.at),
      to = shifted(k + 1 < raw.length ? raw[k + 1].at : b.raw.length);
    // (the namespace object of each module, made by the bundler for the entry, is mapped to the start of the file,
    // which is a comment line: not code of the file)
    const ns = r.line === 1 && r.col === 0;
    if (from !== null && to !== null && to > from && files.has(r.file) && !ns) out.push({ ...r, from, to });
  });
  return { js: b.js, pieces: out };
}
const unitScript = pieces(false),
  pageScript = pieces(true);
/** The piece of a bundle that holds an offset (the last one starting at or before it) */
function pieceAt(ps: Piece[], o: number): Piece | undefined {
  let lo = 0,
    hi = ps.length - 1,
    r = -1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (ps[m].from <= o) {
      r = m;
      lo = m + 1;
    } else hi = m - 1;
  }
  return r >= 0 && o < ps[r].to ? ps[r] : undefined;
}

// ---- merge the coverage of each run, by place in the source
// V8 coverage of one script: functions with their ranges (offsets in the script) and call counts
interface V8Range {
  startOffset: number;
  endOffset: number;
  count: number;
}
interface V8Script {
  url?: string;
  source?: string;
  functions: { functionName: string; ranges: V8Range[] }[];
}
const key = (p: { file: string; line: number; col: number }) => `${p.file}:${p.line}:${p.col}`;
/** Coverage by place in the source ("file:line:col"): the code characters built from it and whether they ran, and
 *  the functions starting there with their call counts */
interface Coverage {
  code: Map<string, { chars: number; hit: boolean }>;
  fn: Map<string, { name: string; count: number }>;
}
function collect(dir: string, kind: 'unit' | 'ui'): Coverage {
  const { js, pieces: ps } = kind === 'unit' ? unitScript : pageScript,
    cov: Coverage = { code: new Map(), fn: new Map() },
    covered = new Uint8Array(js.length);
  let seen = false;
  if (fs.existsSync(dir))
    for (const file of fs.readdirSync(dir)) {
      const d = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
      for (const r of (Array.isArray(d) ? d : d.result || []) as V8Script[]) {
        let base = 0;
        if (kind === 'unit') {
          if (!String(r.url).includes('page script')) continue;
        } else {
          if (!r.source || !r.source.includes(js)) continue;
          base = r.source.indexOf(js);
        }
        seen = true;
        // a character ran if the innermost range containing it ran at least once
        const ranges = r.functions
          .flatMap(f => f.ranges)
          .sort((a, b) => b.endOffset - b.startOffset - (a.endOffset - a.startOffset));
        const cnt = new Int8Array(js.length).fill(-1);
        for (const g of ranges) {
          const v = g.count > 0 ? 1 : 0;
          for (let i = Math.max(0, g.startOffset - base), e = Math.min(js.length, g.endOffset - base); i < e; i++)
            cnt[i] = v;
        }
        for (let i = 0; i < js.length; i++) if (cnt[i] === 1) covered[i] = 1;
        for (const f of r.functions) {
          const g = f.ranges[0],
            p = pieceAt(ps, g.startOffset - base);
          if (!p || g.endOffset - g.startOffset >= js.length - 1) continue; // the whole script
          const e = cov.fn.get(key(p)) || { name: f.functionName, count: 0 };
          e.count += g.count;
          cov.fn.set(key(p), e);
        }
      }
    }
  if (!seen) return cov;
  // each piece: its code characters (not blanks) and whether its first one ran
  for (const p of ps) {
    const text = js.slice(p.from, p.to),
      k = text.search(/\S/);
    if (k < 0) continue;
    const e = cov.code.get(key(p)) || { chars: 0, hit: false };
    e.chars += text.replace(/\s/g, '').length;
    e.hit ||= covered[p.from + k] === 1;
    cov.code.set(key(p), e);
  }
  return cov;
}
const unit = collect(path.join(OUT, 'unit'), 'unit');
const ui = unitOnly ? null : collect(path.join(OUT, 'ui'), 'ui');
/** Both runs together: a place ran if it ran in either (its size is the larger of the two) */
function merge(a: Coverage, b: Coverage | null): Coverage {
  if (!b) return a;
  const code = new Map(a.code),
    fn = new Map(a.fn);
  for (const [k, e] of b.code) {
    const x = code.get(k);
    code.set(k, x ? { chars: Math.max(x.chars, e.chars), hit: x.hit || e.hit } : e);
  }
  for (const [k, e] of b.fn) {
    const x = fn.get(k);
    fn.set(k, { name: x?.name || e.name, count: (x?.count ?? 0) + e.count });
  }
  return { code, fn };
}
const all = merge(unit, ui);

// ---- per file: code lines (a line counts as run if the code of its first place ran), code characters, functions
const FILES = scriptFiles();
const place = (k: string) => {
  const [file, line, col] = k.split(':');
  return { file, line: Number(line), col: Number(col) };
};
/** Counts of one file: code lines, code characters and functions, and how many of them ran */
interface Row {
  file: string;
  lines: number;
  linesHit: number;
  chars: number;
  charsHit: number;
  fns: number;
  fnsHit: number;
}
/** The code lines of each file, each with whether its first place ran */
function linesOf(c: Coverage): Map<string, Map<number, { col: number; hit: boolean }>> {
  const by = new Map(FILES.map(f => [f, new Map<number, { col: number; hit: boolean }>()]));
  for (const [k, e] of c.code) {
    const p = place(k),
      m = by.get(p.file)!,
      x = m.get(p.line);
    if (!x || p.col < x.col) m.set(p.line, { col: p.col, hit: e.hit });
  }
  return by;
}
function measure(c: Coverage): Row[] {
  const lines = linesOf(c);
  return FILES.map(file => {
    const r: Row = { file, lines: 0, linesHit: 0, chars: 0, charsHit: 0, fns: 0, fnsHit: 0 };
    for (const x of lines.get(file)!.values()) {
      r.lines++;
      if (x.hit) r.linesHit++;
    }
    for (const [k, e] of c.code)
      if (place(k).file === file) {
        r.chars += e.chars;
        if (e.hit) r.charsHit += e.chars;
      }
    for (const [k, e] of c.fn)
      if (place(k).file === file) {
        r.fns++;
        if (e.count > 0) r.fnsHit++;
      }
    return r;
  });
}
const pct = (a: number, b: number) => (b ? (100 * a) / b : 100);
const total = (rows: Row[]) =>
  rows.reduce(
    (t, r) => {
      for (const k of ['lines', 'linesHit', 'chars', 'charsHit', 'fns', 'fnsHit'] as const) t[k] += r[k];
      return t;
    },
    { file: 'TOTAL', lines: 0, linesHit: 0, chars: 0, charsHit: 0, fns: 0, fnsHit: 0 } as Row,
  );
const rUnit = measure(unit),
  rUi = ui ? measure(ui) : null,
  rAll = measure(all);
const f1 = (v: number) => v.toFixed(1).padStart(6) + '%';
console.log('\nCoverage of src/ts (code characters; lines and functions for all tests together)\n');
console.log(
  'file'.padEnd(22) +
    'unit'.padStart(8) +
    (ui ? 'browser'.padStart(9) + 'all'.padStart(8) : '') +
    '   lines   functions',
);
[...rAll, total(rAll)].forEach((r, i) => {
  const u = i < rAll.length ? rUnit[i] : total(rUnit),
    b = rUi && (i < rAll.length ? rUi[i] : total(rUi));
  console.log(
    r.file.padEnd(22) +
      f1(pct(u.charsHit, u.chars)) +
      (b ? ' ' + f1(pct(b.charsHit, b.chars)) + f1(pct(r.charsHit, r.chars)) : '') +
      ' ' +
      f1(pct(r.linesHit, r.lines)) +
      '   ' +
      `${r.fnsHit}/${r.fns}`.padStart(7),
  );
});

// ---- files
const summary = {
  unitOnly,
  files: rAll.map((r, i) => ({ ...r, unit: rUnit[i], browser: rUi ? rUi[i] : null })),
  total: total(rAll),
};
fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify(summary, null, 1));
const never = [...all.fn]
  .filter(([, e]) => e.count === 0)
  .map(([k, e]) => ({ ...place(k), name: e.name }))
  .sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.col - b.col)
  .map(p => `src/ts/${p.file}:${p.line}  ${p.name || '(anonymous)'}`);
fs.writeFileSync(path.join(OUT, 'uncovered.txt'), never.join('\n') + '\n');
console.log(`\nFunctions never run: ${never.length} (listed in coverage/uncovered.txt)`);

// Code lines not run (the first character of the line not covered), as ranges per file
const allLines = linesOf(all);
const lineRanges = FILES.map(file => {
  const lines = [...allLines.get(file)!]
    .filter(([, x]) => !x.hit)
    .map(([n]) => n)
    .sort((a, b) => a - b);
  const ranges: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    let j = i;
    while (j + 1 < lines.length && lines[j + 1] === lines[j] + 1) j++;
    ranges.push(i === j ? `${lines[i]}` : `${lines[i]}-${lines[j]}`);
    i = j;
  }
  return `src/ts/${file}: ${ranges.join(', ') || '—'}`;
});
fs.writeFileSync(path.join(OUT, 'uncovered-lines.txt'), lineRanges.join('\n') + '\n');
if (!ok) {
  console.error('Some tests failed.');
  process.exit(1);
}
