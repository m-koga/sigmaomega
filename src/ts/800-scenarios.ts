// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Scenarios: what is saved, the examples, applying one, text, links and storage in the browser ================= */
import { emit } from './050-hooks.ts';
import { APP_VERSION } from './010-changelog.ts';
import { hardRange } from './100-parameters.ts';
import { S, clearHeld, defaults } from './130-state.ts';
import { LAYOUT_FORMAT, SCENARIO_FORMAT, upgradeScenario } from './145-saved-formats.ts';
import { checkSettings } from './140-settings-changes.ts';
import { SWEEP_MAX } from './280-sweep.ts';
import { $ } from './400-dom.ts';
import { setViewOn, VIEW_KEYS, viewOptions } from './410-view.ts';
import { PLOT_VIEWS } from './412-plot-views.ts';
import { layout, readLayout, saveLayout, setLayout } from './420-layout.ts';
import { bodeDescDefault } from './470-bode-plot.ts';
import { settingsChanged } from './620-update.ts';
import { applyLayout } from './790-layout.ts';

const SC_KEY = 'ctrlsim-scenarios-v1';
// the most scenarios kept in the browser
export const SC_MAX = 50;
const SC_DERIVED: string[] = ['cNum', 'cDen', 'ccNum', 'ccDen', 'cUnstable', 'ccUnstable'];
// Keys of S that a scenario holds (everything set by defaults() but what follows from the others)
const SC_KEYS = (Object.keys(S) as (keyof State)[]).filter(x => !SC_DERIVED.includes(x));
// Built-in examples (exercises): settings that differ from the defaults
export const SC_EXAMPLES: { name: string; note: string; S: Record<string, unknown> }[] = [
  {
    name: 'Exercise: PID control of a third-order plant',
    note: 'Tune the PID gains so that the overshoot is at most 12% and the settling time is at most 10 s, keeping a phase margin of at least 45°. Compare your result with the tuning rules.',
    S: {
      plant: 'third',
      K: 1,
      T: 1,
      mode: 'PID',
      Kp: 1,
      Ki: 0.3,
      Kd: 0.5,
      Tsim: 30,
      spec: { os: { on: true, v: 12 } },
    },
  },
  {
    name: 'Exercise: PI control of a plant with dead time',
    note: 'Design a PI controller with a phase margin of at least 60° and a peak sensitivity Ms of at most 1.6. Use the parameter sweep to see how the margins change with K_P.',
    S: {
      plant: 'dead',
      K: 1,
      T: 2,
      L: 1,
      mode: 'PI',
      Kp: 0.5,
      Ki: 0.2,
      Tsim: 40,
      spec: {
        os: { on: false, v: 10 },
        ts: { on: false, v: 10 },
        pm: { on: true, v: 60 },
        gm: { on: true, v: 6 },
        ms: { on: true, v: 1.6 },
      },
    },
  },
  {
    name: 'Exercise: set-point weighting (2-DOF PID)',
    note: 'The PID gains are tuned for disturbance rejection (CHR), so the response to the set-point overshoots. Lower the set-point weights b and c to reduce the overshoot, and check that the response to the disturbance (after t = 15 s) does not change.',
    S: {
      plant: 'dead',
      K: 1,
      T: 1,
      L: 0.5,
      mode: 'PID',
      Kp: 1.9,
      Ki: 1.583,
      Kd: 0.399,
      Tsim: 30,
      dOn: true,
      d: 0.5,
      td: 15,
      tdof: true,
      bw: 1,
      cw: 1,
      spec: { os: { on: true, v: 10 }, ts: { on: false, v: 10 } },
    },
  },
  {
    name: 'Exercise: stabilizing an unstable plant',
    note: 'With P control the closed loop is unstable for small gains. Use the root locus to find the range of K_P that stabilizes it, then add integral action to remove the steady-state error.',
    S: {
      plant: 'unstable',
      K: 1,
      T: 1,
      mode: 'P',
      Kp: 0.5,
      Tsim: 10,
      spec: {
        os: { on: false, v: 10 },
        ts: { on: false, v: 10 },
        pm: { on: false, v: 45 },
        gm: { on: false, v: 6 },
        zeta: { on: true, v: 0.5 },
      },
    },
  },
];
// Snapshot of the current settings
export function scenarioData(name: string, note: string, withLayout?: boolean): Scenario {
  const s: Record<string, unknown> = {},
    dflt: Record<string, unknown> = { ccTouched: false, lastPid: 'PID' };
  SC_KEYS.forEach(k => {
    const v = S[k] !== undefined ? S[k] : dflt[k];
    if (v !== undefined) s[k] = JSON.parse(JSON.stringify(v));
  });
  const d: Scenario = {
    app: 'ctrlsim',
    format: SCENARIO_FORMAT,
    version: APP_VERSION,
    name: String(name || ''),
    note: String(note || ''),
    S: s as Partial<State>,
  };
  if (withLayout) {
    d.layout = JSON.parse(JSON.stringify({ format: LAYOUT_FORMAT, ...layout }));
    d.view = viewOptions();
  }
  return d;
}
// Merge src into dst, accepting only known keys with the same type (numbers must be finite; arrays of numbers).
// src is untrusted data (a file, a link, text), so both sides are handled as plain objects here.
function scMerge(dst: Record<string, any>, src: any) {
  if (!src || typeof src !== 'object') return;
  Object.keys(dst).forEach(k => {
    if (!(k in src)) return;
    const d = dst[k],
      v = src[k];
    if (Array.isArray(d)) {
      if (Array.isArray(v)) {
        const a = v.map(Number).filter(isFinite);
        if (a.length) dst[k] = a.slice(0, SWEEP_MAX);
      }
    } else if (d !== null && typeof d === 'object') {
      scMerge(d, v);
    } else if (typeof d === 'number') {
      const x = Number(v);
      if (v !== null && v !== '' && isFinite(x)) {
        const [lo, hi] = hardRange(k, 1e9);
        dst[k] = Math.min(hi, Math.max(lo, x));
      }
    } else if (d === null) {
      if (v === null || (typeof v === 'number' && isFinite(v))) dst[k] = v;
    } else if (typeof d === typeof v) dst[k] = v;
  });
}
// Apply a scenario: start from the defaults, merge the stored settings, rebuild the inputs
export function applyScenario(stored: Scenario, opts: { layout?: boolean } = {}) {
  const data = upgradeScenario(stored) as Scenario | null; // (older formats brought to the current one)
  if (!data || !data.S || typeof data.S !== 'object') throw new Error('format');
  defaults();
  scMerge(S, data.S);
  checkSettings(S);
  // the settings that other files own (the exercises, the compensator design, the feedforward and cascade
  // structures, the self-check exercises, the design tasks) are checked by them
  emit('settingsLoaded', S);
  clearHeld();
  PLOT_VIEWS_RESET();
  emit('settingsReplaced'); // the inputs and cards rebuilt from the new settings
  if (opts.layout && data.layout) applyScenarioLayout(data);
  showTask(data.name, data.note);
  settingsChanged({ formulas: true });
}
// Layout stored in a scenario (any format): only known keys with valid values are taken; the separate windows and
// the phone view stay those of this browser
export function scLayout(src: unknown): Layout {
  return { ...readLayout(src), wins: layout.wins, mtab: layout.mtab };
}
function applyScenarioLayout(d: Scenario) {
  const mtab = layout.mtab;
  setLayout(scLayout(d.layout));
  layout.mtab = mtab;
  saveLayout();
  applyLayout(); // the phone view stays as it is
  const view = d.view;
  if (view && typeof view === 'object')
    VIEW_KEYS.forEach(id => {
      const v = view[id];
      if (typeof v === 'boolean') setViewOn(id, v);
    });
  if (typeof bodeDescDefault === 'function') bodeDescDefault();
}
function PLOT_VIEWS_RESET() {
  Object.keys(PLOT_VIEWS).forEach(k => delete PLOT_VIEWS[k]);
  emit('viewsReset');
}
export function showTask(name: string | undefined, note: string | undefined) {
  const on = !!(note && String(note).trim());
  $('taskBanner').classList.toggle('on', on);
  $('taskName').textContent = name || '';
  $('taskNote').textContent = note || '';
}
// Text form: JSON (readable, can be edited by hand)
export const scenarioText = (d: Scenario) => JSON.stringify(d);
export function parseScenarioText(t: string): Scenario {
  t = String(t).trim();
  const m = t.match(/[#&?]s=([A-Za-z0-9_\-]+)/);
  if (m) return JSON.parse(b64urlDecode(m[1]));
  return JSON.parse(t);
}
export function b64urlEncode(s: string): string {
  const b = new TextEncoder().encode(s);
  let bin = '';
  b.forEach(x => (bin += String.fromCharCode(x)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function b64urlDecode(s: string): string {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
}
export function scenarioLink(d: Scenario): string {
  return location.href.split('#')[0] + '#s=' + b64urlEncode(scenarioText(d));
}
export function scLoadAll(): Scenario[] {
  try {
    const a = JSON.parse(localStorage.getItem(SC_KEY) || '[]');
    return Array.isArray(a) ? a : [];
  } catch (e) {
    return [];
  }
}
export function scSaveAll(a: Scenario[]): boolean {
  try {
    localStorage.setItem(SC_KEY, JSON.stringify(a));
    return true;
  } catch (e) {
    return false;
  }
}
