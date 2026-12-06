// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The areas under the plots: their handles (scaled, hidden, reset), the metrics and the simulation time in one place,
// and the tabs of every area remembered per area
import { test, expect, dragY, boxOf, pickView, togglePanel, showAllPanels } from './fixtures.ts';
import type { Page } from '@playwright/test';

const showTab = async (page: Page, k: string) => {
  if (!(await page.locator(`#panel-${k}`).isVisible())) await togglePanel(page, k);
};

test('area handles: scaled, hidden when dragged far up, and reset by double-click', async ({ page }) => {
  // the area of the response metrics and the simulation time: the handle scales the shown tab only
  const tinfo = '.hgrip[data-scale=tinfo]';
  await page.click('[data-itab=tsim]');
  await dragY(page, tinfo, 60);
  expect(await page.evaluate(() => [layout.ts! > 1, layout.ms])).toEqual([true, null]);
  await page.click('[data-itab=metrics]');
  await dragY(page, tinfo, 40);
  expect(await page.evaluate(() => layout.ms)).toBeGreaterThan(1);
  // dragged far up: the whole area is hidden, its tabs too
  await dragY(page, tinfo, -400);
  expect(await page.evaluate(() => isHidden('tinfo'))).toBe(true);
  await expect(page.locator('#tinfo .ptabs')).toBeHidden();
  await expect(page.locator('#metrics')).toBeHidden();
  await expect(page.locator(tinfo)).toHaveClass(/collapsed/);
  // still hidden after a reload; double-click shows it with both tabs at their original size
  await page.reload();
  await page.waitForFunction(() => document.querySelector('#tex-C svg'));
  await expect(page.locator('#tinfo .ptabs')).toBeHidden();
  await page.dblclick(tinfo);
  expect(await page.evaluate(() => [layout.ts, layout.ms, isHidden('tinfo')])).toEqual([null, null, false]);
  await expect(page.locator('#tinfo .ptabs')).toBeVisible();
  // the area under the Bode plot: curve buttons (zoomed as a whole) and stability margins (their own scale)
  await showTab(page, 'bode');
  const binfo = '.hgrip[data-scale=binfo]';
  await dragY(page, binfo, 60);
  expect(await page.evaluate(() => [layout.zs.bodeopts! > 1, layout.msb])).toEqual([true, null]);
  await page.click('[data-itab=margins]');
  await dragY(page, binfo, 40);
  expect(await page.evaluate(() => layout.msb)).toBeGreaterThan(1);
  await dragY(page, binfo, -400);
  expect(await page.evaluate(() => isHidden('binfo'))).toBe(true);
  await expect(page.locator('#binfo .ptabs')).toBeHidden();
  await expect(page.locator('#tinfo .ptabs')).toBeVisible(); // the other areas stay
  await page.dblclick(binfo);
  expect(await page.evaluate(() => [layout.zs.bodeopts, layout.msb, isHidden('binfo')])).toEqual([
    undefined,
    null,
    false,
  ]);
  // formulas: double-click on the bottom edge of their panel resets the size
  await dragY(page, '#panel-tf .pgrip', 30);
  await page.dblclick('#panel-tf .pgrip');
  expect(await page.evaluate(() => layout.texFs)).toBeNull();
});

test('the response metrics and the simulation time share one place, chosen with tabs', async ({ page }) => {
  const tab = (t: string) => page.locator(`[data-itab=${t}]`);
  // the response metrics first
  await expect(tab('metrics')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#metrics')).toBeVisible();
  await expect(page.locator('#TsimNum')).toBeHidden();
  const h0 = (await boxOf(page, '#panel-time')).height;
  await tab('tsim').click();
  await expect(page.locator('#TsimNum')).toBeVisible();
  await expect(page.locator('#metrics')).toBeHidden();
  expect((await boxOf(page, '#panel-time')).height).toBe(h0); // switching does not move what is below
  // remembered after a reload
  await page.reload();
  await page.waitForFunction(() => document.querySelector('#tex-C svg'));
  await expect(tab('tsim')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#TsimNum')).toBeVisible();
  // arrow keys, Home and End move between the tabs
  await tab('tsim').focus();
  await page.keyboard.press('ArrowRight');
  await expect(tab('tdisp')).toBeFocused();
  await page.keyboard.press('ArrowRight'); // from the last tab back to the first
  await expect(tab('metrics')).toBeFocused();
  await expect(tab('metrics')).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(tab('tdisp')).toHaveAttribute('aria-selected', 'true');
  expect(
    await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('#tinfo .ptab')].map(b => b.tabIndex)),
  ).toEqual([-1, -1, -1, -1, 0]);
  // changing how the metrics are shown brings their tab forward
  await pickView(page, '#mview', 'table');
  await expect(tab('metrics')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#metrics .mtab')).toBeVisible();
  // the tab names are translated
  await page.selectOption('#langSel', 'ja');
  await expect(tab('metrics')).toHaveText('応答指標');
});

test('every area under a plot has its tabs; each tab shows its section, remembered per area', async ({ page }) => {
  await showAllPanels(page);
  const areas = await page.evaluate(() => Object.entries(INFO_AREAS).map(([a, d]) => [a, d.tabs.map(t => t[0])]));
  expect(areas.map(([a]) => a)).toEqual(['tinfo', 'binfo', 'ninfo', 'pinfo']);
  for (const [a, keys] of areas as [string, string[]][]) {
    await expect(page.locator(`#${a} .ptab`)).toHaveCount(keys.length);
    // the first tab is shown at first; the area keeps the height of its tallest section (except the long sections —
    // break frequencies, the Bode note, Nyquist criterion, root locus rules — which make it taller only while shown)
    await expect(page.locator(`#${a} .ptab`).first()).toHaveAttribute('aria-selected', 'true');
    const h = (await boxOf(page, `#${a}`)).height;
    for (const k of keys) {
      await page.click(`#${a} [data-itab=${k}]`);
      await expect(page.locator(`#${a} .tsec[data-sec=${k}]`)).toBeVisible();
      for (const o of keys.filter(o => o !== k)) await expect(page.locator(`#${a} .tsec[data-sec=${o}]`)).toBeHidden();
      if (['pzrules', 'nyqcrit', 'bodeasym', 'bodenote', 'so2', 'modes', 'nyqmap', 'freqtime', 'gainphase'].includes(k))
        expect((await boxOf(page, `#${a}`)).height).toBeGreaterThan(h);
      else expect((await boxOf(page, `#${a}`)).height).toBe(h);
    }
  }
  // the last tab of each area is remembered after a reload
  await page.reload();
  await page.waitForFunction(() => document.querySelector('#tex-C svg'));
  expect(await page.evaluate(() => layout.itabs)).toEqual({
    tinfo: 'tdisp',
    binfo: 'bodenote',
    ninfo: 'nyqnote',
    pinfo: 'pzhelp',
  });
  await expect(page.locator('#pinfo [data-itab=pzhelp]')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#pzHelp')).toBeVisible();
  // the tab names are translated
  await page.selectOption('#langSel', 'ja');
  await expect(page.locator('#pinfo [data-itab=pztable]')).toHaveText('極の一覧');
});

test('an area under a plot can be minimized to its tab bar and restored, remembered after a reload', async ({
  page,
}) => {
  await showAllPanels(page);
  for (const a of ['tinfo', 'binfo', 'ninfo', 'pinfo']) {
    const h = (await boxOf(page, `#${a}`)).height;
    await expect(page.locator(`#${a} .imin-on`)).toBeHidden();
    await page.click(`#${a} .imin-off`);
    await expect(page.locator(`#${a} .tsecs`)).toBeHidden();
    await expect(page.locator(`.hgrip[data-scale="${a}"]`)).toBeHidden();
    await expect(page.locator(`#${a} .ptab`).first()).toBeVisible();
    expect((await boxOf(page, `#${a}`)).height).toBeLessThan(h);
    await expect(page.locator(`#${a} .imin-on`)).toHaveAttribute('aria-expanded', 'false');
  }
  await page.reload();
  await page.waitForFunction(() => document.querySelector('#tex-C svg'));
  expect(await page.evaluate(() => layout.imin)).toEqual({ tinfo: true, binfo: true, ninfo: true, pinfo: true });
  await expect(page.locator('#binfo .tsecs')).toBeHidden();
  // the restore button shows the sections again; choosing a tab does too
  await page.click('#tinfo .imin-on');
  await expect(page.locator('#metrics')).toBeVisible();
  await expect(page.locator('.hgrip[data-scale="tinfo"]')).toBeVisible();
  await page.click('#binfo [data-itab=margins]');
  await expect(page.locator('#binfo .tsec[data-sec=margins]')).toBeVisible();
  expect(await page.evaluate(() => layout.imin)).toEqual({ ninfo: true, pinfo: true });
  // the buttons have translated tooltips
  await page.selectOption('#langSel', 'ja');
  await expect(page.locator('#ninfo .imin-on')).toHaveAttribute('title', 'この区画を元に戻す');
});
