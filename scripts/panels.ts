// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The panels of the plot area in the page, made from their tables (PANEL_DEFS and INFO_AREAS, 125-panels.ts; PLOTS,
// 120-cards.ts) and the parts written by hand in src/index.html:
//   <!--@@PANELS@@-->                         the place of the panels
//   <template data-part="panel:KEY:title">    in place of the heading of panel KEY (also :head, :body, :after)
//   <template data-part="sec:KEY">            the content of the section of tab KEY
//   <!--plot:ID-->                            in a part: the canvas ID of PLOTS with the handle of its height
// Used by scripts/build.ts (the page) and scripts/gen-element-ids.ts (the ids of the page).
import { PLOTS } from '../src/ts/120-cards.ts';
import { INFO_AREAS, PANEL_DEFS, PANEL_TOOLS } from '../src/ts/125-panels.ts';

export const PANELS_MARK = '<!--@@PANELS@@-->';
const PART = /^[ \t]*<template data-part="([\w:]+)">\n?([\s\S]*?)\n?[ \t]*<\/template>\n/gm;

const grip = (id: string, [min, max]: readonly [number, number]) =>
  `<div class="hgrip" data-target="${id}" data-min="${min}" data-max="${max}"></div>`;
// a canvas of PLOTS and the handle of its height
function plot(id: string): string {
  const p = PLOTS[id];
  if (!p) throw new Error(`<!--plot:${id}-->: no plot ${id} in PLOTS`);
  return `<div class="plot-wrap"><canvas id="${id}" class="${p.cls}"></canvas></div>\n${grip(id, p.h)}`;
}
// the area of tabs under a panel: a section for each tab, with its part or its box
function area(a: string, part: (name: string) => string | undefined): string {
  const d = INFO_AREAS[a];
  if (!d) throw new Error(`no area ${a} in INFO_AREAS`);
  const secs = d.tabs.map(([k, , zoom, sec = {}]) => {
    const body = part(`sec:${k}`) ?? `<div class="${sec.box ?? 'zoomable'}" id="${zoom ?? sec.id}"></div>`;
    return `<div class="tsec${sec.tall ? ' tall' : ''}" data-sec="${k}">\n${body}\n</div>`;
  });
  return [
    `<div class="tinfo" id="${a}" data-area="${a}">`,
    '<div class="stabs ptabs" role="tablist"></div>',
    '<div class="tsecs">',
    ...secs,
    '</div>',
    '</div>',
    `<div class="hgrip" data-scale="${a}"></div>`,
  ].join('\n');
}
// the buttons of the title row: MATLAB and Python code, and the CSV of the data
function tools(k: string, d: PanelDef): string {
  const b = (attr: string, title: string, label?: string) =>
    `<button class="tool" ${attr} title="${title}" data-i18n-title${label ? ` data-i18n>${label}` : '>'}`;
  const out: string[] = [];
  if (d.code)
    out.push(
      b(`data-code="${k}:matlab"`, PANEL_TOOLS.matlab) + 'MATLAB</button>',
      b(`data-code="${k}:python"`, PANEL_TOOLS.python) + 'Python</button>',
    );
  if (d.csv)
    out.push(b(`data-csv="${k}"`, d.csv === true ? PANEL_TOOLS.csv : d.csv, PANEL_TOOLS.csvLabel) + '</button>');
  return out.join('');
}
// one panel: its card, title row, body (a part, its plots or its box), the part after it, and its area of tabs
function panel(k: string, d: PanelDef, part: (name: string) => string | undefined): string {
  const title = part(`panel:${k}:title`) ?? `<h2 data-i18n>${d.title ?? d.label}</h2>`,
    body =
      part(`panel:${k}:body`) ??
      (d.plots ?? []).map(plot).join('\n') +
        (d.box ? `<div class="${d.box[1]}" id="${d.box[0]}"></div>\n${grip(d.box[0], [d.box[2], d.box[3]])}` : '');
  return [
    `<div class="card tabpanel${d.cls ? ' ' + d.cls : ''}" id="panel-${k}">`,
    `<div class="h2row">${title}${part(`panel:${k}:head`) ?? ''}${tools(k, d)}</div>`,
    body,
    part(`panel:${k}:after`),
    d.info && area(d.info, part),
    '</div>',
  ]
    .filter(Boolean)
    .join('\n');
}
/** The page with the panels at their place and the parts taken out (every part must be used) */
export function expandPanels(html: string): string {
  const parts = new Map<string, string>(),
    used = new Set<string>();
  html = html.replace(PART, (_, name: string, body: string) => {
    if (parts.has(name)) throw new Error(`the part ${name} is written twice in src/index.html`);
    parts.set(
      name,
      body.replace(/<!--plot:(\w+)-->/g, (__, id: string) => plot(id)),
    );
    return '';
  });
  const part = (name: string) => {
    if (parts.has(name)) used.add(name);
    return parts.get(name);
  };
  if (html.split(PANELS_MARK).length !== 2) throw new Error(`${PANELS_MARK} must appear once in src/index.html`);
  const panels = Object.entries(PANEL_DEFS)
    .map(([k, d]) => panel(k, d, part))
    .join('\n\n');
  const unused = [...parts.keys()].filter(n => !used.has(n));
  if (unused.length) throw new Error(`parts of src/index.html with no place: ${unused.join(', ')}`);
  return html.replace(PANELS_MARK, () => panels);
}
