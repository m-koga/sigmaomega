// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Plots: selection and arrangement, Bode curve buttons, metrics, resizing areas, export
import fs from 'node:fs';
import { test, expect, dragY, boxOf, pickView, togglePanel, showAllPanels, openCard } from './fixtures.ts';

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
  // record the names drawn in the legends of the gain and phase plots
  const legends = () =>
    page.evaluate(() => {
      const got: string[][] = [];
      const orig = drawLegend;
      drawLegend = (f, series) => {
        got.push(series.filter(s => s.name).map(s => s.name!));
        orig(f, series);
      };
      redraw();
      drawLegend = orig;
      return got;
    });
  // only L(jω) (the curve shown at first): named in both plots
  expect(
    await page.evaluate(() =>
      [...document.querySelectorAll<HTMLInputElement>('#bodeOpts input:checked')].map(i => i.id),
    ),
  ).toEqual(['bodeL']);
  const one = await legends();
  expect(one.filter(n => n.length === 1 && n[0] === 'L(jω)').length).toBeGreaterThanOrEqual(2);
  // only P(jω): its name
  await page.click('label.ctg:has(#bodeP)'); // the curve buttons under the plot
  await page.click('label.ctg:has(#bodeL)');
  expect(await page.evaluate(() => [$('bodeL').checked, $('bodeP').checked])).toEqual([false, true]);
  expect((await legends()).filter(n => n.length === 1 && n[0] === 'P(jω)').length).toBeGreaterThanOrEqual(2);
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

test('sine input: the system chosen in the block diagram panel driven by a sine at the chosen ω, against Gyr(jω) or P(jω)', async ({
  page,
}) => {
  await togglePanel(page, 'bode');
  await page.click('[data-itab=sinein]');
  const txt = (k: string) => page.evaluate(k => T(k), k);
  await expect(page.locator('#bodeSine')).toContainText(
    await txt(
      'With a sine reference r(t) = A sin ωt, the output of a stable closed loop settles to a sine of the same ω; its amplitude ratio and phase shift are the gain and the phase of Gyr(jω) on the Bode plot. Choose ω and press the button to try it.',
    ),
  );
  await page.fill('#sineW', '2');
  await page.click('#sineUse');
  // the feedback system stays chosen; the reference is the sine, and Gyr(jω) is on the Bode plot
  expect(
    await page.evaluate(() => [S.refType, +S.rPer.toFixed(4), S.rT0, $('bodeR').checked, $('diagLoop').checked]),
  ).toEqual(['sine', +Math.PI.toFixed(4), 0, true, true]);
  await expect(page.locator('#tTitleCL')).toBeVisible();
  await expect(page.locator('#bodeSine')).toContainText(
    await txt(
      'The output has settled to a sine of the same ω: its amplitude ratio and phase shift agree with Gyr(jω) (× and o at ω on the Bode plot).',
    ),
  );
  const loop = await page.evaluate(() => sineNow()!);
  expect(loop.sys).toBe('loop');
  expect(Math.abs(loop.measured!.db - loop.theory.db)).toBeLessThan(0.05);
  // the phase shift and the time delay of y, both shown
  // the time delay first, then the phase shift
  const rowText = await page.locator('#bodeSine').innerText(),
    iDelay = rowText.indexOf(await txt('Time delay of y behind the input (simulation)')),
    iPhase = rowText.indexOf(await txt('Phase shift of y (simulation)'));
  expect(iDelay).toBeGreaterThanOrEqual(0);
  expect(iDelay).toBeLessThan(iPhase);
  const per = await page.evaluate(() => S.rPer);
  expect(loop.measured!.delay).toBeCloseTo((-loop.measured!.ph / 360) * per, 9);
  // the plant alone chosen in the block diagram panel: the tab compares with P(jω)
  await page.locator('label:has(#diagPlant)').click();
  await page.click('#sineUse');
  expect(await page.evaluate(() => $('bodeP').checked)).toBe(true);
  await expect(page.locator('#tTitleP')).toBeVisible();
  await expect(page.locator('#bodeSine')).toContainText(
    await txt(
      'The output of the plant has settled to a sine of the same ω: its amplitude ratio and phase shift agree with P(jω) (× and o at ω on the Bode plot).',
    ),
  );
  const s = await page.evaluate(() => sineNow()!),
    p = await page.evaluate(w => {
      const g = evalPr(w, PLANTS[S.plant].tf(S));
      return 20 * Math.log10(Math.hypot(g[0], g[1]));
    }, s.w);
  expect(s.sys).toBe('plant');
  expect(Math.abs(s.theory.db - p)).toBeLessThan(1e-9);
  expect(Math.abs(s.measured!.db - s.theory.db)).toBeLessThan(0.05);
  await page.locator('label:has(#diagLoop)').click();
  // another ω typed in while the reference is a sine: applied at once
  await page.fill('#sineW', '0.5');
  await page.press('#sineW', 'Enter');
  await expect.poll(() => page.evaluate(() => +((2 * Math.PI) / S.rPer).toFixed(3))).toBe(0.5);
  // − and + below 1 by 0.1, below 0.1 by 0.01; also the arrow keys; applied at once
  await page.click('#sineDown');
  await expect(page.locator('#sineW')).toHaveValue('0.4');
  await expect.poll(() => page.evaluate(() => +((2 * Math.PI) / S.rPer).toFixed(3))).toBe(0.4);
  await page.fill('#sineW', '0.1');
  await page.press('#sineW', 'ArrowDown');
  await expect(page.locator('#sineW')).toHaveValue('0.09');
  await page.click('#sineUp');
  await page.click('#sineUp');
  await expect(page.locator('#sineW')).toHaveValue('0.2');
  // the slider spans the frequency range of the Bode plot: its ends are the ends of the range (read again before
  // each step, since a new ω changes the simulation time and so the automatic range)
  const range = () =>
    page.evaluate(() => {
      const f = lastFrB || lastFr!;
      return [f.W[0], f.W[f.W.length - 1]];
    });
  for (const [v, end] of [
    ['0', 0],
    ['1000', 1],
  ] as const) {
    const r = await range();
    await page.locator('#sineSl').fill(v);
    await page.locator('#sineSl').dispatchEvent('change');
    expect(+(await page.locator('#sineW').inputValue())).toBeCloseTo(+r[end].toPrecision(2), 6);
  }
  const hi = (await range())[1];
  // a typed ω outside the range is brought into it
  await page.fill('#sineW', String(hi * 100));
  await page.press('#sineW', 'Enter');
  expect(+(await page.locator('#sineW').inputValue())).toBeLessThanOrEqual(hi * 1.0001);
});

test('frequency and time response: the curve of the second-order loop, this loop on it, and the table', async ({
  page,
}) => {
  await togglePanel(page, 'bode');
  await page.evaluate(() => {
    Object.assign(S, { plant: 'second', K: 1, zeta: 0.5, wn: 1, mode: 'P', Kp: 3 });
    buildPlant();
    update();
  });
  await page.click('[data-itab=freqtime]');
  await expect(page.locator('#cvFT')).toBeVisible();
  await expect.poll(() => page.evaluate(() => $('cvFT').width)).toBeGreaterThan(100);
  const rows = page.locator('#ftTable tbody tr');
  await expect(rows).toHaveCount(7);
  // the overshoot from the phase margin and from the simulation (relative to the final value of y)
  const os = await rows.nth(2).locator('td').allTextContents();
  expect(+os[1]).toBeCloseTo(31.6, 0);
  expect(+os[2]).toBeGreaterThan(30);
  // a phase margin outside (0°, 90°): no comparison, a note says why
  await page.evaluate(() => {
    Object.assign(S, { plant: 'first', K: 1, T: 1, L: 0, mode: 'PI', Kp: 2, Ki: 1 });
    buildPlant();
    update();
  });
  await expect(rows).toHaveCount(0);
  await expect(page.locator('#ftTable')).toContainText(
    await page.evaluate(() =>
      T('The phase margin is not between 0° and 90°, so there is no second-order loop to compare with.'),
    ),
  );
});

test('gain and phase: the minimum-phase system with the same gain, and what makes the plant or the loop differ', async ({
  page,
}) => {
  await togglePanel(page, 'bode');
  await page.evaluate(() => {
    Object.assign(S, { plant: 'nmp' });
    buildPlant();
    update();
  });
  await page.click('[data-itab=gainphase]');
  await expect(page.locator('#cvGPp')).toBeVisible();
  await expect.poll(() => page.evaluate(() => $('cvGPp').width)).toBeGreaterThan(100);
  const info = page.locator('#gpInfo');
  await expect(info).toContainText(
    await page.evaluate(() =>
      T('{0} is not minimum-phase. Its phase lags more than that of the system with the same gain:').replace(
        '{0}',
        'P(s)',
      ),
    ),
  );
  await expect(info.locator('li')).toHaveCount(1);
  // the loop L(s), and a minimum-phase plant
  await page.check('input[name=gpSys][value=L]');
  await expect(info).toContainText('L(s)');
  await page.evaluate(() => {
    Object.assign(S, { plant: 'first', K: 1, T: 1, L: 0 });
    buildPlant();
    update();
  });
  await expect(info).toContainText(
    await page.evaluate(() => T('{0} is minimum-phase: its phase is fixed by its gain.').replace('{0}', 'L(s)')),
  );
  await expect(info.locator('li')).toHaveCount(0);
  // dead time
  await page.evaluate(() => {
    Object.assign(S, { plant: 'dead', L: 0.5 });
    buildPlant();
    update();
  });
  await expect(info.locator('li')).toHaveCount(1);
});

test('sine input: the notes when the output cannot settle to a sine, or is not the response of Gyr(jω) alone', async ({
  page,
}) => {
  await togglePanel(page, 'bode');
  await page.click('[data-itab=sinein]');
  await page.fill('#sineW', '2');
  await page.click('#sineUse');
  const has = async (k: string) => {
    const t = await page.evaluate(k => T(k), k);
    await expect(page.locator('#bodeSine')).toContainText(t);
  };
  const set = (o: Record<string, unknown>, plant = false) =>
    page.evaluate(
      ([o, plant]) => {
        Object.assign(S, o);
        if (plant) buildPlant();
        buildRef();
        buildStatic();
        update();
      },
      [o, plant] as const,
    );
  // fewer than two periods within the simulation time
  await set({ Tsim: 4 });
  await has('Fewer than two periods of the sine within the simulation time: lengthen it.');
  // a disturbance also acts on the output
  await set({ Tsim: 50, dOn: true });
  await has('The disturbance, the noise or the saturation also acts on the output, so it is not Gyr(jω) alone.');
  // the curve of Gyr(jω) hidden on the Bode plot: a note to show it
  await set({ dOn: false });
  await page.evaluate(() => {
    $('bodeR').checked = false;
    update();
  });
  await has('Turn on Gyr(jω) in the tab Curves to see the curve that the points lie on.');
  // an unstable closed loop
  await set({ plant: 'third', mode: 'P', Kp: 10 }, true);
  await has('The closed loop is unstable: the output does not settle to a sine.');
  // the plant alone: unstable, and with a pole on the imaginary axis
  await page.evaluate(() => {
    $('diagPlant').checked = true;
    $('diagLoop').checked = false;
    $('diagPlant').dispatchEvent(new Event('change', { bubbles: true }));
  });
  await set({ plant: 'unstable' }, true);
  await has('The plant is unstable: its output does not settle to a sine.');
  await set({ plant: 'integ' }, true);
  await has(
    'The plant has a pole on the imaginary axis (such as an integrator): its output does not settle to a sine about a fixed level.',
  );
});

test('gain and phase: an unstable plant is not minimum-phase because of its pole in the right half-plane', async ({
  page,
}) => {
  await togglePanel(page, 'bode');
  await page.evaluate(() => {
    Object.assign(S, { plant: 'unstable' });
    buildPlant();
    update();
  });
  await page.click('[data-itab=gainphase]');
  const info = page.locator('#gpInfo');
  await expect(info).toContainText(
    await page.evaluate(() =>
      T('{0} is not minimum-phase. Its phase lags more than that of the system with the same gain:').replace(
        '{0}',
        'P(s)',
      ),
    ),
  );
  // among the causes: the pole in the right half-plane, which the Nyquist criterion counts
  const head = await page.evaluate(
    () =>
      T(
        'poles in the right half-plane {0}: each real one changes the phase by 2·arctan(ω/a), up to 180° (the Nyquist criterion counts them)',
      ).split('{0}')[0],
  );
  await expect(info.locator('li').filter({ hasText: head.trim() })).toHaveCount(1);
});
