// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The screenshots of the user manual, part 2: the examples of chapter 8 and the feature reference (scripts/manual-shots.ts)
import type { ManualShot } from './manual-shots.ts';

export const SHOTS_EXAMPLES: ManualShot[] = [
  // the examples of chapter 8 whose problems are figures: the card of exercise 1 of each kind (its numbers in the text)
  {
    name: 'ex-bode',
    code: `S.ex.n = 1; const k = document.getElementById('exKind'); k.value = 'bode'; k.dispatchEvent(new Event('change'));
      setSideCard('ex'); update(); emit('cardShown', 'ex');`,
    targets: ['#cvEx', '#cvEx2'],
    height: 1400,
    marks: [
      { sel: '#cvEx', data: [0.02, 8.53], side: 'bottom', len: 30 },
      { sel: '#cvEx', data: [0.2941, 5.52], side: 'top', len: 30 },
      { sel: '#cvEx2', data: [0.2941, -55.95], side: 'bottom', len: 30 },
    ],
  },
  {
    name: 'quiz-physical',
    code: `S.quiz.kind = 'physical'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask'],
    pad: 30,
    marks: [
      { sel: '#qzTask figure', side: 'right', len: 10 },
      { sel: '#qzTask ul', side: 'right', len: 10 },
    ],
  },
  {
    name: 'quiz-poles',
    code: `S.quiz.kind = 'poles'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#cvQz', '#cvQz2'],
    height: 1400,
    marks: [
      { sel: '#cvQz', data: [-0.15, 0.9887], side: 'top', len: 30 },
      { sel: '#cvQz2', data: [3.18, 1.62], side: 'top', len: 30 },
    ],
  },
  {
    name: 'quiz-nyquist',
    code: `S.quiz.kind = 'nyquist'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask', '#cvQz'],
    pad: 30,
    marks: [
      { sel: '#qzTask', side: 'right', len: 10 },
      { sel: '#cvQz', data: [-1, 0], side: 'bottom', len: 30 },
    ],
  },
  {
    name: 'quiz-margins',
    code: `S.quiz.kind = 'margins'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#cvQz', '#cvQz2'],
    height: 1400,
    marks: [
      { sel: '#cvQz', data: [0.9843, 0], side: 'top', len: 30 },
      { sel: '#cvQz2', data: [0.9843, -155], side: 'top', len: 30 },
      { sel: '#cvQz2', data: [1.537, -180], side: 'bottom', len: 30 },
      { sel: '#cvQz', data: [1.537, -7.525], side: 'bottom', len: 30 },
    ],
  },
  {
    name: 'quiz-locus',
    code: `S.quiz.kind = 'locus'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask', '#cvQz'],
    pad: 30,
    marks: [
      { sel: '#qzTask', side: 'right', len: 10 },
      { sel: '#cvQz', data: [-4, 0], side: 'top', len: 30 },
    ],
  },
  // the figures of the examples of chapter 8 (the systems of the exercises in the simulator, their values in the text)
  {
    name: 'ex-bode-lags',
    code: `S.ex.n = 2; const k = document.getElementById('exKind'); k.value = 'bode'; k.dispatchEvent(new Event('change'));
      setSideCard('ex'); update(); emit('cardShown', 'ex');`,
    targets: ['#cvEx', '#cvEx2'],
    height: 1400,
    marks: [
      { sel: '#cvEx', data: [0.02, 11.43], side: 'bottom', len: 30 },
      { sel: '#cvEx', data: [0.1111, 8.38], side: 'top', len: 30 },
      { sel: '#cvEx', data: [1.111, -11.62], side: 'top', len: 30 },
    ],
  },
  {
    name: 'ex-bode-second',
    code: `S.ex.n = 5; const k = document.getElementById('exKind'); k.value = 'bode'; k.dispatchEvent(new Event('change'));
      setSideCard('ex'); update(); emit('cardShown', 'ex');`,
    targets: ['#cvEx', '#cvEx2'],
    height: 1400,
    marks: [
      { sel: '#cvEx', data: [0.05, -4.15], side: 'bottom', len: 30 },
      { sel: '#cvEx', data: [6.9, -4.98], side: 'top', len: 30 },
      { sel: '#cvEx2', data: [6.9, -90], side: 'top', len: 30 },
    ],
  },
  {
    name: 'quiz-second',
    code: `S.quiz.kind = 'second'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');
      document.getElementById('qzShow').click(); document.getElementById('qzUse').click(); 
      shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [0.857, 1.254], side: 'top', len: 40 },
      { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
      { sel: '#metrics .m >> nth=2', side: 'left', len: 14 },
    ],
  },
  {
    name: 'quiz-pfrac',
    code: `S.quiz.kind = 'pfrac'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');
      document.getElementById('qzShow').click(); document.getElementById('qzUse').click(); 
      shownPanels = new Set(['time']); panelsChanged(); update(); document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [1, 6.039], side: 'right', len: 40 },
      { sel: '#cvY', data: [8, 9], side: 'bottom', len: 40 },
    ],
  },
  {
    name: 'quiz-sine',
    code: `S.quiz.kind = 'sine'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');
      document.getElementById('qzShow').click(); document.getElementById('qzUse').click(); 
      shownPanels = new Set(['bode']); panelsChanged(); update(); document.getElementById('itab-sinein').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', data: [0.5, 13.0], side: 'top', len: 40 },
      { sel: '#cvPh', data: [0.5, -29.43], side: 'bottom', len: 40 },
      { sel: '#bodeSine', side: 'left', len: 14 },
    ],
  },
  {
    name: 'quiz-asym',
    code: `S.quiz.kind = 'asym'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');
      document.getElementById('qzShow').click(); document.getElementById('qzUse').click(); const c = document.getElementById('bodeA'); c.checked = true; c.dispatchEvent(new Event('change'));
      shownPanels = new Set(['bode']); panelsChanged(); update(); document.getElementById('itab-bodeasym').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', data: [0.1, 60], side: 'top', len: 40 },
      { sel: '#cvG', data: [1, 20], side: 'top', len: 40 },
      { sel: '#cvG', data: [5, 6.02], side: 'top', len: 40 },
      { sel: '#bodeAsym', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-time',
    code: `S.task = { n: 2, kind: 'time' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['time']); panelsChanged(); document.getElementById('dtExample').click(); update(); 
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [5.025, 1.156], side: 'top', len: 40 },
      { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
      { sel: '#metrics .m >> nth=2', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-margins',
    code: `S.task = { n: 1, kind: 'margins' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['bode']); panelsChanged(); document.getElementById('dtExample').click(); update(); 
      document.getElementById('itab-margins').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', data: [2.092, 0], side: 'top', len: 40 },
      { sel: '#cvPh', data: [2.092, -125.03], side: 'bottom', len: 40 },
      { sel: '#cvPh', data: [5.258, -180], side: 'bottom', len: 40 },
      { sel: '#cvG', data: [5.258, -7.98], side: 'bottom', len: 40 },
    ],
  },
  {
    name: 'task-comp',
    code: `S.task = { n: 1, kind: 'comp' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['bode']); panelsChanged(); document.getElementById('dtExample').click(); update(); 
      document.getElementById('itab-margins').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#cvG', data: [15.06, 0], side: 'top', len: 40 },
      { sel: '#cvPh', data: [15.06, -128.44], side: 'bottom', len: 40 },
      { sel: '#margins', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-dist',
    code: `S.task = { n: 1, kind: 'dist' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['time']); panelsChanged(); document.getElementById('dtExample').click(); update(); const keep = { Kp: S.Kp, Ki: S.Ki, Kd: S.Kd }; S.Kp = 1; S.Ki = 0; S.Kd = 0; emit('settingsReplaced'); update();
      document.getElementById('hold').click(); Object.assign(S, keep); emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [21.91, 1.149], side: 'top', len: 40 },
      { sel: '#cvY', data: [20.63, 1.096], side: 'bottom', len: 40 },
      { sel: '#metrics .m >> nth=6', side: 'left', len: 14 },
      { sel: '#metrics .m >> nth=7', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-unstable',
    code: `S.task = { n: 1, kind: 'unstable' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['time']); panelsChanged(); document.getElementById('dtExample').click(); update(); const keep = { bw: S.bw, cw: S.cw }; S.bw = 1; S.cw = 1; emit('settingsReplaced'); update();
      document.getElementById('hold').click(); Object.assign(S, keep); emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [0.109, 1.302], side: 'right', len: 40 },
      { sel: '#cvY', data: [0.842, 1.004], side: 'bottom', len: 40 },
      { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
    ],
  },
  {
    name: 'task-sat',
    code: `S.task = { n: 1, kind: 'sat' }; setSideCard('task'); update(); emit('cardShown', 'task');
      shownPanels = new Set(['time']); panelsChanged(); document.getElementById('dtExample').click(); update(); const keep = { aw: S.aw }; S.aw = false; emit('settingsReplaced'); update();
      document.getElementById('hold').click(); Object.assign(S, keep); emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [8.355, 1.173], side: 'top', len: 40 },
      { sel: '#cvU', data: [1, 1.2], side: 'bottom', len: 30 },
      { sel: '#metrics .m >> nth=2', side: 'left', len: 14 },
    ],
  },
  // the exercise on the gain on the root locus: the locus with the line of ζ, the answer where they meet
  {
    name: 'quiz-rlgain',
    code: `S.quiz.kind = 'rlgain'; S.quiz.n = 1; setSideCard('quiz'); update(); emit('cardShown', 'quiz');`,
    targets: ['#qzTask', '#cvQz'],
    pad: 30,
    marks: [
      { sel: '#qzTask', side: 'right', len: 10 },
      { sel: '#cvQz', data: [-0.2873, 0.6583], side: 'right', len: 30 },
    ],
  },
  // the 2-DOF design task: the example PID with b = c = 1 (held, grey) and with its weights (blue)
  {
    name: 'task-tdof',
    code: `S.task = { n: 1, kind: 'tdof' }; setSideCard('task'); update(); emit('cardShown', 'task');
      document.getElementById('dtExample').click(); S.bw = 1; S.cw = 1; emit('settingsReplaced');
      shownPanels = new Set(['time']); panelsChanged(); update();
      document.getElementById('hold').click(); S.bw = 0; S.cw = 0; emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', data: [1.63, 1.508], side: 'right', len: 50 },
      { sel: '#cvY', data: [2.83, 1.095], side: 'bottom', len: 50 },
      { sel: '#cvY', data: [51.48, 1.109], side: 'top', len: 40 },
    ],
  },
  // chapter 17 (feature reference): one picture for each section, its numbers written in the rows of the table
  {
    name: 'ref-header',
    code: `const e = SC_EXAMPLES[0]; applyScenario({ name: T(e.name), note: T(e.note), S: JSON.parse(JSON.stringify(e.S)) },
      { layout: true });`,
    width: 1400,
    height: 760,
    marks: [
      { sel: '#langSel', side: 'left' },
      { sel: '#verBtn', side: 'left', len: 16 },
      { sel: '#helpBtn', side: 'left', len: 70 },
      { sel: '.side .card:visible', side: 'right' },
      { sel: '#taskBanner', side: 'bottom', len: 20 },
    ],
  },
  {
    name: 'ref-file',
    code: `setSideCard('scen'); update(); emit('cardShown', 'scen');`,
    target: '.side .card:visible',
    marks: [
      { sel: '#sc-name', side: 'right', len: 16 },
      { sel: '#sc-save', side: 'left', len: 10 },
      { sel: '#sc-copy', side: 'right', len: 16 },
      { sel: '#sc-link', side: 'right', len: 16 },
      { sel: '#sc-export', side: 'bottom', len: 16 },
      { sel: '#sc-withLayout', side: 'left', len: 10 },
      { sel: '#sc-list', side: 'right', len: 16 },
    ],
  },
  {
    name: 'ref-panels',
    code: `document.getElementById('panelBtn').click();`,
    target: '#panelList',
    pad: 50,
    marks: [0, 1, 2, 3, 4, 5, 6, 7, 8]
      .map(i => ({ sel: `#panelList .tab >> nth=${i}`, side: 'right' as const, len: 14 }))
      .concat([{ sel: '#panelsAll', side: 'right', len: 14 }]),
  },
  {
    name: 'ref-system',
    code: `document.getElementById('smenuBtn-sys').click();`,
    target: '#smenuList-sys',
    pad: 50,
    marks: [0, 1, 2, 3, 4, 5].map(i => ({
      sel: `#smenuList-sys .vb-opt >> nth=${i}`,
      side: 'right' as const,
      len: 14,
    })),
  },
  {
    name: 'ref-ana',
    code: `document.getElementById('smenuBtn-ana').click();`,
    target: '#smenuList-ana',
    pad: 50,
    marks: [0, 1, 2, 3, 4]
      .map(i => ({ sel: `#smenuList-ana .vb-opt >> nth=${i}`, side: 'right' as const, len: 14 }))
      .concat([0, 1].map(i => ({ sel: `#smenuList-ana .tab >> nth=${i}`, side: 'right' as const, len: 14 }))),
  },
  {
    name: 'ref-exer',
    code: `document.getElementById('smenuBtn-exer').click();`,
    target: '#smenuList-exer',
    pad: 50,
    marks: [
      { sel: '#smenuList-exer .vb-ddhead >> nth=1', side: 'left', len: 14 },
      { sel: '#smenuList-exer .vb-opt[data-card=ex][data-v=step]', side: 'left', len: 14 },
      { sel: '#smenuList-exer .vb-opt[data-card=quiz][data-v=second]', side: 'left', len: 14 },
      { sel: '#smenuList-exer .vb-opt[data-card=task][data-v=time]', side: 'right', len: 14 },
    ],
  },
  {
    name: 'ref-view',
    code: `document.getElementById('viewBtn').click();`,
    target: '#viewList',
    pad: 50,
    marks: [
      { sel: '#viewList .vb-opt >> nth=0', side: 'right', len: 14 },
      { sel: '#viewList .vb-opt >> nth=3', side: 'right', len: 14 },
      { sel: '#viewList .vb-opt >> nth=4', side: 'right', len: 14 },
      { sel: '#viewList .vb-ddhead >> nth=1', side: 'right', len: 14 },
      { sel: '#viewList .vb-act >> nth=0', side: 'right', len: 14 },
    ],
  },
];
