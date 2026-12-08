// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Layout: the window sizes (wide, narrow, smartphone), folding the settings panel, the menu bar staying above while
// scrolling, the metric cards and resetting the layout
import { test, expect, dragY, boxOf, togglePanel, pickView, openCard } from './fixtures.ts';
import type { Page } from '@playwright/test';

const box = (page: Page, sel: string) => boxOf(page, sel);
test('wide screen: settings panel beside the plots, one-line header', async ({ page }) => {
  const side = await box(page, '.side'),
    main = await box(page, '.main');
  expect(side.x + side.width).toBeLessThanOrEqual(main.x);
  expect((await box(page, 'header')).height).toBeLessThan(60);
});

test('narrow window (860 px): still side by side; the header stays on one line', async ({ page }) => {
  await page.setViewportSize({ width: 860, height: 800 });
  const side = await box(page, '.side'),
    main = await box(page, '.main');
  expect(side.x + side.width).toBeLessThanOrEqual(main.x);
  expect((await box(page, 'header')).height).toBeLessThan(60);
  await expect(page.locator('#tex-C mjx-container > svg')).toBeVisible();
});

test('settings panel: folding into a strip widens the plots', async ({ page }) => {
  const w0 = (await box(page, '.main')).width;
  await page.click('#sideHide');
  await expect(page.locator('.wrap')).toHaveClass(/side-collapsed/);
  expect((await box(page, '.main')).width).toBeGreaterThan(w0 + 200);
  await page.reload();
  await expect(page.locator('.wrap')).toHaveClass(/side-collapsed/);
  await page.click('#sideOpen');
  await expect(page.locator('.wrap')).not.toHaveClass(/side-collapsed/);
});

test('the menu bar stays above the settings panel and the plots while they scroll', async ({ page }) => {
  await togglePanel(page, 'bode');
  await togglePanel(page, 'pz');
  const mb0 = await box(page, '#menubar');
  await page.evaluate(() => {
    document.querySelector('.main')!.scrollTop = 1500;
  });
  const mb = await box(page, '#menubar'),
    main = await box(page, '.main'),
    side = await box(page, '.side');
  expect(mb.y).toBe(mb0.y);
  // under the header, across the page; the settings panel and the plots below it
  expect(mb.y).toBeGreaterThanOrEqual((await box(page, 'header')).y + (await box(page, 'header')).height - 1);
  expect(main.y).toBeGreaterThanOrEqual(mb.y + mb.height - 1);
  expect(side.y).toBeGreaterThanOrEqual(mb.y + mb.height - 1);
  await togglePanel(page, 'nyq');
  expect(await page.evaluate(() => shownPanels.has('nyq'))).toBe(true);
});

test('smartphone: bottom bar switches between plots and settings; one-row plot bar; 16 px inputs', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('#mnav')).toBeVisible();
  await expect(page.locator('.side')).toBeHidden();
  await expect(page.locator('#cvY')).toBeVisible();
  expect((await box(page, '#menubar')).height).toBeLessThan(110); // two rows of menus
  await page.click('#mnavSet');
  await expect(page.locator('.main')).toBeHidden();
  await openCard(page, 'ctrl');
  await expect(page.locator('#v-Kp')).toHaveCSS('font-size', '16px');
  await page.fill('#v-Kp', '4');
  await page.press('#v-Kp', 'Enter');
  await page.click('#mnavPlot');
  await expect(page.locator('.main')).toBeVisible();
  expect(await page.evaluate(() => S.Kp)).toBe(4);
});

test('View settings › Reset the layout brings back the first layout and keeps the settings', async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 900 });
  // a changed layout and a changed setting
  await pickView(page, '#pcols', 'rows');
  await togglePanel(page, 'bode');
  await togglePanel(page, 'tf');
  await pickView(page, '#mview', 'table');
  await dragY(page, '#panel-time .pgrip', 80);
  await openCard(page, 'compare');
  await page.evaluate(() => {
    S.Kp = 3.5;
    syncControls();
    update();
  });
  // the item at the end of View settings
  await page.click('#viewBtn');
  const btn = page.locator('#viewList .vb-act', { hasText: await page.evaluate(() => T('Reset the layout')) });
  await expect(btn).toBeVisible();
  await btn.click();
  await expect(page.locator('#viewList')).toBeHidden();
  // the layout as at first: 2 columns, the first panels, no stored sizes; the metrics view and the tab are kept
  expect(
    await page.evaluate(() => [layout.pcols, layout.rows, [...shownPanels].sort(), Object.keys(layout.h).length]),
  ).toEqual([null, null, ['diag', 'tf', 'time'], 0]);
  await expect(page.locator('#panels')).not.toHaveClass(/rows/);
  await expect(page.locator('#panel-bode')).toBeHidden();
  expect(await page.evaluate(() => [layout.mview, layout.stab])).toEqual(['table', 'file']);
  // the setting is unchanged
  expect(await page.evaluate(() => S.Kp)).toBe(3.5);
  // kept after a reload
  await page.reload();
  await page.waitForFunction(() => document.querySelector('#tex-C svg'));
  expect(await page.evaluate(() => [layout.pcols, [...shownPanels].sort()])).toEqual([null, ['diag', 'tf', 'time']]);
});

test('the metric cards keep their rows when the width changes', async ({ page }) => {
  const rows = () =>
    page.$$eval('#metrics .m', ms => new Set(ms.map(m => Math.round(m.getBoundingClientRect().top))).size);
  // the time response alone, as wide as the plot area (beside the transfer functions it is half as wide)
  await togglePanel(page, 'tf');
  for (const [dOn, want] of [
    [false, 2], // 6 cards: 3 × 2
    [true, 2], // 8 cards: 4 × 2
  ] as const) {
    await page.evaluate(d => {
      S.dOn = d;
      update();
    }, dOn);
    for (const width of [1900, 1500, 1200]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(100);
      expect(await rows(), `disturbance ${dOn}, width ${width}`).toBe(want);
    }
  }
  expect(await page.evaluate(() => [1, 4, 5, 6, 8].map(metricCols))).toEqual([1, 4, 3, 3, 4]);
});
