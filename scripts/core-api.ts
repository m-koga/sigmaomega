// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The public API of SigmaOmega: the names other pages may rely on, kept from one version to the next. The core
// (sigmaomega-core.js / .mjs, scripts/build-core.ts) holds every exported name of the computing layers, but only these
// are promised; the textbook "Hands-On Classical Control" (m-koga/sigmaomega-textbook) uses them in its numbers
// (data/problems/, run on the page), its screenshots (data/shots.mjs) and its Web edition (tools/web/, with the core).
// tests/core-api.test.ts checks that each is there. To rename or remove one, change the textbook in the same step,
// and say so in the change log.

/** The names of the core (also globals of the page), by topic */
export const CORE_API = {
  about: ['version', 'T'],
  settings: ['S', 'results', 'parsePoly', 'emit'],
  time: [
    'simulate',
    'simulatePlant',
    'simulateStructure',
    'stepMetrics',
    'impulseMetrics',
    'distMetrics',
    'structDistMetrics',
    'responseModes',
    'sineResponse',
    'steadyErrors',
    'errorConstants',
  ],
  poles: ['computePZ', 'polyRoots', 'charPolyK', 'routhArray', 'routhAnswers', 'dominantApprox'],
  frequency: ['freqResp', 'nyquistCount', 'freqTimePrediction'],
  locus: ['LOCUS_KS', 'rootLocus', 'rules', 'locusAtZeta', 'specKRanges', 'poleRegion'],
  design: ['tuneRule', 'compDesign', 'designTask', 'plantStepModel'],
  exercises: ['exercisePlant', 'freqExercisePlant', 'quizLoop', 'quizAnswers', 'quizOk', 'quizState', 'blockQuizSVG'],
  text: ['polyTeX'],
} as const;

/** The globals of the page only (the textbook's numbers, screenshots and links) */
export const PAGE_API = [
  'update',
  'loadScenarioFromURL',
  'setPZView',
  'drawPZ',
  'sineOnPlant',
  'sineNow',
  'setSideCard',
] as const;

/** A computation by the core, and its value (the shared tests/core-api.test.ts runs it in the ES module in Node):
 *  the roots of s² + 3s + 2, rounded */
export const CORE_SAMPLE = {
  run: (C: any): unknown => C.polyRoots([1, 3, 2]).map((r: number[]) => r.map(x => Math.round(x * 1e9) / 1e9 + 0)),
  value: [
    [-2, 0],
    [-1, 0],
  ],
};

/** Every name of the core's public API */
export const coreApiNames = (): string[] => Object.values(CORE_API).flat();
