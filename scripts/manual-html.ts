// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The user manual: its Markdown as HTML, for the PDF (the subset of Markdown the manual uses; scripts/manual.ts)
/** The anchor of a heading, as GitHub makes it: lower case, punctuation removed, spaces to hyphens */
export const slug = (s: string) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/\$[^$]*\$/g, m => m.slice(1, -1))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M} _-]/gu, '')
    .replace(/ /g, '-');

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// inline: code, math (kept for MathJax), images, links (also <https://…>), bold, italic, \| and \*; raw HTML tags pass through
function inline(s: string, math: string[]): string {
  const keep: string[] = [];
  const hold = (h: string) => `\u0000${keep.push(h) - 1}\u0000`;
  s = s.replace(/`([^`]+)`/g, (_, c) => hold(`<code>${esc(c)}</code>`));
  // autolinks <https://…> (GitHub shows them as links; as raw HTML they would vanish)
  s = s.replace(/<(https?:\/\/[^>\s]+)>/g, (_, u) => hold(`<a class="url" href="${u}">${esc(u)}</a>`));
  s = s.replace(/\$([^$\n]+?)\$/g, (_, m) => hold(`\\(${esc(m)}\\)`));
  s = s.replace(/\u0001(\d+)\u0001/g, (_, i) => hold(`\\[${esc(math[+i])}\\]`));
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => hold(`<img src="${src}" alt="${esc(alt)}">`));
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\\])\*([^*\s](?:[^*]*?[^*\s])?)\*/g, '$1<em>$2</em>');
  s = s.replace(/\\([|*_$\\])/g, '$1');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[+i]);
}
const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map(c => c.trim());
/** HTML of the Markdown: headings (with GitHub's anchors), paragraphs, lists (nested by indentation), tables,
 *  block quotes, rules, code blocks, and a paragraph of only an image as a figure */
export function mdToHtml(md: string): string {
  const math: string[] = [];
  md = md
    .replace(/<!--[\s\S]*?-->\n?/g, '')
    .replace(/^\$\$\n?([\s\S]*?)\n?\$\$$/gm, (_, m) => `\u0001${math.push(m) - 1}\u0001`);
  const lines = md.split('\n'),
    out: string[] = [],
    il = (s: string) => inline(s, math);
  let i = 0;
  const isList = (s: string) => /^\s*([-*]|\d+\.)\s/.test(s);
  const isBlockStart = (s: string) => /^(#{1,6} |\||> |```|---\s*$)/.test(s) || isList(s);
  function list(indent: number): string {
    const ordered = /^\s*\d+\./.test(lines[i]),
      start = ordered ? parseInt(lines[i].trim(), 10) : 1;
    let h = ordered ? `<ol${start !== 1 ? ` start="${start}"` : ''}>` : '<ul>';
    while (i < lines.length && isList(lines[i])) {
      const ind = lines[i].match(/^\s*/)![0].length;
      if (ind < indent || (ind === indent && /^\s*\d+\./.test(lines[i]) !== ordered)) break;
      if (ind > indent) {
        h = h.replace(/<\/li>$/, '') + list(ind) + '</li>';
        continue;
      }
      let text = lines[i].replace(/^\s*([-*]|\d+\.)\s+/, '');
      i++;
      while (i < lines.length && lines[i].trim() && !isList(lines[i]) && /^\s/.test(lines[i]))
        text += ' ' + lines[i++].trim();
      h += `<li>${il(text)}</li>`;
      if (i < lines.length && !lines[i].trim() && i + 1 < lines.length && isList(lines[i + 1])) i++;
    }
    return h + (ordered ? '</ol>' : '</ul>');
  }
  while (i < lines.length) {
    const s = lines[i];
    if (!s.trim()) {
      i++;
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = s.match(/^(#{1,6}) (.*)$/))) {
      out.push(`<h${m[1].length} id="${slug(m[2])}">${il(m[2])}</h${m[1].length}>`);
      i++;
    } else if (s.startsWith('```')) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
    } else if (/^---\s*$/.test(s)) {
      out.push('<hr>');
      i++;
    } else if (s.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|?$/.test(lines[i + 1])) {
      const head = cells(s);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(cells(lines[i++]));
      out.push(
        `<table><thead><tr>${head.map(c => `<th>${il(c)}</th>`).join('')}</tr></thead><tbody>` +
          rows.map(r => `<tr>${r.map(c => `<td>${il(c)}</td>`).join('')}</tr>`).join('') +
          '</tbody></table>',
      );
    } else if (s.startsWith('> ')) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) q.push(lines[i++].replace(/^> ?/, ''));
      out.push(`<blockquote>${mdToHtml(q.join('\n'))}</blockquote>`);
    } else if (isList(s)) {
      out.push(list(s.match(/^\s*/)![0].length));
    } else if (/^\u0001\d+\u0001$/.test(s.trim())) {
      out.push(`<div class="math">${il(s.trim())}</div>`);
      i++;
    } else {
      const p: string[] = [];
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) p.push(lines[i++]);
      const text = p.map(x => (x.endsWith('  ') ? x.trimEnd() + '<br>' : x.trim())).join(' ');
      out.push(/^!\[[^\]]*\]\([^)]+\)$/.test(text) ? `<figure>${il(text)}</figure>` : `<p>${il(text)}</p>`);
    }
  }
  return out.join('\n');
}
