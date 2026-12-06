// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The cards of the settings panel: the lead and lag compensator design, the estimation exercises (step response and
// Bode plot), a card staying open, the card remembered from the last visit, the plant menu, and the change log dialog
import { test, expect, openCard, openExercise } from './fixtures.ts';

test('lead and lag compensator design: the steps, the result and Apply', async ({ page }) => {
  await page.evaluate(() => {
    Object.assign(S, { plant: 'integ', K: 1, T: 1 });
    buildPlant();
    update();
  });
  await openCard(page, 'comp');
  await page.fill('#compKc', '10');
  await page.press('#compKc', 'Enter');
  await expect(page.locator('#compOut li')).toHaveCount(5); // the five steps of the lead design
  await expect(page.locator('#compOut')).toContainText('17.96');
  await page.click('#compApply');
  expect(await page.evaluate(() => [S.mode, S.Kc, S.alpha > 0.2 && S.alpha < 0.3])).toEqual(['lead', 10, true]);
  expect(await page.evaluate(() => Math.round(results().fr!.pm!))).toBe(50);
  // lag: four steps
  await expect(page.locator('#compWc')).toBeHidden(); // the new crossover only for the lead-lag
  await page.selectOption('#compMethod', 'lag');
  await expect(page.locator('#compOut li')).toHaveCount(4);
  await page.click('#compApply');
  expect(await page.evaluate(() => S.mode)).toBe('lag');
  // lead-lag: the phase of 10/(s(s + 1)) never reaches −180°, so the new crossover must be given; then seven steps,
  // and both parts are applied
  await page.selectOption('#compMethod', 'leadlag');
  await expect(page.locator('#compWc')).toBeVisible();
  await expect(page.locator('#compOut .err')).toBeVisible();
  await page.fill('#compWc', '3');
  await page.press('#compWc', 'Enter');
  expect(await page.evaluate(() => S.comp.wc)).toBe(3);
  await expect(page.locator('#compOut li')).toHaveCount(7);
  await page.click('#compApply');
  expect(
    await page.evaluate(() => [
      S.mode,
      S.T2 === compShown()!.T2 || Math.abs(S.T2 - compShown()!.T2!) < 1e-3,
      S.beta > 1,
    ]),
  ).toEqual(['leadlag', true, true]);
  // emptied: automatic again
  await page.fill('#compWc', '');
  await page.press('#compWc', 'Enter');
  expect(await page.evaluate(() => S.comp.wc)).toBe(null);
});

test('estimation exercise: the hidden step response, checking estimates, the answer and using the plant', async ({
  page,
}) => {
  await openExercise(page, 'step');
  await expect(page.locator('#exN')).toHaveValue('1');
  await expect(page.locator('#exUse')).toBeDisabled();
  const p = await page.evaluate(() => exercisePlant(1));
  // estimates 5 % off: all three within 10 %
  await page.fill('#exK', String(p.K * 1.05));
  await page.fill('#exT', String(p.T * 0.95));
  await page.fill('#exL', String(p.L));
  await page.click('#exCheck');
  await expect(page.locator('#exOut')).toContainText(await page.evaluate(() => T('All three within 10 %: well done!')));
  // the answer, then the plant is used in the simulator
  await page.click('#exShow');
  await expect(page.locator('#exUse')).toBeEnabled();
  // from an entered transfer function (whose dead time is kept apart): the dead time of the exercise is kept
  await page.evaluate(() => {
    selectPlant('custom');
    buildPlant();
  });
  await page.click('#exUse');
  expect(await page.evaluate(() => [S.plant, S.K, S.T, S.L])).toEqual(['dead', p.K, p.T, p.L]);
  // another number gives another plant and clears the result
  await page.fill('#exN', '7');
  await page.press('#exN', 'Enter');
  await expect(page.locator('#exOut')).toBeEmpty();
  expect(await page.evaluate(() => S.ex.n)).toBe(7);
});

test('estimation exercise from the Bode plot: the plant of each kind, the readout, the check and using the plant', async ({
  page,
}) => {
  await openExercise(page, 'step');
  await expect(page.locator('#cvEx2')).toBeHidden();
  await openExercise(page, 'bode');
  expect(await page.evaluate(() => S.ex.kind)).toBe('bode');
  await expect(page.locator('#cvEx2')).toBeVisible();
  // number 2: two lags, the time constants given in the other order
  await page.fill('#exN', '2');
  await page.press('#exN', 'Enter');
  const p = await page.evaluate(() => freqExercisePlant(2));
  expect(p.kind).toBe('lags');
  await expect(page.locator('#exTL')).toHaveText(await page.evaluate(() => T('Time constant T1 [s]')));
  // the readout under the mouse: ω, the gain and the phase
  const box = (await page.locator('#cvEx2').boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page.locator('#exRead')).toContainText('rad/s');
  await expect(page.locator('#exRead')).toContainText('dB');
  await page.fill('#exK', String(p.v[0] * 1.05));
  await page.fill('#exT', String(p.v[2]));
  await page.fill('#exL', String(p.v[1] * 0.95));
  await page.click('#exCheck');
  await expect(page.locator('#exOut')).toContainText(await page.evaluate(() => T('All three within 10 %: well done!')));
  await page.click('#exShow');
  await page.click('#exUse');
  expect(await page.evaluate(() => [S.plant, [...S.cNum], [...S.cDen], S.L])).toEqual([
    'custom',
    [p.v[0]],
    [p.v[1] * p.v[2], p.v[1] + p.v[2], 1].map(x => expect.closeTo(x, 9)),
    0,
  ]);
  // number 5: second order, an invalid ζ, then the plant
  await page.fill('#exN', '5');
  await page.press('#exN', 'Enter');
  const q = await page.evaluate(() => freqExercisePlant(5));
  expect(q.kind).toBe('second');
  await page.fill('#exK', '1');
  await page.fill('#exT', '1');
  await page.fill('#exL', '0');
  await page.click('#exCheck');
  await expect(page.locator('#exOut .err')).toHaveText(await page.evaluate(() => T('Enter K, ωn and ζ (> 0).')));
  await page.click('#exShow');
  await page.click('#exUse');
  expect(await page.evaluate(() => [S.plant, S.K, S.wn, S.zeta])).toEqual(['second', ...q.v]);
  // back to the step response
  await openExercise(page, 'step');
  await expect(page.locator('#cvEx2')).toBeHidden();
  await expect(page.locator('#exTL')).toHaveText(await page.evaluate(() => T('Time constant T [s]')));
});

test('a card of the settings panel stays open: its heading is a plain heading (no folding, no show all / hide all)', async ({
  page,
}) => {
  const plant = page.locator('.side > .card[data-card=plant]');
  await plant.locator('h2').click();
  await expect(plant).not.toHaveClass(/folded/);
  await expect(page.locator('#plant')).toBeVisible();
  await expect(page.locator('#expandAll, #collapseAll')).toHaveCount(0);
});

test('the page starts with any card of the settings panel remembered from the last visit', async ({ page }) => {
  for (const k of await page.evaluate(() => [...CARD_KEYS])) {
    await openCard(page, k);
    await page.reload();
    await page.waitForSelector('#metrics .m');
    await expect(page.locator(`.side > .card[data-card=${k}]`), k).toBeVisible();
    expect(await page.locator('#langSel option').count(), k).toBe(
      await page.evaluate(() => Object.keys(LANGUAGES).length),
    );
    if (k === 'comp') await expect(page.locator('#compOut')).not.toBeEmpty();
  }
});

test('plant menu: the presets and the transfer function first, the physical models in their group at the end', async ({
  page,
}) => {
  const menu = await page.evaluate(() => {
    const sel = $('plant');
    return {
      top: [...sel.children].map(c => (c.tagName === 'OPTGROUP' ? 'group' : (c as HTMLOptionElement).value)),
      group: [...sel.querySelectorAll('optgroup option')].map(o => (o as HTMLOptionElement).value),
    };
  });
  expect(menu.top).toEqual(['first', 'second', 'third', 'dead', 'integ', 'unstable', 'custom', 'group']);
  expect(menu.group).toEqual(['msd', 'rlc', 'motorW', 'motorA', 'tanks', 'pendulum', 'maglev', 'nmp']);
  // the label of the group follows the language
  await page.evaluate(() => setLang('ja'));
  await expect(page.locator('#plant optgroup')).toHaveAttribute('label', '物理モデル');
  // a physical model is still chosen as before
  await openCard(page, 'plant');
  await page.selectOption('#plant', 'maglev');
  expect(await page.evaluate(() => S.plant)).toBe('maglev');
});

test('the change log opens and closes with the button, the backdrop and Escape', async ({ page }) => {
  const back = page.locator('#clBack');
  await page.click('#verBtn');
  await expect(back).toHaveClass(/open/);
  await page.click('#clClose');
  await expect(back).not.toHaveClass(/open/);
  await page.click('#verBtn');
  await back.click({ position: { x: 5, y: 5 } });
  await expect(back).not.toHaveClass(/open/);
  await page.click('#verBtn');
  await page.keyboard.press('Escape');
  await expect(back).not.toHaveClass(/open/);
});
