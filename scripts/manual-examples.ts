// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
// The worked examples of chapter 8 of the user manual: one exercise of each kind of the menu "Exercises", with its
// problem, the steps of its solution and its answers (self-check exercises), the values to read and the estimates
// (estimation exercises), or the grading before and after the example design (design tasks). Every number comes
// from the simulator, so the examples follow its exercises. Blocks of the Markdown: <!-- BEGIN:exq_KIND -->,
// <!-- BEGIN:ext_KIND --> and <!-- BEGIN:exe_step|bode -->
import type { fresh } from '../tests/harness.ts';

type App = ReturnType<typeof fresh>;
type MLang = 'ja' | 'en';
type Quiz = ReturnType<App['quizLoop']>;
type Task = NonNullable<ReturnType<App['designTask']>>;

// the exercise number of each example (those of the figures of the chapter where there is one)
const QUIZ_N: Record<string, number> = { blocks: 3, rlgain: 1 };
const TASK_N: Record<string, number> = { time: 2, tdof: 1 };
// the Bode plot: one example of each of its three plants
const EST_N = { step: 5, bodedead: 1, bodelags: 2, bodesecond: 5 };

const W = {
  ja: {
    head: (n: number) => `**例**（演習の番号 ${n}）`,
    problem: '**問題**',
    step: (i: number) => `**手順 ${i}**　`,
    answers: '**答え**　',
    none: 'なし',
    sep: '、',
    hidden: 'カードには次のループのボード線図を描きます（ループの式は示しません）。',
    cands: (c: string) => `4 つの系の (ζ, ω<sub>n</sub>)：${c}。描く極：`,
    blocks: 'ブロック（線図は下の図）：',
    yform: '答える形：',
    setup: '課題を設定した直後',
    example: '設計例',
    then: (h: string, c: string) => `**${h}**：${c}。採点：`,
    unstable: '閉ループは不安定（すべて不合格）',
    dist: (d: string, td: string) => `時刻 ${td} s に制御対象の入力へステップ外乱 *d* = ${d}`,
    sat: (u: string) => `操作量の制限 \\|*u*\\| ≤ ${u}、アンチワインドアップはオフ`,
    tdof: '2自由度 PID を *b* = *c* = 1 で有効にする',
    specs: '仕様：',
    colon: '：',
  },
  en: {
    head: (n: number) => `**Example** (exercise number ${n})`,
    problem: '**Problem**',
    step: (i: number) => `**Step ${i}.** `,
    answers: '**Answers** ',
    none: 'none',
    sep: ', ',
    hidden: 'The card draws the Bode plot of this loop (without its formula).',
    cands: (c: string) => `(ζ, ω<sub>n</sub>) of the four systems: ${c}. The poles drawn: `,
    blocks: 'The blocks (the diagram is in the figure below): ',
    yform: 'The form of the answer: ',
    setup: 'Right after Set up the task',
    example: 'The example design',
    then: (h: string, c: string) => `**${h}**: ${c}. Grading:`,
    unstable: 'the closed loop is unstable (all fail)',
    dist: (d: string, td: string) => `a step disturbance *d* = ${d} at the plant input at ${td} s`,
    sat: (u: string) => `the input limited to \\|*u*\\| ≤ ${u}, the anti-windup off`,
    tdof: 'the 2-DOF PID on with *b* = *c* = 1',
    specs: 'Specifications: ',
    colon: ': ',
  },
};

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
  const w = W[l],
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
      return `${a.T(pl.name)}${l === 'ja' ? '：' : ': '}${ps.join(w.sep)}`;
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
  if (v === null) return W[l].none;
  if (Array.isArray(v)) {
    if (kind === 'blocks') return `$${a.polyTeX(v as number[])}$`;
    return v.length ? (v as number[]).map(x => fmt(a, x)).join(', ') : W[l].none;
  }
  return fmt(a, v as number);
}
function quizExample(a: App, l: MLang, kind: string): string {
  const w = W[l],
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

const EST = {
  ja: {
    step: (K: string, T: string, L: string, y: string, t: string) =>
      `隠された制御対象は $P(s)=\\dfrac{${K}}{${T}s+1}e^{-${L}s}$ です。応答は *t* = ${L} s で動き始め（*L* = ${L} s）、最終値 ${K} に落ち着きます（*K* = ${K}）。最終値の 63.2 %（*y* = ${y}）に達するのは *t* = ${t} s なので、*T* = ${t} − ${L} = ${T} s です。`,
    lags: (K: string, db: string, w1: string, w2: string, T1: string, T2: string) =>
      `隠された制御対象は $K/((T_1s+1)(T_2s+1))$ です。低い周波数のゲイン ${db} dB から *K* = 10<sup>${db}/20</sup> = ${K}。ゲインが下がり始める折れ点 ω = ${w1} rad/s（位相 −45° 付近）から *T*<sub>1</sub> = 1/${w1} = ${T1} s、傾きが −40 dB/dec に変わる 2 つ目の折れ点 ω = ${w2} rad/s から *T*<sub>2</sub> = ${T2} s です。`,
    dead: (K: string, db: string, w1: string, T: string, ph: string, L: string) =>
      `隠された制御対象は $Ke^{-Ls}/(Ts+1)$ です。低い周波数のゲイン ${db} dB から *K* = ${K}、ゲインが 3 dB 下がる折れ点 ω = ${w1} rad/s から *T* = ${T} s です。そこでの位相は 1 次遅れだけなら −45° ですが、${ph}° です。余分な遅れ ω*L* から *L* = ${L} s です。`,
    second: (K: string, db: string, wn: string, pk: string, z: string) =>
      `隠された制御対象は $K\\omega_n^2/(s^2+2\\zeta\\omega_n s+\\omega_n^2)$ です。低い周波数のゲイン ${db} dB から *K* = ${K}、位相が −90° になる ω = ${wn} rad/s が ω<sub>n</sub> です。ω<sub>n</sub> でのゲインと低い周波数のゲインの差 ${pk} dB は 20 log<sub>10</sub>(1/(2ζ)) に等しいので、ζ = ${z} です（ζ が 0.5 より小さければ差は正で、共振のピークが現れます）。`,
  },
  en: {
    step: (K: string, T: string, L: string, y: string, t: string) =>
      `The hidden plant is $P(s)=\\dfrac{${K}}{${T}s+1}e^{-${L}s}$. The response starts to move at *t* = ${L} s (*L* = ${L} s) and settles at ${K} (*K* = ${K}). It reaches 63.2 % of the final value (*y* = ${y}) at *t* = ${t} s, so *T* = ${t} − ${L} = ${T} s.`,
    lags: (K: string, db: string, w1: string, w2: string, T1: string, T2: string) =>
      `The hidden plant is $K/((T_1s+1)(T_2s+1))$. The low-frequency gain ${db} dB gives *K* = 10<sup>${db}/20</sup> = ${K}. The first break, where the gain starts to fall (the phase near −45°), at ω = ${w1} rad/s gives *T*<sub>1</sub> = 1/${w1} = ${T1} s, and the second, where the slope becomes −40 dB/dec, at ω = ${w2} rad/s gives *T*<sub>2</sub> = ${T2} s.`,
    dead: (K: string, db: string, w1: string, T: string, ph: string, L: string) =>
      `The hidden plant is $Ke^{-Ls}/(Ts+1)$. The low-frequency gain ${db} dB gives *K* = ${K}, and the break where the gain is 3 dB down, at ω = ${w1} rad/s, gives *T* = ${T} s. The phase there would be −45° for the lag alone, but it is ${ph}°: the extra lag ω*L* gives *L* = ${L} s.`,
    second: (K: string, db: string, wn: string, pk: string, z: string) =>
      `The hidden plant is $K\\omega_n^2/(s^2+2\\zeta\\omega_n s+\\omega_n^2)$. The low-frequency gain ${db} dB gives *K* = ${K}, and ω<sub>n</sub> is where the phase is −90°: ω = ${wn} rad/s. The gain at ω<sub>n</sub> minus the low-frequency gain, ${pk} dB, equals 20 log<sub>10</sub>(1/(2ζ)), which gives ζ = ${z} (for ζ below 0.5 the difference is positive: a resonant peak).`,
  },
};
function estExample(a: App, l: MLang, which: keyof typeof EST_N): string {
  const e = EST[l],
    f = (v: number) => fmt(a, v);
  if (which === 'step') {
    const p = a.exercisePlant(EST_N.step);
    return `${W[l].head(EST_N.step)}\n\n${e.step(f(p.K), f(p.T), f(p.L), f(0.632 * p.K), f(p.L + p.T))}`;
  }
  const p = a.freqExercisePlant(EST_N[which]),
    [K, x, y] = p.v,
    db = f(20 * Math.log10(K)),
    head = W[l].head(EST_N[which]);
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
      return `${g.stable && e.ok ? '✓' : '✗'} ${md(a.T(def.label))} ${fmt(a, t.specs[k]!)}${unit}${W[l].colon}${val}`;
    });
  if (t.dist) {
    const dm = g.dm;
    rows.push(
      `${g.stable && dm && dm.dev <= t.dist.dev ? '✓' : '✗'} ${a.T('Max deviation by the disturbance')} ≤ ${fmt(a, t.dist.dev)}${W[l].colon}${dm ? fmt(a, dm.dev) : '—'}`,
      `${g.stable && dm && dm.rec !== null && dm.rec <= t.dist.rec ? '✓' : '✗'} ${a.T('Recovery time after the disturbance')} ≤ ${fmt(a, t.dist.rec)} s${W[l].colon}${dm && dm.rec !== null ? fmt(a, dm.rec) + ' s' : '—'}`,
    );
  }
  if (t.kv !== undefined) {
    const kv = a.errorConstants(a.taskState(t, ctrl as never)).Kv;
    rows.push(`${g.stable && kv >= t.kv - 1e-9 ? '✓' : '✗'} Kv ≥ ${fmt(a, t.kv)}${W[l].colon}${fmt(a, kv)}`);
  }
  return (g.stable ? '' : `${W[l].unstable}\n\n`) + rows.map(r => `- ${r}`).join('\n');
}
function taskExample(a: App, l: MLang, kind: string): string {
  const w = W[l],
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
