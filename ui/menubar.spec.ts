// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The menu bar: its menus, their order and design, the drop-down lists of the settings panel, the plots, the
// exercises and the view settings, and the short names on phones
import { test, expect, boxOf } from './fixtures.ts';

test('settings panel: four drop-down lists choose the one card shown, which is remembered', async ({ page }) => {
  const shown = () =>
    page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.side > .card')].filter(c => c.offsetParent).map(c => c.dataset.card),
    );
  const items = (g: string) =>
    page.evaluate(
      gr => [...document.querySelectorAll<HTMLElement>(`#smenuList-${gr} .vb-opt`)].map(b => b.dataset.card),
      g,
    );
  // at first: the plant alone; its list marked
  expect(await shown()).toEqual(['plant']);
  await expect(page.locator('#smenuBtn-sys')).toHaveClass(/on/);
  // the items of each list: the cards of that group, named like their headings
  expect(await items('sys')).toEqual(['plant', 'ctrl', 'ref', 'dist', 'noise', 'sat']);
  expect(await items('ana')).toEqual(['spec', 'tune', 'comp', 'ff', 'sweep']);
  expect(await items('file')).toEqual(['scen', 'compare']);
  for (const k of ['ctrl', 'tune', 'compare'])
    await expect(page.locator(`.smenu .vb-opt[data-card=${k}]`)).toHaveText(
      await page.locator(`.side > .card[data-card=${k}] h2`).innerText(),
    );
  // the buttons name only their lists
  await expect(page.locator('#smenuBtn-ana .mb-full')).toHaveText(await page.evaluate(() => T('Analysis & design')));
  // choosing an item shows that card alone and closes the list; the other lists' buttons are not marked
  await page.click('#smenuBtn-ana');
  await expect(page.locator('#smenuList-ana')).toBeVisible();
  await expect(page.locator('#smenuList-ana .vb-opt').first()).toBeFocused();
  await page.click('#smenuList-ana .vb-opt[data-card=tune]');
  await expect(page.locator('#smenuList-ana')).toBeHidden();
  expect(await shown()).toEqual(['tune']);
  await expect(page.locator('#smenuBtn-ana')).toHaveClass(/on/);
  await expect(page.locator('#smenuBtn-sys')).not.toHaveClass(/on/);
  await expect(page.locator('#tuneOut')).not.toBeEmpty(); // the tuning result is computed when its card is shown
  // the chosen item is checked; arrow keys and Enter choose; Escape and a click outside close without a change
  await page.click('#smenuBtn-ana');
  await expect(page.locator('#smenuList-ana .vb-opt[aria-checked=true]')).toHaveAttribute('data-card', 'tune');
  await expect(page.locator('#smenuList-ana .vb-opt[data-card=tune]')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  expect(await shown()).toEqual(['comp']);
  await page.click('#smenuBtn-file');
  await page.keyboard.press('Escape');
  await expect(page.locator('#smenuList-file')).toBeHidden();
  await page.click('#smenuBtn-file');
  await page.mouse.click(700, 500);
  await expect(page.locator('#smenuList-file')).toBeHidden();
  expect(await shown()).toEqual(['comp']);
  // remembered after a reload
  await page.click('#smenuBtn-file');
  await page.click('#smenuList-file .vb-opt[data-card=compare]');
  await page.reload();
  await page.waitForFunction(() => document.querySelector('#tex-C svg'));
  expect(await shown()).toEqual(['compare']);
  await expect(page.locator('#smenuBtn-file')).toHaveClass(/on/);
  // a layout stored by an earlier version (a tab, no card): the first card of that tab
  await page.evaluate(() => {
    const L = JSON.parse(localStorage.getItem(LAYOUT_KEY)!);
    delete L.scard;
    L.stab = 'ana';
    localStorage.setItem(LAYOUT_KEY, JSON.stringify(L));
  });
  await page.reload();
  await page.waitForFunction(() => document.querySelector('#tex-C svg'));
  expect(await shown()).toEqual(['spec']);
});

test('the menu "Exercises" fits the window: topics in columns when wide, the list scrolling when short', async ({
  page,
}) => {
  const box = () =>
    page.evaluate(() => {
      const l = $('smenuList-exer'),
        r = l.getBoundingClientRect(),
        tops = new Set([...l.querySelectorAll<HTMLElement>('.vb-ddgroup')].map(g => Math.round(g.offsetLeft)));
      return {
        left: r.left,
        right: r.right,
        bottom: r.bottom,
        cols: tops.size,
        scrolls: l.scrollHeight > l.clientHeight,
      };
    });
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.click('#smenuBtn-exer');
  let b = await box();
  expect(b.cols).toBeGreaterThanOrEqual(3);
  expect(b.scrolls).toBe(false);
  expect(b.right).toBeLessThanOrEqual(1400);
  expect(b.bottom).toBeLessThanOrEqual(900);
  await page.keyboard.press('Escape');
  // a short window: one column of topics within the window, scrolled to reach the last kind
  await page.setViewportSize({ width: 390, height: 600 });
  await page.click('#smenuBtn-exer');
  b = await box();
  expect(b.cols).toBe(1);
  expect(b.scrolls).toBe(true);
  expect(b.left).toBeGreaterThanOrEqual(0);
  expect(b.right).toBeLessThanOrEqual(390);
  expect(b.bottom).toBeLessThanOrEqual(600);
  const last = page.locator('#smenuList-exer .vb-opt[data-v=sat]');
  await last.scrollIntoViewIfNeeded();
  await last.click();
  await expect(page.locator('.side > .card[data-card=task]')).toBeVisible();
});

test('the menu "Exercises" chooses the kind of exercise and shows its card', async ({ page }) => {
  const list = page.locator('#smenuList-exer');
  await page.click('#smenuBtn-exer');
  // the topics in the order of learning, each a group of its numbered heading and its kinds
  const groups = await list
    .locator('.vb-ddgroup')
    .evaluateAll(gs => gs.map(g => [...g.children].map(e => (e as HTMLElement).dataset.v ?? e.className)));
  const head = 'vb-ddhead';
  expect(groups).toEqual([
    [head, 'physical', 'blocks'],
    [head, 'step', 'second', 'poles', 'pfrac'],
    [head, 'routh', 'sse'],
    [head, 'sine', 'asym', 'bode', 'nyquist', 'margins'],
    [head, 'locus', 'rlgain'],
    [head, 'time', 'margins', 'comp', 'dist', 'tdof', 'unstable', 'sat'],
  ]);
  await expect(list.locator('.vb-ddhead')).toHaveText(
    await page.evaluate(() =>
      [
        'Transfer functions and block diagrams',
        'Transient response',
        'Stability and steady-state error',
        'Frequency response',
        'Root locus',
        'Controller design',
      ].map(k => T(k)),
    ),
  );
  expect(await list.locator('.vb-ddhead >> nth=1').evaluate(e => getComputedStyle(e, '::before').content)).toContain(
    '. ',
  );
  // every kind of the three cards is listed once (a new kind of self-check exercise needs its place in EXER_TOPICS)
  const listed = await list
    .locator('.vb-opt')
    .evaluateAll(es => es.map(e => `${(e as HTMLElement).dataset.card}:${(e as HTMLElement).dataset.v}`).sort());
  const all = await page.evaluate(() =>
    (
      [
        ['ex', 'exKind'],
        ['quiz', 'qzKind'],
        ['task', 'dtKind'],
      ] as const
    )
      .flatMap(([c, id]) => [...$(id).options].map(o => `${c}:${o.value}`))
      .sort(),
  );
  expect(listed).toEqual(all);
  await expect(list.locator('.vb-opt[data-card=ex][data-v=step]')).toHaveText(
    await page.evaluate(() => T('Estimating the plant from its step response')),
  );
  await expect(list.locator('.vb-opt[aria-checked=true]')).toHaveCount(0);
  // choosing a kind shows its card with the kind after the heading, the list closed and its button marked
  await list.locator('.vb-opt[data-v=bode]').click();
  await expect(list).toBeHidden();
  await expect(page.locator('.side > .card[data-card=ex]')).toBeVisible();
  await expect(page.locator('#exTitle .card-sub:visible')).toHaveText(await page.evaluate(() => T('Bode plot')));
  await expect(page.locator('#exKind')).toHaveValue('bode');
  await expect(page.locator('#cvEx2')).toBeVisible();
  await expect(page.locator('#smenuBtn-exer')).toHaveClass(/on/);
  await expect(page.locator('#smenuBtn-ana')).not.toHaveClass(/on/);
  // the chosen kind is checked; the arrow keys and Enter choose another
  await page.click('#smenuBtn-exer');
  await expect(list.locator('.vb-opt[aria-checked=true]')).toHaveAttribute('data-v', 'bode');
  await expect(list.locator('.vb-opt[data-v=bode]')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.locator('.side > .card[data-card=quiz]')).toBeVisible();
  await expect(page.locator('#qzKind')).toHaveValue('margins');
  await expect(page.locator('#qzTitle .card-sub:visible')).toHaveText(
    await page.evaluate(() => T('Stability margins from the Bode plot')),
  );
  expect(await page.evaluate(() => [S.ex.kind, S.quiz.kind, layout.scard])).toEqual(['bode', 'margins', 'quiz']);
  // the card of the estimation exercise again keeps its kind
  await page.click('#smenuBtn-exer');
  await expect(list.locator('.vb-opt[aria-checked=true]')).toHaveAttribute('data-v', 'margins');
  await expect(list.locator('.vb-opt[aria-checked=true]')).toHaveAttribute('data-card', 'quiz');
  await list.locator('.vb-opt[data-v=bode]').click();
  await expect(page.locator('.side > .card[data-card=ex]')).toBeVisible();
});

test('the Routh–Hurwitz test and the steady-state error are shown from "Analysis & design", below its cards', async ({
  page,
}) => {
  await page.click('#smenuBtn-ana');
  const list = page.locator('#smenuList-ana');
  // the four cards, a separator, then the two panels
  expect(
    await list
      .locator('> *')
      .evaluateAll(es => es.map(e => (e as HTMLElement).dataset.card || (e as HTMLElement).dataset.tab || e.className)),
  ).toEqual(['spec', 'tune', 'comp', 'ff', 'sweep', 'vb-ddsep', 'routh', 'sse']);
  await expect(page.locator('#panelList .tab[data-tab=routh]')).toHaveCount(0);
  // the arrow keys go on from the last card to the panels; Enter shows a panel and the list stays open
  await page.focus('#smenuList-ana .vb-opt[data-card=sweep]');
  await page.keyboard.press('ArrowDown');
  await expect(list.locator('.tab[data-tab=routh]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#panel-routh')).toBeVisible();
  await expect(list.locator('.tab[data-tab=routh]')).toHaveAttribute('aria-pressed', 'true');
  await list.locator('.tab[data-tab=sse]').click();
  await expect(page.locator('#panel-sse')).toBeVisible();
  await expect(list).toBeVisible();
  const card = await page.evaluate(() => layout.scard);
  await page.keyboard.press('Escape');
  expect(await page.evaluate(() => layout.scard)).toBe(card); // the card of the settings panel is not changed
  // the × of the panel names the menu where it is shown again, and hides it
  await expect(page.locator('#panel-sse .pclose')).toHaveAttribute(
    'title',
    await page.evaluate(() => T(TXT_PCLOSE_ANA)),
  );
  await page.click('#panel-sse .pclose');
  await expect(page.locator('#panel-sse')).toBeHidden();
  await page.click('#smenuBtn-ana');
  await expect(list.locator('.tab[data-tab=sse]')).toHaveAttribute('aria-pressed', 'false');
});

test('the plots to show are chosen in a drop-down list that stays open while choosing', async ({ page }) => {
  const list = page.locator('#panelList'),
    sum = page.locator('#panelSum');
  const label = () => page.evaluate(() => T('Plots to show'));
  // closed at first; the button reads only "Plots to show", whatever is shown (in the language of the page from the
  // start)
  await expect(list).toBeHidden();
  await expect(sum).toHaveText(await label());
  await expect(page.locator('#panelBtn')).not.toContainText(await page.evaluate(() => T('Time response')));
  // open: the first item has the focus; several panels are chosen one after another
  await page.click('#panelBtn');
  await expect(list).toBeVisible();
  await expect(page.locator('#panelBtn')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#panelList .tab').first()).toBeFocused();
  await page.click('#panelList .tab[data-tab=bode]');
  await page.click('#panelList .tab[data-tab=tf]');
  await expect(list).toBeVisible();
  await expect(page.locator('#panel-bode')).toBeVisible();
  await expect(page.locator('#panel-tf')).toBeHidden();
  await expect(sum).toHaveText(await label());
  // the arrow keys move between the items, Enter toggles, Escape closes and returns to the button
  await page.focus('#panelList .tab[data-tab=nich]');
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('#panelList .tab[data-tab=pz]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#panel-pz')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  await expect(page.locator('#panelBtn')).toBeFocused();
  // a click outside closes it; "All" shows every plot of the list (not the two panels of "Analysis & design")
  await expect(page.locator('#panelList .tab')).toHaveCount(9);
  await page.click('#panelBtn');
  await page.click('#panelsAll');
  await expect(page.locator('#panels > .tabpanel:visible')).toHaveCount(9);
  await expect(page.locator('#panel-routh')).toBeHidden();
  await page.click('#cvY');
  await expect(list).toBeHidden();
  // the last panel shown cannot be hidden
  await page.click('#panelBtn');
  for (const k of ['diag', 'tf', 'loop', 'poles', 'bode', 'nyq', 'nich', 'pz'])
    await page.click(`#panelList .tab[data-tab=${k}]`);
  await page.click('#panelList .tab[data-tab=time]');
  await expect(page.locator('#panel-time')).toBeVisible();
  await expect(sum).toHaveText(await label());
  // the choice is kept after a reload; the label follows the language
  await page.reload();
  await page.waitForFunction(() => document.querySelector('#tex-C svg'));
  await expect(page.locator('#panel-time')).toBeVisible();
  await expect(page.locator('#panel-bode')).toBeHidden();
  await expect(sum).toHaveText(await label());
  await page.selectOption('#langSel', 'en');
  await expect(sum).toHaveText('Plots to show');
  await page.selectOption('#langSel', 'ja');
  await expect(sum).toHaveText('表示する図');
});

test('the menu bar holds every menu in order, in one row on wide screens and wrapped on narrow ones', async ({
  page,
}) => {
  const ids = ['#smenuBtn-file', '#panelBtn', '#smenuBtn-sys', '#smenuBtn-ana', '#smenuBtn-exer', '#viewBtn'];
  // File, Plots to show, System setup, Analysis & design, Exercises, View settings
  const names = await page.evaluate(() =>
    ['File', 'Plots to show', 'System setup', 'Analysis & design', 'Exercises', 'View settings'].map(k => T(k)),
  );
  for (let i = 0; i < ids.length; i++) await expect(page.locator(`${ids[i]} .mb-full`)).toHaveText(names[i]);
  expect(await page.evaluate(() => [...document.querySelectorAll('#menubar .vb-ddbtn')].map(b => '#' + b.id))).toEqual(
    ids,
  );
  // nothing of the menus is left in the settings panel or above the plots
  expect(await page.locator('.side .vb-dd, .main .vb-dd').count()).toBe(0);
  for (const width of [1900, 1400, 1100, 800, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(100);
    const tops = new Set(await Promise.all(ids.map(async id => Math.round((await boxOf(page, id)).y))));
    // wide: one row; narrow: at most two rows (short names on phones); every button on the screen
    if (width >= 800) expect(tops.size).toBe(1);
    else expect(tops.size).toBeLessThanOrEqual(2);
    for (const id of ids) {
      const b = await boxOf(page, id);
      expect(b.x + b.width).toBeLessThanOrEqual(width);
    }
    // a list opened at the right end stays on the screen
    await page.click('#viewBtn');
    const l = await boxOf(page, '#viewList');
    expect(l.x).toBeGreaterThanOrEqual(0);
    expect(l.x + l.width).toBeLessThanOrEqual(width);
    await page.keyboard.press('Escape');
  }
});

test('"View settings": the plot arrangement and the metrics display in one drop-down list', async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 900 });
  const btn = page.locator('#viewBtn'),
    list = page.locator('#viewList'),
    label = await page.evaluate(() => T('View settings')),
    opt = (sel: string, v: string) => list.locator(`.vb-opt[data-sel=${sel}][data-v="${v}"]`);
  // closed: only "View settings", not the chosen items
  await expect(list).toBeHidden();
  await expect(btn.locator('.mb-full')).toHaveText(label);
  await expect(btn).not.toContainText(await page.evaluate(() => T('2 columns')));
  // open: a heading and the choices of each, the chosen ones checked, the first of them focused
  await btn.click();
  await expect(list).toBeVisible();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  expect(await list.locator('> *').evaluateAll(es => es.map(e => (e as HTMLElement).dataset.v || e.className))).toEqual(
    // (then the actions Reset the layout and Reopen the separate windows, under a line)
    [
      'vb-ddhead',
      '1',
      '2',
      'row',
      'free',
      'rows',
      'vb-ddsep',
      'vb-ddhead',
      'cards',
      'table',
      'vb-ddsep',
      'vb-opt vb-act',
      'vb-opt vb-act',
    ],
  );
  await expect(list.locator('.vb-ddhead')).toHaveText(
    await page.evaluate(() => [T('Plot arrangement'), T('Metrics display')]),
  );
  await expect(list.locator('.vb-opt[aria-checked=true]')).toHaveCount(2);
  await expect(opt('pcols', '2')).toHaveAttribute('aria-checked', 'true');
  await expect(opt('mview', 'cards')).toHaveAttribute('aria-checked', 'true');
  await expect(opt('pcols', '2')).toBeFocused();
  // the arrow keys and Enter choose; the list closes, the button keeps its text and gets the focus back
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(list).toBeHidden();
  await expect(btn).toBeFocused();
  expect(await page.evaluate(() => [layout.pcols, $('pcols').value])).toEqual(['row', 'row']);
  await expect(btn.locator('.mb-full')).toHaveText(label);
  // a click on an item; a click outside or Escape closes without a change
  await btn.click();
  await expect(opt('pcols', 'row')).toHaveAttribute('aria-checked', 'true');
  await opt('pcols', 'rows').click();
  await expect(page.locator('#panels')).toHaveClass(/rows/);
  await btn.click();
  await page.mouse.click(5, 5);
  await expect(list).toBeHidden();
  await btn.click();
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  expect(await page.evaluate(() => layout.pcols)).toBe('rows');
  // the metrics display: a table, the arrangement kept
  await btn.click();
  await opt('mview', 'table').click();
  await expect(list).toBeHidden();
  await expect(page.locator('#metrics .mtab')).toHaveCount(1);
  expect(await page.evaluate(() => [layout.mview, layout.pcols])).toEqual(['table', 'rows']);
  // only one list open at a time
  await btn.click();
  await page.click('#panelBtn');
  await expect(list).toBeHidden();
  await expect(page.locator('#panelList')).toBeVisible();
  await page.keyboard.press('Escape');
  // the items follow the language; a change elsewhere (Reset layout) is checked when the list opens again
  await page.selectOption('#langSel', 'ja');
  await expect(btn.locator('.mb-full')).toHaveText('表示の設定');
  await page.evaluate(() => resetLayout());
  await btn.click();
  await expect(list.locator('.vb-ddhead').first()).toHaveText('図の並び方');
  await expect(list.locator('.vb-opt[data-sel=pcols][aria-checked=true]')).toHaveText('2列');
  await page.keyboard.press('Escape');
});

test('all menus of the bar are packed from the left', async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 900 });
  // packed from the left: each menu right after the one before, the space left over at the right end
  const xs = await Promise.all(
    ['#smenuBtn-file', '#panelBtn', '#smenuBtn-sys', '#smenuBtn-ana', '#smenuBtn-exer', '#viewBtn'].map(s =>
      boxOf(page, s),
    ),
  );
  for (let i = 1; i < xs.length; i++) expect(xs[i].x - (xs[i - 1].x + xs[i - 1].width)).toBeLessThan(40);
  const vb = await boxOf(page, '#menubar'),
    last = xs[xs.length - 1];
  expect(vb.x + vb.width - (last.x + last.width)).toBeGreaterThan(400);
  // no "Reset layout" button any more
  await expect(page.locator('#layoutReset')).toHaveCount(0);
});

test('menu bar design: a dark bar, an icon on each menu on wide screens, the current and the open menu underlined', async ({
  page,
}) => {
  const underlined = (id: string) =>
    page.evaluate(
      i => getComputedStyle(document.getElementById(i)!, '::after').transform !== 'matrix(0, 0, 0, 1, 0, 0)',
      id,
    );
  // a dark bar with light text
  const [bg, fg] = await page.evaluate(() => [
    getComputedStyle($('menubar')).backgroundColor,
    getComputedStyle(document.querySelector('#menubar .vb-ddbtn')!).color,
  ]);
  const lum = (c: string) => (c.match(/\d+/g) ?? []).slice(0, 3).reduce((a, v) => a + Number(v), 0) / 3;
  expect(lum(bg)).toBeLessThan(60);
  expect(lum(fg)).toBeGreaterThan(180);
  // an icon on each of the six menus, shown on a wide screen and left out on a narrower one
  await expect(page.locator('#menubar .vb-ddbtn > .mb-ic')).toHaveCount(6);
  await page.setViewportSize({ width: 1300, height: 800 });
  await expect(page.locator('#panelBtn .mb-ic')).toBeVisible();
  // the menu of the card in the settings panel is underlined; an open menu too, and only while open
  expect(await underlined('smenuBtn-sys')).toBe(true);
  await page.waitForTimeout(250); // transitions
  expect(await underlined('panelBtn')).toBe(false);
  await page.click('#panelBtn');
  await page.waitForTimeout(250);
  expect(await underlined('panelBtn')).toBe(true);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  expect(await underlined('panelBtn')).toBe(false);
  // one row from 770 px in every language (without the icons below 960 px)
  for (const lang of ['en', 'ja', 'zh', 'ko', 'th', 'fr', 'de', 'es', 'pt', 'ru']) {
    await page.selectOption('#langSel', lang);
    for (const width of [770, 1300]) {
      await page.setViewportSize({ width, height: 800 });
      await expect(page.locator('#panelBtn .mb-ic')).toBeVisible({ visible: width > 960 });
      const tops = new Set(
        await page.evaluate(() =>
          [...document.querySelectorAll('#menubar .vb-ddbtn')].map(b => Math.round(b.getBoundingClientRect().y)),
        ),
      );
      expect(tops.size, `${lang} at ${width} px`).toBe(1);
    }
  }
});

test('phones: the menus show short names, so that they fit in at most two rows in every language', async ({ page }) => {
  const ids = ['#smenuBtn-file', '#panelBtn', '#smenuBtn-sys', '#smenuBtn-ana', '#smenuBtn-exer', '#viewBtn'];
  const short = ['File', 'Plots', 'System', 'Design', 'Practice', 'View'];
  for (const lang of ['en', 'ja', 'zh', 'ko', 'th', 'fr', 'de', 'es', 'pt', 'ru']) {
    await page.setViewportSize({ width: 1300, height: 800 });
    await page.selectOption('#langSel', lang);
    // wide: the full names
    await expect(page.locator('#viewBtn .mb-full')).toBeVisible();
    await expect(page.locator('#viewBtn .mb-short')).toBeHidden();
    for (const width of [360, 390]) {
      await page.setViewportSize({ width, height: 800 });
      const names = await page.evaluate(k => k.map(x => T(x)), short);
      for (let i = 0; i < ids.length; i++) {
        await expect(page.locator(`${ids[i]} .mb-short`)).toHaveText(names[i]);
        await expect(page.locator(`${ids[i]} .mb-full`)).toBeHidden();
      }
      const tops = new Set(
        await page.evaluate(() =>
          [...document.querySelectorAll('#menubar .vb-ddbtn, #helpBtn')].map(b =>
            Math.round(b.getBoundingClientRect().y),
          ),
        ),
      );
      expect(tops.size, `${lang} at ${width} px`).toBeLessThanOrEqual(2);
    }
  }
});
