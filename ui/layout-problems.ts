// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The problems of the layout of the page, found by measuring it (no reference pictures: the measures do not depend
// on the fonts of the machine): an element that sticks out of its panel or card (unless a scrolling or clipping box
// holds it), a title of a panel or card squeezed by the buttons beside it onto more than two lines, a page wider than the window. Run in the page.
export function layoutProblems(): string[] {
  const out: string[] = [];
  const shown = (el: Element) => {
    const r = el.getBoundingClientRect(),
      cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none';
  };
  const name = (el: Element) =>
    el.id
      ? `#${el.id}`
      : el.tagName.toLowerCase() +
        (typeof el.className === 'string' && el.className.trim()
          ? `.${el.className.trim().split(/\s+/).join('.')}`
          : '');
  // the nearest box between el and root that does not let its content overflow (it scrolls or clips)
  const clipped = (el: Element, root: Element) => {
    for (let p = el.parentElement; p && p !== root; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') return true;
    }
    return false;
  };
  const roots = [...document.querySelectorAll('.tabpanel, .side > .card, .side-panels > .card, #menubar')].filter(
    shown,
  );
  for (const root of roots) {
    const box = root.getBoundingClientRect();
    for (const el of root.querySelectorAll('*')) {
      if (!shown(el) || getComputedStyle(el).position === 'fixed' || clipped(el, root)) continue;
      const r = el.getBoundingClientRect();
      if (r.right > box.right + 1.5 || r.left < box.left - 1.5)
        out.push(
          `${name(root)} › ${name(el)}: x ${Math.round(r.left)}–${Math.round(r.right)} outside ` +
            `${Math.round(box.left)}–${Math.round(box.right)}`,
        );
    }
    for (const h of root.querySelectorAll('.h2row > h2, :scope > h2')) {
      if (!shown(h)) continue;
      const cs = getComputedStyle(h),
        lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.3,
        lines = Math.round(h.getBoundingClientRect().height / lh);
      // (a long title may take more lines; one squeezed by the buttons beside it may not)
      if (lines > 2 && h.getBoundingClientRect().width < 0.6 * box.width)
        out.push(`${name(root)} › its title squeezed onto ${lines} lines`);
    }
  }
  const w = document.documentElement.scrollWidth;
  if (w > innerWidth + 1) out.push(`the page is wider than the window: ${w} > ${innerWidth}`);
  return out;
}
