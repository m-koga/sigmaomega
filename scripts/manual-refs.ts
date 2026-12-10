// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The numbers of the user manual: chapters, sections, figures and tables, and the references to them (scripts/manual.ts)
import { slug } from './manual-html.ts';

/** A caption: an anchor `fig-…` or `tab-…`, then its label and number in bold */
export const CAPTION = /^<a id="((fig|tab)-[\w-]+)"><\/a>\*\*(.+?) ([0-9A-Z]+)\.(\d+)\*\*/;
/** A reference: the number of a chapter, section, appendix, figure or table as a link to it */
export const REF = /\[([0-9A-Z]+(?:\.\d+)?)\]\(#([^)\s]+)\)/g;

interface Heading {
  num: string;
  slug: string;
  /** the anchor of the title without its number, which stays when the number changes */
  key: string;
}
/** The word of the appendices in this manual (as in "## Appendix A. …"; Japanese "## 付録 A …") */
const appendixWord = (lines: string[]) => lines.map(s => s.match(/^## ([\p{L}\p{M}]+) A\.? /u)?.[1]).find(Boolean);

/** Number the chapters (`## N.`), appendices (`## Appendix X.`), sections (`### N.M`) and the figures and
 *  tables of each chapter in order; returns the lines and the targets of the references */
function numberLines(lines: string[]) {
  const app = appendixWord(lines),
    heads: Heading[] = [],
    captions = new Map<string, string>();
  let ch = '',
    nch = 0,
    napp = 0,
    sec = 0,
    count = { fig: 0, tab: 0 },
    code = false;
  // a heading: its line, and its number (without the word of the appendices) as a target
  const head = (level: string, num: string, label: string, title: string) => {
    heads.push({ num, slug: slug(`${label}${title}`), key: slug(title) });
    return `${level} ${label}${title}`;
  };
  const out = lines.map(s => {
    if (s.startsWith('```')) code = !code;
    if (code) return s;
    let m: RegExpMatchArray | null;
    if ((m = s.match(/^## \d+\. (.*)$/))) {
      [ch, sec, count] = [String(++nch), 0, { fig: 0, tab: 0 }];
      return head('##', ch, `${ch}. `, m[1]);
    }
    if (app && (m = s.match(/^## (\S+) [A-Z](\.?) (.*)$/)) && m[1] === app) {
      [ch, sec, count] = [String.fromCharCode(65 + napp++), 0, { fig: 0, tab: 0 }];
      return head('##', ch, `${app} ${ch}${m[2]} `, m[3]);
    }
    if ((m = s.match(/^### [0-9A-Z]+\.\d+ (.*)$/))) return head('###', `${ch}.${++sec}`, `${ch}.${sec} `, m[1]);
    if ((m = s.match(CAPTION))) {
      const num = `${ch}.${++count[m[2] as 'fig' | 'tab']}`;
      captions.set(m[1], num);
      return s.replace(CAPTION, `<a id="${m[1]}"></a>**${m[3]} ${num}**`);
    }
    return s;
  });
  return { out, heads, captions };
}

/** The heading a reference points to: the one whose title the anchor ends with (the longest such title),
 *  so that a reference still finds its section after the number changed */
function findHeading(heads: Heading[], anchor: string): Heading | undefined {
  // a chapter or section (number), or an appendix (a word and a letter)
  const kind = (prefix: string) => /^\d+$/.test(prefix);
  return (
    heads.find(h => h.slug === anchor) ??
    heads
      .filter(h => anchor.endsWith('-' + h.key))
      .filter(h => kind(anchor.slice(0, -h.key.length - 1)) === kind(h.slug.slice(0, -h.key.length - 1)))
      .sort((a, b) => b.key.length - a.key.length)[0]
  );
}

/** The manual with its chapters, sections, figures and tables numbered and every reference showing the
 *  number of its target (references whose target is not found are left as they are: the tests find them) */
export function numberManual(md: string): string {
  const { out, heads, captions } = numberLines(md.split('\n'));
  return out.join('\n').replace(REF, (m, _num: string, anchor: string) => {
    if (captions.has(anchor)) return `[${captions.get(anchor)}](#${anchor})`;
    const h = findHeading(heads, anchor);
    return h ? `[${h.num}](#${h.slug})` : m;
  });
}
