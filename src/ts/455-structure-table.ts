// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Feedforward and cascade control: the two responses and the table of their metrics ================= */
import { T } from './020-i18n.ts';
import { S } from './130-state.ts';
import { stepMetrics } from './160-simulation.ts';
import { simulateStructure, structDistMetrics } from './370-structures.ts';
import type { StructKind, StructResponse } from './370-structures.ts';
import { tableHTML } from './400-dom.ts';
import { fmtNum } from './450-plot.ts';

// the last pair of responses, computed again only when the settings change
let last: { key: string; base: StructResponse; withS: StructResponse } | null = null;
/** The responses of feedback alone and with the structure of the card, with the current settings */
export function structResponses(): { base: StructResponse; withS: StructResponse } {
  const key = JSON.stringify(S);
  if (last?.key !== key) last = { key, base: simulateStructure(false), withS: simulateStructure(true) };
  return last;
}
/** The name of the response with the structure: cascade control, or with feedforward */
export const structName = (kind: StructKind = S.ffc.kind) =>
  T(kind === 'cascade' ? 'Cascade control' : 'With feedforward');
// a metric of both responses
const pair = (a: number | null | undefined, b: number | null | undefined, d: number, u = '') =>
  [a, b].map(v => (v === null || v === undefined || !isFinite(v) ? '—' : fmtNum(v, d, u)));
/** The table of the metrics of both responses: for reference feedforward the step metrics, otherwise the effect of
 *  the disturbance; and the IAE */
export function structTable(a: StructResponse, b: StructResponse, kind: StructKind = S.ffc.kind): string {
  const rows: [string, string[]][] = [],
    name = structName(kind);
  if (a.diverged || b.diverged) return `<p class="note">${T('A response diverged.')}</p>`;
  if (kind === 'ref') {
    const m = (s: StructResponse) =>
      S.refType === 'step'
        ? stepMetrics({ T: s.T, R: s.T.map(() => S.R), Y: s.Y, U: s.U, iae: s.iae, diverged: false, substeps: 1 })
        : null;
    const ma = m(a),
      mb = m(b);
    rows.push([T('Overshoot [%]'), pair(ma?.os, mb?.os, 1)]);
    rows.push([T('Settling time (2 %) [s]'), pair(ma?.ts, mb?.ts, 3)]);
    rows.push([T('Rise time (10–90 %) [s]'), pair(ma?.rise, mb?.rise, 3)]);
  } else {
    const da = structDistMetrics(a, simulateStructure(false, S, true), S.td, S.R),
      db = structDistMetrics(b, simulateStructure(true, S, true), S.td, S.R);
    rows.push([T('Largest deviation by the disturbance'), pair(da?.dev, db?.dev, 4)]);
    rows.push([T('Recovery time [s]'), pair(da?.rec, db?.rec, 3)]);
  }
  rows.push(['IAE ∫|r − y| dt', pair(a.iae, b.iae, 4)]);
  return (
    tableHTML(
      'ft-table',
      ['', T('Feedback alone'), name],
      rows.map(([l, v]) => `<tr><td>${l}</td><td>${v[0]}</td><td>${v[1]}</td></tr>`).join(''),
      { thead: true },
    ) +
    (kind !== 'ref' && !S.dOn
      ? `<p class="note">${T('No disturbance: turn it on in System setup › Disturbance d.')}</p>`
      : kind !== 'ref' && S.td >= S.Tsim
        ? `<p class="note">${T('The disturbance time is after the simulation time.')}</p>`
        : '')
  );
}
