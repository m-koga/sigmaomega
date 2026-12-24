<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- Copyright 2026 Masanobu Koga -->
# Reuse

SigmaOmega can be reused in two ways: its computing layers as a library for other pages and programs (the core), and
its development scripts, shared with its sister app LambdaPhi (`m-koga/lambdaphi`).

## The core

`npm run core` writes four files to `core/` (also attached to every release):

| File | What it is |
| --- | --- |
| `sigmaomega-core.js` | A script that sets the global `SigmaOmegaCore` (`<script src="sigmaomega-core.js">` in a page) |
| `sigmaomega-core.mjs` | The same as an ES module: `import * as SO from './sigmaomega-core.mjs'`, in a page or in Node |
| `sigmaomega-core.d.mts` | Its types, with the comments of the source (editors and TypeScript find them next to the module) |
| `sigmaomega-core.d.ts` | The type of the global `SigmaOmegaCore`, for a script of a page (`/// <reference path="sigmaomega-core.d.ts" />`) |

The core holds every exported name of the computing layers (`APP.core.files()` in `scripts/app.ts`), read live (`S`
is the current settings), and `version`. It needs no page: no element, no storage (the language is English without
a browser). Only the names of the **public API** (`CORE_API` in `scripts/core-api.ts`) are promised from one version
to the next; the others may change. The globals of the page that other pages use (`PAGE_API`) are listed there too.
`tests/core-api.test.ts` checks that every name is there, that the module runs in Node and computes as the page does,
and that the types check a program and a page script that use them; `tests/modules.test.ts` checks that no two files
export the same name, types included, so that the core is one module.

```js
import * as SO from './sigmaomega-core.mjs';
const r = SO.simulate(SO.S);
console.log(SO.stepMetrics(r, SO.S)); // the rise and settling times of the default loop
console.log(SO.polyRoots([1, 3, 2])); // [[-2, 0], [-1, 0]]
```

The textbook built on SigmaOmega (*Hands-On Classical Control*, `m-koga/sigmaomega-textbook`) uses the core for the numbers and the interactive parts of its Web edition, and
the public API in its data. To rename or remove a name of the public API, change the textbook in the same step.

## The shared development scripts

The files listed in `SHARED` (`scripts/shared.ts`) are the same file in SigmaOmega and LambdaPhi: the build of the core,
the browser of the scripts, the types of the element ids, the icons, the GitHub Pages site, publishing as text
replacements, and their tests. A shared file names no single app (`tests/shared.test.ts`): what is particular to an
app is in its `scripts/app.ts` (its names, its sister app, how its core is made) and `scripts/core-api.ts` (its public
API).

With the sister app cloned next to this repository (`../lambdaphi`):

```bash
node scripts/shared.ts          # the shared files that differ from the sister app's
node scripts/shared.ts --copy   # copy this app's shared files there; then run that app's tests (npm test)
```

A change of a shared file is made in one app, copied with `--copy`, and released in both. A script that becomes the
same in both apps is added to `SHARED`, with what differs moved to `scripts/app.ts`.
