// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= The reference values of python-control =================
   npm run reference: writes the open loops of the cases of tests/reference/cases.ts (as the app computes them) into
   tests/reference/cases.json, then runs tests/reference/make.py (python-control and slycot: pip install control
   slycot), which writes tests/reference/values.json. Both files are committed: the tests and npm run accuracy need no
   Python. */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { REF_CASES } from '../tests/reference/cases.ts';
import { fresh } from '../tests/harness.ts';

const dir = new URL('../tests/reference/', import.meta.url);
const cases = REF_CASES.map(k => {
  const a = fresh();
  Object.assign(a.S, { refType: 'step', R: 1, rT0: 0 }, k.set);
  const { num, den } = a.loopRational();
  return { name: k.name, num, den, Tsim: a.S.Tsim };
});
writeFileSync(new URL('cases.json', dir), JSON.stringify(cases, null, 1) + '\n');
execFileSync('python3', [new URL('make.py', dir).pathname], { stdio: 'inherit' });
