// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= Self-check exercises: the loop of an exercise as the plant of the simulator ================= */
import { setController, setPlant, setPlantTF, setSimTime, stepReference } from './140-settings-changes.ts';
import type { QuizLoop } from './315-quiz-problems.ts';
import { setViewOn } from './410-view.ts';
import { settingsChanged } from './620-update.ts';
import { sineOnPlant } from './890-sine-input.ts';

/** "Use this plant": the loop of an exercise as the plant, with P control (K_P = 1, or the K of the Routh table) */
export function useQuizPlant(q: QuizLoop) {
  if (q.phys) {
    setPlant(q.phys.model, q.phys.params);
    setController('P', { Kp: 1 });
    settingsChanged({ plant: true });
    return;
  }
  setPlantTF(q.num, q.den, 0);
  setController('P', { Kp: q.k0 ?? 1 }); // the K of the Routh table or of the point on the root locus
  settingsChanged({ plant: true, controller: true });
  // the sine of the exercise: the reference A sin ωt into the plant alone, as the exercise asks
  if (q.sine) sineOnPlant(q.sine.w, q.sine.A);
  if (q.pf) stepOnPlant(q.pf[0]);
}
// The partial fractions: the unit step response of G(s) itself (the plant alone, chosen in the block diagram panel)
// over about 6 time constants of its slowest pole a (10, 20 or 50 s at most), drawn dashed in the time response
function stepOnPlant(a: number) {
  setViewOn('diagPlant', true);
  stepReference();
  setSimTime([2, 5, 10, 20, 50].find(x => x >= 6 / a) ?? 50);
  settingsChanged({ ref: true, statics: true });
}
