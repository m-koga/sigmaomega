// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Plots: selection and arrangement, Bode curve buttons, metrics, resizing areas, export, the buttons of every plot,
// the curve names and the frequency range of the Bode plot
import fs from 'node:fs';
import { test, expect, dragY, boxOf, pickView, togglePanel, showAllPanels } from './fixtures.ts';

test('plots can be shown together and arranged', async ({ page }) => {
  await showAllPanels(page);
  for (const k of ['time', 'bode', 'nyq', 'pz']) await expect(page.locator(`#panel-${k}`)).toBeVisible();
  await pickView(page, '#pcols', '1');
  const a = await boxOf(page, '#panel-time'),
    b = await boxOf(page, '#panel-bode');
  expect(b.y).toBeGreaterThan(a.y + a.height - 1); // one column: one below the other
  await togglePanel(page, 'time');
  await expect(page.locator('#panel-time')).toBeHidden();
});

test('Bode curve buttons switch the curves and describe them', async ({ page }) => {
  await togglePanel(page, 'bode');
  await page.click('label.ctg:has(#bodeS)');
  expect(await page.evaluate(() => [$('bodeL').checked, $('bodeS').checked])).toEqual([true, true]);
  await expect(page.locator('#bodeDesc')).toContainText('S(jω)');
  await page.hover('label.ctg:has(#bodeD)');
  await expect(page.locator('#bodeDesc')).toContainText('Gyd');
  await page.click('label.ctg:has(#bodeS)');
  expect(await page.evaluate(() => $('bodeS').checked)).toBe(false);
});

test('metrics can be shown as a table, and the two metric areas resize independently', async ({ page }) => {
  await togglePanel(page, 'bode');
  await pickView(page, '#mview', 'table'); // shows the tabs of both metrics
  await expect(page.locator('#metrics .mtab')).toBeVisible();
  await expect(page.locator('#margins .mtab')).toBeVisible();
  await dragY(page, '.hgrip[data-scale=tinfo]', 40); // the handle of the area scales the shown tab
  const scale = (id: string) => page.evaluate(i => getComputedStyle(byId(i)).getPropertyValue('--ms').trim(), id);
  expect(Number(await scale('metrics'))).toBeGreaterThan(1.1);
  expect(Number(await scale('margins'))).toBe(1);
  await dragY(page, '.hgrip[data-scale=binfo]', -200);
  await expect(page.locator('#margins')).toBeHidden();
  await expect(page.locator('#metrics')).toBeVisible();
});

test('a resize handle hides an area and names it', async ({ page }) => {
  await dragY(page, '.hgrip[data-target=cvY]', -600);
  await expect(page.locator('#cvY')).toBeHidden();
  const g = page.locator('.hgrip[data-target=cvY]');
  await expect(g).toHaveAttribute('data-msg', /.+/);
  await g.dblclick();
  await expect(page.locator('#cvY')).toBeVisible();
});

test('CSV and PNG files are saved', async ({ page }) => {
  await showAllPanels(page);
  const files: Record<string, string> = {};
  for (const [sel, name] of [
    ['[data-csv=time]', 'time_response.csv'],
    ['[data-csv=bode]', 'frequency_response.csv'],
    ['[data-csv=nyq]', 'nyquist.csv'],
    ['[data-csv=nich]', 'nichols.csv'],
    ['[data-csv=pz]', 'poles_zeros.csv'],
    ['[data-csv=tf]', 'transfer_functions.csv'],
    ['[data-csv=loop]', 'loop_transfer_functions.csv'],
  ]) {
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click(sel)]);
    expect(dl.suggestedFilename()).toBe(name);
    files[name] = fs.readFileSync(await dl.path(), 'utf8').replace(/^﻿/, '');
  }
  expect(files['time_response.csv'].split('\r\n')[0]).toBe('t,r,y,u');
  expect(files['time_response.csv'].trim().split('\r\n').length).toBe(4002);
  // the Nichols chart: the phase and the gain of L at each frequency
  expect(files['nichols.csv'].split('\r\n')[0]).toBe('omega [rad/s],phase L [deg],gain L [dB]');
  expect(files['nichols.csv'].trim().split('\r\n').length).toBeGreaterThan(100);
  // the transfer functions: one row for each polynomial (P, C; five loop transfer functions), and a note
  expect(files['transfer_functions.csv'].split('\r\n')[0]).toMatch(
    /^transfer function,part,times exp\(-L s\),L \[s\],s\^/,
  );
  expect(files['transfer_functions.csv'].trim().split('\r\n').length).toBe(6);
  expect(files['loop_transfer_functions.csv'].trim().split('\r\n').length).toBe(12);
  // MATLAB and Python code of the transfer functions: copied (a message says so) or, where that fails, saved
  for (const sel of ['[data-code="tf:matlab"]', '[data-code="loop:python"]']) {
    await page.click(sel);
    await expect(page.locator('#toast')).toContainText(/MATLAB|Python|transfer_functions/);
  }
  await page.hover('#cvY');
  const [png] = await Promise.all([
    page.waitForEvent('download'),
    page.click('.plot-tools[data-for=cvY] [data-z=png]'),
  ]);
  expect(png.suggestedFilename()).toBe('output_y.png');
  expect(
    fs
      .readFileSync(await png.path())
      .subarray(1, 4)
      .toString(),
  ).toBe('PNG');
});

test('the buttons of every plot (also the pole-zero map) appear only with the pointer, the keyboard or a zoom', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1700, height: 1000 });
  await showAllPanels(page);
  const opacity = (sel: string) =>
    page.evaluate(s => Number(getComputedStyle(document.querySelector(s)!).opacity), sel);
  // nothing under the pointer: every bar of buttons is hidden
  await page.mouse.move(5, 5);
  for (const sel of ['.plot-tools[data-for=cvY]', '.plot-tools[data-for=cvG]', '.plot-tools[data-for=cvN]', '#pzTools'])
    await expect.poll(() => opacity(sel)).toBe(0);
  // the pointer over the pole-zero map: its buttons; away again: hidden
  await page.locator('#cvPZ').scrollIntoViewIfNeeded();
  await page.hover('#cvPZ');
  await expect.poll(() => opacity('#pzTools')).toBe(1);
  await page.mouse.move(5, 5);
  await expect.poll(() => opacity('#pzTools')).toBe(0);
  // the keyboard: shown while one of them has the focus (Tab from the button before)
  await page.focus('#pzIn');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await page.mouse.move(5, 5);
  await expect.poll(() => opacity('#pzTools')).toBe(1);
  await page.evaluate(() => (document.activeElement as HTMLElement).blur());
  await page.mouse.move(5, 5);
  await expect.poll(() => opacity('#pzTools')).toBe(0);
  // zoomed: they stay, so that "Fit" is at hand; after "Fit" hidden again
  await page.click('#pzIn', { force: true });
  await page.mouse.move(5, 5);
  await expect(page.locator('#pzTools')).toHaveClass(/zoomed/);
  await expect.poll(() => opacity('#pzTools')).toBe(1);
  await page.click('#pzFit');
  await page.mouse.move(5, 5);
  await expect(page.locator('#pzTools')).not.toHaveClass(/zoomed/);
  await expect.poll(() => opacity('#pzTools')).toBe(0); // although the clicked button keeps the focus
  // the same for the other plots: a click on "Fit" does not keep the buttons of the time response shown
  await page.locator('#cvY').scrollIntoViewIfNeeded();
  await page.hover('#cvY');
  await page.click('.plot-tools[data-for=cvY] [data-z=in]');
  await page.click('.plot-tools[data-for=cvY] [data-z=fit]');
  await page.mouse.move(5, 5);
  await expect.poll(() => opacity('.plot-tools[data-for=cvY]')).toBe(0);
});

test('the Bode plot names its curve also when only one is shown', async ({ page }) => {
  await togglePanel(page, 'bode');
  // record the texts drawn on the plots while they are drawn again (the legends of the gain and phase plots name
  // the curves)
  const legends = () =>
    page.evaluate(() => {
      const got: string[] = [];
      const proto = CanvasRenderingContext2D.prototype,
        orig = proto.fillText;
      proto.fillText = function (t: string, x: number, y: number, w?: number) {
        got.push(t);
        orig.call(this, t, x, y, w);
      };
      try {
        redraw();
      } finally {
        proto.fillText = orig;
      }
      return got;
    });
  // only L(jω) (the curve shown at first): named in both plots
  expect(
    await page.evaluate(() =>
      [...document.querySelectorAll<HTMLInputElement>('#bodeOpts input:checked')].map(i => i.id),
    ),
  ).toEqual(['bodeL']);
  const one = await legends();
  expect(one.filter(t => t === 'L(jω)').length).toBeGreaterThanOrEqual(2);
  expect(one).not.toContain('P(jω)');
  // only P(jω): its name
  await page.click('label.ctg:has(#bodeP)'); // the curve buttons under the plot
  await page.click('label.ctg:has(#bodeL)');
  expect(await page.evaluate(() => [$('bodeL').checked, $('bodeP').checked])).toEqual([false, true]);
  const two = await legends();
  expect(two.filter(t => t === 'P(jω)').length).toBeGreaterThanOrEqual(2);
  expect(two).not.toContain('L(jω)');
});

test('the frequency range of the Bode plot can be set by hand and returns to automatic when the poles change', async ({
  page,
}) => {
  await togglePanel(page, 'bode');
  const range = () =>
    page.evaluate(() => {
      const t = $('cvG')._tf!;
      return { lo: +t.xmin.toPrecision(4), hi: +t.xmax.toPrecision(4), on: S.wr.on, auto: !$('wrAuto').disabled };
    });
  const auto = await range();
  expect(auto.on).toBe(false);
  expect(auto.auto).toBe(false); // the Auto button does nothing while the range is automatic
  expect(await page.inputValue('#wrLo')).toBe(String(auto.lo));
  const margins = await page.innerHTML('#margins');
  await page.fill('#wrLo', '0.05');
  await page.fill('#wrHi', '500');
  await page.press('#wrHi', 'Enter');
  expect(await range()).toEqual({ lo: 0.05, hi: 500, on: true, auto: true });
  const txt = (en: string) => page.evaluate(e => T(e), en);
  await expect(page.locator('#wrState')).toHaveText(
    await txt('Set by hand (returns to automatic when the poles, zeros, dead time, or simulation time change)'),
  );
  expect(await page.innerHTML('#margins')).toBe(margins); // the margins are found in the automatic range
  // the gain moves no pole or zero: the range stays
  await page.evaluate(() => {
    S.K = 2;
    update();
  });
  expect((await range()).on).toBe(true);
  // a plant pole moves: back to the automatic range
  await page.evaluate(() => {
    S.T = 3;
    update();
  });
  const back = await range();
  expect(back.on).toBe(false);
  expect(back.auto).toBe(false);
  await expect(page.locator('#wrState')).toHaveText(await txt('Automatic'));
  // the simulation time also returns it to automatic; the Auto button does it at once
  await page.fill('#wrLo', '0.2');
  await page.press('#wrLo', 'Enter');
  expect(await range()).toMatchObject({ lo: 0.2, on: true });
  await page.evaluate(() => {
    S.Tsim = 50;
    update();
  });
  expect((await range()).on).toBe(false);
  await page.fill('#wrHi', '30');
  await page.press('#wrHi', 'Enter');
  expect((await range()).hi).toBe(30);
  await page.click('#wrAuto');
  expect((await range()).on).toBe(false);
  // a range that is not valid is not taken
  await page.fill('#wrHi', '0');
  await page.press('#wrHi', 'Enter');
  expect((await range()).on).toBe(false);
  expect(await page.inputValue('#wrHi')).not.toBe('0');
});
