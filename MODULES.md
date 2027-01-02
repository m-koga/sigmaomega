# Modules of SigmaOmega

> Made by `npm run docs` (`scripts/modules.ts`) from the files of `src/ts`: do not edit it. The rules (a file
> imports only from files with lower numbers; the files below 400 do not touch the page; at most 14 files
> imported and 16 names exported by a file; an element of the page read or written by
> one file, or by the one that shows it (below 700) and the one that handles its events (700–989); an item of
> the layout changed by one file; every hook run and added to) are
> checked by `tests/modules.test.ts`. The layers and the files are described in `README.md`.

## Layers

An arrow goes from a layer to a layer it imports from, with the number of imports.

```mermaid
flowchart TD
  basics["basics 010–099"]
  model["model 100–149"]
  computing["computing 150–399"]
  pagebasics["page basics 400–449"]
  showing["showing 450–699"]
  controls["controls 700–989"]
  startup["start-up 990–999"]
  model -->|6| basics
  computing -->|35| basics
  computing -->|44| model
  pagebasics -->|5| basics
  pagebasics -->|6| model
  pagebasics -->|3| computing
  showing -->|59| basics
  showing -->|33| model
  showing -->|45| pagebasics
  showing -->|59| computing
  controls -->|57| basics
  controls -->|54| model
  controls -->|71| pagebasics
  controls -->|54| showing
  controls -->|29| computing
  startup -->|1| basics
  startup -->|2| pagebasics
  startup -->|3| showing
  startup -->|5| controls
```

## basics (010–099)

| File | What it holds | Imports from | Used by |
|---|---|---|---|
| `010-changelog.ts` | Version number and change log |  | 430 760 800 |
| `015-languages.ts` | Languages: the languages of the page |  | 020 400 |
| `020-i18n.ts` | Internationalization: the dictionary and T() (the languages: 015) | 015 | 52 files |
| `030-math.ts` | Complex numbers and polynomials | 020 | 56 files |
| `035-numeric.ts` | Matrices and the roots of a function |  | 150 158 160 |
| `040-parser.ts` | Polynomial parser | 020 030 | 130 140 700 710 920 |
| `050-hooks.ts` | Hooks: the named moments where a file adds what it does, without the file that runs them knowing it |  | 38 files |
| `060-rational.ts` | Rational functions of s as [numerator, denominator]: products, sums, feedback, cancelling, comparing, as text | 030 | 320 330 920 |
| `070-svg-parts.ts` | Parts of the small SVG drawings: the drawing itself, arrowheads and branch points |  | 080 660 910 |
| `080-physical-figures.ts` | Figures of the physical models (SVG in the plant card) and the parts they are drawn with | 070 | 090 |
| `090-physical-models.ts` | Plants that are physical models: their parameters (SI units) and transfer functions | 030 080 | 100 110 315 330 915 |

## model (100–149)

| File | What it holds | Imports from | Used by |
|---|---|---|---|
| `100-parameters.ts` | Definitions: the numeric parameters (plant, controller, reference, inputs, disturbance, 2-DOF, saturation) | 090 | 16 files |
| `110-kinds.ts` | Definitions: the kinds of controller, reference and plant, and the design specifications | 030 090 100 | 34 files |
| `120-cards.ts` | Definitions: the plots and the cards of the settings panel |  | 412 420 450 790 820 |
| `125-panels.ts` | Definitions: the panels of the plot area and the areas of tabs under them |  | 410 415 420 785 790 980 |
| `130-state.ts` | State: the settings, what follows directly from them, and the last results | 040 100 110 | 69 files |
| `140-settings-changes.ts` | Changes of the settings: the plant, the controller and the reference, each set as a whole | 030 040 100 110 130 | 700 710 720 730 735 740 800 880 890 912 920 |
| `145-saved-formats.ts` | Formats of the saved data |  | 420 800 |

## computing (150–399)

| File | What it holds | Imports from | Used by |
|---|---|---|---|
| `150-frequency.ts` | Frequency response | 030 035 110 130 | 19 files |
| `155-bode-range.ts` | The frequency range of the Bode plot: automatic, or set by hand | 110 130 150 | 280 620 950 |
| `158-exact-loop.ts` | The closed loop as one linear system | 035 110 130 150 | 160 |
| `160-simulation.ts` | Simulation | 030 035 110 130 150 158 | 14 files |
| `170-loop.ts` | Loop transfer function, closed-loop poles and root locus | 030 110 130 150 | 20 files |
| `180-routh.ts` | Routh–Hurwitz stability test | 030 130 170 | 320 330 570 |
| `190-bode-asymptote.ts` | Asymptotic (straight-line) approximation of the Bode gain plot | 030 130 170 | 470 580 |
| `200-nyquist-criterion.ts` | Nyquist stability criterion | 030 130 170 | 230 320 330 |
| `210-root-locus-rules.ts` | Construction rules of the root locus | 030 130 170 | 230 315 320 330 500 510 670 |
| `220-steady-state-error.ts` | System type and steady-state error | 030 110 130 170 | 320 330 340 590 880 |
| `230-loop-analysis.ts` | Analyses of the current loop: the root locus, its stable gains, its rules and the Nyquist count, computed once per change | 130 170 200 210 | 440 480 500 510 570 580 620 650 730 |
| `240-tuning.ts` | Tuning rules: plant models from the step and the ultimate gain, and the PID gains | 020 030 110 130 150 160 | 340 600 730 |
| `250-compensator.ts` | Lead and lag compensator design: from the frequency response, and a lead from the root locus (the classical steps) | 030 050 110 130 150 170 | 340 600 730 |
| `260-exercises.ts` | Estimation exercises: hidden plants, their responses and the checking of the estimates | 050 160 | 720 |
| `270-specs.ts` | Design specifications | 110 130 160 | 280 340 457 458 470 480 500 510 600 610 880 |
| `280-sweep.ts` | Parameter sweep: its settings and its runs | 020 030 100 110 130 150 155 160 170 270 | 14 files |
| `290-plant-roots.ts` | The plant written from its poles and zeros: moving one of them (dragged on the pole-zero map) | 030 110 130 | 940 |
| `300-second-order.ts` | Second-order approximation of the closed loop by its dominant poles: the textbook formulas of the step response | 030 130 160 170 | 330 360 457 630 870 |
| `310-modes.ts` | Modes of the response to the reference: partial fractions of Y(s) = G_yr(s) R(s) and the term of each pole | 030 110 130 170 | 457 640 |
| `315-quiz-problems.ts` | Self-check exercises: the problem and its answers, and the kinds on physical models and frequency response | 030 090 130 210 | 320 330 870 912 915 920 |
| `320-quiz.ts` | Self-check exercises: the problems of each kind, their answers and the checking | 030 050 060 130 150 160 180 200 210 220 315 | 330 680 820 870 915 920 |
| `330-quiz-steps.ts` | Self-check exercises: the steps of the solution of each problem, with its numbers | 030 060 090 130 150 180 200 210 220 300 315 320 | 920 |
| `340-design-task.ts` | Design tasks: a plant and specifications that a reference design is known to meet, and the grading | 030 050 110 130 150 160 170 220 240 250 270 | 880 |
| `350-sine-response.ts` | Sine input: the steady-state sine of the output against P(jω) (plant alone) or Gyr(jω) (feedback system) | 030 110 130 150 | 460 890 |
| `360-freq-time.ts` | Frequency response and transient response: the relations of the standard second-order loop | 300 | 900 |
| `370-structures.ts` | Feedforward and cascade control: the response with the added structure beside feedback alone | 050 110 130 160 | 455 910 |
| `380-param-locus.ts` | Parameter root locus: the closed-loop poles as one parameter of the plant or the controller varies | 030 100 130 170 280 | 440 510 |
| `390-min-phase.ts` | Gain and phase: the minimum-phase system with the same gain, and Bode's gain-phase relation | 030 110 130 150 170 | 930 |

## page basics (400–449, the page)

| File | What it holds | Imports from | Used by |
|---|---|---|---|
| `400-dom.ts` | Page elements, numbers in inputs, files and messages | 015 020 | 59 files |
| `410-view.ts` | View basics: colours, the panels of the plot area and the options of the plots (their zoomed views: 412) | 125 400 | 29 files |
| `412-plot-views.ts` | The zoomed views of the plots: the axis ranges set by the user | 120 | 450 740 750 800 950 |
| `415-arrangements.ts` | Arrangements of the panels in rows and in columns: valid ones from stored data, and from a preset | 125 410 | 420 780 |
| `420-layout.ts` | Layout: the shown panels, the separate windows, the areas under the plots, the stored layout (the arrangements: 415) | 120 125 145 410 415 | 23 files |
| `430-changelog-dialog.ts` | The change log in its dialog (the version button in the header) | 010 020 400 | 850 990 |
| `440-locus-param.ts` | The parameter of the root locus on the pole-zero map: the loop gain k or a parameter of the plant or the controller | 020 230 280 380 400 | 500 510 520 940 |

## showing (450–699, the page)

| File | What it holds | Imports from | Used by |
|---|---|---|---|
| `450-plot.ts` | Plots: frame, axes, grid, curves, legend, metric cards, and saving as PNG | 020 120 400 410 412 420 | 16 files |
| `455-structure-table.ts` | Feedforward and cascade control: the two responses and the table of their metrics | 020 130 160 370 400 450 | 460 |
| `457-time-curves.ts` | Time response: the curves and marks drawn with the output (approximation, modes, specifications) | 020 030 110 130 270 280 300 310 410 | 460 |
| `458-time-metrics.ts` | Time response: its metrics (of the loop and of the plant alone) | 020 110 130 150 160 170 270 450 | 460 |
| `460-time-plot.ts` | Time response plot (its curves and marks: 457; its metrics: 458) | 020 050 110 130 160 280 350 400 410 450 455 457 458 | 470 760 890 960 |
| `470-bode-plot.ts` | Bode plot, its margins and the straight-line approximation | 020 030 050 130 190 270 280 400 410 450 460 | 800 850 950 990 |
| `480-nyquist-plot.ts` | Nyquist plot | 050 130 230 270 280 400 410 450 | 650 860 |
| `490-nichols-chart.ts` | Nichols chart | 020 050 130 150 280 400 410 450 |  |
| `500-pole-zero-map.ts` | Pole-zero map: drawing | 020 030 050 130 210 230 270 280 400 410 440 450 | 520 670 940 |
| `510-pole-zero-info.ts` | Pole-zero map: the text under it (poles, stability, the rules of the root locus) | 020 030 050 130 210 230 270 280 380 400 440 | 940 |
| `520-pole-zero-view.ts` | Pole-zero map: view, zoom and tooltips | 020 030 130 280 400 440 500 | 940 |
| `530-block-diagram.ts` | Block diagram | 020 030 110 130 150 400 410 | 540 910 960 980 |
| `540-settings-sync.ts` | Settings panel: showing the state in its inputs | 020 030 100 110 130 400 530 | 620 |
| `545-formula-size.ts` | Formulas: their size, chosen with the panel's handle and fitted to the width of the panel | 400 420 | 550 790 980 |
| `550-formulas.ts` | Formulas: P(s), C(s) and the transfer functions of the loop with the numbers substituted (their size: 545) | 020 030 110 130 150 170 400 410 545 | 620 700 760 780 850 990 |
| `560-poles-table.ts` | Poles and zeros of P(s), C(s) and of the transfer functions of the loop: a table of the ones chosen | 020 030 050 130 170 400 410 | 780 |
| `570-routh-panel.ts` | Routh–Hurwitz stability test panel | 020 030 050 130 180 230 400 |  |
| `580-plot-notes.ts` | Notes under the plots: break frequencies of the Bode gain asymptotes, the Nyquist stability criterion | 020 030 050 170 190 230 400 |  |
| `590-steady-state-panel.ts` | System type and steady-state error panel | 020 030 050 110 130 160 220 400 |  |
| `600-design-cards.ts` | Design cards: specifications, tuning rule, lead and lag compensator design | 020 030 050 110 130 240 250 270 400 420 | 730 790 |
| `610-sweep-panel.ts` | Parameter sweep: its inputs and the table of results | 020 030 050 100 110 130 270 280 400 |  |
| `620-update.ts` | Updating and redrawing | 050 130 150 155 160 170 230 280 400 410 420 540 550 | 22 files |
| `630-second-order-panel.ts` | Time response: the second-order approximation by the dominant poles (formulas beside the simulation) | 020 030 050 130 300 400 |  |
| `640-modes-panel.ts` | Time response: its modes (the term of each pole, from the partial fractions) as formulas and curves | 020 030 050 130 160 310 400 |  |
| `650-nyquist-map.ts` | Nyquist plot: the mapping of the Nyquist contour (the s-plane and the point followed on it) | 020 030 050 230 400 410 480 | 860 |
| `660-block-svg.ts` | Small block diagrams as SVG: blocks, summing points, arrows, and the block diagram exercises | 020 070 | 910 915 |
| `670-locus-rules-draw.ts` | Pole-zero map: the construction rules of the root locus drawn on it | 030 050 210 410 450 500 |  |
| `680-quiz-kinds-ui.ts` | Self-check exercises: the kinds in the card (its title and its hidden menu), made from QUIZ_DEFS | 320 400 |  |

## controls (700–989, the page)

| File | What it holds | Imports from | Used by |
|---|---|---|---|
| `700-controls.ts` | Settings panel: building it and its events | 020 030 040 050 100 110 130 140 400 420 550 620 | 710 740 940 |
| `710-controller-input.ts` | Controller transfer function input | 020 040 050 100 110 130 140 400 620 700 | 730 |
| `720-exercise.ts` | Estimation exercise card | 020 030 130 140 260 400 410 420 450 620 | 740 790 970 |
| `730-design-controls.ts` | Design controls: specifications, tuning rule, compensator design, loop gain, the plant and controller menus (the sweep and comparison: 735) | 020 050 100 110 130 140 230 240 250 400 600 620 710 | 740 940 990 |
| `735-compare-controls.ts` | Comparing responses: the parameter sweep and the held responses | 020 030 050 100 110 130 140 280 400 450 620 | 990 |
| `740-settings-panel.ts` | Settings panel: building its static parts (sliders and cards) | 050 100 130 140 400 412 620 700 720 730 |  |
| `750-zoom.ts` | Zoom and pan of the plots: wheel, drag, double-click and the buttons under each plot | 400 412 450 620 | 830 |
| `760-export.ts` | Export of results (CSV, PNG) | 010 020 030 100 110 130 150 170 400 410 460 550 |  |
| `770-rows.ts` | Arrangement of the plot panels in rows (Layout: "Rows") | 400 410 420 620 | 780 |
| `780-tiles.ts` | Arrangement and height of the plot panels | 130 400 410 415 420 550 560 620 770 | 790 970 |
| `785-info-tabs.ts` | The areas under the plots: their tab bars, the section shown, minimized or not | 125 400 420 620 | 790 890 980 |
| `790-layout.ts` | Layout of the page: the handles of the areas, the settings panel and the plot panels (the tabs of the areas: 785) | 020 050 120 125 400 410 420 545 600 620 720 780 785 | 800 820 830 850 970 980 |
| `800-scenarios.ts` | Scenarios: what is saved, the examples, applying one, text, links and storage in the browser | 010 050 100 130 140 145 280 400 410 412 420 470 620 790 | 810 |
| `810-scenario-card.ts` | Scenarios card: the list, saving and loading, files and links | 020 130 400 620 800 | 850 855 990 |
| `820-menubar.ts` | Menu bar | 120 320 400 420 790 | 970 |
| `830-diagram-zoom.ts` | Zoom, pan and PNG of the block diagram | 400 410 750 790 |  |
| `840-help.ts` | User manual (Help) | 020 400 420 | 970 |
| `850-language.ts` | Switching the language | 020 050 400 430 470 550 620 790 810 | 855 990 |
| `855-link-tab.ts` | A running page opened by links (the textbook's “open in SigmaOmega”) | 020 810 850 | 990 |
| `860-nyquist-map-controls.ts` | Nyquist plot: its options, and following the Nyquist contour (the tab "Contour mapping") | 020 130 400 420 480 650 |  |
| `870-quiz-plots.ts` | Self-check exercises card: the plots of the exercise (Bode, Nyquist, poles and zeros, step responses) | 020 030 130 170 300 315 320 400 410 420 450 | 920 |
| `880-design-task-card.ts` | Design tasks card: the task, setting it up, grading the student's controller, an example design | 020 030 050 100 110 130 140 150 220 270 340 400 420 620 |  |
| `890-sine-input.ts` | Sine input tab under the Bode plot: the steady-state sine of the output against P(jω) or Gyr(jω) | 020 030 050 110 130 140 350 400 410 450 460 620 785 | 912 |
| `900-freq-time-tab.ts` | Tab "Frequency and time response" under the Bode plot: what the margins say about the step response | 020 030 050 130 360 400 410 420 450 |  |
| `910-structures-card.ts` | Feedforward and cascade card: the structure and its parameters, applied in the time response | 020 030 050 070 130 370 400 420 530 620 660 |  |
| `912-quiz-plant.ts` | Self-check exercises: the loop of an exercise as the plant of the simulator | 140 315 410 620 890 | 920 |
| `915-quiz-views.ts` | Self-check exercises: how the card shows each kind (its texts, task, figure and inputs) | 020 030 090 100 315 320 660 | 920 |
| `920-quiz-card.ts` | Self-check exercises card: the task, the inputs, checking, the steps and the answer (how it shows each kind: 915; its loop as the plant: 912; its plots: 870) | 020 030 040 050 060 130 140 315 320 330 400 870 912 915 |  |
| `930-gain-phase-tab.ts` | Tab "Gain and phase" under the Bode plot: the minimum-phase system with the same gain | 020 030 050 130 390 400 410 420 450 |  |
| `940-pole-zero-controls.ts` | Pole-zero map: zoom and pan, the tooltip, a click on the root locus, dragging the plant's poles and zeros | 130 290 400 440 450 500 510 520 700 730 |  |
| `950-bode-controls.ts` | Bode plot: its curve buttons (redraw, the description of the hovered one) and the frequency range set by hand | 130 155 400 412 420 470 620 |  |
| `960-time-controls.ts` | Time response: its options (approximations, the plant's response) and the system chosen in the block diagram panel | 130 400 420 460 530 |  |
| `970-panel-windows.ts` | Panels, settings cards and the user manual in separate windows | 020 050 400 410 420 620 720 780 790 820 840 |  |
| `980-sizes.ts` | Sizes of the plots, panels and areas: their handles | 020 125 400 410 420 530 545 620 785 790 |  |

## start-up (990–999, the page)

| File | What it holds | Imports from | Used by |
|---|---|---|---|
| `990-init.ts` | Start-up | 050 400 430 470 550 620 730 735 810 850 855 |  |

## Hooks

A file adds what it does at a moment that another file runs (`050-hooks.ts`): the files that run each hook
(`emit`) and those that add to it (`on`, in the order of the files).

| Hook | Run by | Added to by |
|---|---|---|
| `settingsLoaded` | 800 | 250 260 320 340 370 |
| `settingsReplaced` | 620 800 850 990 | 610 700 710 730 735 740 970 |
| `settingsChanged` | 620 | 700 710 740 |
| `viewsReset` | 800 | 500 |
| `computed` | 620 | 560 570 590 600 610 630 640 880 890 910 920 |
| `sweepComputed` | 620 | 610 |
| `redraw` | 620 | 790 |
| `cardShown` | 790 970 | 880 910 920 |
| `pzUnder` | 500 | 670 |
| `pzOver` | 500 | 670 |

## The items of the layout and the file that changes each

The layout (`420-layout.ts`: what is shown where, and the sizes) is made and read there; each of its items is
changed by one file, and the others call its functions.

| Item | File |
|---|---|
| `h` | `980-sizes.ts` |
| `hidden` | `790-layout.ts` |
| `imin` | `785-info-tabs.ts` |
| `itabs` | `785-info-tabs.ts` |
| `loopFs` | `980-sizes.ts` |
| `ms` | `980-sizes.ts` |
| `msb` | `980-sizes.ts` |
| `mtab` | `790-layout.ts` |
| `mview` | `790-layout.ts` |
| `panels` | `790-layout.ts` |
| `pcols` | `780-tiles.ts` |
| `rows` | `780-tiles.ts` |
| `scard` | `790-layout.ts` |
| `side` | `780-tiles.ts` |
| `sideCollapsed` | `790-layout.ts` |
| `sideW` | `790-layout.ts` |
| `stab` | `790-layout.ts` |
| `subs` | `700-controls.ts` |
| `texFs` | `980-sizes.ts` |
| `tiles` | `780-tiles.ts` |
| `ts` | `980-sizes.ts` |
| `wins` | `970-panel-windows.ts` |
| `zs` | `980-sizes.ts` |

## Elements of the page shown by one file and handled by another

Each is shown by the first file (below 700) and handled by the second (the controls); every other element with an id is read and written by one file only (the ids built in the script are not listed).

| Element | Files |
|---|---|
| `#bodeDesc` | `470-bode-plot.ts`, `950-bode-controls.ts` |
| `#bodeOpts` | `470-bode-plot.ts`, `950-bode-controls.ts` |
| `#compApply` | `600-design-cards.ts`, `730-design-controls.ts` |
| `#ctrl-params` | `540-settings-sync.ts`, `740-settings-panel.ts` |
| `#diagBox` | `530-block-diagram.ts`, `830-diagram-zoom.ts` |
| `#dist-params` | `540-settings-sync.ts`, `740-settings-panel.ts` |
| `#input-params` | `540-settings-sync.ts`, `740-settings-panel.ts` |
| `#margins` | `470-bode-plot.ts`, `790-layout.ts` |
| `#mode` | `540-settings-sync.ts`, `730-design-controls.ts` |
| `#nyqMapPos` | `650-nyquist-map.ts`, `860-nyquist-map-controls.ts` |
| `#pcols` | `410-view.ts`, `790-layout.ts` |
| `#plant` | `540-settings-sync.ts`, `730-design-controls.ts` |
| `#pzParam` | `440-locus-param.ts`, `940-pole-zero-controls.ts` |
| `#pzTip` | `520-pole-zero-view.ts`, `940-pole-zero-controls.ts` |
| `#qzKind` | `680-quiz-kinds-ui.ts`, `920-quiz-card.ts` |
| `#qzTitle` | `680-quiz-kinds-ui.ts`, `920-quiz-card.ts` |
| `#sat-params` | `540-settings-sync.ts`, `740-settings-panel.ts` |
| `#sc-text` | `400-dom.ts`, `810-scenario-card.ts` |
| `#sw-def` | `610-sweep-panel.ts`, `735-compare-controls.ts` |
| `#sw-on` | `610-sweep-panel.ts`, `735-compare-controls.ts` |
| `#sw-p` | `610-sweep-panel.ts`, `735-compare-controls.ts` |
| `#sw-table` | `610-sweep-panel.ts`, `735-compare-controls.ts` |
| `#sw-v` | `610-sweep-panel.ts`, `735-compare-controls.ts` |
| `#tdof-params` | `540-settings-sync.ts`, `740-settings-panel.ts` |
| `#tuneApply` | `600-design-cards.ts`, `730-design-controls.ts` |
| `#tuneLam` | `600-design-cards.ts`, `730-design-controls.ts` |
| `#wrAuto` | `470-bode-plot.ts`, `950-bode-controls.ts` |
| `#wrHi` | `470-bode-plot.ts`, `950-bode-controls.ts` |
| `#wrLo` | `470-bode-plot.ts`, `950-bode-controls.ts` |
