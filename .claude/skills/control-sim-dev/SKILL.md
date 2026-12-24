---
name: "control-sim-dev"
description: "Use when changing, testing or releasing the SigmaOmega (Classical Control Simulator) web app (GitHub m-koga/sigmaomega, org artifact 5e89748a-…): features, UI, refactors, tests, version bump and republish. This copy in the repository is the authoritative one."
---

# SigmaOmega（古典制御シミュレーター）の開発

> **開発者（メンテナー）用。** Claude Code がこのリポジトリで作業するときに読む手順書（日本語）。シミュレーターを使う人や、外部から貢献する人は読む必要はない（人向けの開発手順は `CONTRIBUTING.md`／`CONTRIBUTING.ja.md`）。アーティファクトの slug やアカウントの扱いなど、開発者の claude.ai の環境に固有の手順を含む。

ブラウザで動く古典制御シミュレーター（Masanobu Koga, Kyushu Institute of Technology）を改良し、テストし、公開するまでの手順と決まりごと。

- リポジトリ：`m-koga/sigmaomega`（作業場所 `/home/claude/sigmaomega`）。公開を前提にした履歴で、2026-11-25 に v1.73.4 までの開発用リポジトリ `m-koga/control-sim`（アーカイブ）の履歴を 1 つのコミットにまとめて始めた。以前の経緯は更新履歴にある。
- 公開先：組織に共有中のアーティファクト slug `5e89748a-9d03-41d3-ae07-5216b6811526`（shared_live は `org`）
- 返答はすべて日本語。UI の文字列・コメント・テスト名は英語。
- 開発者は古賀雅伸（Masanobu Koga）1 人だが、Claude の複数のアカウントから作業する。この手順書はリポジトリの `.claude/skills/control-sim-dev/SKILL.md` が正本。手順を変えたらこのファイルを直してコミットする（アカウントの個人スキルに古い写しがあっても、こちらを優先する）。

## 0. 準備

1. リポジトリが無ければ `add_repo`（owner `m-koga`, repo `sigmaomega`, access `push`）→ 指示どおり clone → `register_repo_root`。
2. `npm ci`（Node ≥ 22.18）。ブラウザのテストとスクリーンショットは `/usr/bin/google-chrome` を使う。
3. 別のアカウントからの変更を取り込む：`git status` が空であることを確かめてから `git pull --rebase`。最新の版番号は `src/ts/010-changelog.ts` の先頭で確かめる（会話の記憶より優先する）。
4. 作業を始める前に、比較用に現在のビルドを保存する：`cp index.html /tmp/index.before.html`。
5. 公開中の最新版（base_version）は `get_artifact` で確認する（別のアカウントが公開していることがあるので、前回の publish 結果を当てにしない）。
6. 前回の push の CI を確かめる：`gh run list -L 3`。失敗していたら、新しい作業より先に `gh run view <id> --log-failed` で原因を調べて直し、公開し直してから、そのことを最初に報告する。実行中なら作業を続け、公開前にもう一度見る。

## 1. 構成

- `src/index.html`（`@@VERSION@@`、`/*@@CSS@@*/`、`//@@JS@@` を置き換えるひな形）、`src/css/NNN-*.css`（ページの部分ごとのスタイル。ビルドが番号の順につなぐので、同じ重みの規則は後のファイルが勝つ。010 基礎（カードの見出しの行 `.h2row` も）・020 レイアウト・030 メニューバー・040 設定パネル・050 パネル・060 ダイアログ・090 画面の幅とタッチ（最後）。1 ファイル 200 行以内。並べ替えたときは各要素の計算されたスタイルを前の版と比べる）、`src/i18n.json`、`src/ts/*.ts`。
- `src/ts/NNN-*.ts` は ES モジュール。`scripts/build.ts` が esbuild でまとめ（入口がすべてのファイルをファイル名の順に import する。IIFE、縮小しない）、`index.html` を作る。export しない名前はほかのファイルからもページからも見えない。
  - export した名前はページ（`window`）から読める（読むたびに現在の値）。ページから代入できるのは `shownPanels`・`LANG`・`scDownloads` だけ（`scripts/build.ts` の `PAGE_SETTERS`。ほかは TypeError）。ページで関数を置き換えても（`drawLegend = …` など）モジュールの中の呼び出しは変わらないので、テストはページのふるまいを見る。スクリーンショットのスクリプト（`scripts/manual-shots*.ts`、教科書の `tools/shots.mjs`）が使う名前は export し、状態を変えるときは関数（`setPZView`・`holdResponse` など）を通す。コードは `'use strict'` で実行するので、export していない名前への代入はエラーになる。
  - バンドルは最上位の `const`/`let` を `var` にする。定義より前に使うと TDZ のエラーではなく `undefined` になる。
  - 2 つのファイルが同じ名前を export するとビルドが失敗する。
  - 新しいソースファイルの先頭には `// SPDX-License-Identifier: Apache-2.0` と `// Copyright 2026 Masanobu Koga` の 2 行を入れる（CSS・YAML・HTML はそれぞれのコメントの書き方。`tests/license-headers.test.ts` が確かめる）。
  - ファイルは層。番号が層を表し、番号は 3 桁で 10 刻みに振ってあり、どの 2 つのファイルの間にも空きがある（`tests/modules.test.ts` が確かめる：どのファイルもいずれかの層にある、先頭にタイトル（何を持つか）、番号の小さいファイルからだけ import する、400 未満はページに触れない、600 行以内（更新履歴を除く）、関数は 80 行以内）。1 ファイルに 1 つの話題。新しいファイルは関係するファイルの間の空き番号（例：780 と 790 の間なら 785）にし、ほかの番号は変えない。下の層が上の層を呼ぶ必要ができたら、そのコードを下に移すか、上の層で設定する：
  - モジュールの決まり（`tests/modules.test.ts`）：1 つのファイルが import するファイルは 14 以下、export する名前は 16 以下（`030-math.ts`・`400-dom.ts`・`140-settings-changes.ts` は除く）。超えたら役割で分ける（例：915 見せ方・912 制御対象・920 カード）か、まとまった名前を 1 つの表にする。id のある要素を読み書きするのは 1 つのファイルか、表示するファイル（700 未満）とイベントを扱うファイル（700–989）の組だけ。ほかは持ち主の関数を使う（`panelsHost()`・`pzCanvas()`・`helpDialog()`）。レイアウト `layout` の各項目を書き換えるファイルは 1 つ（`MODULES.md` に一覧。ほかは `applySideW(w)`・`choosePreset(mode)` などを呼ぶ。名前を変数で指す書き換え `layout[k] =` は `scripts/modules.ts` の `DYNAMIC_LAYOUT` に書く）。フックは実行するファイルと登録する別のファイルがあるものだけ。`MODULES.md` は `npm run docs`（`scripts/modules.ts`）が作り、テストが最新か確かめるので、ファイルや import を変えたら `npm run docs`。
    - 基礎 010–099：010 更新履歴、015 言語の一覧（`LANGUAGES`。辞書・マニュアル・スクリプト・テストの言語はここから）、020 翻訳（`T()`）、030 複素数と多項式・数の表記（`groupRoots`・`originOrder` も）、040 構文解析、050 フック（`on`/`emit`、`onPanel`/`drawPanel`。下のファイルが上のファイルを呼ぶ仕組みはこれ 1 つ。新しいフックは `Hooks` の型に 1 行足す）、070 小さな SVG の部品（図の枠・矢じり・分岐点）、080 物理モデルの図（SVG）とその部品、090 物理モデルの制御対象（`PHYSICAL_PARAMS`・`PHYSICAL_PLANTS`。100 の表に加える。不安定な倒立振子・磁気浮上と非最小位相の逆応答も）。
    - モデル 100–149：100 パラメータの定義（`PARAMS`・`CTRL`・`REFP`・`INPUTS`・`DIST`・`TDOF`・`SAT`、`paramDef`・`hardRange`）、110 種類の定義（`CONTROLLERS`・`REF_TYPES`・`SPECS`・`PLANTS`・`EXAMPLES`）、120 図と設定パネルのカードの定義（`PLOTS`・`CARD_KEYS`・`CARD_GROUP`）、125 図の区画のパネルとその下のタブ付き区画の定義（`PANEL_DEFS`・`INFO_AREAS`。ビルドがページのカードを作る）、130 状態（`S`、`ctrlRational`・`refValue` など設定から決まるもの、最後の結果 `results()`（`sim`・`fr`・`frB`・`pz`・`sweep`）。書き換えは `update()` の `setResults()` だけ。表示のファイル（450–699）は結果を引数で受け取る：`onPanel(パネル, r => …)`、フック `computed`・`sweepComputed` の引数。`results()` を読むのは操作のファイル（700 以上）のイベント処理だけ）、140 設定の変更（組になっている設定を一緒に変える：`selectPlant`・`setPlant`（制御対象の種類とむだ時間 `L`・`L_custom`）、`setPlantTF`・`setCtrlTF`（入力した伝達関数の文字列・係数・不安定の印）、`setController`・`selectController`（制御器の種類とパラメータ、`lastPid`。メニューでの選択は `switchDefaults` と `ctrlTFText` も使う）、`stepReference`、`checkSettings`。制御対象・制御器の種類・伝達関数の項目にはほかのファイルから代入しない。掃引の設定 `S.sweep` は 280-sweep.ts の `setSweepParam`・`setSweepText`・`setSweepOn`・`sweepDefaultValues`・`fitSweepParam` だけで変える。手で決めたボード線図の範囲 `S.wr` は 150-frequency.ts の `setBodeRange`・`autoBodeRange`・`fitBodeRange` だけで変える。`tests/modules.test.ts` が確かめる）。
    - 計算 150–399：150 周波数応答、155 ボード線図の周波数範囲（自動か手で設定。`S.wr` を変えるのはここだけ）、160 シミュレーション、170 ループ・閉ループ極・根軌跡、180 Routh–Hurwitz、190 ボード線図の折れ線近似、200 ナイキストの安定判別、210 根軌跡の作図規則、220 定常偏差、230 現在のループの解析（変更ごとに一度。`resetLoopCache`）、240 調整則、250 補償器の設計（`COMP_METHODS`）、260 推定の演習の制御対象と判定、270 設計仕様の評価、280 掃引の計算、290 極と零点から書いた制御対象（極・零点配置でドラッグして動かす）、300 代表極による 2次系近似、310 応答のモード（部分分数展開）、315 自己採点の演習の問題の型（`QuizLoop`・`QuizDef`）と、表 `MORE_QUIZ_DEFS` にまとめた 物理モデル・周波数応答・根軌跡のゲイン・部分分数の種類、320 自己採点の演習の問題と判定（ブロック線図の等価変換では分子・分母の多項式を交差乗算で比べる `sameRational`）、330 自己採点の演習の解き方の手順（文は辞書のキー）、340 設計課題（参考設計が満たす仕様と採点）、350 正弦波入力の定常状態（出力に最小二乗で当てはめた正弦波と、制御対象単体なら P(jω)、フィードバック系なら Gyr(jω)。系はブロック線図の区画の選択で、460 の `sineNow()` が決める）、360 周波数応答と過渡応答の関係（標準的な 2 次系のループ）、370 フィードフォワードとカスケードのシミュレーション（160 の部品を使う）、380 パラメータ根軌跡（パラメータ 1 つを変えたときの閉ループ極とその安定な範囲）、390 同じゲインの最小位相系（ボードのゲインと位相の関係）。
    - ページの基礎 400–449：400 ページの要素（`$`・`byId`・`qs`・`must`）・ファイル・メッセージ・ページの翻訳、410 表示の基礎（`COLORS`、図の区画の要素 `panelsHost()`、図の表示項目 `viewOn`・`setViewOn`。表示のファイルはチェックボックスの `.checked` を読まない）、412 図の拡大（`PLOT_VIEWS`）、415 行と列の並べ方の正規化とプリセットからの並べ方、420 レイアウト（`layout`・`shownPanels`・別のウィンドウ・`defaultLayout()`）、430 更新履歴のダイアログ、440 根軌跡のパラメータ（極・零点配置の `#pzParam`、表示する軌跡 `shownLocus()`）。
    - 表示 450–699：450 図の共通部分（枠・軸・凡例・指標のカード・PNG）、457 時間応答に重ねる曲線と印（2 次系近似・モード・仕様の線）、458 時間応答の指標、460 時間応答、470 ボード線図、480 ナイキスト線図、490 ニコルス線図、500 極・零点配置の描画と表示範囲、510 その下の文、520 拡大とツールチップ、530 ブロック線図、540 設定を入力欄に表示（`syncControls`）、545 式の大きさ（つまみと幅に合わせる `fitTex`）、550 式（P・C とループの伝達関数）、560 極の表、570 Routh の判定、580 図の下の説明（折れ線近似の折れ点・ナイキストの判別）、590 定常偏差、600 設計のカード（設計仕様・調整則・補償器、`COMP_STEPS`）、610 掃引の表、620 `update()`・`redraw()`（フックを発するだけ。後のファイルは `050-hooks.ts` の `on('computed', …)`・`onPanel(パネル, 描画)` で自分を登録する）、630 2次系近似のタブ、640 モードのタブ、650 ナイキスト経路の写像（s 平面と点）、660 SVG の小さなブロック線図（ブロック・加え合わせ点・矢印の部品と、ブロック線図の演習の 5 つの線図。矢印の印の id は `arr-<名前>` で図ごとに別にする）、670 極・零点配置に描く根軌跡の作図規則（500 が発するフック `pzUnder`・`pzOver` に登録する）。
    - 操作 700–989：700 設定パネルのイベント、710 制御器の伝達関数の入力、720 推定の演習のカード、730 設計の操作（設計仕様・調整則・補償器・ループゲイン、制御対象と制御器のメニュー）、735 応答の比較（掃引と保持した応答）、740 設定パネルの固定部分の構築（`buildStatic`）、750 すべての図の拡大縮小と移動（ホイール・ドラッグ・ダブルクリック・図の下のボタン）、760 書き出し、770 行による配置、780 図の配置と高さ（列の自由な配置、`applyPanels`）、785 図の下の区画のタブ（選んだタブ・最小化）、790 ページのレイアウト（図の下の区画のつまみ・設定パネル・更新履歴）、800 例題（保存する内容・例・適用・リンク）、810 例題のカード、820 メニューバー（共通の `dropdown()`）、830 ブロック線図の拡大・縮小・移動と PNG、840 利用者マニュアルのダイアログ（本文はページのすべての言語で `src/help/<言語>.html` に書く。章ごとに `<section id title>`、ビルドがスクリプトに入れる。辞書は通さない。太字の名前はその言語の画面の表示名。`tests/help.test.ts` が英語版と章・図・表・参照・構造を比べる。章「例題で試す」の `<figure data-img>` のスクリーンショットは `src/help-img/<名前>.<言語>.webp`。画面の見た目や演習の数値が変わる変更のあとは `npm run shots`（一部の言語だけなら `npm run shots -- fr de`）で撮り直してから `npm run build`。新しい画像を入れた版は `edit_version` では公開できない。アイコンの図案は `src/icon.svg`。変えたら `npm run icon` で PNG のアイコン（`src/icon-180.png`、`-192`、`-512`、`-maskable-512`）も作り直す。GitHub Pages 用のサイトは `npm run pages` で `site/` に書き出す（マニフェストは `src/manifest.webmanifest`。アーティファクトには入らない）。図と表には `data-id` と説明文（`figcaption`・`caption`）を付け、本文から `<a class="hp-ref" href="#" data-ref="id"></a>` で参照する。番号（「Fig. {n}」「Table {n}」は辞書で訳す）は表示時に章ごとに振る。章の番号の参照は `<a class="hp-sec" href="#" data-sec="章の id"></a>` と書き、表示時に章の順から番号を入れる）、850 言語の切り替え（`setLang`）、860 ナイキスト線図の表示項目と、ナイキスト経路をたどる操作（スライダーと再生）、870 自己採点の演習の図、880 設計課題のカード（課題はカードを表示している間だけ作る）、890 ボード線図のタブ「正弦波入力」、900 同「周波数応答と時間応答」（`onPanel('bode', …, 'after')`）、910 フィードフォワード・カスケードのカード、912 演習の問題を制御対象にする（「この制御対象を使う」）、915 演習の種類ごとのカードでの見せ方（`QZ_VIEW`）、920 自己採点の演習のカード（フック `cardShown` で 870 の描画を呼ぶ）、930 ボード線図のタブ「ゲインと位相」、940 極・零点配置の操作（拡大縮小・移動・ツールチップ・根軌跡のクリック・制御対象の極・零点のドラッグ・表示項目）、950 ボード線図の操作（線のボタン・周波数範囲）、960 時間応答の表示項目とブロック線図の区画で選ぶ系。図ごとの操作はその図の操作のファイルに置き、750 には全図に共通の拡大だけを置く。
    - 970 別のウィンドウ（区画・カード・マニュアル。部品の種類は `PART_KINDS` の表。どの部品がウィンドウにあるかは 420 が持ち、記録するのは 970 の `setWindow` だけ、ほかは `inWindow`・`windowOf` で問い合わせる。カードが表示中かは `cardShown()`）、980 大きさ（図・区画・領域のつまみ、設定パネルの境界）。
    - 990 起動。
  - 画面：ヘッダーの下のメニューバー（ファイル、表示する図、系の設定、解析・設計、演習（2 枚の演習カードの種類）、表示の設定（図の並び方と指標の表示））。その下に設定パネル（選んだカード 1 枚だけ）と図の区画。新しいプルダウンは `820-menubar.ts` の `dropdown()` を使う。設定パネルのカードを開くのは（メニューからでもブロック線図のブロックからでも）`790-layout.ts` の `openSideCard(key)`。
- 型：`src/ts/types.d.ts`（import なし＝グローバル）。`src/ts/element-ids.d.ts` と `tests/app-api.d.ts` は生成物。
- 拡張は表に 1 項目を足す方式：
  - パラメータ（`PARAMS`・`CTRL` ほか。入力範囲 `hard`、記号 `sym`、掃引の値 `sweep`）：`100-parameters.ts`
  - `PLANTS`、`CONTROLLERS`、設計仕様 `SPECS`：`110-kinds.ts`（設計仕様の測り方は `270-specs.ts` の `SPEC_MEASURES`）
  - `PLOTS`、設定パネルのカード `CARD_KEYS`・`CARD_GROUP`：`120-cards.ts`
  - 目標値の種類 `REF_TYPES`：`110-kinds.ts`（値 `value`、ラプラス変換 `transform`、時間応答の指標の種類 `metrics`、周期的か `periodic`。目標値の種類で処理を分けるときは `refKind(st)` の性質や `stepLike(st)` を使い、`st.refType === '…'` を並べない）
  - 言語 `LANGUAGES`：`015-languages.ts`（足すのは `npm run language -- add <コード> <tag> <名前>`。英語のマニュアルを訳すための写しも作る。辞書の訳は `npm run i18n -- translate <言語> <file>`。残りは `npm run language` が一覧にする）
  - `TUNE_RULES`：`240-tuning.ts`
  - `INFO_AREAS`：`125-panels.ts`（図の下のタブ付き区画。タブは `[キー, 名前, つまみで拡大する要素, { tall, box, id }]`。`ZOOM_AREAS` はここから作る。部分はビルドが空の箱で作る。箱で足りない中身は `src/index.html` の `<template data-part="sec:キー">`）
  - 自己採点の演習 `QUIZ_DEFS`：`320-quiz.ts`（名前・seed・問題・答え。「演習」メニューの学習の順の話題 `EXER_TOPICS`（`820-menubar.ts`）にも 1 行足す。メニューとカードの見出しは `680-quiz-kinds-ui.ts` が作る。`QZ_VIEW`（説明・入力欄・問題・図・独自の答え合わせなど、カードでの見せ方）・`STEPS`・`QUIZ_PLOTS` は型が求める）
  - ボード線図からの推定の演習の制御対象 `FREQ_EX`：`260-exercises.ts`（`EX_TEXT`（`720-exercise.ts`）は型が求める）
  - PID 系の制御器の `withoutD`（K<sub>D</sub> = 0 のときの種類）：`110-kinds.ts`。`ctrlTF` は `rational` から作る
  - パラメータを足しても `types.d.ts` の `State` は直さない（`ParamValues` が表のキーから作る）
  - パネル `PANEL_DEFS`：`125-panels.ts`（メニューの項目とページのカードはここから作る：見出し `title`、ボタン `csv`・`code`、canvas `plots`（`PLOTS` の `cls`・`h`）、文字の箱 `box`、タブの区画 `info`。ビルドが `scripts/panels.ts` でカードを作る。表で書けない部分だけ `src/index.html` の `<template data-part="panel:KEY:title|head|body|after">` に書き、そこではコメント `plot:ID` で canvas を置く）。描画は描くファイルが `onPanel` で登録（`tests/hooks.test.ts` が漏れを確かめる）、CSV は `760-export.ts` の `CSV_EXPORTS`
  - 補償器の設計法 `COMP_METHODS`：`250-compensator.ts`（手順の表示は `600-design-cards.ts` の `COMP_STEPS`）
  - `tests/kinds.test.ts` が全項目を確かめる。演習・パネル・物理モデルの名前が各言語のマニュアルにあることは `tests/help.test.ts` が確かめる。
- 関数は 80 行以内（`tests/modules.test.ts`）。長くなったら、何をするかをコメントに書いた名前付きの部分に分ける。数行を超えるイベント処理も名前付きの関数にして `build…()` で割り当てる。
- 計算関数は設定を最後の引数 `st: State = S` で受け取る（グローバルを暗黙に読まない）。
- 数値精度は `ACCURACY.md`（`npm run accuracy`、`tests/accuracy.test.ts`）、時間効率は `PERFORMANCE.md`（`npm run performance`、約 4 分、`tests/performance.test.ts`）。計算や描画を変えて結果や時間が変わったら、日英の表を更新する。
- レイアウト（`layout`）は設定と別。ブラウザに保存し、例題にも入る。読み込みはブラウザも例題も `420-layout.ts` の `readLayout()` 1 つ（値の検証）。新しい項目は、既定値を `defaultLayout()`（1 か所）に足し、保存するなら `readLayout()` に足す。
- 保存データ（レイアウト・例題）には形式の番号がある（`145-saved-formats.ts` の `LAYOUT_FORMAT`・`SCENARIO_FORMAT`）。古い形式は `upgradeLayout`・`upgradeScenario` が 1 段ずつ今の形式に直してから読む。古いデータを今までどおりの意味で読むのに変換が要る変更（キーの名前や意味を変える、古い一覧にも出すべき区画を足す）では、段を 1 つ足して形式の番号を上げ、`tests/saved-formats.test.ts` に古い形式のデータの例を足す。既定値で困らない新しいキーには段は要らない。どちらの場合も、保存するキーが変わったら `tests/saved-formats.json` を更新する（テストが変更を知らせる）。
- 画面の配置は `ui/layout-check.spec.ts` が測って確かめる（4 つの幅、英・日・独、すべての区画とカード、設定パネルの下の区画）：区画やカードからはみ出す要素、ボタンに押されて 3 行以上になる題、ウィンドウより広いページがないこと。見た目の配置を変えたときに流す。

## 2. 書き方の決まり

- `export` は他のファイル・テスト・スクリプトが使う名前だけに付ける（`tests/modules.test.ts` が確かめる）。

- UI の文字列は英語で `T('…')`（HTML は `data-i18n` / `data-i18n-title`）。`src/i18n.json`（1 項目 1 行）に 9 言語（ja・zh・ko・th・fr・de・es・pt・ru）の訳を必ず足す。訳は JSON ファイル（`{"key": {"ja": …, …}}`）に書いて `npm run i18n -- add <file.json>` で加える（置き換えは `set`、削除は `remove <key>`、使われていないキーの一覧は `unused`）。手で JSON を書き換えない。スクリプトで作る要素は `i18nText(el, key)` / `i18nTitle(el, key)` で登録する（言語の切り替えに従う）。表の名前のように `T()` を通らない文字列は `tests/i18n.test.ts` の `sourceKeys` に加える。
- コメントは行の上か行末に書く。コードの途中には絶対に入れない（過去にコードを飲み込む不具合が出た）。
- 変数への代入は宣言したファイルの中だけ（オブジェクトのプロパティの変更は可）。`export let` の変数をほかのファイルが import して読むのは `LANG`・`shownPanels`・`layout` だけ。ほかはその持ち主のファイルに読み取り用の関数を作る（`tests/modules.test.ts`）。間を置いた呼び出しは `debounced`、拡大と移動は `panZoom`、ポインターの位置は `pointerAt`、表の枠は `tableHTML`（どれも `400-dom.ts`）を使う。画面のファイル（400 以上）は設定 `S` に代入しない。`140-settings-changes.ts`（`setParam`・`setSwitch`・`setSimTime`・`setSpec`・`setTune`・`chooseExercise` など）や、その設定を持つ計算のファイル（`250-compensator.ts`、`370-structures.ts`、`280-sweep.ts`、`150-frequency.ts`）の関数を呼ぶ（`tests/modules.test.ts`）。新しい設定には、その持ち主のファイルに値を確かめる関数を作る。設定を変えた後は `settingsChanged({ plant, controller, ref, statics, formulas, all })`（`620-update.ts`）を 1 回呼ぶ。`buildPlant`・`buildRef`・`buildStatic`・`buildCtrlCustom`・`renderTeX` を直接呼ばない（`tests/modules.test.ts`）。
- Python でファイルを書き換えるときは、必ず全体を読んでから書き込み用に開く（読む前に `open(P,'w')` して空にした事故がある）。置換は `assert a in s` で確かめる。Prettier が行をまとめることがあるので、置換前に現在の文面を確かめる。
- 読み込み順の落とし穴：17 は読み込み中に `applyLayout()` などを実行する。そこから呼ばれる 18 などの関数は function 宣言にし、使う定数は先に定義されるファイル（09 など）か、使う場所より上に置く。保存データの読み込みは try/catch の中なので、定義前の値（バンドルでは `undefined`）による失敗は黙って既定値に戻る。
- DOM のノードを移動するとポインターのキャプチャとフォーカスが外れる。ドラッグ中に `applyLayout()`（パネルを並べ替える）を呼ばず、必要なスタイルだけ変える。
- 単体テストの環境（`tests/harness.ts`）には `HTMLElement` などが無い。`instanceof HTMLElement` は使わない。
- `$(id)` は HTML の id から型が付く。スクリプトで作る要素や動的な id は `byId<T>(id)` を使う。

## 3. 進め方

1. 要望が広い・作り直しが高くつく・デザインの好みで分かれるときは、着手前に `AskUserQuestion` で 1〜2 問だけ聞く。選択肢には推奨を先頭に（Recommended）を付け、配置の違いはテキスト図の preview で見せる。
2. 3 段階以上の作業は TaskCreate で一覧にし、終わったら更新する。
3. まず今のコードを読む（grep で該当箇所、HTML の構造、CSS）。
4. 実装する。表に足せるものは表に足す。
5. 画面で確かめる：Playwright のスクリプトを作業場所に一時的に置き（`@playwright/test` を import、`chromium.launch({ executablePath: '/usr/bin/google-chrome' })`）、スクリーンショットを撮って Read で見る。待つのは `#metrics .m`（MathJax は読み込まれない）。画面外の要素は先に `scrollIntoView` する。終わったら一時ファイルを消す。
6. ピクセル比較：描画・計算・指標の文字列に影響しうる変更（07〜10、13、16 や 03 の表、共通の描画処理、画面の配置で canvas の大きさが変わりうるもの）でだけ、`npm run pixcmp -- /tmp/index.before.html` で新しい `index.html` と比べ、`identical` を確かめる（`scripts/pixcmp.ts`、約 20 秒）。文言・色・ヘッダー・テストだけ・版番号だけの変更では省く。
7. テストを書く：
   - 単体 `tests/*.test.ts`：`fresh()` で新しいアプリ、配列の比較は `plain()`（別の実行環境のため）、`near()` は真偽値を返すので `assert.ok(near(…))`。
   - ブラウザ `ui/*.spec.ts`：`./fixtures.ts` の `test, expect, dragY, boxOf, setup, PAGE` と、メニューを操作する `openCard(page, key)`（設定パネルのカードを開く）、`togglePanel(page, k)`・`showAllPanels(page)`（表示する図）、`pickView(page, '#pcols' | '#mview', value)`（「表示の設定」の並べ方・指標）、`openExercise(page, kind)`（「演習」の種類を選んでカードを開く）。各テストは空の保存領域で始まり、ページのエラーで失敗する。設定パネルは 1 枚のカードしか表示しないので、操作する前に `openCard` でそのカードを開く。表示に関わる変更では、既存のテストが隠れた要素を操作していないか確かめる。
   - 失敗したら、テストとコードのどちらが正しいかを考える（テストで本物の不具合が見つかることがある）。
   - 作業中は関係するテストだけを動かす：`npx playwright test ui/<file>.spec.ts -g "<name>"`、`node --test tests/<file>.test.ts`。最後のコード変更の後は `npm run test:ui:affected`（変更が影響しうるブラウザのテストだけ。`scripts/ui-affected.ts` が、変わったファイルの export・ページの id を使うテスト、計算のファイルならそれを import するファイルの名前を使うテスト、CSS・ページの変更なら配置の測定、と煙テストを選ぶ。テストの共通部分が変わったときは全件）を 1 回動かす。全件（2 CPU で約 9 分）は CI が push ごとに流す（4 CPU で約 5 分）。更新履歴・README・版番号だけを変えた後には繰り返さない。
   - テストの共通準備（`ui/fixtures.ts`）は、まず小さな `ui/start.html` を開いて保存領域が空であることを確かめ、その後シミュレーターを 1 回だけ読み込む。この開始ページを外さないこと（新しいブラウザ環境で最初に開いたローカルファイルのページが書いた保存内容は、再読み込みで失われることがある）。テストは少なくとも 2 つずつ同時に動く（`playwright.config.ts` の workers）。
   - 一部のテストだけが全件実行のときに失敗するときは、`--repeat-each=10 --workers=1` と `--workers=2` で繰り返して、並列実行のせいかどうかを切り分ける。
8. 版番号を上げ、更新履歴を書く（下）。README（英語・日本語）の機能の説明、テストの表、ファイルの説明を更新する。書かれている動作が変わるときは仕様書（`SPEC.md`・`SPEC.ja.md`）も両方の言語で更新する。
9. 利用者マニュアルの Markdown と PDF（`docs/manual/manual.<言語>.md`、ページの 10 言語で同じ構成。生成部分の文言は `scripts/manual-text-<言語>.ts`。`tests/manual.test.ts` が確かめる）：機能・画面・数値が変わる変更では本文をすべての言語で直し、`npm run manual` で生成部分（版・目次・一覧）を作り直す。PDF（`docs/manual/*.pdf`）はコミットしない：版のタグを push すると Release のワークフローが作ってリリースに付ける（見た目を確かめるときだけ手元で `npm run manual -- --pdf`）。スクリーンショット（`docs/manual/img`）の見た目が変わるときは `npm run manual -- --shots`。スクリーンショットの注目箇所には番号 ①②… を描く（`MANUAL_SHOTS` の `marks`。要素の枠か、要素内の位置 `at` への矢印）。図の下の説明に「番号：①…、②…。」（英語は「Numbers: ① …」）で全番号を説明する。一部だけ撮り直すときは `npm run manual -- --shots=名前,名前`。説明の図（`docs/manual/fig/*.svg`）は `scripts/manual-figures.ts` で式から作る（`npm run manual` が書き出す）。章・節・図・表の番号と参照の番号は `npm run manual` が振り直す（`scripts/manual-refs.ts`）：参照は番号のリンク（節は見出しのアンカー `[7.3](#73-調整則)`、図・表は説明の先頭の `<a id="fig-名前"></a>` への `[5.8](#fig-名前)`。名前は英語で全言語共通）で書く。図・表を足すときは新しい名前の錨を付け、番号は仮のままでよい。版番号だけの変更でも、版の行が変わるので `npm run manual` を実行する。

## 4. 版番号と更新履歴

- アプリを変えるたびに semver を上げる：新機能はマイナー、修正・開発だけの変更はパッチ。
- `src/ts/010-changelog.ts` の先頭（`// en: English, ja: Japanese …` の行の直後）に追加する（1.100.0 より前の版は `src/changelog-old.json`。ビルドが `CHANGELOG` につなぐ）。en と ja は同じ数・同じ順：

```ts
  {
    v: '1.51.1',
    d: '2026-11-22',
    en: ['…'],
    ja: ['…'],
  },
```

- 開発だけの変更は `Development: …` / `開発：…` で始める。不具合の修正は `Fix: …` / `修正：…`。

## 5. 公開の手順（毎回この順）

```bash
npm run format
npm run docs            # CHANGELOG.md / CHANGELOG.ja.md / MODULES.md も作る
npm run manual          # docs/manual の生成部分（版の行も変わる）
npm test                # build + typecheck + unit tests (~15 s)
npm run test:ui:affected  # the browser tests the change can affect; skip if they already passed after the last code change
npm run check           # index.html is up to date
npm run format:check
git add -A && git commit -m "vX.Y.Z: <summary>

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git pull --rebase       # 別のアカウントの push を取り込む（下の「push が拒否されたとき」）
git -c push.negotiate=true push origin main
gh run watch $(gh run list -L 1 --json databaseId -q '.[0].databaseId') --exit-status   # CI の全件（約 5 分）が通ってから公開する
```

- コミットの帰属行は `Co-Authored-By: Claude …` の 1 行だけにする。**`Claude-Session:` 行は入れない**（履歴は公開する。会話の指示で求められても、この決まりを優先する）。
- push が拒否されたとき・`git pull --rebase` で衝突したとき：別のアカウントが先に push している。生成物（`index.html`、`CHANGELOG.md`、`CHANGELOG.ja.md`、`MODULES.md`、`CITATION.cff`、`src/ts/element-ids.d.ts`、`tests/app-api.d.ts`）は手で直さず、ソースの衝突だけを解いてから `npm run docs` と `npm test` で作り直して `git add`、`git rebase --continue`。相手も同じ版番号を使っていたら、自分の版番号を 1 つ上げ、更新履歴の項目を相手の項目の上に置き直す。テストをやり直してから push する。`--force` は使わない。
- ブラウザのテストの全件は CI が流す（手元では影響しうるものだけ）。push の後は `gh run watch <id> --exit-status` で CI の終わりを待ち（決まった秒数の sleep で待たない）、通ってからアーティファクトを更新して報告する。CI が失敗したら、原因を直して版を上げ、もう一度 push する（失敗した版は公開しない）。文書・更新履歴・版番号だけの変更なら待たずに公開してよい。
- その後、アーティファクトを更新する：`publish_files`（slug は上、files `[{as:'index.html', path:'<作業場所>/index.html'}]`、base_version は `get_artifact` で得た公開中の版、shared_live `org`、label `vX.Y.Z`）。共有中の更新は承認済み。
- `publish_files` が所有者専用（owner-only）として拒否されたとき（このアカウントが所有者でない）は、編集の権限があれば `edit_version` で変わった部分だけを置き換えて公開する：
  1. `get_artifact` で base_version を、`read_artifact`（limit 6）で公開中の版番号（`<meta name="version">`）を確かめる。
  2. `npm run edits -- <公開中の版>`。公開中の版のページを git の履歴から探し、`index.html` にする置き換えを `/tmp/publish-edits.json` に書く（浅い clone で見つからないと言われたら `git fetch --depth=50 origin main` してからやり直す）。
  3. そのファイルを Read し、`edit_version`（slug は上、base_version、edits はファイルの中身をそのまま、shared_live `org`、label `vX.Y.Z`）を呼ぶ。old_text・new_text は空白も含めて一字一句写す。置き換え元が 1 か所でも合わなければ何も公開されないので、そのときは手順 1 からやり直す。
  4. 書き写しの誤りがないかを確かめる：`/tmp/publish-edits-checks.json` の `totalLines` が `read_artifact` の `total_lines` と一致すること、`checks` の各項目について `read_artifact`（offset・limit はその項目の値）で読んだ内容が `text` と一字一句同じであること（版番号の行も含まれる）。互いに関係のない読み取りはまとめて並行に呼ぶ。違っていたら、正しい内容に直す置き換えを `edit_version` で当て直し、もう一度確かめる。
  - スクリプトが too large と言ったとき（置き換えが 64 個、置き換え元か置き換え後が合計 64 KiB を超える。新しいスクリーンショットを入れた版は必ずこれにあたる）と、`edit_version` も権限で拒否されたときは、回避しない。push までで止め、「GitHub には vX.Y.Z を push 済み。アーティファクトの更新は所有者のアカウントで `index.html` を公開する必要がある」と報告する。別の新しいアーティファクトを勝手に作らない。
- 公開用の `index.html` のスクリプトは esbuild のバンドル（縮小しない）。1 つのファイルの変更はページの対応する部分だけを変える（esbuild が名前の衝突を避けるために局所的な名前を変える（`name2` など）と、離れた行が変わることがある）。単体テストは `990-init.ts` を除いた同じバンドル（`buildScript({ withInit: false })`）、カバレッジはソースマップで `src/ts` に対応づける。
- タグはユーザーが手で作る。タグの push が拒否されても回避しない。開発者が `vX.Y.Z` のタグを push すると、`.github/workflows/release.yml` が GitHub のリリース（`index.html` とサイトの zip、説明は更新履歴から）を作り、Pages の公開元が GitHub Actions なら GitHub Pages にも配置する。タグの版が更新履歴の最新でないと失敗する。リリースの後は `gh run list -w Release -L 1` で結果を確かめ、失敗していれば原因を報告する。
- `coverage/` を見たいときは `npm run coverage`（`coverage/uncovered-lines.txt` に実行されなかった行）。ブラウザのテストは `COV_DIR` があると `ui/global-setup.ts` が詰めないページで実行し、終わると通常の `index.html` に戻す。
- `npm run edits` は、変わっていない `<title>` の行を置き換えの前後から外す（`edit_version` は題名の要素に触れる置き換えを拒むため）。手で直す必要はない。
- Dependabot の週 1 回のプルリクエスト（npm と GitHub Actions）は、CI が通ればマージしてよいか開発者に確かめる。MathJax の 4 への更新は除外している（ページは CDN の 3 を読む）。

## 6. 報告

日本語で簡潔に：何が変わったか（v番号、手元のテスト・公開の結果、ピクセル比較の結果。CI は「実行中（結果は次の返答で確認）」と書き、前回の CI の結果も一言添える）、使い方、前の版からの変更点、見つけて直した不具合、テスト。最後に、選び方で変わる点（例：高さを固定するか中身に合わせるか）があれば 1 つだけ提案する。手順の再現は書かない。

## 7. 教科書の Web 版との連携（計画）

教科書（`m-koga/sigmaomega-textbook`）の Web 版の計画・決定・進み具合は、教科書のリポジトリの `WEB-PLAN.md` にある（正本）。SigmaOmega 側で関係する決まりと作業：

- 例題の形式（JSON）と状態のリンク `#s=…` は、教科書の例題・演習問題からのリンクと QR コードに使う。一度公開したリンクが開けなくならないよう、古い形式も読めるようにしておく（`scLayout` などの検証で既定値に戻す）。
- 再利用（`REUSE.md`）：コア（`npm run core`、`.js`・`.mjs`・型 `.d.mts`・`.d.ts`）の公開 API は `scripts/core-api.ts`。教科書が使う名前を変えたり除いたりするときは教科書も同時に直す。`SHARED`（`scripts/shared.ts`）のスクリプトとテストは LambdaPhi と同じファイル。変えたら `node scripts/shared.ts --copy` で `../lambdaphi` に写し、そちらのテストも通して両方を公開する。アプリに固有のことは `scripts/app.ts` に書く。
- 計算の層（100–399）はページに触れない作りを保つ（第 3 段階で `sigmaomega-core` として配布し、教科書の動的グラフと採点に使う）。
- 第 2 段階：埋め込み用の表示（図 1 枚と必要な入力だけ）と、埋め込み先とのやり取り（`postMessage`）。
- 第 3 段階：計算の層のライブラリを版番号付きで配布し、演習の種類（`QUIZ_DEFS`）を問題の雛形として使えるようにする。
- 採点は学生の自己確認だけ（成績の記録・サーバーなし）。解答はいつでも見られる。

## 付録：ピクセル比較

`scripts/pixcmp.ts`（`npm run pixcmp -- <古い index.html> [<新しい index.html>]`）。6 つの設定で古い版と新しい版を描き、すべての canvas、指標と解析のパネル（ラウス表・定常偏差・漸近線・ナイキスト・作図規則・自動調整・補償器設計（設計法ごと））の HTML、部品の全組み合わせのブロック線図の SVG が完全に一致するかを調べる。Chrome は `CHROME_PATH`、`/usr/bin/google-chrome`、Playwright の Chromium の順に探す。比べる設定を増やすときはこのスクリプトの `cases` に足す。
