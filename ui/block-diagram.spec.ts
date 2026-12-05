// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The block diagram: zoom, pan, show all and PNG like the plots, and its blocks and signals opening their cards
import fs from 'node:fs';
import { test, expect, boxOf, openCard } from './fixtures.ts';

test('the block diagram zooms, pans, shows all and saves a PNG like the plots', async ({ page }) => {
  const tools = '.plot-tools[data-for=diagBox]';
  await expect(page.locator(`${tools} button`)).toHaveCount(4);
  const opacity = () => page.evaluate(s => Number(getComputedStyle(document.querySelector(s)!).opacity), tools);
  const view = () =>
    page.evaluate(() => ({
      vb: document.querySelector('#diagBox svg')!.getAttribute('viewBox')!.split(' ').map(Number),
      k: diagView.v?.k ?? 1,
    }));
  const whole = await view();
  const height = (await boxOf(page, '#diagBox')).height;
  // shown only while the pointer is over the diagram
  await page.mouse.move(5, 5);
  await expect.poll(opacity).toBe(0);
  await page.hover('#diagBox svg');
  await expect.poll(opacity).toBe(1);
  // ＋ twice: a smaller part of the drawing, in the same area; the buttons stay while zoomed
  await page.click(`${tools} [data-z=in]`);
  await page.click(`${tools} [data-z=in]`);
  const z = await view();
  expect(z.k).toBeCloseTo(1.96, 6);
  expect(z.vb[2]).toBeCloseTo(whole.vb[2] / 1.96, 3);
  expect((await boxOf(page, '#diagBox')).height).toBe(height);
  await page.mouse.move(5, 5);
  await expect(page.locator(tools)).toHaveClass(/zoomed/);
  await expect.poll(opacity).toBe(1);
  // a drag to the right shows the part on the left (as far as the left end of the drawing)
  const b = await boxOf(page, '#diagBox svg');
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2 + 2000, b.y + b.height / 2, { steps: 4 });
  await page.mouse.up();
  expect((await view()).vb[0]).toBe(0);
  // the wheel zooms at the pointer; − back to the whole drawing
  await page.mouse.move(b.x + 10, b.y + 10);
  await page.mouse.wheel(0, -200);
  expect((await view()).k).toBeGreaterThan(1.96);
  for (let i = 0; i < 8; i++) await page.click(`${tools} [data-z=out]`);
  expect(await view()).toEqual(whole);
  await expect(page.locator(tools)).not.toHaveClass(/zoomed/);
  // a double-click and "Fit" show the whole drawing; so does a new drawing (another part of the loop)
  await page.click(`${tools} [data-z=in]`);
  await page.dblclick('#diagBox svg');
  expect(await view()).toEqual(whole);
  await page.click(`${tools} [data-z=in]`);
  await page.click(`${tools} [data-z=fit]`);
  expect(await view()).toEqual(whole);
  await page.click(`${tools} [data-z=in]`);
  await page.evaluate(() => {
    S.sat = true;
    update();
  });
  const sat = await view();
  expect(sat.k).toBe(1);
  expect(sat.vb[2]).toBeGreaterThan(whole.vb[2]);
  // PNG: what is shown, as block_diagram.png
  await page.hover('#diagBox svg');
  await page.click(`${tools} [data-z=in]`);
  const [png] = await Promise.all([page.waitForEvent('download'), page.click(`${tools} [data-z=png]`)]);
  expect(png.suggestedFilename()).toBe('block_diagram.png');
  const data = fs.readFileSync(await png.path());
  expect(data.subarray(1, 4).toString()).toBe('PNG');
  expect(data.readUInt32BE(16)).toBe(Math.round((await boxOf(page, '#diagBox svg')).width * 2));
});

test('the blocks P(s), C(s), C_r(s), the saturation and the signals r, d, n of the block diagram open their cards (click, keyboard, the plant-alone form; not after a pan)', async ({
  page,
}) => {
  const card = page.locator('.side > .card[data-card=plant]'),
    link = page.locator('#diagBox .dg-link[data-card=plant]');
  const shown = async (k: string) => {
    await openCard(page, k);
    await expect(card).toBeHidden();
  };
  await shown('tune');
  await expect(link).toHaveAttribute('aria-label', '制御対象 P(s) の設定を表示'); // the page starts in Japanese
  await link.click();
  await expect(card).toBeVisible();
  await expect(page.locator('#smenuBtn-sys')).toHaveClass(/\bon\b/);
  expect(await page.evaluate(() => layout.scard)).toBe('plant');
  // the keyboard: Tab to the block, then Enter or Space
  await shown('comp');
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(card).toBeVisible();
  await shown('sweep');
  await link.focus();
  await page.keyboard.press(' ');
  await expect(card).toBeVisible();
  // zoomed: a drag that starts on the block pans the drawing and opens no card
  await shown('tune');
  await page.hover('#diagBox svg');
  await page.click('.plot-tools[data-for=diagBox] [data-z=in]');
  const b = await boxOf(page, '#diagBox .dg-link[data-card=plant]');
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2 - 60, b.y + b.height / 2, { steps: 4 });
  await page.mouse.up();
  await expect(card).toBeHidden();
  await page.click('.plot-tools[data-for=diagBox] [data-z=fit]');
  // C(s) opens the controller card, the saturation (drawn when it is applied) its card; in the 2-DOF form both
  // C_r(s) and C(s) on the feedback path open the controller card
  // the signals r, d and n (d and n drawn while they are added) open the cards of the reference, the disturbance and
  // the noise
  for (const [k, sel] of [
    ['ctrl', '.side > .card[data-card=ctrl]'],
    ['sat', '.side > .card[data-card=sat]'],
    ['ref', '.side > .card[data-card=ref]'],
    ['dist', '.side > .card[data-card=dist]'],
    ['noise', '.side > .card[data-card=noise]'],
  ] as const) {
    await page.evaluate(() => {
      Object.assign(S, { sat: true, dOn: true, nOn: true });
      update();
    });
    await shown('tune');
    await page.locator(`#diagBox .dg-link[data-card=${k}]`).first().click();
    await expect(page.locator(sel)).toBeVisible();
  }
  await page.evaluate(() => {
    Object.assign(S, { tdof: true, dOn: false, nOn: false });
    update();
  });
  await expect(page.locator('#diagBox .dg-link')).toHaveCount(5);
  expect(await page.locator('#diagBox .dg-link').evaluateAll(l => l.map(e => e.getAttribute('data-card')))).toEqual([
    'ref',
    'ctrl',
    'sat',
    'plant',
    'ctrl',
  ]);
  await shown('tune');
  await page.locator('#diagBox .dg-link[data-card=ctrl]').last().click();
  await expect(page.locator('.side > .card[data-card=ctrl]')).toBeVisible();
  await page.evaluate(() => {
    Object.assign(S, { sat: false, tdof: false, dOn: false, nOn: false });
    update();
  });
  // the plant alone
  await page.click('#diagPlantLbl, label:has(#diagPlant)');
  await expect(page.locator('#diagBox .dg-link')).toHaveCount(1);
  await page.locator('#diagBox .dg-link').click();
  await expect(card).toBeVisible();
});
