// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Less frequent paths of the plots: sliders, the impulse reference, the plant alone, sweeps drawn in every plot,
// specification lines, pole-zero map options and tooltips, the root locus click, zoom buttons, and the parts of the
// block diagram shown only while used
import { test, expect, boxOf, togglePanel, openCard } from './fixtures.ts';
import type { Page } from '@playwright/test';

const showTab = async (page: Page, k: string) => {
  if (!(await page.locator(`#panel-${k}`).isVisible())) await togglePanel(page, k);
};

const enter = async (page: Page, sel: string, v: string) => {
  await page.fill(sel, v);
  await page.press(sel, 'Enter');
};

test('sliders and the reference type change the settings', async ({ page }) => {
  await openCard(page, 'ctrl');
  await page.locator('#in-Kp').fill('3');
  expect(await page.evaluate(() => S.Kp)).toBe(3);
  expect(parseFloat(await page.inputValue('#v-Kp'))).toBe(3);
  await openCard(page, 'ref');
  await page.selectOption('#refType', 'sine');
  expect(await page.evaluate(() => S.refType)).toBe('sine');
  await expect(page.locator('#in-rPer')).toBeAttached(); // the period of the sine wave can be set
});

test('impulse reference: its metrics, the area of y equal to the theory A·T(0)', async ({ page }) => {
  await page.evaluate(() => {
    Object.assign(S, { plant: 'first', K: 1, T: 1, mode: 'P', Kp: 2, R: 1, rT0: 1, Tsim: 20 });
    buildPlant();
  });
  await openCard(page, 'ref');
  await page.selectOption('#refType', 'impulse');
  await expect(page.locator('#tex-r')).toContainText('δ');
  const val = (i: number) => page.locator('#metrics .m').nth(i).locator('.v');
  // area ∫ y dt = A·T(0) = 2/3 for P control of 1/(s + 1) with K_P = 2
  await expect(val(2)).toHaveText('0.6667');
  await expect(val(3)).toHaveText('0.6667');
});

test('time response: the response of the plant alone is drawn when chosen, and saved in the CSV', async ({ page }) => {
  await page.click('#tinfo [data-itab=tdisp]');
  await expect(page.locator('#timePlant')).not.toBeChecked(); // off at first
  expect(await page.evaluate(() => plantAlone().length)).toBe(0);
  await page.check('#timePlant');
  expect(await page.evaluate(() => plantAlone().map(s => s.name))).toEqual([
    await page.evaluate(() => T('Plant alone (open loop)')),
  ]);
  expect(await page.evaluate(() => timeCSV(results().sim!, null, plantAlone()[0].y).split('\n')[0])).toContain(
    'y (plant alone)',
  );
  expect(await page.evaluate(() => viewOptions().timePlant)).toBe(true);
});

test('block diagram panel: the plant alone chosen (no reference, no feedback loop) is simulated in the time response', async ({
  page,
}) => {
  // the choice is in the block diagram panel, no longer in the tab Display of the time response
  await expect(page.locator('#timeOpts #diagPlant')).toHaveCount(0);
  await expect(page.locator('#panel-diag .dg-sys #diagPlant')).toHaveCount(1);
  await expect(page.locator('#diagLoop')).toBeChecked();
  await expect(page.locator('#diagBox')).toContainText('C(s)');
  await page.locator('label:has(#diagPlant)').click();
  await expect(page.locator('#diagPlant')).toBeChecked();
  await expect(page.locator('#diagLoop')).not.toBeChecked();
  // the block diagram follows: the plant alone, u -> P(s) -> y, without the controller
  await expect(page.locator('#diagBox')).toContainText('P(s)');
  await expect(page.locator('#diagBox')).not.toContainText('C(s)');
  await expect(page.locator('#tTitleP')).toBeVisible();
  await expect(page.locator('#tTitleCL')).toBeHidden();
  await expect(page.locator('#uTitleP')).toBeVisible();
  // the metrics are those of the plant; the CSV has its time, input and output only
  await expect(page.locator('#metrics .m .k').first()).toHaveText(await page.evaluate(() => T('Final value')));
  expect(
    await page.evaluate(() =>
      plantCSV([0, 1], [0, 0.5])
        .replace(/^\uFEFF/, '')
        .split('\n')[0]
        .trim(),
    ),
  ).toBe('t,u,y');
  // an unstable plant: its own banner, not the closed-loop one
  await page.evaluate(() => {
    Object.assign(S, { plant: 'unstable', mode: 'P', Kp: 2 });
    buildPlant();
    update();
  });
  await expect(page.locator('#plantBanner')).toBeVisible();
  await expect(page.locator('#divBanner')).toBeHidden();
  // back to the closed loop
  expect(await page.evaluate(() => viewOptions().diagPlant)).toBe(true);
  await page.locator('label:has(#diagLoop)').click();
  await expect(page.locator('#tTitleCL')).toBeVisible();
  await expect(page.locator('#diagBox')).toContainText('C(s)');
  await expect(page.locator('#plantBanner')).toBeHidden();
  expect(await page.evaluate(() => viewOptions().diagPlant)).toBe(false);
  // a scenario saved before v1.118.0 (timePlantOnly) still chooses the plant alone
  await page.evaluate(() => {
    // (format 1: brought to the current format by upgradeScenario when it is applied)
    applyScenario(
      { app: 'ctrlsim', format: 1, S: {}, layout: {}, view: { timePlantOnly: true } } as unknown as Scenario,
      {
        layout: true,
      },
    );
  });
  await expect(page.locator('#diagPlant')).toBeChecked();
  await expect(page.locator('#tTitleP')).toBeVisible();
});

test('a parameter sweep is drawn in the Bode, Nyquist and pole-zero plots', async ({ page }) => {
  await openCard(page, 'sweep');
  await page.check('#sw-on');
  for (const k of ['bode', 'nyq', 'pz']) await showTab(page, k);
  await page.check('#pzCL');
  const n = await page.evaluate(() => results().sweep!.length);
  expect(n).toBeGreaterThan(1);
  // every sweep value has its closed-loop poles in the map and an entry in its legend
  expect(
    await page.evaluate(
      () =>
        new Set(
          pzPoints()
            .filter(q => q.p.k === 'sw')
            .map(q => q.p.i),
        ).size,
    ),
  ).toBe(n);
  // and a curve in the Bode and Nyquist plots (drawn below the nominal one)
  expect(await page.evaluate(() => sweepSeries(results().sweep, r => ({ x: r.fr.W, y: r.fr.mag })).length)).toBe(n);
});

test('specification lines on the time response, and a Bode plot zoomed into less than a decade', async ({ page }) => {
  await openCard(page, 'spec');
  await page.check('#spec-show');
  await page.check('#spec-os-on');
  await page.check('#spec-sse-on');
  await page.check('#spec-ts-on');
  expect(await page.evaluate(() => [S.spec.show, S.spec.os.on, S.spec.sse.on])).toEqual([true, true, true]);
  await showTab(page, 'bode');
  await page.locator('#cvG').scrollIntoViewIfNeeded(); // below the time response and the transfer functions
  const b = await boxOf(page, '#cvG');
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.keyboard.down('Shift');
  for (let i = 0; i < 8; i++) await page.mouse.wheel(0, -500);
  await page.keyboard.up('Shift');
  const x = await page.evaluate(() => PLOT_VIEWS.cvG.x!);
  expect(x[1] / x[0]).toBeLessThan(10); // labelled 1, 2, 5 × 10^n or finer
});

test('pole-zero map options: plant zeros, controller poles and zeros, the ζ–ωn grid, PNG', async ({ page }) => {
  await page.selectOption('#plant', 'custom');
  await enter(page, '#cNum', 's+2');
  await enter(page, '#cDen', '(s+1)(s+3)(s+5)');
  await showTab(page, 'pz');
  await page.check('#pzCtrl');
  await page.check('#pzGrid');
  const kinds = await page.evaluate(() => [...new Set(pzPoints().map(q => q.p.k))].sort());
  expect(kinds).toEqual(expect.arrayContaining(['pp', 'pz', 'cp', 'cz']));
  await page.uncheck('#pzPlant');
  expect(await page.evaluate(() => pzPoints().some(q => q.p.k === 'pp'))).toBe(false);
  await showTab(page, 'nyq');
  await page.uncheck('#nyqMs');
  const dl = page.waitForEvent('download');
  await page.click('#pzPng');
  expect((await dl).suggestedFilename()).toMatch(/\.png$/);
  await expect(page.locator('#toast')).toHaveClass(/on/);
});

test('clicking the root locus scales a controller given as a transfer function', async ({ page }) => {
  await openCard(page, 'ctrl');
  await page.selectOption('#mode', 'custom');
  await enter(page, '#ccNum', '2(s+1)');
  await enter(page, '#ccDen', 's');
  await showTab(page, 'pz');
  const q = await page.evaluate(() => {
    const far = (q: { px: number; py: number }) => pzPoints().every(r => Math.hypot(r.px - q.px, r.py - q.py) > 14);
    const c = pzLocusPoints().filter(q => q.k > 2 && q.k < 20 && far(q));
    return c.length ? { x: c[0].px, y: c[0].py, k: c[0].k } : null;
  });
  if (!q) throw new Error('no point of the root locus to click');
  await page.locator('#cvPZ').scrollIntoViewIfNeeded();
  const b = await boxOf(page, '#cvPZ');
  await page.mouse.move(b.x + q.x, b.y + q.y);
  await page.mouse.down();
  await page.mouse.up();
  const num = await page.evaluate(() => S.ccNum);
  expect(num[0]).toBeCloseTo(2 * q.k, 3);
  await expect(page.locator('#ccNum')).toHaveValue(/^\[/);
});

test('hovering a pole shows its tooltip even without the root locus (regression in 1.46.10–1.46.12)', async ({
  page,
}) => {
  await showTab(page, 'pz');
  await page.uncheck('#pzLocus'); // no locus near the point: the tooltip must come from the pole itself
  const q = await page.evaluate(() => {
    const p = pzPoints().find(q => q.p.k === 'pp')!;
    return { x: p.px, y: p.py, label: pzLabel(p.p) };
  });
  const b = await boxOf(page, '#cvPZ');
  await page.mouse.move(b.x + q.x, b.y + q.y);
  await expect(page.locator('#pzTip')).toContainText(q.label); // with the hint that the plant's poles can be dragged
});

test('the design region of the pole specifications is drawn on the pole-zero map', async ({ page }) => {
  await openCard(page, 'spec');
  await page.check('#spec-show');
  await page.check('#spec-zeta-on');
  await showTab(page, 'pz');
  expect(await page.evaluate(() => poleRegion())).not.toBeNull();
  // a point far left on the real axis is inside the region (ζ = 1), one near the imaginary axis is outside (shaded)
  const shade = await page.evaluate(() => {
    const cv = $('cvPZ'),
      g = ctx2d(cv),
      d = window.devicePixelRatio || 1,
      v = pzCurrentView(results()),
      px = (x: number, y: number) => {
        const W = cv.clientWidth - PZM.l - PZM.r,
          H = cv.clientHeight - PZM.t - PZM.b;
        return [PZM.l + W / 2 + (x - v.cx) * v.k, PZM.t + H / 2 - (y - v.cy) * v.k];
      };
    const at = (x: number, y: number) => {
      const [a, b] = px(x, y);
      return [...g.getImageData(Math.round(a * d), Math.round(b * d), 1, 1).data];
    };
    const span = (cv.clientHeight - PZM.t - PZM.b) / v.k / 2;
    return { outside: at(-0.05 * span, 0.8 * span + v.cy), inside: at(v.cx - 0.3 * span, v.cy + 0.02 * span) };
  });
  expect(shade.outside).not.toEqual(shade.inside);
});

test('every zoomable plot gets its zoom buttons and help from the table of plots', async ({ page }) => {
  const ids = await page.evaluate(() => PLOT_IDS);
  expect(ids.length).toBeGreaterThan(0);
  for (const id of ids) {
    await expect(page.locator(`.plot-tools[data-for=${id}] button`)).toHaveCount(4);
    expect(await page.getAttribute(`#${id}`, 'title')).toBe(await page.evaluate(() => T(ZOOM_HELP)));
  }
  await page.selectOption('#langSel', 'ja');
  await expect(page.locator('.plot-tools[data-for=cvY] [data-z=fit]')).toHaveText(await page.evaluate(() => T('Fit')));
});

test('the block diagram shows the saturation, the disturbance and the noise only while used, and gets shorter', async ({
  page,
}) => {
  const parts = () =>
    page.evaluate(() => ['sat', 'd', 'n'].map(k => !!document.querySelector(`#diagBox [data-part="${k}"]`)));
  const width = () => page.evaluate(() => document.querySelector<SVGSVGElement>('#diagBox svg')!.viewBox.baseVal.width);
  // none of them: the shortest drawing
  expect(await parts()).toEqual([false, false, false]);
  const w0 = await width();
  await openCard(page, 'sat');
  await page.check('#sat');
  expect(await parts()).toEqual([true, false, false]);
  const w1 = await width();
  await openCard(page, 'dist');
  await page.check('#dOn');
  expect(await parts()).toEqual([true, true, false]);
  const w2 = await width();
  expect(w0).toBeLessThan(w1);
  expect(w1).toBeLessThan(w2);
  // the noise is in the feedback path: the width stays
  await openCard(page, 'noise');
  // the standard deviation is set while the noise is off (its inputs dimmed): nothing added yet
  await expect(page.locator('#input-params')).toHaveClass(/disabled/);
  await page.fill('#v-noise', '0.05');
  await page.press('#v-noise', 'Enter');
  expect(await parts()).toEqual([true, true, false]);
  await page.check('#nOn');
  await expect(page.locator('#input-params')).not.toHaveClass(/disabled/);
  expect(await parts()).toEqual([true, true, true]);
  expect(await width()).toBe(w2);
  // the scale stays: a shorter drawing is narrower on the page
  const full = (await boxOf(page, '#diagBox svg')).width;
  await openCard(page, 'sat');
  await page.uncheck('#sat');
  await openCard(page, 'dist');
  await page.uncheck('#dOn');
  expect((await boxOf(page, '#diagBox svg')).width).toBeLessThan(full * 0.85);
  // the labels are filled in after the drawing changes: 2-DOF form and dead time
  await openCard(page, 'ctrl');
  await page.check('#tdof');
  await expect(page.locator('#lbl-2dof')).toContainText('b = 1');
  await openCard(page, 'plant');
  await page.selectOption('#plant', 'dead');
  await expect(page.locator('#lbl-Pnote')).not.toBeEmpty();
});
