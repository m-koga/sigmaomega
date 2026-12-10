// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Formulas: their size, chosen with the panel's handle and fitted to the width of the panel ================= */
import { byId } from './400-dom.ts';
import { layout } from './420-layout.ts';

// Size of the formulas (px) for the bottom edge of their panel: f0 the size and h0 the height of the formulas when
// the drag started, dh how far the edge moved. The formulas scale with their size, so the size changes in the
// same ratio as the height; 4-60 px in steps of 0.5. wr: how many times wider the formulas may become and still fit
// the width of the panel (the narrowest one decides); the size stops there (rounded down), unless that is below 4 px
export const TEX_FS_MIN = 4,
  TEX_FS_MAX = 60,
  TEX_FS_DEFAULT = 14; // the size in the style sheet (.tex)
export function texFsForHeight(f0: number, h0: number, dh: number, wr = Infinity): number {
  const f = h0 > 0 ? (f0 * (h0 + dh)) / h0 : f0;
  const fit = Math.floor(f0 * wr * 2) / 2;
  const v = Math.round(Math.min(TEX_FS_MAX, f) * 2) / 2;
  return Math.max(TEX_FS_MIN, Math.min(v, fit));
}
// Size the formulas are shown at: the chosen size (layout.texFs, or the default), made smaller while that is wider
// than the panel. cur: the size shown now, wr: how many times wider the formulas may become at it (Infinity: not
// measured). The chosen size is kept, so the formulas grow back when there is room again
export function texFsShown(chosen: number, cur: number, wr: number): number {
  if (!isFinite(wr)) return chosen;
  return Math.max(TEX_FS_MIN, Math.min(chosen, Math.floor(cur * wr * 2) / 2));
}
// Panels showing formulas: their area, the boxes of the formulas and the item of the layout with their size (px)
export const FORMULA_PANELS = {
  tf: { wrap: 'tf-wrap', boxes: ['tex-P', 'tex-C'], size: 'texFs' },
  loop: { wrap: 'loop-wrap', boxes: ['tex-loop'], size: 'loopFs' },
} as const;
export type FormulaPanel = keyof typeof FORMULA_PANELS;
// How many times wider the formulas of a panel may become and still fit the width of their boxes (the widest
// formula decides; Infinity before they are drawn). 2 % is left for rounding
export function texWidthRatio(panel: FormulaPanel = 'tf'): number {
  let r = Infinity;
  FORMULA_PANELS[panel].boxes.forEach(id => {
    const el = byId(id);
    el.querySelectorAll('mjx-container > svg').forEach(svg => {
      const w = svg.getBoundingClientRect().width;
      if (w > 0 && el.clientWidth > 0) r = Math.min(r, (el.clientWidth * 0.98) / w);
    });
  });
  return r;
}
// Show the formulas at the chosen size, or smaller so that they fit the width of the panel (both panels when none is
// given). Called after they are drawn (renderTeX), when the layout is applied, when the size is chosen, and when
// the width of the panel changes
export function fitTex(panel?: FormulaPanel) {
  if (!panel) {
    (Object.keys(FORMULA_PANELS) as FormulaPanel[]).forEach(fitTex);
    return;
  }
  const d = FORMULA_PANELS[panel],
    box = byId(d.wrap),
    chosen = layout[d.size],
    cur = parseFloat(getComputedStyle(byId(d.boxes[0])).fontSize) || TEX_FS_DEFAULT,
    f = texFsShown(chosen || TEX_FS_DEFAULT, cur, texWidthRatio(panel));
  if (f === TEX_FS_DEFAULT && !chosen) box.style.removeProperty('--texFs');
  else box.style.setProperty('--texFs', f + 'px');
}
