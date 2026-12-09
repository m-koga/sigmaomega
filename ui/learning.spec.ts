// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// Aids to learning: dragging a pole of the plant on the pole-zero map, the second-order approximation and the
// modes under the time response, the lead design on the root locus, following the Nyquist contour, and the plants
// that are physical models
import { test, expect, boxOf, togglePanel, openCard, openExercise } from './fixtures.ts';
import type { Page } from '@playwright/test';

const showTab = async (page: Page, k: string) => {
  if (!(await page.locator(`#panel-${k}`).isVisible())) await togglePanel(page, k);
};

test('dragging a pole of the plant on the pole-zero map moves it: the plant becomes a transfer function', async ({
  page,
}) => {
  await showTab(page, 'pz');
  await page.locator('#cvPZ').scrollIntoViewIfNeeded();
  const q = await page.evaluate(() => {
    drawPZ(results()); // the points as drawn now, in the panel's present size
    const p = pzPoints().find(q => q.p.k === 'pp')!;
    return { x: p.px, y: p.py, k: pzCurrentView(results()).k };
  });
  const b = await boxOf(page, '#cvPZ');
  await page.mouse.move(b.x + q.x, b.y + q.y);
  await expect(page.locator('#pzTip')).toContainText(await page.evaluate(() => T('(drag to move it)')));
  await page.mouse.down();
  // 2 units to the left (and a little up: a real pole stays on the real axis)
  for (let i = 1; i <= 8; i++) await page.mouse.move(b.x + q.x - (2 * q.k * i) / 8, b.y + q.y - i);
  await page.mouse.up();
  expect(await page.evaluate(() => [S.plant, S.cDenStr, S.cNumStr, S.L])).toEqual(['custom', '(s+3)', '3', 0]);
  await expect(page.locator('#cDen')).toHaveValue('(s+3)');
  // the closed loop follows
  expect(await page.evaluate(() => results().pz!.cl.every(z => z[0] < 0))).toBe(true);
});

test('second-order approximation and modes under the time response, with their curves', async ({ page }) => {
  await page.evaluate(() => {
    Object.assign(S, { plant: 'integ', K: 1, T: 1, mode: 'P', Kp: 2 });
    buildPlant();
    buildCtrlCustom();
    update();
  });
  // the names of the extra curves drawn on the time response
  const series = () =>
    page.evaluate(() =>
      [...so2Series(results().sim!, results().pz), ...modeSeries(results().sim!)].map(c => c.name ?? ''),
    );
  await page.click('#itab-so2');
  await expect(page.locator('#so2Box')).toContainText('ζ = 0.3536');
  await expect(page.locator('#so2Box tbody tr')).toHaveCount(4);
  await page.check('#timeSO2');
  expect(await series()).toContain(await page.evaluate(() => T('Second-order approximation')));
  await page.click('#itab-modes');
  await expect(page.locator('#modesBox tbody tr')).toHaveCount(2); // the step (forced) and the closed-loop pair
  await expect(page.locator('#modesBox')).toContainText(
    await page.evaluate(() =>
      T('Largest difference between the sum of the terms and the simulated y(t): {d}', { d: '' }),
    ),
  );
  await page.check('#timeModes');
  expect(await series()).toHaveLength(3); // the approximation, and the term of each pole
});

test('lead design on the root locus: the steps, the closed-loop poles and Apply', async ({ page }) => {
  await page.evaluate(() => {
    Object.assign(S, { plant: 'integ', K: 2, T: 0.5, mode: 'P' });
    buildPlant();
    buildCtrlCustom();
    update();
  });
  await openCard(page, 'comp');
  await page.selectOption('#compMethod', 'rlead');
  await expect(page.locator('#compPm')).toBeHidden();
  await expect(page.locator('#compZeta')).toBeVisible();
  await page.fill('#compWn', '4');
  await page.press('#compWn', 'Enter');
  await expect(page.locator('#compOut li')).toHaveCount(5);
  await expect(page.locator('#compOut')).toContainText('-5.464');
  await expect(page.locator('#compOut .err')).toHaveCount(0); // s_d is dominant; no target phase margin
  await page.click('#compApply');
  expect(
    await page.evaluate(() => [
      S.mode,
      results().pz!.cl.some(z => Math.abs(z[0] + 2) < 1e-3 && Math.abs(Math.abs(z[1]) - 2 * Math.sqrt(3)) < 1e-3),
    ]),
  ).toEqual(['lead', true]);
});

test('following the Nyquist contour: the slider moves the point, play goes round, N at the end', async ({ page }) => {
  await page.evaluate(() => {
    Object.assign(S, { plant: 'third', mode: 'P', Kp: 10 });
    buildPlant();
    buildCtrlCustom();
    update();
  });
  await showTab(page, 'nyq');
  await page.click('#itab-nyqmap');
  await page.locator('#nyqMapPos').fill('500');
  await expect(page.locator('#nyqMapRead')).toContainText('L(s) =');
  expect(await page.evaluate(() => nyqMapPoint())).not.toBeNull();
  await page.locator('#nyqMapPos').fill('1000');
  await expect(page.locator('#nyqMapRead')).toContainText('N = 2, P = 0, Z = N + P = 2');
  await page.click('#nyqMapPlay'); // from the start again
  await expect(page.locator('#nyqMapPlay')).toHaveText(await page.evaluate(() => T('■ Stop')));
  await page.click('#nyqMapPlay');
  await expect(page.locator('#nyqMapPlay')).toHaveText(await page.evaluate(() => T('▶ Play')));
  // another tab: no mark on the plot
  await page.click('#itab-nyqcrit');
  expect(await page.evaluate(() => nyqMapPoint())).toBeNull();
});

test('physical models: the model with its equations above its parameters, which set the transfer function', async ({
  page,
}) => {
  await openCard(page, 'plant');
  await page.selectOption('#plant', 'msd');
  await expect(page.locator('#plant-params .plant-model')).toBeVisible();
  await expect(page.locator('#plant-params .plant-fig svg')).toBeVisible(); // the figure of the model
  expect(await page.locator('#plant-params .plant-fig svg').getAttribute('aria-label')).toBe(
    await page.evaluate(() => T(PLANTS.msd.name)),
  );
  await expect(page.locator('#in-mass')).toBeVisible();
  // the transfer function in the physical parameters: in the card (from the equations) and in the formulas panel
  await expect(page.locator('#plant-params .plant-tf mjx-container').first()).toBeVisible();
  await expect.poll(() => page.evaluate(() => $('tex-P').dataset.tex ?? '')).toContain('ms^2+cs+k}=');
  await page.fill('#v-mass', '4');
  await page.press('#v-mass', 'Enter');
  expect(await page.evaluate(() => [S.mass, PLANTS[S.plant].tf(S).den])).toEqual([4, [4, 1, 2]]);
  // a preset without a model has no description
  await page.selectOption('#plant', 'first');
  await expect(page.locator('#plant-params .plant-model')).toHaveCount(0);
  await expect(page.locator('#plant-params .plant-fig')).toHaveCount(0);
  await page.selectOption('#plant', 'motorA');
  expect(await page.evaluate(() => PLANTS[S.plant].tf(S).den.at(-1))).toBe(0); // the integrator of the angle
});

test('self-check exercises: the right answers pass, a wrong one fails, and the plant can be used', async ({ page }) => {
  await openExercise(page, 'margins');
  await expect(page.locator('#qzHint')).not.toBeEmpty();
  // stability margins: the Bode plot of the hidden loop, the four answers entered right
  await expect(page.locator('#cvQz')).toBeVisible();
  await expect(page.locator('#cvQz2')).toBeVisible();
  const fill = async () => {
    const ans = await page.evaluate(() => quizAnswers(S.quiz.kind, quizLoop(S.quiz.kind, S.quiz.n)).map(a => a.v));
    for (const [i, v] of ans.entries())
      await page.fill(`#qzIn${i}`, v === null ? '' : Array.isArray(v) ? v.join(', ') : String(v));
    return ans.length;
  };
  await fill();
  await page.click('#qzCheck');
  await expect(page.locator('#qzOut')).toContainText(await page.evaluate(() => T('All right: well done!')));
  // the Routh table: its inputs follow the degree; one wrong entry is counted
  await openExercise(page, 'routh');
  await expect(page.locator('#cvQz')).toBeHidden();
  await expect(page.locator('#qzTask mjx-container').first()).toBeVisible();
  const m = await fill();
  await page.fill('#qzIn0', '123');
  await page.click('#qzCheck');
  await expect(page.locator('#qzOut')).toContainText(
    await page.evaluate(m => T('{n} of {m} right.', { n: m - 1, m }), m),
  );
  // the root locus: the poles drawn; the answer shown and the plant used (the same loop, with P control)
  await openExercise(page, 'locus');
  await page.fill('#qzN', '3');
  await page.press('#qzN', 'Enter');
  await page.click('#qzShow');
  await expect(page.locator('#qzOut')).toContainText(await page.evaluate(() => T('Answer')));
  await page.click('#qzUse');
  expect(await page.evaluate(() => [S.plant, S.mode, S.Kp, S.cDen.join(' ')])).toEqual([
    'custom',
    'P',
    1,
    await page.evaluate(() => quizLoop('locus', 3).den.join(' ')),
  ]);
  // kept with the scenario
  expect(await page.evaluate(() => S.quiz)).toEqual({ n: 3, kind: 'locus' });
});

test('self-check exercises: steady-state error, second order, Nyquist criterion, poles and step responses', async ({
  page,
}) => {
  const fill = async () => {
    const ans = await page.evaluate(() =>
      quizAnswers(S.quiz.kind, quizLoop(S.quiz.kind, S.quiz.n)).map(a => (a.v === Infinity ? '∞' : a.v)),
    );
    for (const [i, v] of ans.entries()) await page.fill(`#qzIn${i}`, String(v));
    return ans;
  };
  const allRight = async () => {
    await page.click('#qzCheck');
    await expect(page.locator('#qzOut')).toContainText(await page.evaluate(() => T('All right: well done!')));
  };
  // steady-state error: a type-0 loop, so the ramp and parabola errors are entered as ∞; L(s) is the task
  await openExercise(page, 'sse');
  let n = 1;
  while ((await page.evaluate(n => quizAnswers('sse', quizLoop('sse', n))[0].v, n)) !== 0) n++;
  await page.fill('#qzN', String(n));
  await page.press('#qzN', 'Enter');
  await expect(page.locator('#qzTask mjx-container').first()).toBeVisible();
  await expect(page.locator('#cvQz')).toBeHidden();
  expect((await fill()).slice(2)).toEqual(['∞', '∞']);
  await allRight();
  // second order: T(s) is the task; a wrong ζ is counted
  await openExercise(page, 'second');
  await expect(page.locator('#qzTask mjx-container').first()).toBeVisible();
  await fill();
  await allRight();
  await page.fill('#qzIn0', '0.99');
  await page.click('#qzCheck');
  await expect(page.locator('#qzOut')).toContainText(await page.evaluate(() => T('{n} of {m} right.', { n: 4, m: 5 })));
  // Nyquist: the plot of the loop; then the loop used as the plant, whose Nyquist count agrees
  await openExercise(page, 'nyquist');
  await expect(page.locator('#cvQz')).toBeVisible();
  await expect(page.locator('#cvQz2')).toBeHidden();
  const ans = await fill();
  await allRight();
  await page.click('#qzShow');
  await page.click('#qzUse');
  expect(await page.evaluate(() => [nyquistCount()!.P, nyquistCount()!.N, nyquistCount()!.Z])).toEqual(ans);
  // poles and step responses: the poles and the four responses drawn, one number to enter
  await openExercise(page, 'poles');
  await expect(page.locator('#cvQz')).toBeVisible();
  await expect(page.locator('#cvQz2')).toBeVisible();
  await expect(page.locator('#qzInputs input')).toHaveCount(1);
  await fill();
  await allRight();
  expect(await page.evaluate(() => S.quiz.kind)).toBe('poles');
});

test('block diagram reduction: the diagram and the blocks; an equivalent form is right, a wrong one is not', async ({
  page,
}) => {
  await openExercise(page, 'blocks');
  await expect(page.locator('#qzDiag svg')).toBeVisible();
  await expect(page.locator('#qzInputs input')).toHaveCount(2);
  await expect(page.locator('#cvQz')).toBeHidden();
  await expect(page.locator('#qzUse')).toBeHidden();
  const [n, d] = await page.evaluate(() => {
    const q = quizLoop('blocks', S.quiz.n);
    return [q.num, q.den];
  });
  const right = await page.evaluate(() => T('All right: well done!'));
  // the answer times (s + 3) above and below, as a product: still right
  await page.fill('#qzIn0', `(s+3)*(${n.map((c, i) => `${c}*s^${n.length - 1 - i}`).join('+')})`);
  await page.fill('#qzIn1', `(s+3)*(${d.map((c, i) => `${c}*s^${d.length - 1 - i}`).join('+')})`);
  await page.click('#qzCheck');
  await expect(page.locator('#qzOut')).toContainText(right);
  await page.fill('#qzIn1', `[${d.map((c, i) => (i === d.length - 1 ? c + 1 : c)).join(' ')}]`);
  await page.click('#qzCheck');
  await expect(page.locator('#qzOut')).toContainText(await page.evaluate(() => T('Not equal to Y(s)/R(s).')));
  await page.fill('#qzIn1', 's+(');
  await page.click('#qzCheck');
  await expect(page.locator('#qzOut')).toContainText(
    await page.evaluate(() => T('Enter the numerator and the denominator as polynomials in s.')),
  );
  // the steps end with the answer; the answer shows the polynomials
  for (let i = 0; i < 4; i++) await page.click('#qzStepsBtn');
  await expect(page.locator('#qzSteps li')).toHaveCount(4);
  await page.click('#qzShow');
  await expect(page.locator('#qzOut')).toContainText(
    await page.evaluate(() => polyText(quizLoop('blocks', S.quiz.n).den)),
  );
});

test('self-check exercises: the steps of the solution are shown one at a time', async ({ page }) => {
  await openExercise(page, 'routh');
  const btn = page.locator('#qzStepsBtn'),
    steps = page.locator('#qzSteps li');
  const all = await page.evaluate(() => quizSteps(S.quiz.kind, quizLoop(S.quiz.kind, S.quiz.n)).length);
  await expect(btn).toHaveText(await page.evaluate(() => T('Show the steps')));
  await expect(steps).toHaveCount(0);
  await expect(page.locator('#qzUse')).toBeDisabled();
  await btn.click();
  await expect(steps).toHaveCount(1);
  await expect(btn).toHaveText(await page.evaluate(() => T('Next step')));
  // the step in the language of the page, with its numbers
  await expect(steps.first()).toContainText(
    await page.evaluate(() =>
      T('The characteristic equation with K = {k}:', { k: numStr(quizLoop(S.quiz.kind, S.quiz.n).k0!) }),
    ),
  );
  for (let i = 1; i < all; i++) await btn.click();
  await expect(steps).toHaveCount(all);
  await expect(btn).toBeDisabled();
  await expect(page.locator('#qzUse')).toBeEnabled(); // the whole solution shown
  // another language: the steps shown again in it
  await page.selectOption('#langSel', 'en');
  await expect(steps.first()).toContainText('The characteristic equation with K =');
  // another exercise: none shown
  await page.fill('#qzN', '9');
  await page.press('#qzN', 'Enter');
  await expect(steps).toHaveCount(0);
  await expect(btn).toBeEnabled();
});

test('self-check exercises: physical model, asymptotes of the Bode plot, sine input; the compensator task', async ({
  page,
}) => {
  const fill = async () => {
    const ans = await page.evaluate(() => quizAnswers(S.quiz.kind, quizLoop(S.quiz.kind, S.quiz.n)).map(a => a.v));
    for (const [i, v] of ans.entries()) await page.fill(`#qzIn${i}`, Array.isArray(v) ? v.join(', ') : String(v));
  };
  const allRight = async () => {
    await page.click('#qzCheck');
    await expect(page.locator('#qzOut')).toContainText(await page.evaluate(() => T('All right: well done!')));
  };
  // a physical model: its figure and parameters are the task; the model is used with those parameters
  await openExercise(page, 'physical');
  await expect(page.locator('#qzTask svg, #qzTask img').first()).toBeVisible();
  await expect(page.locator('#qzTask li').first()).toBeVisible();
  await fill();
  await allRight();
  await page.click('#qzShow');
  await page.click('#qzUse');
  const q = await page.evaluate(() => quizLoop('physical', S.quiz.n).phys!);
  expect(await page.evaluate(() => S.plant)).toBe(q.model);
  // asymptotes (the break frequencies as a list) and a sine input
  for (const k of ['asym', 'sine']) {
    await openExercise(page, k);
    await expect(page.locator('#qzTask mjx-container').first()).toBeVisible();
    await fill();
    await allRight();
  }
  // the sine used: the reference A sin ωt drives the plant alone, and the tab "Sine input" shows its settled sine
  await page.click('#qzShow');
  await page.click('#qzUse');
  const sn = await page.evaluate(() => quizLoop('sine', S.quiz.n).sine!);
  expect(
    await page.evaluate(() => [S.plant, S.refType, S.R, S.rT0, $('diagPlant').checked, layout.itabs.binfo]),
  ).toEqual(['custom', 'sine', sn.A, 0, true, 'sinein']);
  expect(await page.evaluate(() => S.rPer)).toBeCloseTo((2 * Math.PI) / sn.w, 4);
  await expect(page.locator('#bodeSine')).toContainText(
    await page.evaluate(() =>
      T(
        'The output of the plant has settled to a sine of the same ω: its amplitude ratio and phase shift agree with P(jω) (× and o at ω on the Bode plot).',
      ),
    ),
  );
  // the compensator task: Kv among the specifications, met by the example (a lead compensator)
  await openExercise(page, 'comp', 'task');
  await expect(page.locator('#dtTask li')).toContainText([/Kv|K_v|K\s*v/]);
  await page.click('#dtStart');
  await page.click('#dtExample');
  expect(await page.evaluate(() => S.mode)).toBe('lead');
  await page.click('#dtGrade');
  await expect(page.locator('#dtOut')).toContainText(
    await page.evaluate(() => T('Passed: every specification is met.')),
  );
});

test('self-check exercises: the gain on the root locus and partial fractions; the new design tasks', async ({
  page,
}) => {
  const fill = async () => {
    const ans = await page.evaluate(() => quizAnswers(S.quiz.kind, quizLoop(S.quiz.kind, S.quiz.n)).map(a => a.v));
    for (const [i, v] of ans.entries()) await page.fill(`#qzIn${i}`, String(v));
  };
  const allRight = async () => {
    await page.click('#qzCheck');
    await expect(page.locator('#qzOut')).toContainText(await page.evaluate(() => T('All right: well done!')));
  };
  // the root locus is drawn with the line of ζ; the plant used takes the K of the point
  await openExercise(page, 'rlgain');
  await expect(page.locator('#cvQz')).toBeVisible();
  await fill();
  await allRight();
  await page.click('#qzShow');
  await page.click('#qzUse');
  expect(await page.evaluate(() => S.Kp)).toBe(await page.evaluate(() => quizLoop('rlgain', S.quiz.n).k0));
  await openExercise(page, 'pfrac');
  await expect(page.locator('#cvQz')).toBeHidden();
  await fill();
  await allRight();
  // the plant used: its own unit step response (the plant alone), over about 6 time constants
  await page.click('#qzShow');
  await page.click('#qzUse');
  expect(await page.evaluate(() => [$('diagPlant').checked, S.refType, S.R, S.rT0, S.Tsim])).toEqual([
    true,
    'step',
    1,
    0,
    await page.evaluate(() => [2, 5, 10, 20, 50].find(x => x >= 6 / quizLoop('pfrac', S.quiz.n).pf![0])),
  ]);
  // each new design task: set up (its conditions), not passed by K_P = 1, passed by its example
  const passed = await page.evaluate(() => T('Passed: every specification is met.'));
  for (const k of ['dist', 'tdof', 'unstable', 'sat']) {
    await openExercise(page, k, 'task');
    await page.click('#dtStart');
    const t = await page.evaluate(() => designTask(S.task.kind, S.task.n)!);
    expect(await page.evaluate(() => taskConditions(designTask(S.task.kind, S.task.n)!))).toBe(true);
    if (t.phys) expect(await page.evaluate(() => S.plant)).toBe(t.phys.model);
    await page.click('#dtGrade');
    await expect(page.locator('#dtOut')).not.toContainText(passed);
    await page.click('#dtExample');
    await page.click('#dtGrade');
    await expect(page.locator('#dtOut')).toContainText(passed);
  }
  // the anti-windup may be changed after the set-up; the saturation may not
  await page.evaluate(() => {
    S.aw = false;
    update();
  });
  await page.click('#dtGrade');
  await expect(page.locator('#dtOut')).not.toContainText(passed);
  await page.evaluate(() => {
    S.aw = true;
    S.sat = false;
    update();
  });
  await page.click('#dtGrade');
  await expect(page.locator('#dtOut .err')).toBeVisible();
});

test('design tasks: set up, graded, an example design passes, and a changed plant is refused', async ({ page }) => {
  await openExercise(page, 'margins', 'task');
  await expect(page.locator('.side > .card[data-card=task]')).toBeVisible();
  await expect(page.locator('#dtTask mjx-container').first()).toBeVisible();
  await expect(page.locator('#dtTask li')).toHaveCount(3);
  const msg = (k: string) => page.evaluate(k => T(k), k);
  const refused = await msg(
    'The plant, the reference or the simulation time is not that of the task: press "Set up the task" first (the controller may then be changed freely).',
  );
  // grading before the task is set up is refused
  await page.click('#dtGrade');
  await expect(page.locator('#dtOut')).toContainText(refused);
  // set up: the plant, the step reference, the simulation time and the specifications of the task
  await page.click('#dtStart');
  const t = await page.evaluate(() => designTask(S.task.kind, S.task.n)!);
  expect(
    await page.evaluate(() => [
      S.plant,
      [...S.cDen],
      S.L,
      S.Tsim,
      S.refType,
      S.mode,
      S.spec.pm.on,
      S.spec.pm.v,
      S.spec.os.on,
    ]),
  ).toEqual(['custom', t.den, t.L, t.Tsim, 'step', 'PI', true, t.specs.pm, false]);
  // the example design passes
  await page.click('#dtExample');
  expect(await page.evaluate(() => [S.Kp, S.Ki])).toEqual([t.ref.Kp, t.ref.Ki]);
  await page.click('#dtGrade');
  await expect(page.locator('#dtOut')).toContainText(await msg('Passed: every specification is met.'));
  // a weak controller does not
  await page.evaluate(() => {
    S.Kp = 0.05;
    S.Ki = 0.001;
    update();
  });
  await page.click('#dtGrade');
  await expect(page.locator('#dtOut')).not.toContainText(await msg('Passed: every specification is met.'));
  // another plant is refused
  await openCard(page, 'plant');
  await page.selectOption('#plant', 'first');
  await openExercise(page, 'margins', 'task');
  await page.click('#dtGrade');
  await expect(page.locator('#dtOut')).toContainText(refused);
  expect(await page.evaluate(() => S.task)).toEqual({ n: 1, kind: 'margins' });
});

test('feedforward and cascade control: each structure with its diagram, applied in the time response with its table', async ({
  page,
}) => {
  await openCard(page, 'ff');
  await expect(page.locator('.side > .card[data-card=ff]')).toBeVisible();
  const T_ = (k: string) => page.evaluate(k => T(k), k);
  // not applied at first: the metric cards under the time response, no table, no responses in the card
  await expect(page.locator('#ffMetrics')).toBeHidden();
  await expect(page.locator('#metrics')).toBeVisible();
  await expect(page.locator('.side > .card[data-card=ff] canvas')).toHaveCount(0);
  await expect(page.locator('.ff-apply')).toHaveText(await T_('Apply'));
  expect(await page.evaluate(() => S.dOn)).toBe(false);
  await page.check('#ffApply');
  // applying adds the disturbance of System setup
  expect(await page.evaluate(() => [S.ffc.on, S.dOn])).toEqual([true, true]);
  await expect(page.locator('#ffMetrics')).toBeVisible();
  await expect(page.locator('#metrics')).toBeHidden();
  // reference feedforward: K_ff empty means 1/P(0), shown as the placeholder
  await expect(page.locator('#ffDiag svg')).toBeVisible();
  await expect(page.locator('#ff-kff')).toHaveAttribute('placeholder', /1\/P\(0\)/);
  await expect(page.locator('#ffMetrics tbody tr')).toHaveCount(4);
  await expect(page.locator('#ffMetrics thead')).toContainText(await T_('With feedforward'));
  await page.fill('#ff-kff', '0.25');
  await page.press('#ff-kff', 'Enter');
  expect(await page.evaluate(() => S.ffc.kff)).toBe(0.25);
  await page.click('#ffAuto');
  expect(await page.evaluate(() => S.ffc.kff)).toBeNull();
  // the block diagram shows the structure while it is applied
  await expect(page.locator('#diagBox svg marker#arr-ffp')).toHaveCount(1);
  // disturbance feedforward: its parameters and the disturbance metrics; the disturbance is that of System setup
  await page.selectOption('#ffKind', 'dist');
  // the d of the block diagram opens the card of the disturbance, where it is already on
  await page.locator('#diagBox .dg-link[data-card=dist]').click();
  await expect(page.locator('.side > .card[data-card=dist]')).toBeVisible();
  await expect(page.locator('#dOn')).toBeChecked();
  await page.locator('#diagBox .dg-link[data-card=ctrl]').click();
  await expect(page.locator('.side > .card[data-card=ctrl]')).toBeVisible();
  // a block of the structure itself (K_d/(T_m s + 1)) opens the card of the structure
  await page.locator('#diagBox .dg-link[data-card=ff]').click();
  await expect(page.locator('.side > .card[data-card=ff]')).toBeVisible();
  await expect(page.locator('#ffParams input')).toHaveCount(2);
  await expect(page.locator('#ffMetrics')).toContainText(await T_('Largest deviation by the disturbance'));
  await page.fill('#ff-tm', '0.4');
  await page.press('#ff-tm', 'Enter');
  expect(await page.evaluate(() => S.ffc.tm)).toBe(0.4);
  // cascade: six parameters, the inner loop in the diagram
  await page.selectOption('#ffKind', 'cascade');
  await expect(page.locator('#ffParams input')).toHaveCount(4);
  await expect(page.locator('#ffDiag')).toContainText(await T_('inner loop'));
  // C1(s) and P1(s) open the card of the structure
  await expect(page.locator('#diagBox .dg-link[data-card=ff]')).toHaveCount(2);
  await expect(page.locator('#ffMetrics thead')).toContainText(await T_('Cascade control'));
  const cells = await page.locator('#ffMetrics tbody tr').first().locator('td').allTextContents();
  expect(+cells[2]).toBeLessThan(+cells[1]); // the inner loop reduces the deviation
  expect(await page.evaluate(() => S.ffc.kind)).toBe('cascade');
  expect(await page.locator('#ffMetrics tbody tr').count()).toBe(3);
  // a change in the card follows in the table under the time response
  const before = await page.locator('#ffMetrics tbody tr').first().locator('td').nth(2).textContent();
  await page.fill('#ff-kc', '1');
  await page.press('#ff-kc', 'Enter');
  await expect(page.locator('#ffMetrics tbody tr').first().locator('td').nth(2)).not.toHaveText(before!);
  await page.uncheck('#ffApply');
  await expect(page.locator('#ffMetrics')).toBeHidden();
  await expect(page.locator('#metrics')).toBeVisible();
});

test('following the Nyquist contour round a pole at the origin: half circles on the imaginary axis', async ({
  page,
}) => {
  // L(s) = 2 / {s (s + 1)²}: the contour leaves the pole s = 0 to its right; stable (N = 0, P = 0)
  await page.evaluate(() => {
    Object.assign(S, { plant: 'custom', L: 0, cNumStr: '2', cDenStr: 's(s+1)^2', mode: 'P', Kp: 1 });
    S.cNum = parsePoly(S.cNumStr);
    S.cDen = parsePoly(S.cDenStr);
    buildPlant();
    buildCtrlCustom();
    update();
  });
  await showTab(page, 'nyq');
  await page.click('#itab-nyqmap');
  // the pole on the axis is listed once, and the half circle around it is part of the contour
  const arcs = await page.evaluate(() => {
    const p = nyqPath();
    return p ? [...new Set(p.pts.filter(q => q.arc !== null).map(q => q.arc))] : null;
  });
  expect(arcs).toEqual([0]);
  await page.locator('#nyqMapPos').fill('1000');
  await expect(page.locator('#nyqMapRead')).toContainText('N = 0, P = 0, Z = N + P = 0');
});

test('stability margins exercise: the mouse reads ω, gain and phase; another language keeps the entries', async ({
  page,
}) => {
  await openExercise(page, 'margins');
  const cv = page.locator('#cvQz'),
    b = (await cv.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await expect(page.locator('#qzRead')).toContainText(/ω = .* rad\/s, .* dB, .*°/);
  // left of the plot area: nothing to read
  await page.mouse.move(b.x + 2, b.y + b.height / 2);
  await expect(page.locator('#qzRead')).toHaveText('');
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await expect(page.locator('#qzRead')).not.toHaveText('');
  await page.mouse.move(b.x + b.width / 2, b.y - 40); // leaving the plot clears the reading
  await expect(page.locator('#qzRead')).toHaveText('');
  // an entry in English, then Japanese: the hint is translated, the entry is kept
  await page.selectOption('#langSel', 'en');
  await page.fill('#qzIn0', '12.5');
  const hintEn = await page.locator('#qzHint').textContent();
  expect(hintEn).toBe(
    await page.evaluate(() =>
      T(
        'Read the stability margins of a hidden loop L(s) from its Bode plot: the gain margin with the phase crossover frequency, and the phase margin with the gain crossover frequency. Move the mouse over the plots to read ω, the gain and the phase. Right within 1 dB, 3° and 10 %.',
      ),
    ),
  );
  await page.selectOption('#langSel', 'ja');
  await expect(page.locator('#qzHint')).not.toHaveText(hintEn!);
  expect(await page.locator('#qzHint').textContent()).toBe(await page.evaluate(h => T(h), hintEn!));
  await expect(page.locator('#qzIn0')).toHaveValue('12.5');
  await page.selectOption('#langSel', 'en');
  await expect(page.locator('#qzHint')).toHaveText(hintEn!);
  await expect(page.locator('#qzIn0')).toHaveValue('12.5');
});

test('the number of an exercise: a number typed sets the problem, "New" picks another number', async ({ page }) => {
  // the self-check exercises, the estimation exercises and the design tasks
  for (const [v, card, n, task] of [
    ['margins', 'quiz', 'qzN', 'qzNew'],
    ['step', 'ex', 'exN', 'exNew'],
    ['time', 'task', 'dtN', 'dtNew'],
  ] as const) {
    await openExercise(page, v, card === 'ex' ? undefined : card);
    const num = () => page.evaluate(c => (c === 'quiz' ? S.quiz.n : c === 'ex' ? S.ex.n : S.task.n), card);
    await page.fill(`#${n}`, '17');
    await page.locator(`#${n}`).dispatchEvent('change');
    expect(await num()).toBe(17);
    // not a number of an exercise: the number is kept
    await page.fill(`#${n}`, '0');
    await page.locator(`#${n}`).dispatchEvent('change');
    expect(await num()).toBe(17);
    await page.click(`#${task}`);
    const m = await num();
    expect(m).toBeGreaterThanOrEqual(1);
    expect(m).toBeLessThanOrEqual(10000);
    expect(Number.isInteger(m)).toBe(true);
  }
});
