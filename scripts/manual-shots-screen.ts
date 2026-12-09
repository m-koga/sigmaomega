// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The screenshots of the user manual, part 1: the screen, the plots and the cards (scripts/manual-shots.ts)
import type { ManualShot } from './manual-shots.ts';

const EX1 = `S.plant = 'third'; S.mode = 'PID'; S.Kp = 1; S.Ki = 0.4; S.Kd = 0.5; S.spec.show = true;
  S.spec.os = { on: true, v: 12 }; S.spec.ts = { on: true, v: 10 }; emit('settingsReplaced');`;
export const SHOTS_SCREEN: ManualShot[] = [
  // the whole screen as it opens
  {
    name: 'overview',
    code: '',
    width: 1400,
    height: 860,
    marks: [
      { sel: '#menubar', at: [0.25, 0.5], side: 'bottom', len: 40 },
      { sel: '.side .card:visible', side: 'right' },
      { sel: '#panel-diag', at: [0.3, 0.5], side: 'left', len: 20 },
      { sel: '#panel-time', at: [0.01, 0.03], side: 'left', len: 14 },
      { sel: '#panel-tf', at: [0.01, 0.07], side: 'left', len: 14 },
      { sel: '#verBtn', side: 'left' },
      { sel: '#langSel', side: 'left' },
    ],
  },
  // the buttons at the top right of the settings panel, a card, the panels and the area under a plot
  {
    name: 'corner',
    code: `shownPanels = new Set(['diag', 'tf', 'nyq']); panelsChanged(); update();`,
    width: 1400,
    height: 940,
    marks: [
      { sel: '#sideWide', side: 'left', len: 40 },
      { sel: '.side .card:visible .pwin-out', side: 'right', len: 24 },
      { sel: '#panel-nyq .ptools .tool', side: 'bottom', len: 24 },
      { sel: '#panel-tf .ptools .tool >> nth=0', side: 'bottom', len: 24 },
      { sel: '#panel-diag .dg-sys', side: 'bottom', len: 16 },
      { sel: '#panel-nyq .pside-in', side: 'top', len: 24 },
      { sel: '#panel-nyq .pwin-out', side: 'bottom', len: 40 },
      { sel: '#panel-nyq .pclose', side: 'right', len: 20 },
      { sel: '#panel-nyq .imin-off', side: 'left', len: 20 },
    ],
  },
  // the parts of the block diagram that open the cards of System setup (disturbance, noise and saturation on)
  {
    name: 'diag-links',
    code: `S.dOn = true; S.nOn = true; S.noise = 0.02; S.sat = true; emit('settingsReplaced');
      shownPanels = new Set(['diag']); panelsChanged(); update();`,
    target: '#panel-diag',
    marks: (['ref', 'ctrl', 'sat', 'dist', 'plant', 'noise'] as const).map((c, i) => ({
      sel: `#panel-diag .dg-link[data-card=${c}]`,
      side: i === 3 ? ('right' as const) : i === 5 ? ('right' as const) : ('bottom' as const),
      len: 18,
    })),
  },
  // a physical model in the plant card
  {
    name: 'plant-card',
    code: `S.plant = 'pendulum'; emit('settingsReplaced'); setSideCard('plant'); update();`,
    target: '.side .card:visible',
    marks: [
      { sel: '#plant', side: 'right', len: 16 },
      { sel: '.plant-model', side: 'right', len: 16 },
      { sel: '.plant-fig', side: 'right', len: 16 },
      { sel: '.plant-tf', side: 'right', len: 16 },
      { sel: '#plant-params input[type=range] >> nth=0', side: 'right', len: 16 },
    ],
  },
  // the Bode plot with the tab "Gain and phase" for the non-minimum-phase model
  {
    name: 'bode-gainphase',
    code: `S.plant = 'nmp'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5; emit('settingsReplaced'); shownPanels = new Set(['bode']);
      panelsChanged(); update(); document.getElementById('itab-gainphase').click();
      document.querySelector('input[name=gpSys][value=L]').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#gpWrap .sine-row', side: 'right', len: 20 },
      { sel: '#cvGPm', at: [0.7, 0.45], side: 'top', len: 30 },
      { sel: '#cvGPp', at: [0.5, 0.52], side: 'bottom', len: 60 },
      { sel: '#cvGPp', at: [0.62, 0.3], side: 'top', len: 40 },
      { sel: '#gpInfo', side: 'left', len: 10 },
    ],
  },
  // the root locus with its construction rules
  {
    name: 'pz-rules',
    code: `S.plant = 'third'; S.mode = 'P'; emit('settingsReplaced'); shownPanels = new Set(['pz']); panelsChanged();
      const c = document.getElementById('pzRules'); c.checked = true; c.dispatchEvent(new Event('change')); update();
      document.getElementById('itab-pzrules').click();`,
    target: '#panel-pz',
    marks: [
      { sel: '#cvPZ', at: [0.6, 0.2], side: 'left', len: 60 },
      { sel: '#cvPZ', at: [0.62, 0.38], side: 'right', len: 60 },
      { sel: '#pzRulesBox', side: 'left', len: 10 },
    ],
  },
  // the Nyquist plot with the criterion
  {
    name: 'nyq-crit',
    code: `S.plant = 'unstable'; S.mode = 'PI'; S.Kp = 3; S.Ki = 1; emit('settingsReplaced'); shownPanels = new Set(['nyq']);
      panelsChanged(); update(); document.getElementById('itab-nyqcrit').click();`,
    target: '#panel-nyq',
    marks: [
      { sel: '#cvN', at: [0.52, 0.5], side: 'top', len: 60 },
      { sel: '#nyqCrit', side: 'right', len: 14 },
    ],
  },
  // exercise 1 (third-order plant, PID) with the specifications: the metrics, the second-order approximation, modes
  {
    name: 'time-metrics',
    code: `${EX1} shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', at: [0.3, 0.33], side: 'right', len: 60 },
      { sel: '#cvY', at: [0.62, 0.09], side: 'bottom', len: 50 },
      { sel: '#cvU', at: [0.09, 0.2], side: 'right', len: 60 },
      { sel: '#tinfo .ihead', side: 'right', len: 20 },
      { sel: '#metrics', at: [0.85, 0.25], side: 'bottom', len: 20 },
    ],
  },
  {
    name: 'time-so2',
    code: `${EX1} shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-so2').click();`,
    target: '#panel-time',
  },
  {
    name: 'time-modes',
    code: `${EX1} shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-modes').click();`,
    target: '#panel-time',
  },
  // the asymptotes of L = 10/((s + 1)(0.1s + 1)) with the factors and the table of break frequencies
  {
    name: 'bode-asym',
    code: `S.plant = 'custom'; S.L = 0; S.cNumStr = '10'; S.cDenStr = '(s+1)(0.1s+1)'; S.cNum = parsePoly(S.cNumStr);
      S.cDen = parsePoly(S.cDenStr); S.mode = 'P'; S.Kp = 1; emit('settingsReplaced'); shownPanels = new Set(['bode']);
      panelsChanged(); for (const id of ['bodeA', 'bodeAc']) { const c = document.getElementById(id); c.checked = true;
      c.dispatchEvent(new Event('change')); } update(); document.getElementById('itab-bodeasym').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', at: [0.62, 0.3], side: 'bottom', len: 50 },
      { sel: '#cvPh', at: [0.6, 0.45], side: 'bottom', len: 50 },
      { sel: '#bodeAsym', side: 'left', len: 10 },
    ],
  },
  // a sine at ω = 1 into the feedback loop of a second-order plant
  {
    name: 'bode-sine',
    code: `S.plant = 'second'; S.zeta = 0.3; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.5; emit('settingsReplaced');
      shownPanels = new Set(['time', 'bode']); panelsChanged(); update(); document.getElementById('itab-sinein').click();
      const w = document.getElementById('sineW'); w.value = '1'; w.dispatchEvent(new Event('change'));
      document.getElementById('sineUse').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#sineW', side: 'bottom', len: 30 },
      { sel: '#sineUse', side: 'bottom', len: 30 },
      { sel: '#sineSl', side: 'bottom', len: 20 },
      { sel: '#bodeSine', side: 'right', len: 14 },
    ],
  },
  // the standard second-order loop 1/(s(s + 1)) with P control: frequency and time response
  {
    name: 'bode-freqtime',
    code: `S.plant = 'integ'; S.K = 1; S.T = 1; S.mode = 'P'; S.Kp = 1; emit('settingsReplaced'); shownPanels = new Set(['bode']);
      panelsChanged(); update(); document.getElementById('itab-freqtime').click();`,
    target: '#panel-bode',
  },
  // the Routh table, the steady-state errors and the loop transfer functions
  {
    name: 'routh',
    code: `S.plant = 'third'; S.mode = 'P'; S.Kp = 2; emit('settingsReplaced'); shownPanels = new Set(['routh']); panelsChanged(); update(); for (const e of [document.getElementById('panel-routh'), document.getElementById('routhBox')]) { e.style.height = 'auto'; e.style.maxHeight = 'none'; e.style.overflow = 'visible'; }`,
    target: '#panel-routh',
    marks: [
      { sel: '#routhBox table.pzt >> nth=0', side: 'left', len: 10 },
      { sel: '#routhBox p.verdict >> nth=0', side: 'left', len: 10 },
      { sel: '#routhBox table.pzt >> nth=1', side: 'left', len: 10 },
      { sel: '#routhBox p.verdict >> nth=1', side: 'left', len: 10 },
    ],
  },
  {
    name: 'sse',
    code: `S.plant = 'integ'; S.K = 1; S.T = 1; S.mode = 'P'; S.Kp = 2; emit('settingsReplaced'); shownPanels = new Set(['sse']);
      panelsChanged(); update(); for (const e of [document.getElementById('panel-sse'), document.getElementById('sseBox')]) { e.style.height = 'auto'; e.style.maxHeight = 'none'; e.style.overflow = 'visible'; }`,
    target: '#panel-sse',
    marks: [
      { sel: '#sseBox p >> nth=0', side: 'left', len: 10 },
      { sel: '#sseBox table.pzt >> nth=0', side: 'left', len: 10 },
      { sel: '#sseBox table.pzt >> nth=1', side: 'left', len: 10 },
      { sel: '#sseBox table.pzt >> nth=2', side: 'left', len: 10 },
    ],
  },
  {
    name: 'loop-tf',
    code: `${EX1} shownPanels = new Set(['loop']); panelsChanged(); update();`,
    target: '#panel-loop',
  },
  // the Nichols chart of exercise 1
  {
    name: 'nichols',
    code: `${EX1} shownPanels = new Set(['nich']); panelsChanged(); update();`,
    target: '#panel-nich',
  },
  // the Nyquist contour mapping, part of the way along the contour
  {
    name: 'nyq-map',
    code: `S.plant = 'unstable'; S.mode = 'PI'; S.Kp = 3; S.Ki = 1; emit('settingsReplaced'); shownPanels = new Set(['nyq']);
      panelsChanged(); update(); document.getElementById('itab-nyqmap').click(); const p = document.getElementById('nyqMapPos');
      p.value = '380'; p.dispatchEvent(new Event('input'));`,
    target: '#panel-nyq',
  },
  // the parameter root locus over K_I
  {
    name: 'pz-param',
    code: `S.plant = 'third'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.3; emit('settingsReplaced'); shownPanels = new Set(['pz']);
      panelsChanged(); update(); const q = document.getElementById('pzParam'); q.value = 'Ki'; q.dispatchEvent(new Event('change'));
      update(); document.getElementById('itab-pzrange').click();`,
    target: '#panel-pz',
  },
  // the sweep of K_P over exercise 1
  {
    name: 'sweep',
    code: `${EX1} S.sweep = { on: true, p: 'Kp', vals: [0.5, 1, 2, 4] }; emit('settingsReplaced'); shownPanels = new Set(['time']);
      panelsChanged(); update();`,
    target: '#panel-time',
  },
  // the cards of design: auto-tuning, the lead compensator, disturbance feedforward
  {
    name: 'tune-card',
    code: `${EX1} S.tune = { method: 'chr-sp0', type: 'PID', lam: null }; emit('settingsReplaced'); setSideCard('tune'); update();`,
    target: '.side .card:visible',
    marks: [
      { sel: '.side .card:visible', at: [0.95, 0.22], side: 'right', len: 16 },
      { sel: '.side .card:visible', at: [0.95, 0.37], side: 'right', len: 16 },
      { sel: '.side .card:visible', at: [0.95, 0.58], side: 'right', len: 16 },
      { sel: '#ctrl-tune button >> nth=0', side: 'right', len: 16 },
    ],
  },
  {
    name: 'comp-card',
    code: `S.plant = 'integ'; S.K = 1; S.T = 1; S.comp = { method: 'lead', pm: 50, kc: 10, theta: 5, wc: null, zeta: 0.5, wn: 2 };
      emit('settingsReplaced'); setSideCard('comp'); update();`,
    target: '.side .card:visible',
    marks: [
      { sel: '#comp-card select >> nth=0', side: 'right', len: 16 },
      { sel: '#comp-card ol', side: 'right', len: 16 },
      { sel: '#comp-card button >> nth=0', side: 'right', len: 16 },
    ],
  },
  {
    name: 'ff-card',
    code: `S.plant = 'third'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.4; S.ffc.kind = 'dist'; S.ffc.on = true; S.dOn = true; S.d = 0.5; S.td = 10;
      emit('settingsReplaced');
      shownPanels = new Set(['time']); panelsChanged(); setSideCard('ff'); update(); emit('cardShown', 'ff');`,
    height: 1100,
    marks: [
      { sel: '.ff-apply', side: 'right', len: 14 },
      { sel: '#ffKind', side: 'right', len: 16 },
      { sel: '#ffDiag', side: 'right', len: 16 },
      { sel: '#cvY', at: [0.6, 0.12], side: 'bottom', len: 40 },
      { sel: '#ffMetrics', side: 'top', len: 16 },
    ],
  },
  // the cards of the exercises: estimation (step response) and the design task
  {
    name: 'ex-step',
    code: `S.ex = { n: 5, kind: 'step' }; setSideCard('ex'); update(); emit('cardShown', 'ex');`,
    targets: ['#cvEx'],
    marks: [
      { sel: '#cvEx', data: [0.7, 0], side: 'top', len: 40 },
      { sel: '#cvEx', data: [4.7, 1.428], side: 'top', len: 40 },
      { sel: '#cvEx', data: [20, 2.26], side: 'bottom', len: 40 },
    ],
  },
  {
    name: 'task-card',
    code: `S.task = { n: 2, kind: 'time' }; setSideCard('task'); update(); emit('cardShown', 'task');`,
    target: '.side .card:visible',
    marks: [
      { sel: '#dtN', side: 'right', len: 16 },
      { sel: '#dtTask', side: 'right', len: 16 },
      { sel: '#dtStart', side: 'bottom', len: 20 },
      { sel: '#dtGrade', side: 'bottom', len: 20 },
      { sel: '#dtExample', side: 'bottom', len: 20 },
    ],
  },
  // the card of saving and loading
  {
    name: 'scen-card',
    code: `setSideCard('scen'); update(); emit('cardShown', 'scen');`,
    target: '.side .card:visible',
    marks: [
      { sel: '#sc-name', side: 'right', len: 16 },
      { sel: '#sc-save', side: 'left', len: 10 },
      { sel: '#sc-link', side: 'right', len: 16 },
      { sel: '#sc-export', side: 'bottom', len: 16 },
      { sel: '#sc-list', side: 'right', len: 16 },
    ],
  },
  // the block diagram exercise
  {
    name: 'quiz-blocks',
    code: `S.quiz.kind = 'blocks'; S.quiz.n = 3; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask', '#qzDiag'],
    pad: 30,
    marks: [
      { sel: '#qzTask', side: 'right', len: 10 },
      { sel: '#qzDiag', side: 'right', len: 10 },
    ],
  },
];
