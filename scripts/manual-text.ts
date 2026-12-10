// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The words of the generated parts of the user manual in each language: the version line and the appendix tables
// (scripts/manual.ts), the worked examples of chapter 8 (manual-examples.ts) and the labels of the explanatory
// figures (manual-figures.ts). One file per language (manual-text-<lang>.ts); the figures fall back to English.
import { TEXT_DE } from './manual-text-de.ts';
import { TEXT_EN } from './manual-text-en.ts';
import { TEXT_ES } from './manual-text-es.ts';
import { TEXT_FR } from './manual-text-fr.ts';
import { TEXT_JA } from './manual-text-ja.ts';
import { TEXT_KO } from './manual-text-ko.ts';
import { TEXT_PT } from './manual-text-pt.ts';
import { TEXT_RU } from './manual-text-ru.ts';
import { TEXT_TH } from './manual-text-th.ts';
import { TEXT_ZH } from './manual-text-zh.ts';

import type { MLang } from './manual-paths.ts';

type S = string;
export interface ManualText {
  /** the heading of the table of contents (left out of the contents themselves) */
  contents: S;
  /** the tables of the appendices and the version line */
  words: {
    version: (v: S, d: S) => S;
    name: S;
    tf: S;
    params: S;
    physical: S;
    custom: S;
    signal: S;
    spec: S;
    def: S;
    onAtFirst: S;
    yes: S;
    no: S;
    /** a parameter with its default and the range of its slider */
    param: (label: S, v: S, min: S, max: S) => S;
  };
  /** the worked examples of chapter 8 */
  ex: {
    head: (n: number) => S;
    problem: S;
    step: (i: number) => S;
    answers: S;
    none: S;
    sep: S;
    hidden: S;
    cands: (c: S) => S;
    blocks: S;
    yform: S;
    setup: S;
    example: S;
    then: (h: S, c: S) => S;
    unstable: S;
    dist: (d: S, td: S) => S;
    sat: (u: S) => S;
    tdof: S;
    specs: S;
    colon: S;
  };
  /** the estimation exercises of chapter 8 */
  est: {
    step: (K: S, T: S, L: S, y: S, t: S) => S;
    lags: (K: S, db: S, w1: S, w2: S, T1: S, T2: S) => S;
    dead: (K: S, db: S, w1: S, T: S, ph: S, L: S) => S;
    second: (K: S, db: S, wn: S, pk: S, z: S) => S;
  };
  /** the labels of the figures, by their English text ({name} for a value put in by the figure) */
  fig: Record<string, S>;
}

export const MANUAL_TEXT = {
  ja: TEXT_JA,
  en: TEXT_EN,
  fr: TEXT_FR,
  de: TEXT_DE,
  es: TEXT_ES,
  pt: TEXT_PT,
  ru: TEXT_RU,
  zh: TEXT_ZH,
  ko: TEXT_KO,
  th: TEXT_TH,
} satisfies Record<MLang, ManualText>;
export type TextLang = keyof typeof MANUAL_TEXT;

/** A label of a figure in a language, with its values put in: fig(l, 'gain margin GM = {gm} dB', { gm: '6.0' }) */
export function figText(l: TextLang, en: string, vars: Record<string, string> = {}): string {
  const t = MANUAL_TEXT[l].fig[en] ?? en;
  return t.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);
}
