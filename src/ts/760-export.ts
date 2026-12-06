// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Export of results (CSV, PNG) ================= */
import { APP_VERSION } from './010-changelog.ts';
import { T } from './020-i18n.ts';
import { numStr } from './030-math.ts';
import { paramSym } from './100-parameters.ts';
import { PLANTS } from './110-kinds.ts';
import { S, refValue, results } from './130-state.ts';
import { spWeights } from './150-frequency.ts';
import { ctrlTF, loopTFs } from './170-loop.ts';
import type { LoopTFKey } from './170-loop.ts';
import { copyText, saveFile, toast } from './400-dom.ts';
import { viewOn } from './410-view.ts';
import { plantAlone } from './460-time-plot.ts';
import { twoDofShown } from './550-formulas.ts';

/** A cell of a CSV file */
type CsvCell = string | number | null | undefined;
const csvNum = (v: number | null | undefined) =>
  v === null || v === undefined || !isFinite(v) ? '' : String(+(+v).toPrecision(8));
const csvRow = (a: CsvCell[]) =>
  a
    .map(x =>
      typeof x === 'number' ? csvNum(x) : /[",\n]/.test(String(x)) ? `"${String(x).replace(/"/g, '""')}"` : String(x),
    )
    .join(',');
const csvText = (rows: CsvCell[][]) => '﻿' + rows.map(csvRow).join('\r\n') + '\r\n'; // BOM so that Excel reads UTF-8
// Time response: t, r, y, u (and y, u of each value of the parameter sweep)
// plant: the output of the plant alone (open loop) when it is shown, empty where it stopped (diverged)
export function timeCSV(sim: SimResult, sweep: SweepRun[] | null, plant: number[] | null = null): string {
  const sw = (sweep || []).filter(r => r.sim.T.length === sim.T.length),
    p = S.sweep.p,
    nm = (v: number) => `${paramSym(p)}=${numStr(v)}`;
  const head = [
    't',
    'r',
    'y',
    'u',
    ...sw.map(r => `y (${nm(r.v)})`),
    ...sw.map(r => `u (${nm(r.v)})`),
    ...(plant ? ['y (plant alone)'] : []),
  ];
  const rows: CsvCell[][] = [head];
  for (let i = 0; i < sim.T.length; i++)
    rows.push([
      sim.T[i],
      sim.R[i],
      sim.Y[i],
      sim.U[i],
      ...sw.map(r => r.sim.Y[i]),
      ...sw.map(r => r.sim.U[i]),
      ...(plant ? [i < plant.length ? plant[i] : ''] : []),
    ]);
  return csvText(rows);
}
// The plant alone (shown alone): time, its input (the signal set as the reference) and its output
export function plantCSV(t: number[], y: number[]): string {
  const rows: CsvCell[][] = [['t', 'u', 'y']];
  t.forEach((v, i) => rows.push([v, refValue(v), y[i]]));
  return csvText(rows);
}
// Frequency response: gains [dB] and phases [deg] of L, P, C, S, T, Gyd, Gyr
export function freqCSV(fr: FreqResult): string {
  const sets: [string, { mag: number[]; ph: number[] }][] = [
    ['L', { mag: fr.mag, ph: fr.ph }],
    ['P', fr.P],
    ['C', fr.C],
    ['S', fr.S],
    ['T', fr.T],
    ['Gyd', fr.D],
    ['Gyr', fr.Gyr],
  ];
  const rows: CsvCell[][] = [['omega [rad/s]', ...sets.flatMap(([n]) => [`|${n}| [dB]`, `arg ${n} [deg]`])]];
  for (let i = 0; i < fr.W.length; i++) rows.push([fr.W[i], ...sets.flatMap(([, s]) => [s.mag[i], s.ph[i]])]);
  return csvText(rows);
}
// Nyquist plot: real and imaginary parts of L(jω)
export function nyqCSV(fr: FreqResult): string {
  const rows: CsvCell[][] = [['omega [rad/s]', 'Re L', 'Im L']];
  for (let i = 0; i < fr.W.length; i++) rows.push([fr.W[i], fr.Lc[i][0], fr.Lc[i][1]]);
  return csvText(rows);
}
// Nichols chart: frequency, phase and gain of L
export function nichCSV(fr: FreqResult): string {
  const rows: CsvCell[][] = [['omega [rad/s]', 'phase L [deg]', 'gain L [dB]']];
  for (let i = 0; i < fr.W.length; i++) rows.push([fr.W[i], fr.ph[i], fr.mag[i]]);
  return csvText(rows);
}
// Poles and zeros: kind, real part, imaginary part, damping ratio, natural frequency
export function pzCSV(pz: PZResult): string {
  const rows: CsvCell[][] = [['kind', 'Re', 'Im', 'zeta', 'omega_n [rad/s]']];
  (
    [
      ['plant pole', pz.pp],
      ['plant zero', pz.pz],
      ['controller pole', pz.cp],
      ['controller zero', pz.cz],
      ['closed-loop pole', pz.cl],
    ] as [string, Complex[]][]
  ).forEach(([k, list]) =>
    list.forEach(z => {
      const w = Math.hypot(z[0], z[1]);
      rows.push([k, z[0], z[1], w > 1e-12 ? -z[0] / w : '', w]);
    }),
  );
  if (pz.pade) rows.push(['note: dead time is approximated by a 3rd-order Pade approximation', '', '', '', '']);
  return csvText(rows);
}
/* ---- Transfer functions as coefficients: one row for each polynomial, the coefficients in columns of the powers of s
   (highest first, aligned across the rows), with whether the polynomial is multiplied by the dead time e^{-Ls} ---- */
/** A polynomial of a transfer function: its name, its part, whether it has the factor e^{-Ls}, and its coefficients */
type PolyRow = [name: string, part: string, delay: boolean, p: Poly];
function polyCSV(rows: PolyRow[], L: number, note: string): string {
  const deg = Math.max(0, ...rows.map(r => r[3].length - 1)),
    head: CsvCell[] = ['transfer function', 'part', 'times exp(-L s)', 'L [s]'];
  for (let k = deg; k >= 0; k--) head.push(k === 0 ? 's^0' : `s^${k}`);
  const out: CsvCell[][] = [head];
  rows.forEach(([name, part, d, p]) =>
    out.push([name, part, d ? 'yes' : 'no', d ? L : '', ...Array(deg + 1 - p.length).fill(''), ...p]),
  );
  out.push([`note: ${note}`]);
  return csvText(out);
}
// The panel "Transfer functions P(s), C(s)": P(s) = N(s) e^{-Ls}/D(s), C(s), and C_r(s) with a 2-DOF PID
export function tfCSV(st: State = S): string {
  const p = PLANTS[st.plant].tf(st),
    c = ctrlTF(st),
    rows: PolyRow[] = [
      ['P(s)', 'numerator', p.L > 0, p.num],
      ['P(s)', 'denominator', false, p.den],
      ['C(s)', 'numerator', false, c.num],
      ['C(s)', 'denominator', false, c.den],
    ];
  if (twoDofShown()) {
    const r = ctrlTF(st, spWeights(st));
    rows.push(['Cr(s)', 'numerator', false, r.num], ['Cr(s)', 'denominator', false, r.den]);
  }
  return polyCSV(rows, p.L, 'G(s) = numerator / denominator; coefficients in descending powers of s');
}
// The panel "Loop transfer functions": all five, each as N(s) e^{-Ls}/(D0(s) + D1(s) e^{-Ls}), not reduced
export function loopCSV(st: State = S): string {
  const g = loopTFs(st),
    names: [LoopTFKey, string][] = [
      ['L', 'L(s)'],
      ['S', 'S(s)'],
      ['T', 'T(s)'],
      ['R', 'Gyr(s)'],
      ['D', 'Gyd(s)'],
    ],
    rows: PolyRow[] = [];
  let L = 0;
  names.forEach(([k, name]) => {
    const f = g[k];
    L = f.L;
    rows.push([name, 'numerator', f.delay, f.num], [name, 'denominator', false, f.den0]);
    if (f.den1.length) rows.push([name, 'denominator', true, f.den1]);
  });
  return polyCSV(
    rows,
    L,
    'G(s) = numerator / (sum of the denominator rows); coefficients in descending powers of s; common factors are not cancelled',
  );
}
/* ---- The transfer functions as code to paste into MATLAB (Control System Toolbox) or Python (python-control) ---- */
type CodeLang = 'matlab' | 'python';
// a polynomial as an array of the language: [6 41 20] or [6, 41, 20]
const codeArr = (p: Poly, lang: CodeLang) => `[${p.map(v => csvNum(v) || '0').join(lang === 'matlab' ? ' ' : ', ')}]`;
/** The code that defines P(s), C(s) (and C_r(s) with a 2-DOF PID), and with loop the five transfer functions of the
 *  loop. MATLAB keeps the dead time (InputDelay; the loop built with feedback); python-control has no dead time, so
 *  it is replaced by a third-order Padé approximation, as in the pole-zero computations of the simulator */
export function tfCode(lang: CodeLang, loop: boolean, st: State = S): string {
  const p = PLANTS[st.plant].tf(st),
    c = ctrlTF(st),
    two = twoDofShown(),
    r = two ? ctrlTF(st, spWeights(st)) : null,
    m = lang === 'matlab',
    cm = m ? '%' : '#',
    out: string[] = [
      `${cm} SigmaOmega ${APP_VERSION}: ${loop ? 'loop transfer functions' : 'transfer functions P(s), C(s)'}`,
    ];
  if (m) {
    out.push(
      p.L > 0
        ? `P = tf(${codeArr(p.num, lang)}, ${codeArr(p.den, lang)}, 'InputDelay', ${csvNum(p.L)});`
        : `P = tf(${codeArr(p.num, lang)}, ${codeArr(p.den, lang)});`,
      `C = tf(${codeArr(c.num, lang)}, ${codeArr(c.den, lang)});`,
    );
    if (r) out.push(`Cr = tf(${codeArr(r.num, lang)}, ${codeArr(r.den, lang)});  % acting on the reference`);
    if (loop)
      out.push(
        'L = C*P;',
        'S = feedback(1, L);',
        'T = feedback(L, 1);',
        `Gyr = ${r ? 'Cr*feedback(P, C)' : 'feedback(L, 1)'};`,
        'Gyd = feedback(P, C);',
      );
  } else {
    out.push('import control as ct', '');
    if (p.L > 0)
      out.push(
        `# the dead time e^(-${csvNum(p.L)}s) by a 3rd-order Pade approximation (python-control has no dead time)`,
        `nd, dd = ct.pade(${csvNum(p.L)}, 3)`,
        `P = ct.tf(${codeArr(p.num, lang)}, ${codeArr(p.den, lang)}) * ct.tf(nd, dd)`,
      );
    else out.push(`P = ct.tf(${codeArr(p.num, lang)}, ${codeArr(p.den, lang)})`);
    out.push(`C = ct.tf(${codeArr(c.num, lang)}, ${codeArr(c.den, lang)})`);
    if (r) out.push(`Cr = ct.tf(${codeArr(r.num, lang)}, ${codeArr(r.den, lang)})  # acting on the reference`);
    if (loop)
      out.push(
        'L = C * P',
        'S = ct.feedback(ct.tf(1, 1), L)',
        'T = ct.feedback(L, 1)',
        `Gyr = ${r ? 'Cr * ct.feedback(P, C)' : 'ct.feedback(L, 1)'}`,
        'Gyd = ct.feedback(P, C)',
      );
  }
  return out.join('\n') + '\n';
}
// Copies the code of a panel (data-code="tf:matlab" and the like) to the clipboard; where that is not possible, the
// code is saved as a file (.m or .py)
async function exportCode(panel: string, lang: CodeLang) {
  const text = tfCode(lang, panel === 'loop'),
    name = `${panel === 'loop' ? 'loop_transfer_functions' : 'transfer_functions'}.${lang === 'matlab' ? 'm' : 'py'}`,
    what = lang === 'matlab' ? 'MATLAB' : 'Python';
  if (await copyText(text)) {
    toast(T('Copied as {lang} code: paste it into {lang}.', { lang: what }));
    return;
  }
  const r = await saveFile(name, text, 'text/plain');
  if (r === 'saved') toast(T('Saved as "{f}" (usually in the Downloads folder)', { f: name }));
  else if (r === 'unavailable') toast(T('Could not save the file here.'), true);
}
document.querySelectorAll<HTMLElement>('[data-code]').forEach(b =>
  b.addEventListener('click', () => {
    const [panel, lang] = b.dataset.code!.split(':');
    exportCode(panel, lang as CodeLang);
  }),
); // selected by [data-code]
/** The CSV file of a panel: its text and file name, or null when there is nothing to save yet */
type CsvFile = { text: string; name: string } | null;
// The CSV file behind each button data-csv="KEY" in the title of a panel (a new plot with data to save gets an entry
// here and such a button; tests/kinds.test.ts checks that they match)
export const CSV_EXPORTS: Record<string, () => CsvFile> = {
  time: () => {
    const { sim, sweep } = results();
    if (!sim) return null;
    if (viewOn('diagPlant')) {
      const s = plantAlone()[0];
      return { text: plantCSV(s.x, s.y), name: 'plant_response.csv' };
    }
    return { text: timeCSV(sim, sweep, plantAlone()[0]?.y ?? null), name: 'time_response.csv' };
  },
  bode: () => {
    const { fr, frB } = results();
    return fr && { text: freqCSV(frB || fr), name: 'frequency_response.csv' };
  },
  nyq: () => {
    const fr = results().fr;
    return fr && { text: nyqCSV(fr), name: 'nyquist.csv' };
  },
  nich: () => {
    const fr = results().fr;
    return fr && { text: nichCSV(fr), name: 'nichols.csv' };
  },
  pz: () => {
    const pz = results().pz;
    return pz && { text: pzCSV(pz), name: 'poles_zeros.csv' };
  },
  tf: () => ({ text: tfCSV(), name: 'transfer_functions.csv' }),
  loop: () => ({ text: loopCSV(), name: 'loop_transfer_functions.csv' }),
};
async function exportCSV(kind: string) {
  const f = CSV_EXPORTS[kind]?.();
  if (!f) return;
  const { text, name } = f;
  const r = await saveFile(name, text, 'text/csv');
  if (r === 'saved') toast(T('Saved as "{f}" (usually in the Downloads folder)', { f: name }));
  else if (r === 'unavailable') {
    const ok = await copyText(text.replace(/^﻿/, ''));
    toast(
      ok
        ? T('This page cannot save files. The data was copied to the clipboard instead; paste it into a spreadsheet.')
        : T('Could not save the file here.'),
      !ok,
    );
  }
}
document
  .querySelectorAll<HTMLElement>('[data-csv]')
  .forEach(b => b.addEventListener('click', () => exportCSV(b.dataset.csv!))); // selected by [data-csv]
