// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The tab "Nyquist criterion" under the Nyquist plot and the marks of the crossings of the real axis to the left of
// −1, following the settings
import { test, expect, togglePanel } from './fixtures.ts';

test('Nyquist criterion: P, N and Z with the crossings, following the settings', async ({ page }) => {
  await togglePanel(page, 'nyq');
  await expect(page.locator('#nyqCount')).not.toBeChecked(); // the marks are off at first
  await page.click('#ninfo [data-itab=nyqcrit]');
  const box = page.locator('#nyqCrit');
  // 1/(s+1)³ with K_P = 12: two clockwise crossings at −1.5, N = 2, Z = 2 (unstable)
  await page.evaluate(() => {
    Object.assign(S, { plant: 'third', K: 1, T: 1, mode: 'P', Kp: 12 });
    buildPlant();
    update();
  });
  await expect(box.locator('.verdict.bad')).toBeVisible();
  await expect(box.locator('table').first().locator('tr td:last-child')).toHaveText(['0', '2', '2']);
  await expect(box.locator('table').last()).toContainText('Re L = -1.5');
  // unstable plant with K_P = 2: P = 1, N = −1, Z = 0 (stable)
  await page.evaluate(() => {
    Object.assign(S, { plant: 'unstable', Kp: 2 });
    buildPlant();
    update();
  });
  await expect(box.locator('.verdict.ok')).toBeVisible();
  await expect(box.locator('table').first().locator('tr td:last-child')).toHaveText(['1 (s = 1)', '-1', '0']);
  // the option draws the marks; it is kept in a saved scenario's view options
  await page.click('#ninfo [data-itab=nyqopts]');
  await page.check('#nyqCount');
  expect(await page.evaluate(() => viewOptions().nyqCount)).toBe(true);
});

test('Nyquist criterion at the edge: L(jω) through −1 (marginally stable), and no loop when the gain is zero', async ({
  page,
}) => {
  await togglePanel(page, 'nyq');
  await page.click('#ninfo [data-itab=nyqcrit]');
  const box = page.locator('#nyqCrit'),
    set = (Kp: number) =>
      page.evaluate(Kp => {
        Object.assign(S, { plant: 'third', K: 1, T: 1, mode: 'P', Kp });
        buildPlant();
        update();
      }, Kp);
  // 1/(s+1)³ with K_P = 8: L(j√3) = −1, closed-loop poles on the imaginary axis, N not defined
  await set(8);
  await expect(box.locator('.verdict')).toContainText(
    await page.evaluate(() =>
      T(
        'L(jω) passes through −1: the closed loop has poles on the imaginary axis (marginally stable), and N is not defined.',
      ),
    ),
  );
  // the pole-zero map says the same of the closed loop
  await togglePanel(page, 'pz');
  await expect(page.locator('#panel-pz')).toContainText(
    await page.evaluate(() => T('The closed-loop system is marginally stable (poles on the imaginary axis)')),
  );
  // K_P = 0: no loop, in the Nyquist criterion and in the rules of the root locus
  await set(0);
  await expect(box).toContainText(await page.evaluate(() => T('No loop: the controller gain is zero.')));
  await page.click('#pinfo [data-itab=pzrules]');
  await expect(page.locator('#pzRulesBox')).toContainText(
    await page.evaluate(() => T('No root locus: the controller gain is zero.')),
  );
});
