// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Pole-zero map: zoom and pan, the tooltip, a click on the root locus, dragging the plant's poles and zeros ================= */
import { results } from './13-state.ts';
import { movePlantRoot, snapPoint } from './29-plant-roots.ts';
import { $ } from './40-dom.ts';
import { locusParam } from './44-locus-param.ts';
import { saveCanvasPNG } from './45-plot.ts';
import { PZM, drawPZ, pzCurrentView, resetPZView } from './50-pole-zero-map.ts';
import { pzInfo } from './51-pole-zero-info.ts';
import { pzHover, pzPlantAt, pzWorldAt, pzZoomAt } from './52-pole-zero-view.ts';
import { applyPlantTF } from './70-controls.ts';
import { applyLoopGain, applyParamValue } from './73-design-controls.ts';

// A pole or zero of the plant being dragged on the pole-zero map (its kind and where it is now), or null
let plantDrag: { kind: 'p' | 'z'; at: Complex } | null = null;
// Pointer down on the map: start dragging the plant's pole or zero under it (true), or nothing (false)
function plantDragStart(cv: HTMLCanvasElement, e: PointerEvent): boolean {
  const r = cv.getBoundingClientRect(),
    hit = pzPlantAt(e.clientX - r.left, e.clientY - r.top);
  if (!hit) return false;
  pzCurrentView(results()); // the view stays as it is while the pole or zero is moved
  plantDrag = { kind: hit.k === 'pp' ? 'p' : 'z', at: hit.z };
  cv.style.cursor = 'grabbing';
  return true;
}
// Pointer moved or released while dragging a pole or zero of the plant: move it, or end (true when dragging)
function plantDragMove(cv: HTMLCanvasElement, e: PointerEvent, end: boolean): boolean {
  if (!plantDrag) return false;
  if (end) {
    plantDrag = null;
    cv.style.cursor = '';
    return true;
  }
  const r = cv.getBoundingClientRect();
  plantDrag.at = movePlantPoint(plantDrag.kind, plantDrag.at, e.clientX - r.left, e.clientY - r.top);
  return true;
}
// Interaction with the map: wheel to zoom, drag to pan, double-click or Fit to reset the view, tooltip on hover,
// click on the root locus to apply its gain; buttons to zoom and save as PNG; check boxes of what is shown
(() => {
  const cv = $('cvPZ'),
    tip = $('pzTip'),
    hideTip = () => (tip.style.display = 'none'),
    fit = () => {
      resetPZView();
      drawPZ(results());
    };
  let drag: { x: number; y: number; cx: number; cy: number } | null = null, // start of a drag (pointer and view centre)
    moved = 0, // largest distance from the start [px]: below 4 px it is a click
    hoverK: number | null = null; // gain of the root locus point under the pointer
  cv.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      const r = cv.getBoundingClientRect();
      pzZoomAt(results(), Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
      hideTip();
    },
    { passive: false },
  );
  cv.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    cv.setPointerCapture(e.pointerId);
    if (plantDragStart(cv, e)) return;
    const v = pzCurrentView(results());
    drag = { x: e.clientX, y: e.clientY, cx: v.cx, cy: v.cy };
    moved = 0;
    cv.classList.add('panning');
    hideTip();
  });
  cv.addEventListener('pointermove', e => {
    if (plantDragMove(cv, e, false)) return;
    if (drag) {
      moved = Math.max(moved, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
      if (moved < 4) return;
      const v = pzCurrentView(results());
      v.cx = drag.cx - (e.clientX - drag.x) / v.k;
      v.cy = drag.cy + (e.clientY - drag.y) / v.k;
      drawPZ(results());
      return;
    }
    const r = cv.getBoundingClientRect();
    hoverK = pzHover(e.clientX - r.left, e.clientY - r.top);
  });
  const end = (e: PointerEvent) => {
    if (plantDragMove(cv, e, true)) return;
    const click = drag && moved < 4;
    drag = null;
    cv.classList.remove('panning');
    if (click && hoverK !== null && e.type === 'pointerup') {
      const k = hoverK;
      hoverK = null;
      hideTip();
      const lp = locusParam();
      if (lp) applyParamValue(lp, k);
      else applyLoopGain(k);
    }
  };
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', end);
  cv.addEventListener('pointerleave', hideTip);
  cv.addEventListener('dblclick', fit);
  const zoomCentre = (f: number) =>
    pzZoomAt(results(), f, cv.clientWidth / 2 + (PZM.l - PZM.r) / 2, cv.clientHeight / 2 + (PZM.t - PZM.b) / 2);
  $('pzIn').onclick = () => zoomCentre(1.4);
  $('pzOut').onclick = () => zoomCentre(1 / 1.4);
  $('pzFit').onclick = fit;
  $('pzPng').onclick = () => saveCanvasPNG(cv);
  (['pzPlant', 'pzCtrl', 'pzCL', 'pzLocus', 'pzRules', 'pzGrid'] as const).forEach(
    id => ($(id).onchange = () => drawPZ(results())),
  );
  // another parameter of the root locus: the map and the text under it (its stable range)
  $('pzParam').onchange = () => {
    drawPZ(results());
    const pz = results().pz;
    if (pz) pzInfo(pz);
  };
})();
// Move the plant's pole or zero at `at` to the point under (mx, my) on the pole-zero map: snapped to a step of a few
// pixels and to the real axis (a real root stays on it). The plant becomes the new transfer function. Returns the
// new place of the dragged root, and shows its value in the tooltip
function movePlantPoint(kind: 'p' | 'z', at: Complex, mx: number, my: number): Complex {
  const k = pzCurrentView(results()).k,
    w = pzWorldAt(results(), mx, my),
    to = snapPoint(at[1] === 0 ? [w[0], 0] : w, Math.pow(10, Math.ceil(Math.log10(3 / k))), 6 / k);
  if (to[0] === at[0] && to[1] === at[1]) return at;
  const m = movePlantRoot(kind, at, to);
  if (!m) return at;
  applyPlantTF(m.numStr, m.denStr);
  pzHover(mx, my);
  return to;
}
