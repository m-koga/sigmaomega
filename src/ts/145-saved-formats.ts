// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Formats of the saved data ================= */
// The layout (kept in the browser and in scenarios with their layout) and the scenarios (files, links, the list in
// the browser) carry the number of their format. Data of an older format is brought to the current one by the steps
// below, one format at a time, before it is checked and read (420-layout.ts, 800-scenarios.ts); data without a number
// is of format 1. When a change of the app needs older data to be read differently (a key renamed, a meaning
// changed, a panel added that old lists should show), add a step and raise the format; a new key whose default is
// right for old data needs no step (tests/saved-formats.test.ts lists the keys of each format).

/** The current format of the layout */
export const LAYOUT_FORMAT = 2;
/** The current format of a scenario */
export const SCENARIO_FORMAT = 2;

type Obj = Record<string, any>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === 'object' && !Array.isArray(v);

/* Layout: step i brings format i + 1 to format i + 2 */
const LAYOUT_STEPS: ((o: Obj) => void)[] = [
  // 1 → 2 (1.140.3): the changes made in format 1 as the app grew, read until now by the readers themselves
  o => {
    // the scale of the metrics under the Bode plot (msb) was the one under the time response (ms) before it existed
    if (!('msb' in o) && 'ms' in o) o.msb = o.ms;
    // the tab of the area under the time response was ttab before every area had its tabs (itabs)
    if (o.ttab === 'tsim' && !(isObj(o.itabs) && o.itabs.tinfo !== undefined))
      o.itabs = { ...(isObj(o.itabs) ? o.itabs : {}), tinfo: 'tsim' };
    delete o.ttab;
    // the list of panels: its own version pv. Before 2 the transfer functions were not a panel (shown unless hidden
    // with their handle, hidden.tex), before 3 the block diagram was always shown
    if (Array.isArray(o.panels)) {
      const pv = typeof o.pv === 'number' ? o.pv : 1,
        texHidden = isObj(o.hidden) && o.hidden.tex === true;
      o.panels = [...o.panels];
      if (pv < 2 && !texHidden) o.panels.push('tf');
      if (pv < 3) o.panels.push('diag');
    }
    delete o.pv;
    if (isObj(o.hidden)) {
      o.hidden = { ...o.hidden };
      delete o.hidden.tex;
    }
  },
];

/* Scenario: step i brings format i + 1 to format i + 2 */
const SCENARIO_STEPS: ((d: Obj) => void)[] = [
  // 1 → 2 (1.140.3)
  d => {
    // the noise had no switch before 1.132.0: it was added when its standard deviation was above 0
    if (isObj(d.S) && !('nOn' in d.S)) d.S.nOn = typeof d.S.noise === 'number' && d.S.noise > 0;
    // the system of the block diagram panel (diagPlant) was timePlantOnly before 1.118.0
    if (isObj(d.view) && typeof d.view.diagPlant !== 'boolean' && typeof d.view.timePlantOnly === 'boolean')
      d.view.diagPlant = d.view.timePlantOnly;
  },
];

// A copy of data brought from its format (field format, 1 when there is none) to the current one by the steps; data
// of a newer format is left as it is (its known keys are read, the others dropped)
function upgrade(src: unknown, steps: ((o: Obj) => void)[]): Obj | null {
  if (!isObj(src)) return null;
  const o: Obj = JSON.parse(JSON.stringify(src)),
    from = typeof o.format === 'number' && Number.isInteger(o.format) && o.format >= 1 ? o.format : 1;
  for (let f = from; f <= steps.length; f++) steps[f - 1](o);
  o.format = Math.max(from, steps.length + 1);
  return o;
}
/** A layout of any format, brought to the current one (null when it is not an object) */
export const upgradeLayout = (src: unknown): Obj | null => upgrade(src, LAYOUT_STEPS);
/** A scenario of any format, brought to the current one (its layout too); null when it is not an object */
export function upgradeScenario(src: unknown): Obj | null {
  const d = upgrade(src, SCENARIO_STEPS);
  if (d && isObj(d.layout)) d.layout = upgradeLayout(d.layout);
  return d;
}
/** The number of steps of each kind of data, for the tests: format n has n - 1 steps */
export const SAVED_STEPS = () => ({ layout: LAYOUT_STEPS.length, scenario: SCENARIO_STEPS.length });
