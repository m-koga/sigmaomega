// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Sizes of the plots, panels and areas: their handles ================= */
// The handle under each plot (its height), the bottom edge of a panel (all its plots by the same ratio), the bottom
// edge of a panel of formulas (their size), the border of the settings panel (its width), and the handle of each area
// under the plots (the scale of its sections). Each is dragged, moved with the arrow keys or reset by double-click.
import { T, TXT_TIP } from './020-i18n.ts';
import { $, byId, dragger, i18nTitle, qs } from './400-dom.ts';
import { PANELS } from './410-view.ts';
import { INFO_AREAS } from './125-panels.ts';
import { isHidden, layout, saveLayout } from './420-layout.ts';
import { diagMaxH } from './530-block-diagram.ts';
import { fitTex, FORMULA_PANELS, texFsForHeight, texWidthRatio } from './545-formula-size.ts';
import type { FormulaPanel } from './545-formula-size.ts';
import { redraw, scheduleRedraw } from './620-update.ts';
import { applyLayout, applySideW, METRIC_SCALE, setHidden, SIDE_ROOM, ZOOM_AREAS } from './790-layout.ts';
import { setInfoMin, applyTsimScale } from './785-info-tabs.ts';

const TIP = T(TXT_TIP);

// Vertical: height of the block diagram and plots (hidden below half the minimum); the block diagram stops when it
// fills the width
document.querySelectorAll<HTMLElement>('.hgrip[data-target]').forEach(g => {
  const id = g.dataset.target!,
    t = byId(id),
    mn = Number(g.dataset.min),
    mx = Number(g.dataset.max); // selected by [data-target]
  g.title = TIP;
  dragger(
    g,
    'y',
    () => (isHidden(id) ? 0 : t.getBoundingClientRect().height),
    (v: number) => {
      if (v < mn * 0.5) {
        if (!isHidden(id)) setHidden(id, true);
        return;
      }
      if (isHidden(id)) setHidden(id, false);
      v = Math.round(Math.max(mn, Math.min(mx, id === 'diagBox' ? diagMaxH() : Infinity, v)));
      t.style.height = v + 'px';
      layout.h[id] = v;
      if (id === 'diagBox') t.classList.add('sized');
      else scheduleRedraw();
    },
    () => {
      saveLayout();
      redraw();
    },
  );
  g.addEventListener('dblclick', () => {
    delete layout.h[id];
    setHidden(id, false);
    saveLayout();
    applyLayout();
    redraw();
  });
});
// Horizontal: border between the left and right columns
(() => {
  const vs = $('vsplit'),
    side = qs('.side');
  dragger(
    vs,
    'x',
    () => side.getBoundingClientRect().width,
    (v: number) => {
      const max = Math.max(260, window.innerWidth - SIDE_ROOM);
      layout.sideW = Math.round(Math.max(240, Math.min(max, v)));
      applySideW();
      scheduleRedraw();
    },
    () => {
      saveLayout();
      redraw();
    },
  );
  vs.addEventListener('dblclick', () => {
    layout.sideW = null;
    saveLayout();
    applyLayout();
    redraw();
  });
})();

// ---- Height of a panel: its bottom edge scales all its shown plots by the same ratio

/** A plot of a panel with the heights its own handle allows */
interface PanelPlot {
  id: string;
  min: number;
  max: number;
}
// The plots of panel k that are shown (a plot hidden with its own handle is left as it is)
function panelPlots(k: string): PanelPlot[] {
  return [...byId(`panel-${k}`).querySelectorAll<HTMLElement>('.hgrip[data-target]')]
    .map(g => ({ id: g.dataset.target ?? '', min: Number(g.dataset.min), max: Number(g.dataset.max) }))
    .filter(p => p.id && !isHidden(p.id));
}
// Ratio f that scales heights h0 so that their sum changes by dh, limited so that every plot stays within its
// range (all plots keep the same ratio: the first one to reach its limit stops the others)
export function scaleRatio(h0: number[], plots: PanelPlot[], dh: number): number {
  const sum = h0.reduce((a, b) => a + b, 0);
  if (!(sum > 0)) return 1;
  const lo = Math.max(...plots.map((p, i) => p.min / h0[i])),
    hi = Math.min(...plots.map((p, i) => p.max / h0[i]));
  return Math.max(lo, Math.min(hi, (sum + dh) / sum));
}
function setPlotHeights(plots: PanelPlot[], h0: number[], f: number) {
  plots.forEach((p, i) => {
    let v = Math.round(h0[i] * f);
    if (p.id === 'diagBox') {
      v = Math.max(p.min, Math.min(v, diagMaxH())); // the diagram follows the height until it fills the width
      byId(p.id).classList.add('sized');
    }
    byId(p.id).style.height = v + 'px';
    layout.h[p.id] = v;
  });
  scheduleRedraw();
}
// ...when the width of the formulas' boxes changes (the window, the columns, the panel shown again)
if (typeof ResizeObserver !== 'undefined')
  (Object.keys(FORMULA_PANELS) as FormulaPanel[]).forEach(panel => {
    let lastW = -1;
    const el = byId(FORMULA_PANELS[panel].boxes[0]);
    new ResizeObserver(() => {
      const w = el.clientWidth;
      if (w === lastW) return; // a new size of the formulas changes only their height
      lastW = w;
      fitTex(panel);
    }).observe(el);
  });
// Bottom edge of a panel of formulas: the formulas are scaled to fit the height (their size, layout.texFs or
// layout.loopFs)
function tfGrip(g: HTMLElement, panel: FormulaPanel) {
  const d = FORMULA_PANELS[panel],
    box = byId(d.wrap);
  let f0 = 14,
    h0 = 0,
    wr = Infinity;
  const measure = () => {
    f0 = parseFloat(getComputedStyle(byId(d.boxes[0])).fontSize) || 14;
    h0 = box.getBoundingClientRect().height;
    wr = texWidthRatio(panel);
  };
  const setFs = (f: number | null) => {
    layout[d.size] = f;
    fitTex(panel);
  };
  dragger(
    g,
    'y',
    () => {
      measure();
      return 0;
    },
    dh => setFs(texFsForHeight(f0, h0, dh, wr)),
    () => saveLayout(),
  );
  g.addEventListener('dblclick', () => {
    setFs(null);
    saveLayout();
  });
  g.addEventListener('keydown', e => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    measure();
    setFs(texFsForHeight(f0, h0, (e.key === 'ArrowDown' ? 0.1 : -0.1) * h0, wr));
    saveLayout();
  });
}
PANELS.forEach(k => {
  const g = document.createElement('div');
  g.className = 'pgrip';
  g.tabIndex = 0;
  g.setAttribute('role', 'separator');
  g.setAttribute('aria-orientation', 'horizontal');
  byId(`panel-${k}`).append(g);
  if (k === 'tf' || k === 'loop') {
    i18nTitle(g, 'Drag to change the height of this area (the formulas are scaled to fit; double-click: original)');
    tfGrip(g, k);
    return;
  }
  i18nTitle(g, 'Drag to change the height of this area (all its plots in the same ratio; double-click: original)');
  let plots: PanelPlot[] = [],
    h0: number[] = [];
  const measure = () => {
    plots = panelPlots(k);
    h0 = plots.map(p => byId(p.id).getBoundingClientRect().height);
  };
  dragger(
    g,
    'y',
    () => {
      measure();
      return 0;
    },
    dh => setPlotHeights(plots, h0, scaleRatio(h0, plots, dh)),
    () => {
      saveLayout();
      redraw();
    },
  );
  g.addEventListener('dblclick', () => {
    panelPlots(k).forEach(p => {
      delete layout.h[p.id];
      byId(p.id).style.height = '';
      if (p.id === 'diagBox') byId(p.id).classList.remove('sized');
    });
    saveLayout();
    redraw();
  });
  g.addEventListener('keydown', e => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    measure();
    const sum = h0.reduce((a, b) => a + b, 0);
    setPlotHeights(plots, h0, scaleRatio(h0, plots, (e.key === 'ArrowDown' ? 0.1 : -0.1) * sum));
    saveLayout();
    redraw();
  });
});

// Scale of each section of the areas under the plots (0.6-3x): its value in the layout and how it is shown
function secScale(key: string): { get: () => number | null; set: (v: number | null) => void } {
  const css = (el: HTMLElement, prop: string, v: number | null) =>
    v ? el.style.setProperty(prop, String(v)) : el.style.removeProperty(prop);
  if (key === 'tsim')
    return {
      get: () => layout.ts,
      set: v => {
        layout.ts = v;
        applyTsimScale();
      },
    };
  const mk = METRIC_SCALE[key];
  if (mk)
    return {
      get: () => layout[mk],
      set: v => {
        layout[mk] = v;
        css(byId(key), '--ms', v);
      },
    };
  return {
    get: () => layout.zs[key] ?? null,
    set: v => {
      if (v) layout.zs[key] = v;
      else delete layout.zs[key];
      css(byId(ZOOM_AREAS[key]), '--zs', v);
    },
  };
}
// The handle of an area scales the shown section (each keeps its own scale) and hides the whole area with its
// tabs below 0.4x; double-click shows it with every section at its original size
Object.entries(INFO_AREAS).forEach(([a, d]) =>
  document.querySelectorAll<HTMLElement>(`.hgrip[data-scale="${a}"]`).forEach(g => {
    const K = 100,
      cur = () => secScale(layout.itabs[a] ?? d.tabs[0][0]);
    g.title = TIP;
    dragger(
      g,
      'y',
      () => (isHidden(a) ? 0 : (cur().get() || 1) * K),
      (v: number) => {
        const s = v / K;
        if (s < 0.4) {
          if (!isHidden(a)) setHidden(a, true);
          return;
        }
        if (isHidden(a)) setHidden(a, false);
        cur().set(Math.round(Math.max(0.6, Math.min(3, s)) * 20) / 20); // not applyLayout: it moves the panels
      },
      () => saveLayout(),
    );
    g.addEventListener('dblclick', () => {
      d.tabs.forEach(([k]) => secScale(k).set(null));
      setHidden(a, false);
      setInfoMin(a, false);
      saveLayout();
      applyLayout();
    });
  }),
);
