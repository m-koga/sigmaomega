// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The files of the user manual (scripts/manual.ts), in the ten languages of the app
import path from 'node:path';

export const ROOT = path.join(import.meta.dirname, '..');
export const MANUAL_DIR = path.join(ROOT, 'docs', 'manual');
export const MANUAL_LANGS = ['ja', 'en', 'fr', 'de', 'es', 'pt', 'ru', 'zh', 'ko', 'th'] as const;
export type MLang = (typeof MANUAL_LANGS)[number];
export const manualPath = (l: MLang) => path.join(MANUAL_DIR, `manual.${l}.md`);
export const pdfPath = (l: MLang) => path.join(MANUAL_DIR, `SigmaOmega-manual.${l}.pdf`);
