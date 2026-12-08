// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The worked examples of chapter 8 of the user manual: one exercise of each kind of the menu "Exercises", with its
// problem, the steps of its solution and its answers (self-check exercises), the values to read and the estimates
// (estimation exercises), or the grading before and after the example design (design tasks). Every number comes
// from the simulator, so the examples follow its exercises. Blocks of the Markdown: <!-- BEGIN:exq_KIND -->,
// <!-- BEGIN:ext_KIND --> and <!-- BEGIN:exe_step|bode -->
import type { fresh } from '../tests/harness.ts';
import { MANUAL_TEXT, type TextLang } from './manual-text.ts';

type App = ReturnType<typeof fresh>;
type MLang = TextLang;
type Quiz = ReturnType<App['quizLoop']>;
type Task = NonNullable<ReturnType<App['designTask']>>;

// the exercise number of each example (those of the figures of the chapter where there is one)
const QUIZ_N: Record<string, number> = { blocks: 3, rlgain: 1 };
const TASK_N: Record<string, number> = { time: 2, tdof: 1 };
// the Bode plot: one example of each of its three plants
const EST_N = { step: 5, bodedead: 1, bodelags: 2, bodesecond: 5 };

// a number to 4 significant digits (∞ for an infinite one)
const fmt = (a: App, v: number) => (isFinite(v) ? a.numStr(+v.toPrecision(4)) : '∞');
const rat = (a: App, n: number[], d: number[]) =>
  d.length === 1 && d[0] === 1 ? a.polyTeX(n) : `\\dfrac{${a.polyTeX(n)}}{${a.polyTeX(d)}}`;
// \( … \) of the dictionary to $ … $, and Markdown's own characters kept as text
const md = (s: string) => s.replace(/\\\((.*?)\\\)/g, (_, m) => `$${m}$`).replace(/\|/g, '\\|');

/** The block of a name, or null when the name is not one of the examples */
export function exampleBlock(name: string, a: App, l: MLang): string | null {
  const [kind, which] = name.split('_');
  if (kind === 'exq') return quizExample(a, l, which);
  if (kind === 'ext') return taskExample(a, l, which);
  if (kind === 'exe' && which in EST_N) return estExample(a, l, which as keyof typeof EST_N);
  return null;
}

/* ---------------- Self-check exercises ---------------- */

// The problem as on the card
function quizProblem(a: App, l: MLang, kind: string, q: Quiz): string {
  const w = MANUAL_TEXT[l].ex,
    d = (t: string) => `$$${t}$$`;
  switch (kind) {
    case 'margins':
      return `${w.hidden}\n\n${d(`L(s)=${rat(a, q.num, q.den)}`)}`;
    case 'routh': {
      const chr = q.den.map((v: number, i: number) => (i === q.den.length - 1 ? v + (q.k0 ?? 0) : v));
      return d(`1+\\dfrac{K}{D(s)}=0,\\quad D(s)=${q.tex},\\quad K=${a.nT(q.k0 ?? 0)}:\\ ${a.polyTeX(chr)}=0`);
    }
    case 'second': {
      const w2 = (q.wn ?? 1) ** 2;
      return d(`T(s)=\\dfrac{${a.nT(w2)}}{${a.polyTeX([1, q.den[1], w2])}}`);
    }
    case 'poles': {
      const c = q.cands!.map((x, i) => `${i + 1}: (${x.zeta}, ${x.wn})`).join(w.sep),
        p = a.secondPoles(q.cands![q.target!].zeta, q.cands![q.target!].wn).map(z => cplx(a, z));
      return `${w.cands(c)}$s=${p.join(',\\ ')}$`;
    }
    case 'blocks':
      return w.blocks + q.blocks!.map(b => `$${b.name[0]}_${b.name.slice(1)}(s)=${rat(a, b.num, b.den)}$`).join(w.sep);
    case 'physical': {
      const pl = a.PHYSICAL_PLANTS[q.phys!.model as keyof typeof a.PHYSICAL_PLANTS],
        ps = Object.entries(q.phys!.params).map(([k, v]) => `${md(a.T(a.paramDef(k).label))} = ${fmt(a, v!)}`);
      return `${a.T(pl.name)}${MANUAL_TEXT[l].ex.colon}${ps.join(w.sep)}`;
    }
    case 'sine':
      return d(`${q.tex},\\quad u(t)=${a.nT(q.sine!.A)}\\sin ${a.nT(q.sine!.w)}t`);
    case 'rlgain':
      return d(`${q.tex},\\quad \\zeta=${a.nT(q.zeta!)}`);
    case 'pfrac':
      return `${d(q.tex!)}\n\n${w.yform}$y(t)=A_0+A_1e^{-${q.pf![0]}t}+A_2e^{-${q.pf![1]}t}$`;
    default:
      return d(q.tex!);
  }
}
const cplx = (a: App, z: number[]) =>
  Math.abs(z[1]) < 1e-9
    ? a.nT(+z[0].toPrecision(4))
    : `${a.nT(+z[0].toPrecision(4))}${z[1] < 0 ? '-' : '+'}j${a.nT(+Math.abs(z[1]).toPrecision(4))}`;
// One answer as text: a polynomial, a list, none, ∞ or a number
function answerText(a: App, l: MLang, kind: string, v: unknown): string {
  if (v === null) return MANUAL_TEXT[l].ex.none;
  if (Array.isArray(v)) {
    if (kind === 'blocks') return `$${a.polyTeX(v as number[])}$`;
    return v.length ? (v as number[]).map(x => fmt(a, x)).join(', ') : MANUAL_TEXT[l].ex.none;
  }
  return fmt(a, v as number);
}
function quizExample(a: App, l: MLang, kind: string): string {
  const w = MANUAL_TEXT[l].ex,
    n = QUIZ_N[kind] ?? 1,
    q = a.quizLoop(kind as never, n),
    steps = a.quizSteps(kind as never, q).map((s, i) => {
      const t = md(a.T(s.t, s.v));
      return `${w.step(i + 1)}${t}` + (s.tex ? `\n\n$$${s.tex}$$` : '');
    }),
    labels = a.quizLabels(kind as never, q),
    ans = a.quizAnswers(kind as never, q).map((x, i) => `${md(labels[i])} = ${answerText(a, l, kind, x.v)}`);
  return [w.head(n), w.problem, quizProblem(a, l, kind, q), ...steps, `${w.answers}${ans.join(w.sep)}`].join('\n\n');
}

/* ---------------- Estimation exercises ---------------- */

function estExample(a: App, l: MLang, which: keyof typeof EST_N): string {
  const e = MANUAL_TEXT[l].est,
    f = (v: number) => fmt(a, v);
  if (which === 'step') {
    const p = a.exercisePlant(EST_N.step);
    return `${MANUAL_TEXT[l].ex.head(EST_N.step)}\n\n${e.step(f(p.K), f(p.T), f(p.L), f(0.632 * p.K), f(p.L + p.T))}`;
  }
  const p = a.freqExercisePlant(EST_N[which]),
    [K, x, y] = p.v,
    db = f(20 * Math.log10(K)),
    head = MANUAL_TEXT[l].ex.head(EST_N[which]);
  if (p.kind === 'lags') return `${head}\n\n${e.lags(f(K), db, f(1 / x), f(1 / y), f(x), f(y))}`;
  if (p.kind === 'dead')
    return `${head}\n\n${e.dead(f(K), db, f(1 / x), f(x), f(a.freqExResponse(p, 1 / x).ph), f(y))}`;
  const pk = a.freqExResponse(p, x).db - 20 * Math.log10(K);
  return `${head}\n\n${e.second(f(K), db, f(x), f(pk), f(y))}`;
}

/* ---------------- Design tasks ---------------- */

// the controller of a design in words: its kind and its values
function ctrlText(a: App, r: Partial<Task['ref']> & { mode: string }): string {
  const v = (s: string, x: number | undefined) => (x === undefined ? [] : [`${s} = ${fmt(a, x)}`]);
  const parts =
    r.mode === 'lead'
      ? [...v('$K_c$', r.Kc), ...v('$T_1$', r.T1), ...v('α', r.alpha)]
      : [
          ...v('$K_P$', r.Kp),
          ...v('$K_I$', r.Ki),
          ...(r.mode === 'PID' ? [...v('$K_D$', r.Kd), ...v('$N$', r.N)] : []),
          ...v('$b$', r.bw),
          ...v('$c$', r.cw),
        ];
  return `${r.mode === 'lead' ? a.T('Lead and lag compensator') : r.mode} (${parts.join(', ')}${r.aw ? ', ' + a.T('Anti-windup (conditional integration)') : ''})`;
}
// The grading of a controller on the task: each specification with the measured value, ✓ or ✗
function gradeText(a: App, l: MLang, t: Task, ctrl: Record<string, unknown>): string {
  const g = a.gradeDesign(t, ctrl as never),
    rows = (Object.keys(t.specs) as (keyof typeof t.specs)[]).map(k => {
      const e = g.ev[k],
        def = a.SPECS[k],
        unit = def.unit ? (def.unit === '°' ? '°' : ' ' + def.unit) : '',
        val = e.value === null ? (e.none ? a.T(e.none) : '—') : fmt(a, e.value) + unit;
      return `${g.stable && e.ok ? '✓' : '✗'} ${md(a.T(def.label))} ${fmt(a, t.specs[k]!)}${unit}${MANUAL_TEXT[l].ex.colon}${val}`;
    });
  if (t.dist) {
    const dm = g.dm;
    rows.push(
      `${g.stable && dm && dm.dev <= t.dist.dev ? '✓' : '✗'} ${a.T('Max deviation by the disturbance')} ≤ ${fmt(a, t.dist.dev)}${MANUAL_TEXT[l].ex.colon}${dm ? fmt(a, dm.dev) : '—'}`,
      `${g.stable && dm && dm.rec !== null && dm.rec <= t.dist.rec ? '✓' : '✗'} ${a.T('Recovery time after the disturbance')} ≤ ${fmt(a, t.dist.rec)} s${MANUAL_TEXT[l].ex.colon}${dm && dm.rec !== null ? fmt(a, dm.rec) + ' s' : '—'}`,
    );
  }
  if (t.kv !== undefined) {
    const kv = a.errorConstants(a.taskState(t, ctrl as never)).Kv;
    rows.push(
      `${g.stable && kv >= t.kv - 1e-9 ? '✓' : '✗'} Kv ≥ ${fmt(a, t.kv)}${MANUAL_TEXT[l].ex.colon}${fmt(a, kv)}`,
    );
  }
  return (g.stable ? '' : `${MANUAL_TEXT[l].ex.unstable}\n\n`) + rows.map(r => `- ${r}`).join('\n');
}
function taskExample(a: App, l: MLang, kind: string): string {
  const w = MANUAL_TEXT[l].ex,
    n = TASK_N[kind] ?? 1,
    t = a.designTask(kind as never, n)!,
    u = t.setup ?? {},
    conds = [
      ...(u.dOn ? [w.dist(fmt(a, u.d!), fmt(a, u.td!))] : []),
      ...(u.sat ? [w.sat(fmt(a, u.umax!))] : []),
      ...(u.tdof ? [w.tdof] : []),
    ],
    phys = t.phys
      ? `${a.T(a.PLANTS[t.phys.model].name)}: ${Object.entries(t.phys.params)
          .map(([k, v]) => `${md(a.T(a.paramDef(k).label))} = ${fmt(a, v!)}`)
          .join(w.sep)}\n\n`
      : '',
    first = { mode: t.ref.mode, Kp: 1, Ki: 0, Kd: 0, Kc: 1, T1: 1, alpha: 1 },
    ex = { N: 10, ...t.ref };
  return [
    w.head(n),
    w.problem,
    `${phys}$$P(s)=${t.tex}$$` + (conds.length ? `\n\n${conds.join(w.sep)}` : ''),
    `${w.then(w.setup, ctrlText(a, first))}\n\n${gradeText(a, l, t, first)}`,
    `${w.then(w.example, ctrlText(a, ex))}\n\n${gradeText(a, l, t, ex)}`,
  ].join('\n\n');
}
