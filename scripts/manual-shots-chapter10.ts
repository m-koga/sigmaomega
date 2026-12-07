// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The screenshots of the user manual, part 3: the plots and exercises of chapter 10 (scripts/manual-shots.ts)
import type { ManualShot, Mark } from './manual-shots.ts';

export const SHOTS_CHAPTER10: ManualShot[] = [
  // the plots of chapter 10: a response held (grey) and the one after a change (blue), with the points to compare
  ...(
    [
      [
        'ex1-bode',
        `S.plant = 'third'; S.mode = 'PID'; S.Kp = 1; S.Ki = 0.3; S.Kd = 0.5;`,
        '',
        'bode',
        [
          { sel: '#cvG', data: [0.359, 0], side: 'top', len: 40 },
          { sel: '#cvPh', data: [0.359, -92.4], side: 'bottom', len: 40 },
          { sel: '#cvPh', data: [4.857, -180], side: 'top', len: 40 },
          { sel: '#cvG', data: [4.857, -33], side: 'top', len: 40 },
          { sel: '#margins', side: 'left', len: 10 },
        ],
      ],
      [
        'ex2-time',
        `S.plant = 'dead'; S.K = 1; S.T = 2; S.L = 1; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.2; S.Tsim = 40;`,
        `S.Kp = 0.7; S.Ki = 0.4;`,
        'time',
        [
          { sel: '#cvY', data: [8, 0.826], side: 'right', len: 50 },
          { sel: '#cvY', data: [4, 0.867], side: 'left', len: 50 },
          { sel: '#metrics .m >> nth=2', side: 'left', len: 14 },
        ],
      ],
      [
        'ex4-time-p',
        `S.plant = 'unstable'; S.K = 1; S.T = 1; S.mode = 'P'; S.Kp = 5; S.Tsim = 10;`,
        `S.Kp = 2;`,
        'time',
        [
          { sel: '#cvY', data: [8, 2], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [7, 1.25], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [6, 1], side: 'bottom', len: 40 },
        ],
      ],
      [
        'ex4-time-ki',
        `S.plant = 'unstable'; S.K = 1; S.T = 1; S.mode = 'PI'; S.Kp = 3; S.Ki = 2; S.Tsim = 10;`,
        `S.Ki = 1;`,
        'time',
        [
          { sel: '#cvY', data: [1, 1.422], side: 'left', len: 50 },
          { sel: '#cvY', data: [2, 1.406], side: 'right', len: 50 },
          { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
        ],
      ],
      [
        'ex5-time',
        `S.plant = 'nmp'; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.3; S.Tsim = 30;`,
        `S.Kp = 1.5; S.Ki = 0.75;`,
        'time',
        [
          { sel: '#cvY', data: [0.6, -0.13], side: 'top', len: 50 },
          { sel: '#cvY', data: [0.64, -0.476], side: 'right', len: 50 },
          { sel: '#cvY', data: [3.26, 1.77], side: 'right', len: 50 },
        ],
      ],
      [
        'ex6-time-p',
        `S.plant = 'motorA'; S.mode = 'P'; S.Kp = 1; S.Tsim = 10;`,
        `S.Kp = 5;`,
        'time',
        [
          { sel: '#cvY', data: [0.94, 1.595], side: 'right', len: 50 },
          { sel: '#cvY', data: [2.32, 1.142], side: 'right', len: 50 },
          { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
        ],
      ],
      [
        'ex6-time-j',
        `S.plant = 'motorA'; S.mode = 'PD'; S.Kp = 5; S.Kd = 2; S.dOnMeas = true; S.Tsim = 10;`,
        `S.motJ = 0.5;`,
        'time',
        [
          { sel: '#cvY', data: [2.1, 1.248], side: 'right', len: 50 },
          { sel: '#cvY', data: [1, 0.88], side: 'left', len: 50 },
          { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
        ],
      ],
      [
        'ex6-ramp',
        `S.plant = 'motorA'; S.mode = 'PD'; S.Kp = 5; S.Kd = 2; S.refType = 'ramp'; S.Tsim = 10;`,
        `S.dOnMeas = true; PLOT_VIEWS.cvY = { x: [8.5, 10], y: [7.8, 9.8] };`,
        'time',
        [
          { sel: '#cvY', data: [9.2, 8.66], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [9.5, 9.36], side: 'right', len: 40 },
          { sel: '#cvY', data: [8.8, 8.8], side: 'top', len: 40 },
          { sel: '#metrics .m >> nth=0', side: 'left', len: 14 },
        ],
      ],
      [
        'ex7-time-n',
        `S.plant = 'maglev'; S.mode = 'PD'; S.Kp = 180; S.Kd = 3.6; S.N = 20; S.R = 0.001; S.Tsim = 0.5;`,
        `S.N = 500;`,
        'time',
        [
          { sel: '#cvY', data: [0.051, 0.00241], side: 'right', len: 50 },
          { sel: '#cvY', data: [0.25, 0.001385], side: 'top', len: 40 },
          { sel: '#cvY', data: [0.4, 0.001], side: 'bottom', len: 40 },
        ],
      ],
      [
        'ex7-time-pid',
        `S.plant = 'maglev'; S.mode = 'PD'; S.Kp = 180; S.Kd = 3.6; S.N = 500; S.R = 0.001; S.Tsim = 0.5;`,
        `S.mode = 'PID'; S.Ki = 1000;`,
        'time',
        [
          { sel: '#cvY', data: [0.4, 0.001385], side: 'top', len: 40 },
          { sel: '#cvY', data: [0.4, 0.001], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [0.0474, 0.00158], side: 'right', len: 50 },
        ],
      ],
      [
        'ex8-time-p',
        `S.plant = 'pendulum'; S.mode = 'P'; S.Kp = 15; S.R = 0; S.dOn = true; S.d = 0.5; S.td = 1; S.Tsim = 5;`,
        '',
        'time',
        [
          { sel: '#cvY', data: [4.25, 0.241], side: 'left', len: 50 },
          { sel: '#cvY', data: [3.165, 0], side: 'bottom', len: 40 },
        ],
      ],
      [
        'ex9-time-p',
        `S.plant = 'tanks'; S.mode = 'P'; S.Kp = 2; S.Tsim = 30;`,
        `S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5;`,
        'time',
        [
          { sel: '#cvY', data: [25, 0.667], side: 'bottom', len: 40 },
          { sel: '#cvY', data: [25, 1], side: 'top', len: 40 },
          { sel: '#metrics .m >> nth=3', side: 'left', len: 14 },
        ],
      ],
    ] as [string, string, string, string, Mark[]][]
  ).map(([name, first, then, panel, marks]) => ({
    name,
    code: `${first} emit('settingsReplaced'); shownPanels = new Set(['${panel}']); panelsChanged(); update();
      ${then ? `document.getElementById('hold').click(); ${then} emit('settingsReplaced'); update();` : ''}
      document.getElementById('itab-${panel === 'bode' ? 'margins' : 'metrics'}').click();`,
    target: `#panel-${panel}`,
    marks,
  })),
  // exercise 5: the tab "Gain and phase" with the open loop L(s)
  {
    name: 'ex5-gainphase',
    code: `S.plant = 'nmp'; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.3; emit('settingsReplaced'); shownPanels = new Set(['bode']);
      panelsChanged(); update(); document.getElementById('itab-gainphase').click();
      document.querySelector('input[name=gpSys][value=L]').click();`,
    target: '#panel-bode',
    marks: [
      { sel: '#gpWrap .sine-row', side: 'right', len: 20 },
      { sel: '#cvGPp', data: [0.297, -119.4], side: 'bottom', len: 50 },
      { sel: '#cvGPp', data: [0.297, -86.4], side: 'top', len: 50 },
      { sel: '#gpInfo', side: 'left', len: 10 },
    ],
  },
  // exercise 9: the zero of the PI on the slow pole of the tanks
  {
    name: 'ex9-pz',
    code: `S.plant = 'tanks'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5; emit('settingsReplaced'); shownPanels = new Set(['pz']);
      panelsChanged(); const c = document.getElementById('pzCtrl'); c.checked = true; c.dispatchEvent(new Event('change'));
      update(); setPZView({ cx: -0.6, cy: 0, k: 220 }); update(); document.getElementById('itab-pztable').click();`,
    target: '#panel-pz',
    marks: [
      { sel: '#cvPZ', at: [0.542, 0.474], side: 'bottom', len: 50 },
      { sel: '#cvPZ', at: [0.542, 0.215], side: 'right', len: 50 },
      { sel: '#cvPZ', at: [0.432, 0.474], side: 'bottom', len: 40 },
      { sel: '#cvPZ', at: [0.653, 0.474], side: 'bottom', len: 40 },
    ],
  },
  // the block diagram of each exercise of chapter 10 (the settings of its scenario, or of its last controller)
  ...(
    [
      ['ex1', `exampleS(0);`],
      ['ex2', `exampleS(1);`],
      ['ex3', `exampleS(2);`],
      ['ex4', `exampleS(3); S.mode = 'PI'; S.Kp = 3; S.Ki = 2;`],
      ['ex5', `S.plant = 'nmp'; S.mode = 'PI'; S.Kp = 0.5; S.Ki = 0.3;`],
      ['ex6', `S.plant = 'motorA'; S.mode = 'PD'; S.Kp = 5; S.Kd = 2; S.dOnMeas = true;`],
      ['ex7', `S.plant = 'maglev'; S.mode = 'PID'; S.Kp = 180; S.Ki = 1000; S.Kd = 3.6; S.N = 500;`],
      [
        'ex8',
        `S.plant = 'pendulum'; S.mode = 'PID'; S.Kp = 30; S.Ki = 30; S.Kd = 4; S.R = 0; S.dOn = true; S.d = 0.5;
        S.td = 1;`,
      ],
      ['ex9', `S.plant = 'tanks'; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5;`],
    ] as const
  ).map(([n, set]) => ({
    name: `diag-${n}`,
    code: `const exampleS = i => applyScenario({ name: '', note: '', S: JSON.parse(JSON.stringify(SC_EXAMPLES[i].S)) }, {}); ${set}
      emit('settingsReplaced'); shownPanels = new Set(['diag']); panelsChanged(); update();`,
    target: '#diagBox svg',
  })),
  // the figures of the physical models of exercises 5 to 9, as drawn in the plant card
  ...['nmp', 'motorA', 'maglev', 'pendulum', 'tanks'].map(k => ({
    name: `model-${k}`,
    code: `S.plant = '${k}'; emit('settingsReplaced'); setSideCard('plant'); update();`,
    target: '.side .card:visible .plant-fig',
  })),
  // exercise 6: PD control of the angle of the DC motor; derivative on the output only (blue) against the held PD (grey)
  {
    name: 'ex6-motor',
    code: `S.plant = 'motorA'; S.mode = 'PD'; S.Kp = 5; S.Kd = 2; S.Tsim = 5; S.spec.show = true; S.spec.ts = { on: true, v: 2 };
      emit('settingsReplaced'); shownPanels = new Set(['time']); panelsChanged(); update();
      document.getElementById('hold').click(); S.dOnMeas = true; emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', at: [0.153, 0.113], side: 'right', len: 50 },
      { sel: '#cvY', at: [0.248, 0.273], side: 'bottom', len: 50 },
      { sel: '#cvU', at: [0.07, 0.08], side: 'right', len: 50 },
      { sel: '#metrics .m >> nth=5', side: 'left', len: 14 },
    ],
  },
  // exercise 7: magnetic levitation with P control: the root locus stays on the axes
  {
    name: 'ex7-maglev',
    code: `S.plant = 'maglev'; S.mode = 'P'; S.Kp = 60; S.R = 0.001; S.Tsim = 0.5; emit('settingsReplaced');
      shownPanels = new Set(['pz']); panelsChanged(); update(); document.getElementById('itab-pzrange').click();`,
    target: '#panel-pz',
    marks: [
      { sel: '#cvPZ', at: [0.576, 0.46], side: 'top', len: 40 },
      { sel: '#cvPZ', at: [0.521, 0.405], side: 'left', len: 50 },
      { sel: '#pzRange', side: 'right', len: 10 },
    ],
  },
  // exercise 8: the inverted pendulum pushed at t = 1 s: PID (blue) against the held PD (grey)
  {
    name: 'ex8-pendulum',
    code: `S.plant = 'pendulum'; S.mode = 'PD'; S.Kp = 30; S.Kd = 4; S.R = 0; S.dOn = true; S.d = 0.5; S.td = 1;
      S.Tsim = 5; emit('settingsReplaced'); shownPanels = new Set(['time']); panelsChanged(); update();
      document.getElementById('hold').click(); S.mode = 'PID'; S.Ki = 30; emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', at: [0.248, 0.48], side: 'left', len: 40 },
      { sel: '#cvY', at: [0.7, 0.07], side: 'bottom', len: 50 },
      { sel: '#cvY', at: [0.475, 0.66], side: 'right', len: 50 },
      { sel: '#cvU', at: [0.79, 0.42], side: 'bottom', len: 30 },
      { sel: '#metrics .m >> nth=7', side: 'left', len: 14 },
    ],
  },
  // exercise 9: the two tanks with a larger tank 2: PI redesigned (blue) against the first PI (grey)
  {
    name: 'ex9-tanks',
    code: `S.plant = 'tanks'; S.tankA2 = 4; S.mode = 'PI'; S.Kp = 1; S.Ki = 0.5; S.spec.show = true; S.Tsim = 30;
      emit('settingsReplaced'); shownPanels = new Set(['time']); panelsChanged(); update();
      document.getElementById('hold').click(); S.Kp = 2; S.Ki = 0.5; emit('settingsReplaced'); update();
      document.getElementById('itab-metrics').click();`,
    target: '#panel-time',
    marks: [
      { sel: '#cvY', at: [0.32, 0.113], side: 'right', len: 40 },
      { sel: '#cvY', at: [0.141, 0.38], side: 'right', len: 50 },
      { sel: '#metrics .m >> nth=1', side: 'left', len: 14 },
    ],
  },
  {
    name: 'ref-plot',
    code: `S.plant = 'third'; S.mode = 'P'; S.Kp = 2; emit('settingsReplaced'); shownPanels = new Set(['pz']); panelsChanged();
      update(); document.getElementById('itab-pzopts').click();`,
    target: '#panel-pz',
    hover: '#cvPZ',
    marks: [
      { sel: '#pzTools', side: 'left', len: 20 },
      { sel: '#panel-pz .h2row button.tool', side: 'bottom', len: 16 },
      { sel: '#panel-pz .pmove', side: 'bottom', len: 16 },
      { sel: '#pinfo .ihead', side: 'right', len: 16 },
      { sel: '#pzOpts', side: 'left', len: 10 },
    ],
  },
];
