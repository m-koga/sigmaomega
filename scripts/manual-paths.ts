// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The files of the user manual (scripts/manual.ts), in the languages of the app
import path from 'node:path';
import { LANGUAGES } from '../src/ts/015-languages.ts';

export const ROOT = path.join(import.meta.dirname, '..');
export const MANUAL_DIR = path.join(ROOT, 'docs', 'manual');
/** every language of the page (src/ts/015-languages.ts), in its order */
export type MLang = keyof typeof LANGUAGES;
export const MANUAL_LANGS = Object.keys(LANGUAGES) as MLang[];
export const manualPath = (l: MLang) => path.join(MANUAL_DIR, `manual.${l}.md`);
export const pdfPath = (l: MLang) => path.join(MANUAL_DIR, `SigmaOmega-manual.${l}.pdf`);
