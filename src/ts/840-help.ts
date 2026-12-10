// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ===== User manual (Help) =====
   The "Help" button at the right end of the menu bar opens the user manual in a dialog: a list of the sections on
   the left (above the text on narrow screens) and the text on the right. The manual is written in every language of
   the page (src/help/<lang>.html, not through the dictionary), with its screenshots in that language
   (src/help-img/<name>.<lang>.webp). It is drawn in the language of the page each time it is opened. */
import { LANG, T } from './020-i18n.ts';
import { $, byId, debounced } from './400-dom.ts';
import { windowOf } from './420-layout.ts';

/* The manual in each language: its chapters in order, each [id, title, HTML]. The text is in src/help/<lang>.html
   (one <section id="…" title="…"> per chapter), which the build puts here like the dictionary (scripts/build.ts);
   every language of LANGUAGES has its file, with the same chapters, figures, tables and references
   (tests/help.test.ts). */
type HelpText = Record<string, [string, string, string][]>;
// prettier-ignore
export const HELP = '@@HELP@@' as unknown as HelpText; // the build puts the user manual (src/help) here
/** The chapters of the manual in a language (English when it has none) */
export const helpChapters = (lang: string = LANG): [string, string, string][] => HELP[lang] ?? HELP.en;

// The manual in the language of the page
/** The dialog of the manual (its backdrop, which holds its box) and its close button: 970-panel-windows.ts moves the
 *  box into a separate window and back */
export const helpDialog = () => ({ back: $('helpBack'), close: $('helpClose') });
/** The manual written into its box, once (before its box is shown in a separate window) */
export function ensureHelp() {
  if (!$('helpToc').children.length) renderHelp();
}
export function renderHelp() {
  const ch = helpChapters();
  $('helpToc').innerHTML = ch
    .map(([id, title], i) => `<button type="button" class="hp-link" data-sec="${id}">${i + 1}. ${title}</button>`)
    .join('');
  $('helpBody').innerHTML = ch
    .map(([id, title, html], i) => `<section id="help-${id}"><h3>${i + 1}. ${title}</h3>${html}</section>`)
    .join('');
  // the screenshots (<figure data-img="name">) in the language of the page (English when there is none); the
  // pictures are put into the page by the build (<script type="text/plain" data-help-img="name.lang" data-w="width">)
  $('helpBody')
    .querySelectorAll<HTMLElement>('figure[data-img]')
    .forEach(f => {
      const key = f.dataset.img,
        data =
          document.querySelector<HTMLElement>(`script[data-help-img="${key}.${LANG}"]`) ??
          document.querySelector<HTMLElement>(`script[data-help-img="${key}.en"]`);
      if (!data) return;
      const img = document.createElement('img');
      img.src = 'data:image/webp;base64,' + (data.textContent || '').replace(/\s/g, '');
      img.width = Number(data.dataset.w);
      img.alt = f.textContent || '';
      img.loading = 'lazy';
      f.prepend(img);
    });
  numberHelp();
  // the search field, empty, in the language of the page
  const q = $('helpSearch');
  q.value = '';
  q.placeholder = T('Search the manual');
  q.setAttribute('aria-label', T('Search the manual'));
  searchHelp('');
}

/* Search: every place of the text that contains the words typed (case and width ignored) is marked, and listed
   in place of the contents list with its section and the text around it; a click on one, or Enter (Shift+Enter
   backwards) in the field, scrolls the text to it. An empty field shows the contents list again. */
let hits: HTMLElement[] = [],
  current = -1,
  searched = '';
// the text for comparing: lower case, full-width letters and digits as ASCII
const fold = (s: string) => s.normalize('NFKC').toLowerCase();
/** Marks the places of the text that contain the query, and lists them; returns their number */
function searchHelp(query: string): number {
  const body = $('helpBody'),
    list = $('helpHits'),
    q = fold(query.trim());
  searched = query.trim();
  // the marks of the last search are taken away
  body.querySelectorAll('mark.hp-mark').forEach(m => m.replaceWith(...m.childNodes));
  body.normalize();
  hits = [];
  current = -1;
  $('helpToc').hidden = !!q;
  list.hidden = !q;
  if (!q) return 0;
  markMatches(body, q);
  list.replaceChildren(...hitItems(list));
  return hits.length;
}
// wraps each match in the text nodes of the body in <mark class="hp-mark"> (in the order of the text)
function markMatches(body: HTMLElement, q: string) {
  const walk = document.createTreeWalker(body, NodeFilter.SHOW_TEXT),
    nodes: Text[] = [];
  for (let n = walk.nextNode(); n; n = walk.nextNode()) nodes.push(n as Text);
  for (const node of nodes) {
    // (the folded text keeps the length for the letters searched; a node where it does not is compared as it is)
    const text = node.data,
      f = fold(text),
      same = f.length === text.length;
    let from = 0,
      rest: Text = node;
    for (let i = (same ? f : text.toLowerCase()).indexOf(q); i >= 0;) {
      const hit = rest.splitText(i - from);
      rest = hit.splitText(q.length);
      const m = document.createElement('mark');
      m.className = 'hp-mark';
      hit.replaceWith(m);
      m.append(hit);
      hits.push(m);
      from = i + q.length;
      i = (same ? f : text.toLowerCase()).indexOf(q, from);
    }
  }
}
// the list of the matches: the number, then each with its section and the words around it (at most 200)
function hitItems(list: HTMLElement): HTMLElement[] {
  const head = document.createElement('div');
  head.className = 'hp-hitn';
  head.textContent = hits.length ? T('{n} matches', { n: hits.length }) : T('No matches');
  const items = hits.slice(0, 200).map((m, i) => {
    const b = document.createElement('button'),
      sec = m.closest('section'),
      title = sec?.querySelector('h3')?.textContent ?? '',
      around = (n: Node | null, back: boolean) => {
        let s = '';
        for (let x = n; x && s.length < 30; x = back ? x.previousSibling : x.nextSibling) {
          s = back ? (x.textContent ?? '') + s : s + (x.textContent ?? '');
        }
        return back ? s.slice(-30) : s.slice(0, 30);
      };
    b.type = 'button';
    b.className = 'hp-hit-item';
    b.setAttribute('role', 'listitem');
    b.dataset.hit = String(i);
    const t = document.createElement('span'),
      x = document.createElement('span'),
      k = document.createElement('b');
    t.className = 'hp-hit-sec';
    t.textContent = title;
    k.textContent = m.textContent;
    x.append(around(m.previousSibling, true).trimStart(), k, around(m.nextSibling, false).trimEnd());
    b.append(t, x);
    return b;
  });
  list.onclick = e => {
    const b = (e.target as Element).closest<HTMLElement>('.hp-hit-item');
    if (b) showHit(Number(b.dataset.hit));
  };
  return [head, ...items];
}
/** Scrolls the text to the i-th match and marks it as the current one */
function showHit(i: number) {
  if (!hits.length) return;
  current = (i + hits.length) % hits.length;
  hits.forEach((m, k) => m.classList.toggle('hp-cur', k === current));
  const m = hits[current],
    body = $('helpBody'),
    y = m.getBoundingClientRect().top - body.getBoundingClientRect().top;
  body.scrollTop += y - body.clientHeight / 3;
  $('helpHits')
    .querySelectorAll('.hp-hit-item')
    .forEach((b, k) => b.classList.toggle('on', k === current));
}

// Figures and tables are numbered by section, and references to sections get their numbers ("Fig. 8.1", "Table 2.1"; "図 8.1", "表 2.1", through the dictionary):
// each <figure> and <table> has data-id and a caption, which gets the number in front. A reference in the text,
// <a class="hp-ref" data-ref="id">, gets the number as its text and scrolls to the figure or table when clicked.
// Returns the number of each id (for the tests)
function numberHelp(): Record<string, string> {
  const nums: Record<string, string> = {};
  $('helpBody')
    .querySelectorAll<HTMLElement>('section')
    .forEach((sec, i) => {
      const count = { fig: 0, tab: 0 };
      sec.querySelectorAll<HTMLElement>('figure[data-id], table[data-id]').forEach(el => {
        const fig = el.tagName === 'FIGURE',
          n = `${i + 1}.${++count[fig ? 'fig' : 'tab']}`,
          label = T(fig ? 'Fig. {n}' : 'Table {n}', { n }),
          cap = el.querySelector(fig ? 'figcaption' : 'caption');
        nums[el.dataset.id as string] = label;
        el.id = `help-fig-${el.dataset.id}`;
        if (cap) cap.insertAdjacentHTML('afterbegin', `<span class="hp-num">${label}</span>`);
      });
    });
  $('helpBody')
    .querySelectorAll<HTMLElement>('a.hp-ref')
    .forEach(a => (a.textContent = nums[a.dataset.ref as string] ?? '?'));
  // a reference to a section, <a class="hp-sec" data-sec="id">, gets its number (the words around it, such as
  // "section" or "章", are written in the text of each language)
  const secs = helpChapters().map(([id]) => id);
  $('helpBody')
    .querySelectorAll<HTMLElement>('a.hp-sec')
    .forEach(a => (a.textContent = String(secs.indexOf(a.dataset.sec as string) + 1 || '?')));
  return nums;
}

// Open and close: the Help button, ×, a click beside the dialog, Escape; the focus returns to the Help button
(() => {
  const btn = $('helpBtn'),
    back = $('helpBack');
  const close = () => {
    const w = windowOf('help');
    if (w) return w.close(); // the manual in a separate window (970-panel-windows.ts): its window closes
    back.classList.remove('open');
    btn.focus();
  };
  btn.onclick = () => {
    const w = windowOf('help');
    if (w && !w.closed) return w.focus();
    renderHelp();
    back.classList.add('open');
    $('helpBody').scrollTop = 0;
    $('helpClose').focus();
  };
  $('helpClose').onclick = close;
  back.addEventListener('click', e => {
    if (e.target === back) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !back.classList.contains('open')) return;
    // in the search field with words in it, Escape clears it first
    const q = $('helpSearch');
    if (document.activeElement === q && q.value) {
      q.value = '';
      searchHelp('');
    } else close();
  });
  // the search, a moment after the last key; Enter goes to the next match, Shift+Enter to the one before
  const search = debounced(() => searchHelp($('helpSearch').value), 200);
  $('helpSearch').addEventListener('input', () => search());
  $('helpSearch').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    // (a search still waiting for the last key is done at once)
    if ($('helpSearch').value.trim() !== searched) search.now();
    if (!hits.length) return;
    showHit(current + (e.shiftKey ? -1 : 1));
  });
  // the list of sections scrolls the text to the section
  $('helpToc').addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('.hp-link');
    if (!b) return;
    const sec = byId(`help-${b.dataset.sec}`); // (also in a separate window)
    // (the text is positioned, so the offset of a section is counted from the top of the text)
    if (sec) $('helpBody').scrollTop = sec.offsetTop;
  });
  // a reference to a figure or table scrolls the text so that it is in view, and marks it for a moment
  $('helpBody').addEventListener('click', e => {
    // a reference to a section scrolls the text to it
    const s = (e.target as Element).closest<HTMLElement>('a.hp-sec');
    if (s) {
      e.preventDefault();
      const sec = byId(`help-${s.dataset.sec}`);
      if (sec) $('helpBody').scrollTop = sec.offsetTop;
      return;
    }
    const a = (e.target as Element).closest<HTMLElement>('a.hp-ref');
    if (!a) return;
    e.preventDefault();
    const el = byId(`help-fig-${a.dataset.ref}`);
    if (!el) return;
    const body = $('helpBody'),
      y = el.getBoundingClientRect().top - body.getBoundingClientRect().top;
    body.scrollTop += y - 12;
    el.classList.remove('hp-hit');
    void el.offsetWidth; // (restarts the animation)
    el.classList.add('hp-hit');
  });
})();
