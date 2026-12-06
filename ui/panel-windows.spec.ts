// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Panels in separate windows: ⧉ moves the time response into a new window, where it keeps being updated and can
// be used; ↩ or closing the window brings it back to the page
import { test, expect } from './fixtures.ts';

const canvas = (p: import('@playwright/test').Page) =>
  p.evaluate(() => (document.getElementById('cvY') as HTMLCanvasElement).toDataURL());

test('the time response can be opened in a separate window and brought back', async ({ page, context }) => {
  const [win] = await Promise.all([context.waitForEvent('page'), page.click('#panel-time .pwin-out')]);
  await expect(win.locator('#panel-time #cvY')).toBeVisible();
  await expect(page.locator('#panel-time')).toHaveCount(0);
  expect(await page.evaluate(() => [...poppedPanels])).toEqual(['time']);
  await expect(win.locator('#panel-time .pclose')).toBeHidden();
  // a change of the settings in the page is drawn in the window
  const before = await canvas(win);
  await page.evaluate(() => {
    const i = document.querySelector('.side input[type=range]') as HTMLInputElement;
    i.value = String(+i.max * 0.8);
    i.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await expect.poll(() => canvas(win)).not.toBe(before);
  // the tabs of the area under the plot work in the window
  await win.click('#itab-modes');
  await expect(win.locator('#modesWrap')).toBeVisible();
  // the handle under a plot changes its height in the window
  const g = (await win.locator('.hgrip[data-target="cvY"]').boundingBox())!,
    h0 = (await win.locator('#cvY').boundingBox())!.height;
  await win.mouse.move(g.x + g.width / 2, g.y + g.height / 2);
  await win.mouse.down();
  await win.mouse.move(g.x + g.width / 2, g.y + g.height / 2 + 60, { steps: 5 });
  await win.mouse.up();
  await expect.poll(async () => (await win.locator('#cvY').boundingBox())!.height).toBeGreaterThan(h0 + 30);
  // ↩ brings the panel back and closes the window
  await win.click('#panel-time .pwin-in');
  await expect(page.locator('#panels #panel-time #cvY')).toBeVisible();
  expect(win.isClosed()).toBe(true);
  // closing the window brings it back too
  await page.bringToFront();
  const [win2] = await Promise.all([context.waitForEvent('page'), page.click('#panel-time .pwin-out')]);
  await expect(win2.locator('#cvY')).toBeVisible();
  await win2.close();
  await expect(page.locator('#panels #panel-time')).toBeVisible();
  expect(await page.evaluate(() => [...poppedPanels])).toEqual([]);
});
