// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The user manual in Markdown (docs/manual/manual.<lang>.md, scripts/manual.ts): its generated blocks are up to date,
// its pictures exist, the manuals in every language have the same chapters, sections, figures and tables, every
// controller and tuning rule is described, and the Markdown converter of the PDF handles the forms the manual uses
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { MANUAL_LANGS, MANUAL_SHOTS, appIn, fillBlocks, manualPath, mdToHtml, slug } from '../scripts/manual.ts';
import { CAPTION, REF } from '../scripts/manual-refs.ts';
import { MANUAL_FIGURES, figureSvg } from '../scripts/manual-figures.ts';

const md = Object.fromEntries(MANUAL_LANGS.map(l => [l, fs.readFileSync(manualPath(l), 'utf8')])) as Record<
  (typeof MANUAL_LANGS)[number],
  string
>;
const dir = path.dirname(manualPath('ja'));

test('the generated blocks of the manuals are up to date (npm run manual)', () => {
  for (const l of MANUAL_LANGS) assert.equal(fillBlocks(md[l], l, appIn(l)), md[l], l);
});

test('every picture of the manuals exists, and every screenshot of the manual is used', () => {
  for (const l of MANUAL_LANGS) {
    const srcs = [...md[l].matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map(m => m[1]);
    for (const s of srcs) assert.ok(fs.existsSync(path.join(dir, s)), `${l}: ${s}`);
    for (const s of MANUAL_SHOTS) assert.ok(srcs.includes(`img/${s.name}.${l}.webp`), `${l}: ${s.name}`);
  }
});

test('the manuals in every language have the same chapters, sections, figures, tables and formulas', () => {
  const shape = (s: string) => ({
    headings: s.match(/^#{1,4} /gm)!.join(''),
    sections: [...s.matchAll(/^#{2,3} (\d+(?:\.\d+)?)/gm)].map(m => m[1]),
    figures: (s.match(/^!\[/gm) ?? []).length,
    tables: (s.match(/^\|[-|]+\|$/gm) ?? []).length,
    display: (s.match(/^\$\$$/gm) ?? []).length,
    lists: (s.match(/^\s*(\d+\.|-) /gm) ?? []).length,
  });
  for (const l of MANUAL_LANGS) assert.deepEqual(shape(md[l]), shape(md.en), l);
});

test('every link in the manuals goes to a chapter, a section or the anchor of a caption', () => {
  for (const l of MANUAL_LANGS) {
    const ids = new Set([
      ...[...md[l].matchAll(/^#{2,3} (.*)$/gm)].map(m => slug(m[1])),
      ...[...md[l].matchAll(/^<a id="([^"]+)">/gm)].map(m => m[1]),
    ]);
    const links = [...md[l].matchAll(/\]\(#([^)]+)\)/g)].map(m => m[1]);
    assert.ok(links.length > 50);
    for (const a of links) assert.ok(ids.has(a), `${l}: #${a}`);
  }
});

test('every figure and table has an anchor, and the references are the same links in every manual', () => {
  // the targets in order: captions by their anchor, headings by their position
  const targets = (s: string) => {
    const heads = [...s.matchAll(/^#{2,3} (.*)$/gm)].map(m => slug(m[1]));
    return [...s.replace(/<!-- BEGIN:toc -->[\s\S]*?<!-- END:toc -->/, '').matchAll(REF)].map(m =>
      m[2].startsWith('fig-') || m[2].startsWith('tab-') ? m[2] : heads.indexOf(m[2]),
    );
  };
  const anchors = (s: string) => [...s.matchAll(/^<a id="([^"]+)"><\/a>\*\*/gm)].map(m => m[1]);
  for (const l of MANUAL_LANGS) {
    // no caption without its anchor
    assert.deepEqual(md[l].match(/^\*\*[^*\n]+ [0-9A-Z]+\.\d+\*\*.{0,30}/gm) ?? [], [], l);
    assert.equal(md[l].match(/^<a id=.*/gm)?.filter(x => !CAPTION.test(x)).length, 0, l);
    assert.deepEqual(anchors(md[l]), anchors(md.en), l);
    assert.deepEqual(targets(md[l]), targets(md.en), l);
  }
  assert.ok(targets(md.en).length > 250);
  // the English manual writes no number of a section, figure or table without its link
  const body = md.en.replace(/<!-- BEGIN:toc -->[\s\S]*?<!-- END:toc -->|^<a id=.*?\*\*.*?\*\*|^#.*/gm, '');
  assert.deepEqual(
    body.match(/\b(?:[Ss]ections?|[Cc]hapters?|Appendix|Appendices|Figures?|Tables?) (?:\d|[A-F]\b).{0,20}/g) ?? [],
    [],
  );
});

test('every controller and tuning rule is in the manuals, by its name on the screen', () => {
  for (const l of MANUAL_LANGS) {
    const a = appIn(l);
    for (const c of Object.values(a.CONTROLLERS)) assert.ok(md[l].includes(a.T(c.label)), `${l}: ${c.label}`);
    for (const r of Object.values(a.TUNE_RULES)) assert.ok(md[l].includes(a.T(r.label)), `${l}: ${r.label}`);
  }
});

test('the converter of the PDF: headings with anchors, lists, tables, math, figures', () => {
  const h = mdToHtml(
    [
      '## 1. A *b*',
      '',
      '1. one $x_1$',
      '2. two',
      '   more',
      '',
      '3. three',
      '',
      '- a',
      '  - b',
      '',
      '| x | y |',
      '|---|---|',
      '| a \\| b | `c` |',
      '',
      '$$',
      'a_1+b_1',
      '$$',
      '',
      '![cap](img/x.webp)',
      '',
      '**Q**  ',
      'A',
    ].join('\n'),
  );
  assert.match(h, /<h2 id="1-a-b">1\. A <em>b<\/em><\/h2>/);
  // a list goes on over a blank line, as on GitHub; a list of the other kind starts a new one
  assert.match(h, /<ol><li>one \\\(x_1\\\)<\/li><li>two more<\/li><li>three<\/li><\/ol>/);
  assert.match(h, /<ul><li>a<ul><li>b<\/li><\/ul><\/li><\/ul>/);
  assert.match(h, /<td>a \| b<\/td><td><code>c<\/code><\/td>/);
  assert.match(h, /<div class="math">\\\[a_1\+b_1\\\]<\/div>/);
  assert.match(h, /<figure><img src="img\/x.webp" alt="cap"><\/figure>/);
  assert.match(h, /<p><strong>Q<\/strong><br> A<\/p>/);
  // a numbered list after a figure goes on with its number
  assert.match(mdToHtml('1. a\n\ntext\n\n3. b'), /<ol start="3"><li>b<\/li><\/ol>/);
});

test('the numbers of exercise 5 (non-minimum-phase plant) are what the simulator computes', () => {
  const a = appIn('en');
  const row = (Kp: number, Ki: number, tau: number) => {
    a.defaults();
    Object.assign(a.S, { plant: 'nmp', nmpTau: tau, mode: 'PI', Kp, Ki });
    const fr = a.freqResp(a.S),
      tf = a.gainPhaseTF('L'),
      g = a.gainPhase(tf.num, tf.den, tf.L, fr.W)!;
    return { pm: fr.pm!, wgc: fr.wgc!, lag: -a.extraLag(g, fr.wgc!)! };
  };
  // [K_P, K_I, τ, ω_gc, extra lag, phase margin] as in Table 10.2 and step 4 of the manual
  const table: [number, number, number, number, number, number][] = [
    [0.5, 0.3, 1, 0.3, 33, 61],
    [1, 0.5, 1, 0.55, 58, 46],
    [1.5, 0.75, 1, 0.93, 86, 22],
    [1, 0.5, 0, 0.49, 0, 76],
    [2, 1, 0, 0.91, 0, 66],
  ];
  for (const [Kp, Ki, tau, wgc, lag, pm] of table) {
    const r = row(Kp, Ki, tau);
    assert.ok(Math.abs(r.wgc - wgc) < 0.01, `ωgc ${Kp}: ${r.wgc}`);
    assert.ok(Math.abs(r.lag - lag) < 0.6, `lag ${Kp}: ${r.lag}`);
    assert.ok(Math.abs(r.pm - pm) < 0.6, `PM ${Kp}: ${r.pm}`);
  }
  for (const l of MANUAL_LANGS)
    for (const v of ['33°', '58°', '86°', '109.5°', '1.414']) assert.ok(md[l].includes(v), v);
});

test('the numbers of exercises 6 to 9 (physical models) are what the simulator computes', () => {
  const a = appIn('en');
  const run = (set: Record<string, unknown>) => {
    a.defaults();
    Object.assign(a.S, set);
    const fr = a.freqResp(a.S),
      sim = a.simulate(a.S);
    return { fr, m: a.stepMetrics(sim, a.S), d: a.distMetrics(sim, a.S), cl: a.computePZ(a.S).cl };
  };
  const near = (v: number | null | undefined, w: number, tol: number, what: string) =>
    assert.ok(v !== null && v !== undefined && Math.abs(v - w) < tol, `${what}: ${v}`);
  // exercise 6: the DC motor (angle); [J, ω_gc, phase margin, overshoot, settling time] as in Table 10.3
  const motor = { plant: 'motorA', mode: 'PD', Kp: 5, Kd: 2, Tsim: 10 };
  const pd = run(motor);
  near(pd.m?.os, 14.6, 0.5, 'PD overshoot');
  near(pd.fr.pm, 54.2, 0.3, 'PD phase margin');
  for (const [J, wgc, pm, os, ts] of [
    [0.05, 9.8, 44, 0, 2.0],
    [0.1, 5.7, 54, 0, 1.75],
    [0.2, 3.3, 52, 4.2, 2.0],
    [0.5, 1.8, 40, 25, 5.1],
  ]) {
    const r = run({ ...motor, dOnMeas: true, motJ: J });
    near(r.fr.wgc, wgc, 0.05, `ωgc J = ${J}`);
    near(r.fr.pm, pm, 0.5, `PM J = ${J}`);
    near(r.m?.os, os, 0.5, `overshoot J = ${J}`);
    near(r.m?.ts, ts, 0.06, `settling time J = ${J}`);
  }
  // exercise 7: the magnetic levitation; [N, phase margin] as in Table 10.4, and the offset of the PD
  const mag = { plant: 'maglev', mode: 'PD', Kp: 180, Kd: 3.6, R: 0.001, Tsim: 0.5 };
  for (const [N, pm] of [
    [20, 4.9],
    [100, 28.9],
    [200, 41.6],
    [500, 50.6],
  ])
    near(run({ ...mag, N }).fr.pm, pm, 0.1, `PM N = ${N}`);
  near(run({ ...mag, N: 500 }).m?.sse, -0.000385, 0.00001, 'offset of the PD');
  near(run({ ...mag, N: 500, mode: 'PID', Ki: 1000 }).m?.ts, 0.34, 0.01, 'settling time of the PID');
  // exercise 8: the inverted pendulum pushed at t = 1 s; [l, phase margin] as in Table 10.5
  const pend = { plant: 'pendulum', mode: 'PD', Kp: 30, Kd: 4, R: 0, dOn: true, d: 0.5, td: 1, Tsim: 5 };
  for (const [l, pm] of [
    [0.5, 34.7],
    [0.25, 32.8],
    [0.1, 24.3],
    [0.05, 18.0],
    [0.02, 11.7],
  ])
    near(run({ ...pend, pendL: l }).fr.pm, pm, 0.1, `PM l = ${l}`);
  near(run(pend).d?.dev, 0.026, 0.0005, 'tilt of the PD');
  near(run({ ...pend, mode: 'PID', Ki: 30 }).d?.rec, 1.42, 0.01, 'recovery of the PID');
  // exercise 9: the tanks; the PI that cancels the slow pole, before and after A2 = 4 m² and redesigned
  const tank = { plant: 'tanks', mode: 'PI', Kp: 1, Ki: 0.5, Tsim: 30 };
  near(run(tank).m?.os, 4.4, 0.1, 'overshoot of the PI');
  near(run(tank).fr.pm, 65.5, 0.1, 'PM of the PI');
  near(run({ ...tank, tankA2: 4 }).m?.os, 17.2, 0.1, 'overshoot with A2 = 4');
  near(run({ ...tank, tankA2: 4, Kp: 2 }).m?.ts, 8.44, 0.02, 'settling time redesigned');
  for (const l of MANUAL_LANGS)
    for (const v of ['14.35', '0.54', '−3.4 ± 62.1', '1.38', '−6.38 ± 8.08', '23.2', '1/(2*s*(*s* + 1))'])
      assert.ok(md[l].includes(v), `${l}: ${v}`);
});

test('the explanatory figures are up to date and every one is used in every manual', () => {
  for (const name of Object.keys(MANUAL_FIGURES))
    for (const l of MANUAL_LANGS) {
      const file = path.join(dir, 'fig', `${name}.${l}.svg`);
      assert.equal(fs.readFileSync(file, 'utf8'), figureSvg(name, l), `${name}.${l} (npm run manual)`);
      assert.ok(md[l].includes(`](fig/${name}.${l}.svg)`), `${l}: ${name}`);
    }
});

test('the numbers of the examples solved by hand (section 11.9) and of the figures are what the simulator computes', () => {
  const a = appIn('en');
  const loop = (num: string, den: string, Kp: number) => {
    a.defaults();
    Object.assign(a.S, { plant: 'custom', L: 0, cNum: a.parsePoly(num), cDen: a.parsePoly(den), mode: 'P', Kp });
    return a.freqResp(a.S);
  };
  const near = (v: number | null, w: number, tol: number, what: string) =>
    assert.ok(v !== null && Math.abs(v - w) < tol, `${what}: ${v}`);
  // example 1: the stability limit K = 8 of 1/(s + 1)^3, with the crossing at ω = √3
  const r = loop('1', '(s+1)^3', 8);
  near(r.gm, 0, 0.01, 'GM at K = 8');
  near(r.wpc, Math.sqrt(3), 1e-3, 'ωpc');
  // example 3: 1/(s(s + 1))
  const e3 = loop('1', 's(s+1)', 1);
  near(e3.pm, 51.8, 0.05, 'PM of example 3');
  near(e3.wgc, 0.786, 1e-3, 'ωgc of example 3');
  // example 4: 10/((s + 1)(0.1s + 1))
  const e4 = loop('10', '(s+1)(0.1s+1)', 1);
  near(e4.pm, 59.3, 0.05, 'PM of example 4');
  near(e4.wgc, 7.82, 0.005, 'ωgc of example 4');
  assert.equal(e4.gm, null);
  // Figures 11.5 and 11.6: 1/(s(s + 1)(0.5s + 1))
  const f = loop('1', 's(s+1)(0.5s+1)', 1);
  near(f.gm, 9.54, 0.01, 'GM of figure 11.5');
  near(f.pm, 32.6, 0.05, 'PM of figure 11.5');
  near(f.wpc, Math.SQRT2, 1e-3, 'ωpc of figure 11.5');
  for (const l of MANUAL_LANGS)
    // the Russian manual writes decibels as дБ
    for (const v of [
      '51.8°',
      '0.786',
      '59.3°',
      '7.82',
      '3.05',
      '32.6°',
      l === 'ru' ? '9.5 дБ' : '9.5 dB',
      '−1 < *K* < 8',
    ])
      assert.ok(md[l].includes(v), `${l}: ${v}`);
});

test('the caption of every screenshot with numbered marks explains each number, in every manual', () => {
  const circled = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮';
  for (const s of MANUAL_SHOTS.filter(s => s.marks))
    for (const l of MANUAL_LANGS) {
      const lines = md[l].split('\n'),
        i = lines.findIndex(x => x.includes(`](img/${s.name}.${l}.webp)`)),
        caption = lines.slice(i + 1).find(x => x.trim())!;
      const used = [...caption].filter(c => circled.includes(c));
      assert.deepEqual(used, [...circled.slice(0, s.marks!.length)], `${l}: ${s.name}`);
    }
});

test('every menu path (A › B) in the manuals and the help is made of names on the screen, in every language', () => {
  const dict = JSON.parse(fs.readFileSync(path.join(dir, '../../src/i18n.json'), 'utf8')) as Record<
    string,
    Record<string, string>
  >;
  const unesc = (s: string) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const paths = (l: string) => [
    ...[...md[l as 'en'].matchAll(/\*\*([^*\n]+ › [^*\n]+)\*\*/g)].map(m => m[1]),
    ...[
      ...fs
        .readFileSync(path.join(dir, `../../src/help/${l}.html`), 'utf8')
        .matchAll(/<(?:b|strong)>([^<]+ › [^<]+)<\/(?:b|strong)>/g),
    ].map(m => unesc(m[1])),
  ];
  // the way the names are written ("Menu › Item") and two fields named at once are not names on the screen
  const notNames = new Set(['Menu › Item', 'Save and load › Name, Task or note']);
  const en = paths('en');
  assert.ok(en.length > 50);
  for (const l of MANUAL_LANGS) {
    const names = new Set(Object.entries(dict).map(([k, v]) => (l === 'en' ? k : (v[l] ?? k))));
    const ps = paths(l);
    assert.equal(ps.length, en.length, l);
    ps.forEach((p, i) => {
      if (notNames.has(en[i])) return;
      for (const part of p.split(' › ')) assert.ok(names.has(part), `${l}: "${part}" in "${p}"`);
    });
  }
});
