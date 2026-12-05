// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The tabs of the Bode plot "Sine input", "Frequency and time response" and "Gain and phase": a sine through the
// chosen system, the second-order loop, and the minimum-phase system with the same gain
import { test, expect, togglePanel } from './fixtures.ts';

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
  const loop = await page.evaluate(() => sineNow(results())!);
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
  const s = await page.evaluate(() => sineNow(results())!),
    p = await page.evaluate(w => {
      const g = evalPr(w, PLANTS[S.plant].tf(S));
      return 20 * Math.log10(Math.hypot(g[0], g[1]));
    }, s.w);
  expect(s.sys).toBe('plant');
  expect(Math.abs(s.theory.db - p)).toBeLessThan(1e-9);
  expect(Math.abs(s.measured!.db - s.theory.db)).toBeLessThan(0.05);
});

test('sine input: ω typed, stepped with − and + or the arrow keys, and by the slider over the range of the Bode plot', async ({
  page,
}) => {
  await togglePanel(page, 'bode');
  await page.click('[data-itab=sinein]');
  await page.fill('#sineW', '2');
  await page.click('#sineUse');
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
      const f = results().frB || results().fr!;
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
