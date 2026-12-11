// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Scenarios and files: special characters in names, the same name, a file with a list of scenarios, timed messages,
// and saving through the downloads capability of the artifact viewer (or as text to copy)
import { test, expect, boxOf, openCard } from './fixtures.ts';
import type { Page } from '@playwright/test';

// Set by the stand-in for the artifact viewer below
declare global {
  interface Window {
    __saved: string[];
    __decline?: boolean;
  }
}

test('scenarios: special characters in names, saving under the same name, layout loaded with folded sections', async ({
  page,
}) => {
  await page.selectOption('#plant', 'custom'); // has folded sections (examples)
  await openCard(page, 'scen');
  await page.fill('#sc-name', '<A & B>');
  await page.click('#sc-save');
  await page.click('#sc-save'); // the second save replaces the first
  await expect(page.locator('#sc-list .sc-item .nm').first()).toHaveText('<A & B>');
  await expect(page.locator('[data-sc-del]')).toHaveCount(1);
  // zoom a plot and open a folded section, then load the scenario with its layout
  const c = await boxOf(page, '#cvY');
  await page.mouse.move(c.x + 200, c.y + 100);
  await page.mouse.wheel(0, -300);
  await openCard(page, 'plant');
  await page.click('[data-sub=p-ex] .sub-h');
  await openCard(page, 'scen');
  await page.click('[data-sc-load="0"]');
  expect(await page.evaluate(() => Object.keys(PLOT_VIEWS).length)).toBe(0); // views are reset
  await expect(page.locator('[data-sub=p-ex]')).toHaveClass(/folded/); // as saved in the layout
  // a task note shows the banner, which can be closed
  await page.fill('#sc-note', 'Make the overshoot less than 10 %');
  await page.click('#sc-copy');
  const text = await page.evaluate(() => scenarioText(scenarioData('task', $('sc-note').value, false)));
  await page.fill('#sc-text', text);
  await page.click('#sc-load');
  await expect(page.locator('#taskBanner')).toHaveClass(/on/);
  await page.click('#taskClose');
  await expect(page.locator('#taskBanner')).not.toHaveClass(/on/);
});

test('a file with a list of scenarios is added to the saved ones (same names replaced)', async ({ page }) => {
  await openCard(page, 'scen');
  await page.fill('#sc-name', 'one');
  await page.click('#sc-save');
  await page.fill('#sc-name', 'kept');
  await page.click('#sc-save');
  const S0 = await page.evaluate(() => JSON.parse(JSON.stringify(S)));
  const list = [{ name: 'one', S: { ...S0, Kp: 7 } }, { name: 'two', S: S0 }, { name: 'not a scenario' }];
  await page.setInputFiles('#sc-file', {
    name: 'list.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(list)),
  });
  await expect(page.locator('#sc-msg')).toContainText('2');
  const saved = await page.evaluate(() => scLoadAll().map(d => [d.name, d.S.Kp, !!d.saved]));
  expect(saved.map(d => d[0])).toEqual(['one', 'two', 'kept']);
  expect(saved[0][1]).toBe(7);
  expect(saved.every(d => d[2])).toBe(true); // a save time is added
});

test('timed messages: delete confirmation, scenario message and toast disappear', async ({ page }) => {
  await openCard(page, 'scen');
  await page.fill('#sc-name', 'x');
  await page.click('#sc-save');
  await expect(page.locator('#sc-msg')).not.toBeEmpty();
  await page.click('[data-sc-del="0"]');
  await expect(page.locator('[data-sc-del="0"]')).toHaveClass(/arm/);
  await expect(page.locator('[data-sc-del="0"]')).not.toHaveClass(/arm/, { timeout: 5000 }); // after 3 s
  await expect(page.locator('[data-sc-del]')).toHaveCount(1);
  const dl = page.waitForEvent('download');
  await page.hover('#cvY');
  await page.click('.plot-tools[data-for=cvY] [data-z=png]');
  await dl;
  await expect(page.locator('#toast')).toHaveClass(/on/);
  await expect(page.locator('#sc-msg')).toBeEmpty({ timeout: 8000 }); // after 6 s
  await expect(page.locator('#toast')).not.toHaveClass(/on/, { timeout: 8000 }); // after 5 s
});

// The claude.ai artifact viewer offers files through window.claude.use('downloads')
async function withDownloads(page: Page, script: () => void) {
  await page.addInitScript(script);
  await page.reload();
  await page.waitForFunction(() => typeof S === 'object' && document.querySelector('#tex-C svg'));
  await openCard(page, 'scen');
}

test('in the artifact viewer, files are saved through the downloads capability (or declined)', async ({ page }) => {
  await withDownloads(page, () => {
    window.__saved = [];
    window.claude = {
      use: async () => ({
        save: async ({ filename }: { filename: string }) => {
          if (window.__decline) throw Object.assign(new Error('declined'), { code: 'declined' });
          window.__saved.push(filename);
        },
      }),
    };
  });
  await page.fill('#sc-name', 'viewer');
  await page.click('#sc-export');
  await expect(page.locator('#sc-msg')).toContainText('viewer.json');
  expect(await page.evaluate(() => window.__saved)).toEqual(['viewer.json']);
  await page.evaluate(() => {
    window.__decline = true;
  });
  await page.click('#sc-export');
  await expect(page.locator('#sc-msg')).toBeEmpty();
});

test('without the downloads capability, the scenario is shown as text to copy', async ({ page }) => {
  await withDownloads(page, () => {
    window.claude = { use: () => Promise.reject(new Error('not declared')) };
  });
  await page.fill('#sc-name', 'nofile');
  await page.click('#sc-export');
  await expect(page.locator('#sc-msg')).toHaveClass(/err/);
  expect(JSON.parse(await page.inputValue('#sc-text')).name).toBe('nofile');
});

test('a link to the running page (the textbook): a new address after # opens its scenario and language; the channel answers and opens', async ({
  page,
}) => {
  // the address of a scenario, as the textbook's links give it
  const hashOf = (plant: string, lang: string) =>
    page.evaluate(
      ([p, l]) =>
        `#lang=${l}&s=${b64urlEncode(JSON.stringify({ format: 2, name: 'Book', S: { plant: p } }))}&n=${Date.now()}`,
      [plant, lang],
    );
  expect(await page.evaluate(() => window.name)).toBe('sigmaomega');
  // the same tab, a new address after #: no reload, the scenario and the language are applied
  await page.evaluate(() => ((window as unknown as { __same: boolean }).__same = true));
  const h1 = await hashOf('third', 'ja');
  await page.evaluate(h => (location.hash = h), h1);
  await expect.poll(() => page.evaluate(() => S.plant)).toBe('third');
  expect(await page.evaluate(() => LANG)).toBe('ja');
  expect(await page.evaluate(() => (window as unknown as { __same: boolean }).__same)).toBe(true);
  // a page of the same site asks on the channel; this tab answers, and opens what it is sent
  const h2 = await hashOf('second', 'en');
  const answered = await page.evaluate(async h => {
    const ch = new BroadcastChannel('sigmaomega');
    const pong = await new Promise<{ tab: string }>(ok => {
      ch.onmessage = e => e.data?.type === 'pong' && ok(e.data);
      ch.postMessage({ type: 'ping', id: 'q1' });
    });
    ch.postMessage({ type: 'open', tab: pong.tab, hash: h });
    return !!pong.tab;
  }, h2);
  expect(answered).toBe(true);
  await expect.poll(() => page.evaluate(() => S.plant)).toBe('second');
  expect(await page.evaluate(() => LANG)).toBe('en');
  expect(await page.evaluate(() => location.hash)).toBe(h2);
});
