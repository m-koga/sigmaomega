// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Panels placed under the settings panel: with the ⇤ button or by dragging, back with ⇥, at the width of the
// settings panel, kept after a reload; the plot area always keeps one panel
import { test, expect, boxOf } from './fixtures.ts';

test('a panel can be placed under the settings panel and returned to the plot area', async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 1000 });
  await expect(page.locator('#sidePanels')).toBeHidden();
  await page.click('#panel-diag .pside-in');
  await expect(page.locator('#sidePanels > #panel-diag')).toBeVisible();
  expect(await page.evaluate(() => layout.side)).toEqual(['diag']);
  // at the width of the settings panel, below its card
  const side = await boxOf(page, '.side'),
    card = await boxOf(page, '.side > .card:not(.tab-hidden)'),
    diag = await boxOf(page, '#panel-diag');
  expect(diag.x).toBeGreaterThanOrEqual(side.x - 1);
  expect(diag.x + diag.width).toBeLessThanOrEqual(side.x + side.width + 1);
  expect(diag.y).toBeGreaterThan(card.y + card.height);
  await expect(page.locator('#panel-diag .pside-in')).toBeHidden();
  // dragging the time response onto the settings panel puts it above the block diagram
  const h = await boxOf(page, '#panel-time .pmove');
  await page.mouse.move(h.x + 5, h.y + 5);
  await page.mouse.down();
  await page.mouse.move(h.x + 40, h.y + 40, { steps: 5 });
  await page.mouse.move(side.x + 100, diag.y + 5, { steps: 10 });
  await expect(page.locator('#sideDrop')).toBeVisible();
  await page.mouse.up();
  expect(await page.evaluate(() => layout.side)).toEqual(['time', 'diag']);
  await expect(page.locator('#sidePanels > #panel-time')).toBeVisible();
  // the last panel of the plot area can be neither hidden nor moved
  await expect(page.locator('#panel-tf .pclose')).toBeDisabled();
  await expect(page.locator('#panel-tf .pside-in')).toBeDisabled();
  // kept after a reload, and the plots there are drawn
  await page.reload();
  await page.waitForSelector('#metrics .m');
  expect(await page.evaluate(() => layout.side)).toEqual(['time', 'diag']);
  await expect(page.locator('#sidePanels > #panel-time')).toBeVisible();
  expect((await boxOf(page, '#cvY')).width).toBeGreaterThan(200);
  // ⇥ returns a panel; the translated tooltips
  await page.click('#panel-time .pside-out');
  await expect(page.locator('#panels #panel-time')).toBeVisible();
  expect(await page.evaluate(() => layout.side)).toEqual(['diag']);
  await page.selectOption('#langSel', 'ja');
  await expect(page.locator('#panel-diag .pside-out')).toHaveAttribute('title', '図の区画に戻す');
  // "Reset the layout" brings every panel back to the plot area
  await page.evaluate(() => resetLayout());
  await expect(page.locator('#sidePanels')).toBeHidden();
  await expect(page.locator('#panels #panel-diag')).toBeVisible();
});
