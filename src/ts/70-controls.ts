// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Settings panel: building it and its events ================= */
import { on } from './05-hooks.ts';
import { PLANT_FMT, T } from './02-i18n.ts';
import { lastOf, numStr, polyRoots, rootList } from './03-math.ts';
import { parsePoly } from './04-parser.ts';
import { PARAMS, REFP, entriesOf, hardRange, paramDef } from './10-parameters.ts';
import { CONTROLLERS, EXAMPLES, PLANTS, REF_TYPES } from './11-kinds.ts';
import { S } from './13-state.ts';
import { setParam, setPlantTF, setReferenceType } from './14-settings-changes.ts';
import { $, errMessage, fmtVal, i18nLabel, i18nText, must } from './40-dom.ts';
import { layout, saveLayout, subFolded } from './42-layout.ts';
import { scheduleTeX } from './55-formulas.ts';
import { settingsChanged, update } from './62-update.ts';

export function slider(key: NumKey, def: ParamDef): string {
  return `<div class="row" id="row-${key}"><div class="top"><label for="in-${key}">${T(def.label)}</label><input type="number" class="num" id="v-${key}" step="any" value="${fmtVal(key, S[key], def)}" title="${T('Type a value and press Enter (values outside the slider range are allowed)')}"></div>
    <input type="range" id="in-${key}" min="${def.min}" max="${def.max}" step="${def.step}" value="${S[key]}"></div>`;
}
function afterParam(k: NumKey) {
  update();
  if (k === 'L' && S.plant === 'custom') {
    scheduleTeX();
  }
}
export function bindSliders(defs: ParamDefs) {
  entriesOf(defs).forEach(([k, d]) => {
    const el = $(`in-${k}`),
      num = $(`v-${k}`);
    if (!el) return;
    el.addEventListener('input', () => {
      setParam(k, parseFloat(el.value));
      num.value = fmtVal(k, S[k], d);
      num.classList.remove('clamped');
      afterParam(k);
    });
    const commit = () => {
      const v = parseFloat(num.value);
      if (!isFinite(v)) {
        num.value = fmtVal(k, S[k], d);
        return;
      }
      const [lo, hi] = hardRange(k),
        c = Math.min(hi, Math.max(lo, v));
      num.classList.toggle('clamped', c !== v);
      num.title =
        c !== v
          ? T('Allowed range is {lo} to {hi} (changed to {c})', { lo, hi, c })
          : T('Type a value and press Enter (values outside the slider range are allowed)');
      setParam(k, c);
      el.value = String(c);
      num.value = String(+c.toPrecision(6));
      afterParam(k);
    };
    num.addEventListener('change', commit);
    num.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        num.blur();
      }
    }); // blur fires change, which commits the value
  });
}
export function subsec(key: string, label: string, inner: string): string {
  const f = subFolded(key);
  return `<div class="sub${f ? ' folded' : ''}" data-sub="${key}"><div class="sub-h" tabindex="0" role="button" aria-expanded="${f ? 'false' : 'true'}" title="${T('Click to show/hide')}">${T(label)}</div><div class="sub-b">${inner}</div></div>`;
}
function toggleSub(el: Element) {
  const sub = must(el.closest<HTMLElement>('.sub'), '.sub'),
    key = sub.dataset.sub ?? '',
    on = !sub.classList.contains('folded');
  sub.classList.toggle('folded', on);
  el.setAttribute('aria-expanded', on ? 'false' : 'true');
  layout.subs[key] = on;
  saveLayout();
}
document.addEventListener('click', e => {
  const h = (e.target as Element).closest('.sub-h');
  if (h) toggleSub(h);
});
document.addEventListener('keydown', e => {
  const t = e.target as Element,
    h = t.closest && t.closest('.sub-h');
  if (h && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    toggleSub(h);
  }
});
export function buildRef() {
  const ty = REF_TYPES[S.refType];
  const defs: ParamDefs = { R: { ...REFP.R, label: T('Reference {x}', { x: T(ty.R) }) } };
  const refp: ParamDefs = REFP;
  ty.p.forEach(k => (defs[k] = { ...refp[k], label: k === 'rW' ? (ty.W ?? refp[k].label) : refp[k].label }));
  $('ref-params').innerHTML =
    `<label class="reflbl" for="refType">${T('Reference \\(r(t)\\) type')}</label>
    <select id="refType">${Object.entries(REF_TYPES)
      .map(([k, v]) => `<option value="${k}"${k === S.refType ? ' selected' : ''}>${T(v.name)}</option>`)
      .join('')}</select>
    <div class="reftex" id="tex-r"></div>` +
    entriesOf(defs)
      .map(([k, d]) => slider(k, d))
      .join('');
  bindSliders(defs);
  $('refType').onchange = () => {
    setReferenceType($('refType').value);
    settingsChanged({ ref: true, formulas: true });
  };
}
// Menus of the kinds of plant and controller, from PLANTS and CONTROLLERS; the physical models (those with a model)
// in the group "Physical models" at the end of the plant menu
export function buildMenus() {
  const fill = (sel: HTMLElement, items: [string, string][]) =>
    items.forEach(([value, label]) => {
      const o = document.createElement('option');
      o.value = value;
      i18nText(o, label);
      sel.append(o);
    });
  const plants = Object.entries(PLANTS),
    phys = document.createElement('optgroup');
  fill(
    $('plant'),
    plants.filter(([, v]) => !v.model).map(([k, v]) => [k, v.name]),
  );
  i18nLabel(phys, 'Physical models');
  fill(
    phys,
    plants.filter(([, v]) => v.model).map(([k, v]) => [k, v.name]),
  );
  $('plant').append(phys);
  fill(
    $('mode'),
    Object.entries(CONTROLLERS).map(([k, v]) => [k, v.label]),
  );
  $('plant').value = S.plant;
  $('mode').value = S.mode;
}
// The plant card from the settings (the kind of plant is changed with selectPlant, which also moves the dead time)
export function buildPlant() {
  const keys = PLANTS[S.plant].p;
  let html = '';
  if (S.plant === 'custom') {
    html += `<div class="tfin">
      <label class="lbl" for="cNum">${T('Numerator polynomial \\(N(s)\\)')}</label>
      <input type="text" id="cNum" spellcheck="false" autocomplete="off" value="${S.cNumStr.replace(/"/g, '&quot;')}">
      <label class="lbl" for="cDen">${T('Denominator polynomial \\(D(s)\\)')}</label>
      <input type="text" id="cDen" spellcheck="false" autocomplete="off" value="${S.cDenStr.replace(/"/g, '&quot;')}">
      <div class="err" id="cErr"></div>
      ${subsec('p-ex', 'Examples', `<div class="ex">${EXAMPLES.map((e, i) => `<button class="chip" data-ex="${i}">${T(e.label)}</button>`).join('')}</div>`)}
      ${subsec('p-info', 'Properties (poles, zeros, DC gain, stability)', '<div class="poles" id="cPoles"></div>')}
      ${subsec('p-fmt', 'Syntax', `<div class="hint">${T(PLANT_FMT)}</div>`)}
    </div>`;
    html += subsec('p-L', 'Dead time', slider('L', PARAMS.L));
  } else {
    const model = PLANTS[S.plant].model;
    // a physical model: what it is and its equations, above its parameters
    if (model) html += `<div class="hint plant-model">${T(model)}</div>`;
    const fig = PLANTS[S.plant].figure;
    if (fig)
      html += `<figure class="plant-fig">${fig.replace('role="img"', `role="img" aria-label="${T(PLANTS[S.plant].name)}"`)}</figure>`;
    const tfTeX = PLANTS[S.plant].tfTeX;
    if (tfTeX)
      html += `<div class="hint plant-tf">${T('Transfer function from the equations (Laplace transform with zero initial values):')}${tfTeX.map(l => `\\[${l}\\]`).join('')}</div>`;
    html += keys.map(k => slider(k, paramDef(k))).join('');
  }
  $('plant-params').innerHTML = html;
  bindSliders(Object.fromEntries(keys.map(k => [k, paramDef(k)])));
  if (S.plant === 'custom') {
    let tmr: Timer | undefined;
    (['cNum', 'cDen'] as const).forEach(id => {
      $(id).addEventListener('input', () => {
        clearTimeout(tmr);
        tmr = setTimeout(applyCustom, 450);
      });
      $(id).addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          clearTimeout(tmr);
          applyCustom();
        }
      });
      $(id).addEventListener('change', () => {
        clearTimeout(tmr);
        applyCustom();
      });
    });
    document.querySelectorAll<HTMLElement>('[data-ex]').forEach(
      b =>
        (b.onclick = () => {
          const ex = EXAMPLES[Number(b.dataset.ex)];
          $('cNum').value = ex.n;
          $('cDen').value = ex.d;
          applyCustom();
        }),
    );
    showRoots();
  }
}
function applyCustom() {
  const ns = $('cNum').value,
    ds = $('cDen').value;
  let which = 'cNum';
  try {
    const num = parsePoly(ns);
    which = 'cDen';
    const den = parsePoly(ds);
    const nn = num.length - 1,
      dn = den.length - 1;
    if (den.length === 1 && den[0] === 0) throw new Error(T('The denominator is 0'));
    if (dn < 1) throw new Error(T('The denominator must be of degree 1 or higher'));
    if (dn > 10) throw new Error(T('The denominator degree must be 10 or less'));
    which = 'cNum';
    if (num.length === 1 && num[0] === 0) throw new Error(T('The numerator is 0'));
    if (nn >= dn)
      throw new Error(
        T(
          'The numerator degree ({n}) must be less than the denominator degree ({d}). Only strictly proper transfer functions are supported',
          { n: nn, d: dn },
        ),
      );
    setPlantTF(ns, ds);
    $('cErr').textContent = '';
    $('cNum').classList.remove('bad');
    $('cDen').classList.remove('bad');
    showRoots();
    settingsChanged({ formulas: true });
  } catch (e) {
    $('cErr').textContent = (which === 'cNum' ? T('Numerator: ') : T('Denominator: ')) + errMessage(e);
    $('cNum').classList.toggle('bad', which === 'cNum');
    $('cDen').classList.toggle('bad', which === 'cDen');
  }
}
export function rootsInfo(num: Poly, den: Poly, who: string): { unstable: boolean; html: string } {
  const p = polyRoots(den),
    z = polyRoots(num);
  const tol = 1e-6;
  const unst = p.some(r => r[0] > tol),
    marg = p.some(r => Math.abs(r[0]) <= tol);
  const nint = p.filter(r => Math.hypot(r[0], r[1]) <= 1e-5).length;
  const zr = z.some(r => r[0] > tol);
  const verdict = unst
    ? `<b style="color:#c62828">${T('Unstable (pole in the right half-plane)')}</b>`
    : marg
      ? `<b style="color:#d9822b">${T('Marginally stable (pole on the imaginary axis)')}</b>`
      : `<b style="color:#2e7d32">${T('Stable')}</b>`;
  const dc = nint > 0 ? T('∞ ({n} integrator(s))', { n: nint }) : numStr(lastOf(num) / lastOf(den));
  return {
    unstable: unst,
    html: `<b>${T('Poles')}</b>${T(': ')}${rootList(p)}<br><b>${T('Zeros')}</b>${T(': ')}${rootList(z)}${zr ? T(' (<b>{x}</b>)', { x: T('Non-minimum phase') }) : ''}<br>
      <b>${T('DC gain')}</b>${T(': ')}${dc}<br>${T('{who} alone', { who: T(who) })}${T(': ')}${verdict}`,
  };
}
function showRoots() {
  $('cPoles').innerHTML = rootsInfo(S.cNum, S.cDen, 'Plant').html;
}
/** Set the plant to the transfer function numStr/denStr (from moving a pole or zero on the pole-zero map): the plant
 *  becomes "Enter transfer function", keeping its dead time, and its inputs show the new polynomials */
export function applyPlantTF(numStr: string, denStr: string) {
  setPlantTF(numStr, denStr);
  $('plant').value = 'custom';
  if (document.getElementById('cNum')) {
    $('cNum').value = numStr;
    $('cDen').value = denStr;
    $('cErr').textContent = '';
    showRoots();
  } else buildPlant();
  scheduleTeX();
  update();
}
// the plant card from new settings (a scenario, a design task, the defaults)
on('settingsReplaced', buildPlant);
// the plant card and the reference card after a change of their settings
on('settingsChanged', p => {
  if (p.plant) buildPlant();
  if (p.ref) buildRef();
});
