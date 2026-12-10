// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Languages: the languages of the page ================= */
/** The display languages, in the order of the language menu. The one list of the languages: the dictionary, the
 * user manual in the app and the Markdown manual, the scripts and the tests take theirs from it. To add a language,
 * npm run language -- add <code> <tag> <name> (scripts/language.ts) writes its entry here and the files of its
 * manuals from the English ones, and npm run language lists what is left to translate.
 *   tag: lang attribute of the page; name: its name in the menu, in that language; font: font of the plots;
 *   docs: language of the change log ('en' shows a note that it is in English; the user manual is in every
 *   language: src/help/<lang>.html) */
export const LANGUAGES = {
  ja: { tag: 'ja', name: '日本語', font: '"Noto Sans JP",sans-serif', docs: 'ja' },
  en: { tag: 'en', name: 'English', font: '"Noto Sans JP",sans-serif', docs: 'en' },
  zh: { tag: 'zh-Hans', name: '中文（简体）', font: '"Noto Sans SC","Noto Sans JP",sans-serif', docs: 'en' },
  ko: { tag: 'ko', name: '한국어', font: '"Noto Sans KR","Noto Sans JP",sans-serif', docs: 'en' },
  th: { tag: 'th', name: 'ไทย', font: '"Noto Sans Thai","Noto Sans JP",sans-serif', docs: 'en' },
  fr: { tag: 'fr', name: 'Français', font: '"Noto Sans JP",sans-serif', docs: 'en' },
  de: { tag: 'de', name: 'Deutsch', font: '"Noto Sans JP",sans-serif', docs: 'en' },
  es: { tag: 'es', name: 'Español', font: '"Noto Sans JP",sans-serif', docs: 'en' },
  pt: { tag: 'pt', name: 'Português', font: '"Noto Sans JP",sans-serif', docs: 'en' },
  ru: { tag: 'ru', name: 'Русский', font: '"Noto Sans JP",sans-serif', docs: 'en' },
} as const satisfies Record<string, { tag: string; name: string; font: string; docs: 'ja' | 'en' }>;
