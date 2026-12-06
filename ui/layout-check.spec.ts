// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The layout of the page, measured (layout-problems.ts) at the widths of a phone, a small and a large screen, in
// languages with short and long words: every panel in one and two columns, the panels of a first visit in a row, every card of the settings panel, panels
// under the settings panel. Nothing sticks out of its panel or card, no title runs onto more than two lines, and the
// page is never wider than the window.
import { test, expect } from './fixtures.ts';
import type { Page } from '@playwright/test';
import { layoutProblems } from './layout-problems.ts';

const LANGS = ['en', 'ja', 'de'] as const;
const check = async (page: Page, where: string) => (await page.evaluate(layoutProblems)).map(p => `${where}: ${p}`);
const settle = (page: Page) => page.evaluate(() => new Promise(r => requestAnimationFrame(() => setTimeout(r, 50))));

for (const [w, h] of [
  [390, 844],
  [1000, 800],
  [1280, 900],
  [1920, 1080],
] as const)
  test(`the layout at ${w} px: panels in every arrangement, the cards, panels under the settings panel`, async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: w, height: h });
    const problems: string[] = [];
    for (const lang of LANGS) {
      await page.evaluate(l => setLang(l), lang);
      // every panel in one or two columns; the panels of a first visit in one row
      for (const [mode, all] of w > 640
        ? ([
            ['2', true],
            ['1', true],
            ['row', false],
          ] as const)
        : ([['2', true]] as const)) {
        await page.evaluate(
          ([m, all]) => {
            setShownPanels(new Set(all ? PANELS : DEFAULT_PANELS));
            layout.pcols = m;
            applyPanels();
          },
          [mode, all] as const,
        );
        await settle(page);
        problems.push(...(await check(page, `${lang}, arrangement ${mode}`)));
      }
      for (const k of await page.evaluate(() => sideCards.map(c => c.dataset.card!))) {
        await page.evaluate(k => openSideCard(k), k);
        await settle(page);
        problems.push(...(await check(page, `${lang}, card ${k}`)));
      }
      if (w > 640) {
        await page.evaluate(() => ['bode', 'pz'].forEach(k => moveSide(k)));
        await settle(page);
        problems.push(...(await check(page, `${lang}, panels under the settings panel`)));
        await page.evaluate(() => ['bode', 'pz'].forEach(k => moveSide(k, null)));
      }
    }
    expect([...new Set(problems)]).toEqual([]);
  });
