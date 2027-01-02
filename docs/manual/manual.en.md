# SigmaOmega User Manual

Classical Control Simulator

<!-- BEGIN:version -->
**Version 1.148.0** (2027-01-02)
<!-- END:version -->

Masanobu Koga, Kyushu Institute of Technology

<!-- BEGIN:langs -->
[日本語](manual.ja.md) | English | [中文（简体）](manual.zh.md) | [한국어](manual.ko.md) | [ไทย](manual.th.md) | [Français](manual.fr.md) | [Deutsch](manual.de.md) | [Español](manual.es.md) | [Português](manual.pt.md) | [Русский](manual.ru.md) · PDF: [SigmaOmega-manual.en.pdf](https://github.com/m-koga/sigmaomega/releases/latest/download/SigmaOmega-manual.en.pdf)
<!-- END:langs -->

> This manual extends the user manual that the menu **Help** of the simulator opens: it adds step-by-step procedures, how to read the plots, the essentials of control engineering, how to use the simulator in class, and reference tables. The names of the screen are those of the English display. The PDF is made from this Markdown with `npm run manual`.

## Contents

<!-- BEGIN:toc -->
- [1. Introduction](#1-introduction)
  - [1.1 What SigmaOmega is](#11-what-sigmaomega-is)
  - [1.2 How to read this manual](#12-how-to-read-this-manual)
  - [1.3 Requirements and opening the simulator](#13-requirements-and-opening-the-simulator)
  - [1.4 How names are written](#14-how-names-are-written)
- [2. Quick start](#2-quick-start)
- [3. The screen](#3-the-screen)
  - [3.1 Overview](#31-overview)
  - [3.2 The menu bar](#32-the-menu-bar)
  - [3.3 The settings panel](#33-the-settings-panel)
  - [3.4 Plot panels and tabs](#34-plot-panels-and-tabs)
- [4. Setting up the system](#4-setting-up-the-system)
  - [4.1 Plant P(s)](#41-plant-ps)
  - [4.2 Writing a transfer function](#42-writing-a-transfer-function)
  - [4.3 Controller C(s)](#43-controller-cs)
  - [4.4 Reference, disturbance and noise](#44-reference-disturbance-and-noise)
  - [4.5 Saturation and simulation time](#45-saturation-and-simulation-time)
  - [4.6 Dragging poles and zeros](#46-dragging-poles-and-zeros)
- [5. Reading the plots](#5-reading-the-plots)
  - [5.1 Block diagram](#51-block-diagram)
  - [5.2 Time response](#52-time-response)
  - [5.3 Transfer functions and loop transfer functions](#53-transfer-functions-and-loop-transfer-functions)
  - [5.4 Poles and zeros](#54-poles-and-zeros)
  - [5.5 Routh–Hurwitz test](#55-routhhurwitz-test)
  - [5.6 Steady-state error](#56-steady-state-error)
  - [5.7 Bode plot](#57-bode-plot)
  - [5.8 Nyquist plot](#58-nyquist-plot)
  - [5.9 Nichols chart](#59-nichols-chart)
  - [5.10 Pole-zero map and root locus](#510-pole-zero-map-and-root-locus)
- [6. Working with the plots](#6-working-with-the-plots)
  - [6.1 Zooming and moving](#61-zooming-and-moving)
  - [6.2 Arrangement and size](#62-arrangement-and-size)
  - [6.3 Saving data and pictures](#63-saving-data-and-pictures)
- [7. Design aids](#7-design-aids)
  - [7.1 Design specifications](#71-design-specifications)
  - [7.2 Auto-tuning rules](#72-auto-tuning-rules)
  - [7.3 Lead and lag compensator design](#73-lead-and-lag-compensator-design)
  - [7.4 Feedforward and cascade control](#74-feedforward-and-cascade-control)
  - [7.5 Parameter sweep](#75-parameter-sweep)
  - [7.6 Comparing responses](#76-comparing-responses)
- [8. Exercises and design tasks](#8-exercises-and-design-tasks)
  - [8.1 Estimation exercise](#81-estimation-exercise)
  - [8.2 Self-check exercises](#82-self-check-exercises)
  - [8.3 Design tasks](#83-design-tasks)
- [9. Saving and sharing](#9-saving-and-sharing)
  - [9.1 Saving a scenario](#91-saving-a-scenario)
  - [9.2 Handing out in class](#92-handing-out-in-class)
- [10. Trying the exercises](#10-trying-the-exercises)
  - [10.1 Exercise 1: PID control of a third-order plant](#101-exercise-1-pid-control-of-a-third-order-plant)
  - [10.2 Exercise 2: PI control of a plant with dead time](#102-exercise-2-pi-control-of-a-plant-with-dead-time)
  - [10.3 Exercise 3: set-point weighting (2-DOF PID)](#103-exercise-3-set-point-weighting-2-dof-pid)
  - [10.4 Exercise 4: stabilizing an unstable plant](#104-exercise-4-stabilizing-an-unstable-plant)
  - [10.5 Exercise 5: a non-minimum-phase plant and the limit of speed](#105-exercise-5-a-non-minimum-phase-plant-and-the-limit-of-speed)
  - [10.6 Exercise 6: angle control of a DC motor](#106-exercise-6-angle-control-of-a-dc-motor)
  - [10.7 Exercise 7: stabilizing a magnetic levitation](#107-exercise-7-stabilizing-a-magnetic-levitation)
  - [10.8 Exercise 8: stabilizing an inverted pendulum](#108-exercise-8-stabilizing-an-inverted-pendulum)
  - [10.9 Exercise 9: level control of two water tanks](#109-exercise-9-level-control-of-two-water-tanks)
- [11. Control engineering essentials and the simulator](#11-control-engineering-essentials-and-the-simulator)
  - [11.1 Transfer functions, poles and stability](#111-transfer-functions-poles-and-stability)
  - [11.2 Transient metrics and second-order systems](#112-transient-metrics-and-second-order-systems)
  - [11.3 Steady-state error](#113-steady-state-error)
  - [11.4 Frequency response and the Bode plot](#114-frequency-response-and-the-bode-plot)
  - [11.5 Stability margins and sensitivity](#115-stability-margins-and-sensitivity)
  - [11.6 The Nyquist stability criterion](#116-the-nyquist-stability-criterion)
  - [11.7 The root locus](#117-the-root-locus)
  - [11.8 Minimum-phase systems and Bode's gain-phase relation](#118-minimum-phase-systems-and-bodes-gain-phase-relation)
  - [11.9 Examples solved by hand and checked in the simulator](#119-examples-solved-by-hand-and-checked-in-the-simulator)
- [12. Using the simulator in class](#12-using-the-simulator-in-class)
  - [12.1 In lectures](#121-in-lectures)
  - [12.2 Giving exercises and tasks](#122-giving-exercises-and-tasks)
  - [12.3 A course plan](#123-a-course-plan)
- [13. Language, phones, keyboard and data](#13-language-phones-keyboard-and-data)
- [14. Numerical accuracy](#14-numerical-accuracy)
- [15. Speed](#15-speed)
- [16. Troubleshooting](#16-troubleshooting)
- [17. Feature reference](#17-feature-reference)
  - [17.1 The screen and the header](#171-the-screen-and-the-header)
  - [17.2 Menu "File"](#172-menu-file)
  - [17.3 Menu "Plots to show"](#173-menu-plots-to-show)
  - [17.4 Menu "System setup"](#174-menu-system-setup)
  - [17.5 Menu "Analysis & design"](#175-menu-analysis--design)
  - [17.6 Menu "Exercises"](#176-menu-exercises)
  - [17.7 Menu "View settings"](#177-menu-view-settings)
  - [17.8 Working in the plot panels](#178-working-in-the-plot-panels)
  - [17.9 Finding a feature from what you want to do](#179-finding-a-feature-from-what-you-want-to-do)
- [Appendix A. Plants](#appendix-a-plants)
- [Appendix B. Reference signals](#appendix-b-reference-signals)
- [Appendix C. Design specifications](#appendix-c-design-specifications)
- [Appendix D. Glossary](#appendix-d-glossary)
- [Appendix E. Comparison with other tools](#appendix-e-comparison-with-other-tools)
- [Appendix F. References](#appendix-f-references)
<!-- END:toc -->

## 1. Introduction

### 1.1 What SigmaOmega is

**SigmaOmega** (Classical Control Simulator) lets you analyze and design feedback control systems in the browser. Choose a plant and a controller and change their values: the time response, Bode plot, Nyquist plot, Nichols chart and pole-zero map are redrawn at once. All computation runs in the browser; the simulator sends no settings or results anywhere (what the page loads from the internet is in chapter [13](#13-language-phones-keyboard-and-data)).

The name comes from the complex variable of the Laplace transform, $s=\sigma+j\omega$. The real part σ of a pole sets how fast the response decays (or grows), and the frequency response is taken on the imaginary axis, $s=j\omega$. The simulator shows the whole *s*-plane and both of these views together.

It simulates one loop: the reference *r* enters the controller *C*(*s*), whose output (the control input) *u* drives the plant *P*(*s*) to give the output *y*. A disturbance *d* can be added at the plant input and noise *n* to the measured output.

$$
L(s)=C(s)P(s),\qquad S(s)=\frac{1}{1+L(s)},\qquad T(s)=\frac{L(s)}{1+L(s)}
$$

*L* is the open-loop (loop) transfer function, *S* the sensitivity function and *T* the complementary sensitivity function. The transfer function from the reference to the output is *G*<sub>yr</sub> = *T* (with set-point weights, $C_r P/(1+L)$), and from the disturbance to the output *G*<sub>yd</sub> = *P*/(1+*L*).

![The feedback control system](fig/loop.en.svg)

<a id="fig-loop"></a>**Figure 1.1** The feedback control system of the simulator. The controller computes the control input *u* from the error *e* = *r* − *y* (measured); a disturbance *d* is added at the plant input and noise *n* to the measurement.

Control engineering itself is taught in textbooks such as [1]–[4] (the references are in Appendix [F](#appendix-f-references)). How SigmaOmega differs from other tools such as MATLAB and Python, and when to use which, is in Appendix [E](#appendix-e-comparison-with-other-tools).

### 1.2 How to read this manual

| If you want to | Read |
|---|---|
| Try it first | Chapter [2](#2-quick-start), Quick start |
| Know where things are on the screen | Chapters [3](#3-the-screen) and [6](#6-working-with-the-plots) |
| Set the plant, controller and reference | Chapter [4](#4-setting-up-the-system), Appendices [A](#appendix-a-plants) and [B](#appendix-b-reference-signals) |
| Understand the plots and tables | Chapters [5](#5-reading-the-plots) and [11](#11-control-engineering-essentials-and-the-simulator) |
| Design a controller | Chapters [7](#7-design-aids) and [10](#10-trying-the-exercises) |
| Work on exercises and tasks (students) | Chapters [8](#8-exercises-and-design-tasks) and [10](#10-trying-the-exercises) |
| Use it in class (teachers) | Chapters [9](#9-saving-and-sharing) and [12](#12-using-the-simulator-in-class) |
| Know how accurate and fast it is | Chapters [14](#14-numerical-accuracy) and [15](#15-speed) |
| Fix something that does not work | Chapter [16](#16-troubleshooting) |
| See every feature in one list, or find a feature from what you want to do | Chapter [17](#17-feature-reference) |

Terms: a **panel** is the frame of one plot or table, a **card** is a group of inputs in the settings panel, a **tab** switches what the area under a panel shows, and a **scenario** is all the settings saved under a name.

### 1.3 Requirements and opening the simulator

- **Browser**: a recent Chrome, Edge, Firefox or Safari (computer, tablet or smartphone). Nothing to install.
- **Online**: open <https://m-koga.github.io/sigmaomega/>. On phones and computers it can be installed as an app (add to the home screen, or "Install" in the browser's menu). In class, you may also open it from a link your teacher shares.
- **Download**: save `index.html` from a [GitHub release](https://github.com/m-koga/sigmaomega/releases) and open it in the browser. The whole simulator is in this one file. To show formulas it loads MathJax from the internet the first time (the computation and plots work without it).

### 1.4 How names are written

This manual writes menu items as **Menu › Item**: **System setup › Plant P(s)** means open the menu **System setup** in the menu bar and choose **Plant P(s)**. Keys are shown as <span class="kbd">Enter</span>.

## 2. Quick start

Figure [2.1](#fig-overview) shows the screen as it opens: the settings panel on the left and the plot panels on the right.

![The screen as it opens](img/overview.en.webp)

<a id="fig-overview"></a>**Figure 2.1** The screen as it opens: the plant card in the settings panel on the left; the block diagram, time response and transfer functions on the right. Numbers: ① menu bar, ② settings panel (the chosen card), ③ block diagram, ④ time response, ⑤ transfer functions, ⑥ version (opens the change log), ⑦ language.

Start from the screen as it opens, with the panels **Block diagram**, **Time response** and **Transfer functions P(s), C(s)** (chapter [3](#3-the-screen)). If other plots are shown or these are hidden, press **View settings › Reset the layout** (the settings are kept); to start from the first settings too, press **File › Compare & reset › Reset to defaults**.

Follow these steps to see what PID control does.

1. In **System setup › Plant P(s)**, choose **Third-order lag (equal time constants)**: *P*(*s*) = *K*/(*Ts*+1)<sup>3</sup>.
2. In **System setup › Controller C(s)**, choose **PID control**.
3. Move the slider of *K*<sub>P</sub>. The step response and the metrics under the plot (rise time, overshoot, settling time, steady-state error) follow as you drag.
4. Set *K*<sub>I</sub> to 0: a steady-state error remains; any *K*<sub>I</sub> > 0 removes it (section [11.3](#113-steady-state-error)).
5. Choose **Plots to show › Bode plot**. The tab **Stability margins** under it shows the gain and phase margins. Raise *K*<sub>P</sub>: the phase margin falls and the overshoot grows.
6. Choose **Plots to show › Pole-zero map**. The closed-loop poles (●) and the root locus (purple) are drawn. Clicking a point of the locus applies its gain to the controller.
7. In **Analysis & design › Design specifications**, enter limits for the overshoot and settling time and choose **Show the specifications on the plots**. The metrics get ✓ or ✗.
8. Press **File › Compare & reset › Hold current response** before changing a value: the earlier response stays as a gray line to compare with.
9. In **Analysis & design › Auto-tuning (tuning rules)**, choose a rule and press **Apply to the controller** to see the response with the gains of the rule.
10. Save a setting you like as a scenario with **File › Save and load** (chapter [9](#9-saving-and-sharing)).

Worked examples are in chapter [10](#10-trying-the-exercises), **Trying the exercises**.

## 3. The screen

### 3.1 Overview

From top to bottom: the **header** (title, language, version number), the **menu bar**, and below it the **settings panel** (left) beside the **plot panels** (right). The version number at the top right opens the change log.

### 3.2 The menu bar

Table [3.1](#tab-menus-menu-bar) lists the menus of the menu bar.

| Menu | What it does |
|---|---|
| File | Cards **Save and load** and **Compare & reset** |
| Plots to show | Shows or hides the panels (several at once; **All** shows every panel of the list) |
| System setup | Cards for the plant, the controller, the reference, the disturbance, the measurement noise and the actuator saturation |
| Analysis & design | Cards **Design specifications**, **Auto-tuning (tuning rules)**, **Lead and lag compensator design**, **Feedforward and cascade control**, **Parameter sweep**; below them, the panels **Routh–Hurwitz test** and **Steady-state error** are shown or hidden |
| Exercises | Every kind of the **Estimation exercise** (two kinds), the **Self-check exercises** (13 kinds) and the **Design tasks** (seven kinds), grouped by six topics in the order of learning (1. Transfer functions and block diagrams to 6. Controller design); choosing one shows its card |
| View settings | **Plot arrangement**: how the panels are arranged (chapter [6](#6-working-with-the-plots)); **Metrics display**: metrics as cards or as a table |
| Help | The user manual in the app (the field at the top left searches it: every place is marked and listed, Enter goes to the next) |

<a id="tab-menus-menu-bar"></a>**Table 3.1** The menus of the menu bar

### 3.3 The settings panel

- The settings panel shows one card at a time, the one chosen from a menu; that menu is underlined in red.
- Drag the right edge of the panel to change its width (up to the window less room for the plots), widen it to half the window with **⇔** (again: the default width), and use **≪** to fold it into a narrow strip.
- Change a value with its slider or type it in the box beside it. In the box, <span class="kbd">Enter</span> also accepts values outside the range of the slider.

### 3.4 Plot panels and tabs

- Choose the panels in **Plots to show**. The **×** at the right of a title also hides a panel (the last one stays).
- Under the time response, Bode plot, Nyquist plot and pole-zero map, **tabs** switch between details (response metrics, stability margins, sine input, locus rules and so on). Chapter [5](#5-reading-the-plots) describes them.
- The handle at the bottom of a panel changes its height; the handle of a tab area scales or hides it.

## 4. Setting up the system

The quickest way to a card of **System setup** is the block diagram: a click on a block or a signal, *P*(*s*), *C*(*s*), *r*, *d*, *n*, saturation, opens its card (Figure [4.1](#fig-diag-links)). This is easier than looking for the card in the menu, since the diagram shows where each part acts in the loop. The disturbance *d*, the measurement noise *n* and the saturation are drawn only when they are on; while they are not drawn, open **System setup › Disturbance d**, **System setup › Measurement noise n** or **System setup › Actuator saturation** from the menu and turn them on there. A block can also be reached with <span class="kbd">Tab</span> and opened with <span class="kbd">Enter</span>.

![Block diagram](img/diag-links.en.webp)

<a id="fig-diag-links"></a>**Figure 4.1** The block diagram with the disturbance, the noise and the saturation on. A click on a numbered part opens its card. Numbers: ① *r* → **System setup › Reference r(t)**, ② *C*(*s*) → **System setup › Controller C(s)**, ③ saturation → **System setup › Actuator saturation**, ④ *d* → **System setup › Disturbance d**, ⑤ *P*(*s*) → **System setup › Plant P(s)**, ⑥ *n* → **System setup › Measurement noise n**.

### 4.1 Plant P(s)

Choose the plant in **System setup › Plant P(s)**. Appendix [A](#appendix-a-plants) lists the plants with their transfer functions and parameters.

- **Basic plants**: first-order lag, second-order lag, third-order lag (equal time constants), dead time + first-order lag, integrator + first-order lag, unstable first-order.
- **Physical models**: the group **Physical models** at the bottom of the menu holds the mass–spring–damper, RLC circuit, DC motor (speed), DC motor (angle), two water tanks in series, inverted pendulum on a cart (angle), magnetic levitation (ball height) and non-minimum phase (inverse response). Their parameters are physical quantities (mass, resistance, moment of inertia, …); the card shows a figure of the model (the input *u* and the output *y* in their colors in the plots), its equations, the transfer function obtained by the Laplace transform in the physical parameters, and what it means (gain, ω<sub>n</sub> and ζ, or time constants) (Figure [4.2](#fig-plant-card)).
- **Enter transfer function**: type the numerator and denominator (section [4.2](#42-writing-a-transfer-function)), with a dead time *L* if wanted.

![The card of the inverted pendulum](img/plant-card.en.webp)

<a id="fig-plant-card"></a>**Figure 4.2** The card of the physical model "Inverted pendulum on a cart (angle)": the figure, the equations and transfer function, and the sliders of the physical parameters. Numbers: ① choice of the plant, ② description of the model, ③ figure of the model (input u, output y), ④ transfer function from the equations, ⑤ sliders of the physical parameters.

The panel of transfer functions shows *P*(*s*) both in its parameters and with their values.

### 4.2 Writing a transfer function

Write a polynomial in *s*, or its coefficients in descending powers (Table [4.1](#tab-how-write-transfer-function)).

| Form | Example | Meaning |
|---|---|---|
| Polynomial | `2*s + 1`, `2s+1` | 2*s* + 1 (`*` may be left out) |
| Products and powers | `(s+1)^2(0.5s+1)` | (*s*+1)<sup>2</sup>(0.5*s*+1) |
| Coefficients (descending) | `[1 3 2]` | *s*<sup>2</sup> + 3*s* + 2 |
| Decimals and exponents | `1e-3 s + 1` | 0.001*s* + 1 |

<a id="tab-how-write-transfer-function"></a>**Table 4.1** How to write a transfer function

- The denominator of a plant has degree 10 or less, and the numerator a lower degree (strictly proper). A controller needs only to be proper (numerator degree not above the denominator's).
- While you type, the poles, zeros, DC gain and stability are shown, and a mistake is explained.
- An ideal derivative *K*<sub>D</sub>*s* cannot be entered: give it a filter and write the numerator and denominator, e.g. `0.5s/(0.05s+1)`.

### 4.3 Controller C(s)

Choose the controller in **System setup › Controller C(s)**. Table [4.2](#tab-transfer-functions-controllers) gives the transfer functions.

| Controller | Transfer function *C*(*s*) | Parameters |
|---|---|---|
| P control | $K_P$ | *K*<sub>P</sub> |
| PI control | $K_P+\dfrac{K_I}{s}$ | *K*<sub>P</sub>, *K*<sub>I</sub> |
| PD control | $K_P+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>D</sub>, filter coefficient *N* |
| PID control | $K_P+\dfrac{K_I}{s}+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>I</sub>, *K*<sub>D</sub>, *N* |
| Lead compensator | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\ (\alpha<1)$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α |
| Lag compensator | $K_c\dfrac{T_2 s+1}{\beta T_2 s+1}\ (\beta>1)$ | *K*<sub>c</sub>, *T*<sub>2</sub>, β |
| Lead-lag compensator | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\cdot\dfrac{T_2 s+1}{\beta T_2 s+1}$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α, *T*<sub>2</sub>, β |
| Enter transfer function | numerator / denominator (proper) | can be converted from the current PID settings |

<a id="tab-transfer-functions-controllers"></a>**Table 4.2** The transfer functions of the controllers

The PID-type controllers also offer:

- **PI-D** (derivative on the measurement): the D term acts on *y* only, so a step of the reference does not kick the control input.
- **2-DOF PID**: set-point weights *b* (proportional) and *c* (derivative), $u=K_P(br-y)+\dfrac{K_I}{s}(r-y)+\dfrac{K_D N s}{s+N}(cr-y)$. The block diagram changes to the form $u=C_r(s)r-C(s)y$. The weights change only the response to the reference, not the feedback (stability margins, disturbance response) (section [10.3](#103-exercise-3-set-point-weighting-2-dof-pid)) [5], [36].
- **Anti-windup**: the integrator stops while the control input is saturated (conditional integration).

### 4.4 Reference, disturbance and noise

- **Reference**: step, ramp, parabola, trapezoid, pulse (single), square wave, sine or impulse, with its start time, size, period and so on (formulas in Appendix [B](#appendix-b-reference-signals)).
- **Disturbance**: a step disturbance *d* at the plant input from a given time. The metrics then include the largest deviation it causes and the recovery time.
- **Measurement noise**: white noise of standard deviation σ<sub>n</sub> added to the measured output. The same settings give the same noise every time, so a whole class sees the same result.

### 4.5 Saturation and simulation time

- **Saturation**: limits the control input to \|*u*\| ≤ *u*<sub>max</sub>; the block diagram gets a saturation block. Compare the response with and without anti-windup [5].
- **Simulation time**: set from 0.01 to 10000 s in the tab **Simulation time** under the time response. The response is recorded at 4000 points (chapter [14](#14-numerical-accuracy)).

### 4.6 Dragging poles and zeros

In the **Pole-zero map**, drag a pole (×) or zero (○) of the plant; a complex pair moves together. The plant becomes **Enter transfer function** with the new factors (keeping the gain at *s* = 0), and every plot follows. This shows how the place of a pole changes the response.

## 5. Reading the plots

There are 11 panels. This chapter describes each panel and the tabs under it, with screenshots.

> **Tip**: watch one change in several plots at once. When *K*<sub>P</sub> is raised, for instance, the overshoot of the time response, the phase margin of the Bode plot, the distance of the Nyquist plot from −1 and the place of the closed-loop poles on the pole-zero map all change together. Show 2 to 4 panels side by side with **Plots to show** and try it.

### 5.1 Block diagram

The structure of the current loop (the signals are named in Figure [1.1](#fig-loop)); saturation, disturbance and noise are drawn only when used. At the top right, switch between **Feedback system** (default) and **Plant alone**. With the plant alone, the time response shows the response of *P*(*s*) to the input set as the reference (*u* → *P*(*s*) → *y*), with the metrics of that response. The block diagram can be zoomed and moved, and saved as PNG.

### 5.2 Time response

Draws *r*, *y* and *u*, with the response metrics under the plot. Table [5.1](#tab-response-metrics) and Figure [5.1](#fig-step-metrics) define them.

| Metric | Definition |
|---|---|
| Rise time | time for *y* to go from 10 % to 90 % of its final value |
| Overshoot | largest excess over the final value (% of the final value) |
| Settling time | first time after which *y* stays within ±2 % of its final value |
| Steady-state error | *r* − *y* at the end of the simulation |
| Disturbance deviation and recovery | largest deviation of *y* after the disturbance and the time it takes to come back |
| Amplitude ratio and phase shift | of the steady-state *y* for a sine reference |

<a id="tab-response-metrics"></a>**Table 5.1** Response metrics

![Definitions of the response metrics](fig/step-metrics.en.svg)

<a id="fig-step-metrics"></a>**Figure 5.1** The response metrics on the step response of a second-order system (ζ = 0.4, ω<sub>n</sub> = 1 rad/s): rise time *t*<sub>r</sub>, overshoot *M*<sub>p</sub> with the peak time *t*<sub>p</sub>, the ±2 % band and the settling time *t*<sub>s</sub>.

![The time response and its metrics](img/time-metrics.en.webp)

<a id="fig-time-metrics"></a>**Figure 5.2** The settings of exercise 1 (third-order lag, PID: *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4, *K*<sub>D</sub> = 0.5). Top: output *y* and reference *r*; bottom: control input *u*. The red dashed line is the overshoot limit of 12 %, the green dotted lines the settling band. The settling time of 8.44 s gets ✓. Numbers: ① output y, ② overshoot limit (specification), ③ control input u, ④ tabs under the plot, ⑤ value and check of the settling time.

When the response diverges, no metrics are shown and the panel says so. The tabs under the plot:

- **Response metrics**: the values of Table [5.1](#tab-response-metrics), with ✓ or ✗ when design specifications are used.
- **Second-order approximation**: the overshoot, peak time, settling time and rise time from the textbook formulas for the dominant closed-loop poles (ζ, ω<sub>n</sub>), beside the simulated values (relative to the final value), and whether the approximation holds (the next pole far enough, no zero nearby) (Figure [5.3](#fig-time-so2)). The approximate response can be drawn too.
- **Modes**: for a step, ramp, constant-acceleration, impulse or sine reference, *y*(*t*) as the sum of the terms of $Y(s)=G_{yr}(s)R(s)$ for each pole (partial fractions) with their time constants; each term can be drawn (Figure [5.4](#fig-time-modes)).
- **Simulation time**: section [4.5](#45-saturation-and-simulation-time).
- **Display**: overlays the response of the plant alone to *r*(*t*) (open loop: no controller and no feedback; the reference goes straight into *P*(*s*)) to compare with the closed loop.

![Tab "Second-order approximation"](img/time-so2.en.webp)

<a id="fig-time-so2"></a>**Figure 5.3** The tab "Second-order approximation" for the system of Figure [5.2](#fig-time-metrics). The dominant pole is real (−0.3876), so it is approximated as a first-order system (time constant τ = 2.58 s): the settling time 4τ = 10.3 s and rise time 2.2τ = 5.68 s are compared with the simulation (8.44 s, 3.75 s). The next pole is close and there are zeros nearby, so a note warns that the approximation is rough.

![Tab "Modes"](img/time-modes.en.webp)

<a id="fig-time-modes"></a>**Figure 5.4** The tab "Modes" for the system of Figure [5.2](#fig-time-metrics): *y*(*t*) split into a term for each pole, as a formula and a table. The term with the time constant 2.58 s (pole −0.3876) is the slowest and mostly sets the settling time.

> **Key point**: a response is a sum of terms, one for each pole. The term of a pole *p* = σ + *j*ω dies out as $e^{\sigma t}$, so the pole nearest the imaginary axis (the dominant pole) lasts longest, and the settling time is about $4/\lvert\sigma\rvert$. A term with a small coefficient matters less, though (see the coefficients in the table of Figure [5.4](#fig-time-modes)).

### 5.3 Transfer functions and loop transfer functions

- **Transfer functions P(s), C(s)**: the formulas of *P*(*s*), *C*(*s*) (and *C*<sub>r</sub>(*s*)).
- **Loop transfer functions**: those of *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) chosen with the buttons of the panel (Figure [5.5](#fig-loop-tf)): each definition and the rational function with numbers (dead time kept as e<sup>−*Ls*</sup>; common factors kept, and the reduced form on the next line when they cancel).

With *P* = *N*<sub>p</sub>/*D*<sub>p</sub> and *C* = *N*<sub>c</sub>/*D*<sub>c</sub>,

$$
L=\frac{N_pN_c}{D_pD_c},\qquad G_{yr}=\frac{N_pN_c}{D_pD_c+N_pN_c},\qquad G_{yd}=\frac{N_pD_c}{D_pD_c+N_pN_c}
$$

The closed-loop denominator $D_pD_c+N_pN_c$ is the characteristic polynomial; its roots are the closed-loop poles.

![Loop transfer functions](img/loop-tf.en.webp)

<a id="fig-loop-tf"></a>**Figure 5.5** *L*(*s*) and *G*<sub>yr</sub>(*s*) of exercise 1. The fifth-degree denominator *s*<sup>5</sup> + 23*s*<sup>4</sup> + … is the characteristic polynomial.

> **Key point**: common factors are not cancelled so that pole-zero cancellations stay visible. An unstable pole cancelled by a zero of the controller disappears from *G*<sub>yr</sub> but stays in *G*<sub>yd</sub>, and the loop is unstable to disturbances.

### 5.4 Poles and zeros

A table of the poles and zeros of those of *P*(*s*), *C*(*s*), *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) chosen with the buttons (common factors not cancelled). Right half-plane poles are red. With a dead time, the closed-loop poles are those of the third-order Padé approximation. Section [11.1](#111-transfer-functions-poles-and-stability) relates the place of a pole to the response.

### 5.5 Routh–Hurwitz test

The characteristic equation 1 + *L*(*s*) = 0 and its Routh table for the current settings (Figure [5.6](#fig-routh)): the first column in bold, negative values in red; the number of sign changes is the number of closed-loop poles in the right half-plane. A zero in the first column is replaced by ε, and a row of zeros by the derivative of the auxiliary polynomial. Below, the first column with the controller scaled by a gain factor *k* is given as expressions in *k*, and the range of *k* where all are positive (for P control also the range of *K*<sub>P</sub>) is compared with the range from the root locus (by the third-order Padé approximation with a dead time) [13], [14].

![The Routh table](img/routh.en.webp)

<a id="fig-routh"></a>**Figure 5.6** P control (*K*<sub>P</sub> = 2) of the third-order lag 1/(*s*+1)<sup>3</sup>. The characteristic equation is *s*<sup>3</sup> + 3*s*<sup>2</sup> + 3*s* + 3 = 0; the first column 1, 3, 2, 3 is all positive, so the loop is stable. Section [11.9](#119-examples-solved-by-hand-and-checked-in-the-simulator) works this out by hand. Numbers: ① Routh table, ② verdict, ③ first column as expressions in k, ④ stable range of k.

### 5.6 Steady-state error

The type of *L*(*s*) (number of poles at the origin) and the position, velocity and acceleration error constants *K*<sub>p</sub>, *K*<sub>v</sub>, *K*<sub>a</sub> (Figure [5.7](#fig-sse)). The steady-state errors for a step, ramp and parabola reference (unit and as set) and for a step disturbance at the plant input, beside the error at the end of the simulation. With set-point weights they are computed from 1 − *G*<sub>yr</sub>(*s*), with the textbook values in small type. The values hold only when the closed loop is stable (section [11.3](#113-steady-state-error)).

![The steady-state error panel](img/sse.en.webp)

<a id="fig-sse"></a>**Figure 5.7** P control (*K*<sub>P</sub> = 2) of the integrator + first-order lag 1/(*s*(*s*+1)). *L*(*s*) = 2/(*s*(*s*+1)) is of type 1 with *K*<sub>v</sub> = 2: the steady-state error is 0 for a step and 1/*K*<sub>v</sub> = 0.5 for a unit ramp. Numbers: ① system type, ② error constants, ③ steady-state errors to the reference, ④ steady-state error to a disturbance.

### 5.7 Bode plot

Gain and phase of *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub> and *G*<sub>yr</sub> [11]. The tabs under the plot:

- **Curves**: buttons for the transfer functions drawn. **L asymptotes** adds the straight-line approximations of the gain and phase of *L* with the break frequencies (○); **Factors of the asymptotes** draws the line of each factor (*K*/*s*<sup>*q*</sup>, each pole and zero, the dead time), whose sum is the asymptote (Figure [5.8](#fig-bode-asym)).
- **Stability margins**: gain margin, phase margin, Ms, Mt, bandwidth and peak disturbance gain (section [11.5](#115-stability-margins-and-sensitivity)).
- **Sine input**: applies a sine at a chosen ω to the system chosen in the block diagram panel (Figure [5.9](#fig-bode-sine)). Choose ω within the frequency range of the plot with the slider or the buttons − and + (by 0.1 below 1 and 0.01 below 0.1). **Input a sine at this ω** makes the reference that sine; the amplitude ratio, time delay and phase shift of the simulated steady state are compared with *P*(*j*ω) for the plant alone or *G*<sub>yr</sub>(*j*ω) for the feedback system, and marked at ω on the plot (× simulation, ○ *P* or *G*<sub>yr</sub>).
- **Frequency and time response**: places the loop on the overshoot–phase-margin curve of the second-order loop $\omega_n^2/(s(s+2\zeta\omega_n))$ and compares the overshoot, settling time and rise time predicted from the phase margin, ω<sub>gc</sub> and ω<sub>BW</sub> with the simulation (Figure [5.10](#fig-bode-freqtime)).
- **Gain and phase**: for the plant *P* or the open loop *L*, draws the phase beside that of the minimum-phase system with the same gain (every zero and pole reflected into the left half-plane, no dead time) and the phase 90° × slope/(20 dB/dec) of Bode's gain-phase relation; lists what makes the system non-minimum-phase (right half-plane zeros and poles, dead time, a negative static gain) and gives the extra lag at ω<sub>gc</sub> (Figure [5.11](#fig-bode-gainphase), section [11.8](#118-minimum-phase-systems-and-bodes-gain-phase-relation)).
- **Break frequencies**: each break frequency with its poles and zeros, the slope, the gap to the true gain and the change of phase.
- **Note**: the frequency range of the margins and how the straight-line approximation is made (for checking a Bode plot drawn by hand).

![Asymptotes and their factors](img/bode-asym.en.webp)

<a id="fig-bode-asym"></a>**Figure 5.8** The asymptotes (red dashed) and their factors for *L*(*s*) = 10/((*s*+1)(0.1*s*+1)) (entered transfer function, P control *K*<sub>P</sub> = 1). The gain is 20 dB at low frequencies and its slope changes by −20 dB/dec at the breaks 1 rad/s and 10 rad/s. The table below is the tab "Break frequencies". Section [11.9](#119-examples-solved-by-hand-and-checked-in-the-simulator) works this out by hand. Numbers: ① asymptote of the gain, ② asymptote of the phase, ③ table of the break frequencies.

![Sine input](img/bode-sine.en.webp)

<a id="fig-bode-sine"></a>**Figure 5.9** A sine at ω = 1 rad/s into PI control (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.5) of a second-order lag (ζ = 0.3). The simulated amplitude ratio 1.389 (2.85 dB) and phase shift −56.3° agree with \|*G*<sub>yr</sub>(*j*1)\| = 2.84 dB and ∠*G*<sub>yr</sub>(*j*1) = −56.3° of the Bode plot. Numbers: ① angular frequency ω, ② "Input a sine at this ω", ③ slider of ω, ④ simulation compared with the Bode plot.

![Frequency and time response](img/bode-freqtime.en.webp)

<a id="fig-bode-freqtime"></a>**Figure 5.10** P control (*K*<sub>P</sub> = 1) of the integrator + first-order lag 1/(*s*(*s*+1)). The phase margin of 51.8° corresponds to a second-order system with ζ = 0.5; the predicted overshoot of 16.3 % and settling time of 8.0 s nearly match the simulated 16.4 % and 8.09 s.

![The Bode plot with the tab "Gain and phase"](img/bode-gainphase.en.webp)

<a id="fig-bode-gainphase"></a>**Figure 5.11** PI control (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5) of the non-minimum-phase plant *K*(1 − τ*s*)/((*T*<sub>1</sub>*s*+1)(*T*<sub>2</sub>*s*+1)), with the open loop *L* chosen in the tab "Gain and phase". The phase (blue) lags that of the minimum-phase system with the same gain (orange) by the lag of the right half-plane zero. Numbers: ① choice of the system (P(s) or L(s)), ② gain (the same for both), ③ phase of L(s), ④ phase of the minimum-phase system with the same gain, ⑤ causes and the extra lag.

The frequency range is set automatically from the poles, zeros, dead time and simulation time. Type values in **Frequency range** under the plot to set it by hand; **auto** returns to the automatic range, as does a change of the poles, zeros, dead time or simulation time. The stability margins always use the automatic range.

> **Key point**: the frequency axis of a Bode plot is logarithmic, so one division (a decade) is a factor of 10. A gain slope of −20 dB/dec means "ten times the frequency, a tenth of the gain".

### 5.8 Nyquist plot

*L*(*j*ω) around the point −1 (solid for ω > 0, dashed for ω < 0). A circle of radius 1/Ms can be shown [10].

- **Nyquist stability criterion**: the number *P* of open-loop poles in the right half-plane, the number *N* of clockwise encirclements of −1 (the sum of the crossings of the real axis left of −1, counted one by one), and the number *Z* = *N* + *P* of closed-loop poles in the right half-plane (Figure [5.12](#fig-nyq-crit)). The display item "Crossings of the real axis left of −1" marks the crossings (▲ +1, ▼ −1).
- **Contour mapping**: follow the Nyquist contour in the *s*-plane with the slider or **▶ Play** (Figure [5.13](#fig-nyq-map)). The point on the contour, its image *L*(*s*) on the plot and the arrow from −1 move together; the turns of the arrow, clockwise, add up to *N*.

![The Nyquist plot and the criterion](img/nyq-crit.en.webp)

<a id="fig-nyq-crit"></a>**Figure 5.12** PI control (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 1) of the unstable plant *K*/(*Ts* − 1): *P* = 1 and *N* = −1 (once counterclockwise), so *Z* = 0 and the closed loop is stable. Numbers: ① the point −1, ② table of the criterion (P, N, Z and how N is counted).

![Contour mapping](img/nyq-map.en.webp)

<a id="fig-nyq-map"></a>**Figure 5.13** The tab "Contour mapping" for the system of Figure [5.12](#fig-nyq-crit). A point follows the Nyquist contour in the *s*-plane at the bottom left (avoiding the pole at the origin with a small semicircle), and its image *L*(*s*) with the arrow from −1 moves on the plot above.

### 5.9 Nichols chart

The gain [dB] of *L*(*j*ω) against its phase [deg], over the M contours where the closed-loop \|*T*(*j*ω)\| is constant (labelled in dB) and the critical point (−180°, 0 dB) (Figure [5.14](#fig-nichols)). The largest M the curve touches is the resonant peak *M*<sub>t</sub>; the stability margins are read where the curve crosses −180° and 0 dB [2], [35].

![The Nichols chart](img/nichols.en.webp)

<a id="fig-nichols"></a>**Figure 5.14** The Nichols chart of *L*(*j*ω) of exercise 1. The red × is the critical point (−180°, 0 dB). Where the curve crosses −180° its gain is below 0 dB (it passes under the critical point), so there is a gain margin.

### 5.10 Pole-zero map and root locus

The closed-loop poles (●), the poles and zeros of the plant and controller, the root locus, a grid of ζ and ω<sub>n</sub>, the stability, the stable range of *k* and a list of the poles [12].

- The **root locus** is the path of the closed-loop poles as the loop gain is multiplied by *k* (0 to ∞). Hovering over it shows *k*, the pole, ζ and ω<sub>n</sub> there; clicking applies that *k* to the gain of the controller. A dead time is handled by the third-order Padé approximation; saturation is not included.
- **Construction rules of the root locus** draws the locus on the real axis, the asymptotes and their center, breakaway and break-in points, imaginary-axis crossings and departure and arrival angles, and the tab **Locus rules** lists how they are found and their values (Figure [5.15](#fig-pz-rules)). Use it to check a root locus drawn by hand.
- **Parameter** (beside the root locus) draws instead the locus as one parameter of the plant or controller (*K*<sub>I</sub>, *T*, ζ, …) goes from 1/1000 to 1000 times its value (parameter root locus) (Figure [5.16](#fig-pz-param)). Hovering shows the value and clicking applies it; the range of the parameter for a stable closed loop is shown under the plot.
- The poles and zeros of the plant can be dragged (section [4.6](#46-dragging-poles-and-zeros)).

![The construction rules of the root locus](img/pz-rules.en.webp)

<a id="fig-pz-rules"></a>**Figure 5.15** Root locus of P control of the third-order lag with its construction rules: asymptotes (60°, 180°, −60°, center −1), imaginary-axis crossings (*s* = ±*j*1.732, *k* = 4) and departure angles. Numbers: ① asymptote, ② imaginary-axis crossing, ③ table of the construction rules.

![The parameter root locus](img/pz-param.en.webp)

<a id="fig-pz-param"></a>**Figure 5.16** The parameter root locus over *K*<sub>I</sub> for PI control (*K*<sub>P</sub> = 1) of the third-order lag. The tab "Gain ranges" gives the stable range 0 < *K*<sub>I</sub> < 1.558.

> **Key point**: the closer the closed-loop poles come to the imaginary axis on the root locus, the more oscillatory the response and the slower it settles. The ζ grid (rays from the origin) are lines of equal damping ratio: poles to the upper left of a ray have a larger ζ, hence a smaller overshoot.

## 6. Working with the plots

### 6.1 Zooming and moving

- Turn the **wheel** over a plot to zoom (<span class="kbd">Shift</span>: horizontally only, <span class="kbd">Alt</span>: vertically only), **drag** to move, **double-click** to fit. Hovering shows the buttons **＋**, **−**, **Fit** and **PNG**. The block diagram zooms the same way.
- Hovering over a curve shows its value there.

### 6.2 Arrangement and size

Choose the arrangement in **View settings › Plot arrangement** (Table [6.1](#tab-choices-plot-arrangement)).

| Plot arrangement | Layout |
|---|---|
| One column, two columns, one row | The block diagram across the top, the other panels below |
| Free (drag ⠿) | Up to 4 columns; drag a panel's **⠿** (or its title) to another place, column or a new column |
| Rows (drag ⠿) | 1 to 3 panels side by side in each row; drag **⠿** to another row or a new row |

<a id="tab-choices-plot-arrangement"></a>**Table 6.1** The choices of the plot arrangement

- Drag the bottom edge of a panel or the border between columns to resize; double-click returns to the original size and <span class="kbd">Esc</span> while dragging cancels. The handles also work with the arrow keys.
- The button **⧉** in the title of a panel, or at the top right of a card of the settings panel, opens it in a separate window of the browser, where it works as in the page (a panel follows the settings; a card changes the system). **↩** or closing the window brings it back. While a card is in its window, choosing it in the settings panel shows a note with buttons to show its window or bring it back. If the browser blocks pop-up windows, a message says so.
- The user manual has **⧉** too. The windows close with the page; after a reload, **View settings › Reopen the separate windows** opens the ones that were open, at their places (a window closed by hand is not reopened). A browser that opens only one window per click shows the others in a bar, opened one per click with **Open the next one**.
- The areas under the plots (metrics, display items, notes) switch with tabs; their handles scale or hide them.
- The layout is remembered by the browser. **View settings › Reset the layout** returns to the first one.

The buttons at the top right of the settings panel, its cards, the panels and the areas under the plots (Figure [6.1](#fig-corner)) do what Table [6.2](#tab-buttons-top-right) lists.

![The buttons at the top right](img/corner.en.webp)

<a id="fig-corner"></a>**Figure 6.1** The buttons at the top right. Numbers: ① ⇔ of the settings panel, ② ⧉ of a card, ③ Save data (CSV), ④ MATLAB (and Python beside it), ⑤ Feedback system and Plant alone, ⑥ ⇤, ⑦ ⧉, ⑧ ×, ⑨ ▴ of the area under the plot.

| Button | Where | What it does |
|---|---|---|
| ① ⇔ | Settings panel | Widens the settings panel to half the window; pressed again, back to the default width (**≪** at its top left folds it) |
| ② ⧉ / ↩ | Each card of the settings panel | Opens the card in a separate window of the browser, where it changes the system as in the page; ↩ (in the window) or closing the window brings it back |
| ③ **Save data (CSV)** | Title of each panel | Saves the data of the plot or table as a CSV file |
| ④ **MATLAB**, **Python** | Title of the transfer-function panels | Copy the transfer functions as code to paste into MATLAB or Python |
| ⑤ **Feedback system**, **Plant alone** | Title of the block diagram | Shows the loop, or the plant alone (the time response then shows the response of the plant) |
| ⑥ ⇤ / ⇥ | Title of each panel | Places the panel under the settings panel, at its width; ⇥ (shown there) returns it to the plot area |
| ⑦ ⧉ / ↩ | Title of each panel | Opens the panel in a separate window, kept up to date with the settings; ↩ (in the window) or closing the window brings it back |
| ⑧ × | Right end of the title of each panel | Hides the panel; it is shown again from **Plots to show** (or **Analysis & design**). The last panel shown cannot be hidden |
| ⑨ ▴ / ▾ | Right of the tabs under a plot | Minimizes the area under the plot to its tabs; ▾ or a tab shows it again |

<a id="tab-buttons-top-right"></a>**Table 6.2** The buttons at the top right

### 6.3 Saving data and pictures

- **Save data (CSV)** in a panel's title saves its data, **PNG** its picture. Where files cannot be saved, they are copied to the clipboard instead.
- The panels **Transfer functions P(s), C(s)** and **Loop transfer functions** save the coefficients of the numerator and denominator (highest power of *s* first) with the dead time.
- The buttons **MATLAB** and **Python** copy the transfer functions as code to paste into MATLAB (Control System Toolbox, with the dead time) or Python (python-control, dead time by a Padé approximation), so a system studied in the simulator can go into a report or another tool.

## 7. Design aids

### 7.1 Design specifications

In **Analysis & design › Design specifications**, choose the specifications to use and their values (Appendix [C](#appendix-c-design-specifications)). Each is judged ✓ or ✗. **Show the specifications on the plots** draws their lines on the plots, and on the pole-zero map the region where the poles should lie and the range of *k* on the root locus that keeps them there.

### 7.2 Auto-tuning rules

In **Analysis & design › Auto-tuning (tuning rules)**, choose a rule and the controller type (P, PI, PID): the model found from the plant and the computed gains are shown. **Apply to the controller** puts them into the controller. When a rule cannot be used (an unstable plant, for instance), the reason is given [6]–[9].

The step-response [6], CHR [7], IMC [8] and SIMC [9] rules use a first-order lag + dead time model $Ke^{-Ls}/(Ts+1)$ of the step response (*R* = *K*/*T* is the slope of the tangent); the ultimate-sensitivity rule [6] uses the gain *K*<sub>u</sub> at which P control reaches the stability limit and the period *P*<sub>u</sub> of the oscillation. The PID gains are $K_I=K_P/T_i$ and $K_D=K_P T_d$ (Table [7.1](#tab-tuning-rules)).

| Rule | P: *K*<sub>P</sub> | PI: *K*<sub>P</sub>, *T*<sub>i</sub> | PID: *K*<sub>P</sub>, *T*<sub>i</sub>, *T*<sub>d</sub> |
|---|---|---|---|
| Ziegler–Nichols (step response) | 1/(*RL*) | 0.9/(*RL*), 3.33*L* | 1.2/(*RL*), 2*L*, 0.5*L* |
| Ziegler–Nichols (ultimate sensitivity) | 0.5*K*<sub>u</sub> | 0.45*K*<sub>u</sub>, *P*<sub>u</sub>/1.2 | 0.6*K*<sub>u</sub>, *P*<sub>u</sub>/2, *P*<sub>u</sub>/8 |
| CHR (set-point, 0% overshoot) | 0.3/(*RL*) | 0.35/(*RL*), 1.2*T* | 0.6/(*RL*), *T*, 0.5*L* |
| CHR (set-point, 20% overshoot) | 0.7/(*RL*) | 0.6/(*RL*), *T* | 0.95/(*RL*), 1.4*T*, 0.47*L* |
| CHR (disturbance, 0% overshoot) | 0.3/(*RL*) | 0.6/(*RL*), 4*L* | 0.95/(*RL*), 2.4*L*, 0.42*L* |
| CHR (disturbance, 20% overshoot) | 0.7/(*RL*) | 0.7/(*RL*), 2.3*L* | 1.2/(*RL*), 2*L*, 0.42*L* |
| IMC (first-order lag + dead time model) | — | (2*T*+*L*)/(2*K*λ), *T*+*L*/2 | (2*T*+*L*)/(*K*(2λ+*L*)), *T*+*L*/2, *TL*/(2*T*+*L*) |
| SIMC (Skogestad) | — | 1/(*R*(τ<sub>c</sub>+*L*)), min(*T*, 4(τ<sub>c</sub>+*L*)) | the series form *K*<sub>c</sub> = τ<sub>1</sub>/(*k*(τ<sub>c</sub>+θ)), τ<sub>I</sub> = min(τ<sub>1</sub>, 4(τ<sub>c</sub>+θ)), τ<sub>D</sub> = τ<sub>2</sub> converted to the ideal form |

<a id="tab-tuning-rules"></a>**Table 7.1** Tuning rules (the IMC filter time constant λ, unless given, is max(1.7*L*, 0.25*T*) for PI and max(0.8*L*, 0.25*T*) for PID; the closed-loop time constant τ<sub>c</sub> of SIMC [9], unless given, is *L*, and with an integrator *T*<sub>i</sub> = 4(τ<sub>c</sub>+*L*); the PID of SIMC uses the second-order + dead time model *k*, τ<sub>1</sub>, τ<sub>2</sub>, θ made from the transfer function by the half rule: of the time constants of the real poles, largest first, τ<sub>2</sub> gets half of the third, and θ is the dead time plus the time constants of the zeros in the right half-plane, half of the third and all smaller ones; when the poles are a single complex pair, *K*<sub>P</sub> = 2τ<sub>0</sub>ζ/(*k*(τ<sub>c</sub>+θ)), *T*<sub>i</sub> = 2τ<sub>0</sub>ζ, *T*<sub>d</sub> = τ<sub>0</sub>/(2ζ))

![The auto-tuning card](img/tune-card.en.webp)

<a id="fig-tune-card"></a>**Figure 7.1** The card with the PID of CHR (set-point, 0% overshoot) for the plant of exercise 1 (third-order lag): the model *K* = 1, *T* = 3.695, *L* = 0.8055 from the step response, and the gains *K*<sub>P</sub> = 2.752, *K*<sub>I</sub> = 0.7449, *K*<sub>D</sub> = 1.108 by the formulas of Table [7.1](#tab-tuning-rules). Numbers: ① tuning rule, ② controller type, ③ model and gains, ④ Apply to the controller.

> **Key point**: tuning rules are rules of thumb for a model that approximates the plant by a first-order lag + dead time. When the approximation is rough, the response may not be what the rule aims at (this is why the three rules of section [10.1](#101-exercise-1-pid-control-of-a-third-order-plant) give such different results). Use the result of a rule as a starting point and adjust it against the specifications.


### 7.3 Lead and lag compensator design

In **Analysis & design › Lead and lag compensator design**, choose a lead or lag compensator and enter the target phase margin PM\*, the gain *K*<sub>c</sub> (set by the steady-state error) and an allowance θ. From the frequency response of *K*<sub>c</sub>*P*(*s*), the card shows each step of the classical procedure: [2], [3]

- **Lead**: the phase to add φ<sub>m</sub>, $\alpha=(1-\sin\varphi_m)/(1+\sin\varphi_m)$, the new crossover ω<sub>m</sub> where \|*K*<sub>c</sub>*P*\| = √α, and $T_1=1/(\omega_m\sqrt{\alpha})$.
- **Lag**: the new crossover ω where the phase is −180° + PM\* + θ, β from the gain there, and *T*<sub>2</sub> = 10/ω.
- **Lead-lag**: the new crossover ω<sub>c</sub> (the phase crossover of *K*<sub>c</sub>*P*, or a value entered), the phase φ<sub>m</sub> to add there, α, $T_1=1/(\omega_c\sqrt{\alpha})$, β = \|*K*<sub>c</sub>*P*(*j*ω<sub>c</sub>)\|/√α and *T*<sub>2</sub> = 10/ω<sub>c</sub>.

The resulting phase margin is shown at the end, and **Apply to the controller** sets the compensator. If the margin falls short of the target (for a lead compensator, when the crossover moves to where the phase falls quickly), increase θ.

The phase a lead compensator $K_c(T_1s+1)/(\alpha T_1s+1)$ adds is largest at ω<sub>m</sub> = 1/(*T*<sub>1</sub>√α), where it is

$$
\varphi_m=\arcsin\frac{1-\alpha}{1+\alpha}
$$

The gain there is 1/√α times (−10 log<sub>10</sub>α dB), so choosing as the new crossover the frequency where the uncompensated gain is √α adds the phase most efficiently (Figure [7.2](#fig-comp-card)).

![The card of lead compensator design](img/comp-card.en.webp)

<a id="fig-comp-card"></a>**Figure 7.2** The card designing a lead compensator for the integrator + first-order lag 1/(*s*(*s*+1)) with PM\* = 50°, *K*<sub>c</sub> = 10 and θ = 5°. It adds 37.04° to the uncompensated phase margin of 17.96° (crossover 3.084 rad/s), giving a phase margin of 49.77° at the crossover 4.425 rad/s. Numbers: ① kind of compensator, ② steps of the design, ③ Apply to the controller.


**Lead compensator (root locus)** takes the damping ratio ζ and natural frequency ω<sub>n</sub> of the dominant poles $s_d=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$ to place. The card follows the root-locus method: the phase φ the compensator must add at *s*<sub>d</sub> from the angle condition, the zero and pole by the bisector method, and the gain from the magnitude condition. It then shows the compensated closed-loop poles and warns when *s*<sub>d</sub> is not dominant.

### 7.4 Feedforward and cascade control

In **Analysis & design › Feedforward and cascade control**: Choose **Reference feedforward**, **Disturbance feedforward** or **Cascade control**; the card shows the structure as a block diagram with its parameters. With **Apply** checked, the panel **Time response** draws the structure simulated with the current plant and controller beside feedback alone (dashed), in place of the output of the settings, and under it a table in place of the metric cards (overshoot, settling time and rise time, or the largest deviation by the step disturbance and the recovery time, and IAE). A change in the card follows at once. While it is applied, the panel **Block diagram** shows the structure (a click on r, C(s), P(s) or d opens its card; a click on a block of the structure itself, K_ff, K_d/(T_m s + 1), C1(s) or P1(s), opens this card). The step disturbance of disturbance feedforward and of the cascade is that of **System setup › Disturbance d** (its magnitude and time); applying adds it.

- An empty *K*<sub>ff</sub> means 1/*P*(0).
- Disturbance feedforward subtracts *K*<sub>d</sub>*d* measured through a time constant *T*<sub>m</sub>.
- Cascade control adds an actuator *K*<sub>1</sub>/(*T*<sub>1</sub>*s* + 1) and an inner loop *C*<sub>1</sub>(*s*) = *K*<sub>c</sub>(1 + 1/(*T*<sub>i</sub>*s*)).

The other plots keep the single loop.

![The card of feedforward control](img/ff-card.en.webp)

<a id="fig-ff-card"></a>**Figure 7.3** Disturbance feedforward (*K*<sub>d</sub> = 1, *T*<sub>m</sub> = 0) added to PI control (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4) of the third-order lag. The largest deviation caused by the disturbance *d* = 0.5 at *t* = 10 s falls from 0.2547 to 0, and the IAE from 3.65 to 2.60. The disturbance is measured and cancelled at the plant input, so it acts before the feedback notices any error. Numbers: ① Apply, ② Structure, ③ Block diagram, ④ the two responses, ⑤ the table of their metrics.

### 7.5 Parameter sweep

In **Analysis & design › Parameter sweep**, choose one parameter of the plant or controller and enter up to 8 values separated by commas. The results for all values are overlaid in different colors on every plot, and a table gives the overshoot, settling time, stability margins, stability and the specification checks. Clicking a row uses that value. It shows the trend as a parameter changes at a glance (section [10.2](#102-exercise-2-pi-control-of-a-plant-with-dead-time)).

![Parameter sweep](img/sweep.en.webp)

<a id="fig-sweep"></a>**Figure 7.4** The time response of the controller of exercise 1 with *K*<sub>P</sub> swept over 0.5, 1, 2 and 4. The larger *K*<sub>P</sub>, the faster the response, but the larger the overshoot and the peak of the control input.


### 7.6 Comparing responses

**File › Compare & reset › Hold current response** keeps the current response as a gray line (up to 4) to compare with the response after a change. **Clear held** removes them; **Reset to defaults** restores the first settings. The gray lines are drawn in both y(t) and u(t). A label typed in **Label of the response to hold** before holding (for example K_P = 1) names the line in the legends; the labels of the held responses can be changed in the list under the buttons (empty: Held n).

## 8. Exercises and design tasks

The menu **Exercises** opens three cards for students to work on their own: [17], [20]

- **Estimation exercise** (two kinds): estimate the parameters of a hidden plant read off a plot (section [8.1](#81-estimation-exercise)).
- **Self-check exercises** (13 kinds): enter the answers to have them checked, and see the solution step by step (section [8.2](#82-self-check-exercises)).
- **Design tasks** (seven kinds): tune a controller yourself and have it graded against specifications (section [8.3](#83-design-tasks)).

Rather than by card, the menu lists every kind under six topics in the order of learning (Table [8.1](#tab-exercises-topic); on a wide screen the topics stand side by side in columns, section [17.6](#176-menu-exercises)), so that students can work down it with the course (Table [12.1](#tab-course-plan)).

| Topic | Estimation exercise | Self-check exercises | Design tasks |
|---|---|---|---|
| 1. Transfer functions and block diagrams | | Transfer function of a physical model, Block diagram reduction | |
| 2. Transient response | Estimating the plant from its step response | Transient response of a second-order system, Poles and step responses, Partial fractions and the step response | |
| 3. Stability and steady-state error | | Routh table, Steady-state error | |
| 4. Frequency response | Estimating the plant from its Bode plot | Steady-state response to a sine input, Asymptotes of the Bode plot, Nyquist stability criterion, Stability margins from the Bode plot | |
| 5. Root locus | | Construction rules of the root locus, Gain on the root locus | |
| 6. Controller design | | | Specifications of the step response, Stability margins and settling time, Lead and lag compensator, Disturbance rejection, Two-degree-of-freedom control, Stabilizing an unstable plant, Saturation and anti-windup |

<a id="tab-exercises-topic"></a>**Table 8.1** The exercises by topic (the order of the menu **Exercises**)

Every card makes its problem from the **Exercise number** with a random generator, so the same number gives the same problem: a teacher can give everyone the same problem by its number, and save it in a scenario (chapter [9](#9-saving-and-sharing)). **New exercise** picks a number at random.

### 8.1 Estimation exercise

The card **Estimation exercise** asks for the parameters of a hidden plant, read off a plot of its response. Enter the estimates and press **Check**: the response of the estimates is overlaid on the true one, and estimates within 10 % get ✓. **Show the answer** gives the true values, and **Use this plant** sets that plant in the simulator.

#### Estimating the plant from its step response

- **Problem**: the unit step response of a hidden plant $P(s)=Ke^{-Ls}/(Ts+1)$ (*K* = 0.5–3, *T* = 0.5–5 s, *L* = 0.1 s to *T*); hovering reads *t* and *y*.
- **Answers**: *K*, *T* and *L*.
- **How**: *K* is the final value (the response to a unit step settles at *K*), *L* the time when the response starts to move, and *T* the time when it reaches 63.2 % of the final value minus *L*.
- **Check**: compare the overlaid response of the estimates with the true one; where they part shows which value is off.

<!-- BEGIN:exe_step -->
**Example** (exercise number 5)

The hidden plant is $P(s)=\dfrac{2.26}{4s+1}e^{-0.7s}$. The response starts to move at *t* = 0.7 s (*L* = 0.7 s) and settles at 2.26 (*K* = 2.26). It reaches 63.2 % of the final value (*y* = 1.428) at *t* = 4.7 s, so *T* = 4.7 − 0.7 = 4 s.
<!-- END:exe_step -->

![Estimation exercise (step response)](img/ex-step.en.webp)

<a id="fig-ex-step"></a>**Figure 8.1** The plot of the estimation exercise "Step response" (exercise number 5). Numbers: ① the response starts to move at *t* = 0.7 s (*L*), ② it reaches 63.2 % of the final value (*y* = 1.43) at *t* = 4.7 s (*L* + *T*), ③ the final value 2.26 (*K*).

#### Estimating the plant from its Bode plot

- **Problem**: the gain and phase of a hidden plant; hovering reads ω, the gain and the phase. The exercise number picks one of three plants, and the boxes are named after it:
  - $K/((T_1s+1)(T_2s+1))$ (*T*<sub>2</sub> is 1/5 to 1/20 of *T*<sub>1</sub>)
  - $Ke^{-Ls}/(Ts+1)$
  - $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ (ζ = 0.1–0.7)
- **Answers**: *K*, *T*<sub>1</sub>, *T*<sub>2</sub> (in either order); or *K*, *T*, *L*; or *K*, ω<sub>n</sub>, ζ.
- **How**: read *K* from the low-frequency gain 20 log<sub>10</sub>*K*. The *T* of a first-order lag is read at the break frequency 1/*T*, where the gain is 3 dB down and the phase −45°. The dead time *L* comes from the extra phase lag ω*L* that the lag alone does not explain. In a second-order system ω<sub>n</sub> is where the phase is −90°, and ζ is read from the height of the resonant peak (higher for a smaller ζ).

### 8.2 Self-check exercises

The card **Self-check exercises** gives problems that check your own answers. Table [8.2](#tab-kinds-self-check-exercise) lists the kinds in the order of the topics. Every kind works the same way:

- **Check** marks each answer ✓ or ✗; the tolerance is given in the text of the card (mostly 2 %).
- **Show the answer** gives all values.
- **Show the steps** shows the solution step by step with the numbers of the problem (the button becomes **Next step**).
- **Use this plant**, after the answer or the last step, makes the system of the problem the plant, so the answer can be checked on the simulator's Bode plot, Routh table, pole-zero map and so on.
- An answer of several values (break frequencies, angles of asymptotes, …) is entered with commas between them, in any order.

<!-- BEGIN:exe_bodedead -->
**Example** (exercise number 1)

The hidden plant is $Ke^{-Ls}/(Ts+1)$. The low-frequency gain 8.53 dB gives *K* = 2.67, and the break where the gain is 3 dB down, at ω = 0.2941 rad/s, gives *T* = 3.4 s. The phase there would be −45° for the lag alone, but it is -55.95°: the extra lag ω*L* gives *L* = 0.65 s.
<!-- END:exe_bodedead -->

![Estimation exercise (Bode plot)](img/ex-bode.en.webp)

<a id="fig-ex-bode"></a>**Figure 8.2** The plots of the estimation exercise "Bode plot" (exercise number 1). Numbers: ① the low-frequency gain 8.53 dB (*K* = 2.67), ② the break where the gain is 3 dB down, ω = 0.294 rad/s (*T* = 3.4 s), ③ the phase there, −56.0° (−45° for the lag alone; the difference is the lag of the dead time *L* = 0.65 s).

<!-- BEGIN:exe_bodelags -->
**Example** (exercise number 2)

The hidden plant is $K/((T_1s+1)(T_2s+1))$. The low-frequency gain 11.43 dB gives *K* = 10<sup>11.43/20</sup> = 3.73. The first break, where the gain starts to fall (the phase near −45°), at ω = 0.1111 rad/s gives *T*<sub>1</sub> = 1/0.1111 = 9 s, and the second, where the slope becomes −40 dB/dec, at ω = 1.111 rad/s gives *T*<sub>2</sub> = 0.9 s.
<!-- END:exe_bodelags -->

![Estimation from the Bode plot (two lags)](img/ex-bode-lags.en.webp)

<a id="fig-ex-bode-lags"></a>**Figure 8.3** The gain of the estimation exercise "Bode plot" (exercise number 2, $K/((T_1s+1)(T_2s+1))$). Numbers: ① the low-frequency gain 11.4 dB (*K* = 3.73), ② the first break ω = 0.111 rad/s (the gain 3 dB down; *T*<sub>1</sub> = 9 s), ③ the second break ω = 1.11 rad/s (the slope becomes −40 dB/dec; *T*<sub>2</sub> = 0.9 s).

<!-- BEGIN:exe_bodesecond -->
**Example** (exercise number 5)

The hidden plant is $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$. The low-frequency gain -4.152 dB gives *K* = 0.62, and ω<sub>n</sub> is where the phase is −90°: ω = 6.9 rad/s. The gain at ω<sub>n</sub> minus the low-frequency gain, -0.8279 dB, equals 20 log<sub>10</sub>(1/(2ζ)), which gives ζ = 0.55 (for ζ below 0.5 the difference is positive: a resonant peak).
<!-- END:exe_bodesecond -->

![Estimation from the Bode plot (second order)](img/ex-bode-second.en.webp)

<a id="fig-ex-bode-second"></a>**Figure 8.4** The estimation exercise "Bode plot" (exercise number 5, $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$). Numbers: ① the low-frequency gain −4.15 dB (*K* = 0.62), ② the gain −4.98 dB at ω<sub>n</sub> = 6.9 rad/s (the difference −0.83 dB = 20 log<sub>10</sub>(1/(2ζ)) gives ζ = 0.55), ③ the phase −90° at ω = 6.9 rad/s (ω<sub>n</sub>).

| Topic | Kind | What you answer |
|---|---|---|
| 1 | Transfer function of a physical model | *P*(*s*) of a mass–spring–damper, RLC circuit, two water tanks or DC motor from its figure, equations and parameters: the DC gain with ω<sub>n</sub> and ζ, the time constants, or the coefficients of the denominator |
| 1 | Block diagram reduction | the numerator and denominator of *Y*(*s*)/*R*(*s*) of a block diagram |
| 2 | Transient response of a second-order system | ζ and ω<sub>n</sub> of a given closed loop, the overshoot, peak time and settling time 4/(ζω<sub>n</sub>) |
| 2 | Poles and step responses | which of four step responses goes with the drawn poles |
| 2 | Partial fractions and the step response | the coefficients *A*<sub>0</sub>, *A*<sub>1</sub>, *A*<sub>2</sub> of *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup> for a given *G*(*s*), and *y*(1) |
| 3 | Routh table | the first column of the Routh table for a given *K*, its sign changes, and the largest stable *K* |
| 3 | Steady-state error | the type of a given *L*(*s*) and the errors for a unit step, ramp and parabola (∞ for unbounded) |
| 4 | Steady-state response to a sine input | the amplitude ratio \|*G*(*j*ω)\|, the output amplitude and the phase shift for *u*(*t*) = *A* sin ω*t* |
| 4 | Asymptotes of the Bode plot | the slopes at low and high frequencies, the gain of the low-frequency asymptote at ω = 1 rad/s and the break frequencies of a given *L*(*s*) |
| 4 | Nyquist stability criterion | *P*, the clockwise encirclements *N* of −1 by a drawn Nyquist plot, and *Z* = *N* + *P* |
| 4 | Stability margins from the Bode plot | the gain and phase margins and their crossover frequencies, read from the Bode plot of a hidden loop (hover to read values) |
| 5 | Construction rules of the root locus | the center and angles of the asymptotes, breakaway and break-in points, imaginary-axis crossings of a drawn locus |
| 5 | Gain on the root locus | the closed-loop pole σ + *j*ω<sub>d</sub> where a drawn root locus meets the line of a given ζ, and its gain *K* |

<a id="tab-kinds-self-check-exercise"></a>**Table 8.2** The kinds of self-check exercise (in the order of the topics)

Each kind follows, in the order of the topics: its problem, what you answer, how to solve it and how to check the answer.

#### Transfer function of a physical model

- **Problem**: the figure and equations of the card of the physical model (section [4.1](#41-plant-ps)) with numbers for the parameters: a mass–spring–damper, an RLC circuit, two water tanks in series or a DC motor (speed).
- **Answers**: for the mass–spring–damper and the RLC circuit, the DC gain *P*(0), ω<sub>n</sub> and ζ; for the tanks, *P*(0) and the two time constants; for the motor, the coefficients *a*<sub>2</sub>, *a*<sub>1</sub>, *a*<sub>0</sub> of the denominator and *P*(0). All within 2 %.
- **How**: take the Laplace transform of the equations with zero initial values and find *P*(*s*) = *Y*(*s*)/*U*(*s*). Compare the denominator with the standard forms *s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup> or (*T*<sub>1</sub>*s* + 1)(*T*<sub>2</sub>*s* + 1) to read each quantity.
- **Check**: **Use this plant** sets the model with those parameters; compare with the formulas of its card.

<!-- BEGIN:exq_physical -->
**Example** (exercise number 1)

**Problem**

Mass–spring–damper: Mass $m$ [kg] = 1, Spring constant $k$ [N/m] = 4, Damping coefficient $c$ [N·s/m] = 1.6

**Step 1.** Transfer function from the equations (Laplace transform with zero initial values):

$$\begin{gathered}(ms^2+cs+k)\,Y(s)=U(s)\\P(s)=\dfrac{Y(s)}{U(s)}=\dfrac{1}{ms^2+cs+k}\\=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}\\K=\dfrac{1}{k},\quad \omega_n=\sqrt{\dfrac{k}{m}},\quad \zeta=\dfrac{c}{2\sqrt{mk}}\end{gathered}$$

**Step 2.** With the values of the parameters:

$$P(s)=\dfrac{1}{s^{2} + 1.6s + 4}$$

**Step 3.** Read the quantities asked from the transfer function:

$$K=\dfrac{1}{k}=0.25,\quad \omega_n=\sqrt{\dfrac{k}{m}}=2,\quad \zeta=\dfrac{c}{2\sqrt{mk}}=0.4$$

**Answers** DC gain K = P(0) = 0.25, Natural frequency ωn [rad/s] = 2, Damping ratio ζ = 0.4
<!-- END:exq_physical -->

![The exercise on the transfer function of a physical model](img/quiz-physical.en.webp)

<a id="fig-quiz-physical"></a>**Figure 8.5** The problem of the self-check exercise "Transfer function of a physical model" (exercise number 1). Numbers: ① the figure and the equation of the model, ② the values of the parameters.

#### Block diagram reduction

- **Problem**: one of five block diagrams with series, parallel and feedback connections, minor loops and feedforward paths, and its blocks *G*<sub>1</sub>(*s*), *G*<sub>2</sub>(*s*), … (Figure [8.6](#fig-quiz-blocks)).
- **Answers**: the numerator and denominator of *Y*(*s*)/*R*(*s*), as polynomials in *s* written as for a transfer function (e.g. `(s+1)(s+2)+3` or `[1 3 5]`). Any equivalent form is right; nothing needs to cancel.
- **How**: reduce from the inside with the rules *G*<sub>1</sub>*G*<sub>2</sub> (series), *G*<sub>1</sub> + *G*<sub>2</sub> (parallel) and *G*/(1 + *GH*) (feedback); move a summing point before reducing a feedforward path.
- **Check**: the steps show the order of the reduction and each formula (**Use this plant** is not offered for this kind).

<!-- BEGIN:exq_blocks -->
**Example** (exercise number 3)

**Problem**

The blocks (the diagram is in the figure below): $G_1(s)=\dfrac{3}{s + 5}$, $H_1(s)=1$, $G_2(s)=\dfrac{1}{s}$, $H_2(s)=5$

**Step 1.** Reduce each loop with the feedback rule G/(1 + GH):

$$\dfrac{G_1}{1+G_1H_1},\quad \dfrac{G_2}{1+G_2H_2}$$

**Step 2.** Multiply the two reduced blocks in series:

$$\dfrac{Y(s)}{R(s)}=\dfrac{G_1G_2}{(1+G_1H_1)(1+G_2H_2)}$$

**Step 3.** Substitute the blocks and clear the fractions inside:

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Step 4.** Cancel the common factors, if any (also a common factor of all the coefficients):

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Answers** Numerator of Y(s)/R(s) = $3$, Denominator of Y(s)/R(s) = $s^{2} + 13s + 40$
<!-- END:exq_blocks -->

![The block diagram reduction exercise](img/quiz-blocks.en.webp)

<a id="fig-quiz-blocks"></a>**Figure 8.6** The problem of the self-check exercise "Block diagram reduction" (exercise number 3). Numbers: ① the blocks, ② the block diagram (two loops in series: *G*<sub>1</sub> with *H*<sub>1</sub>, *G*<sub>2</sub> with *H*<sub>2</sub>).

#### Transient response of a second-order system

- **Problem**: a closed loop *T*(*s*) = ω<sub>n</sub><sup>2</sup>/(*s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup>) in numbers (ζ = 0.1–0.8, ω<sub>n</sub> = 1–10 rad/s).
- **Answers**: ζ, ω<sub>n</sub>, the maximum overshoot [%], the peak time and the settling time 4/(ζω<sub>n</sub>).
- **How**: compare the denominator with the standard form for ω<sub>n</sub> and ζ, then use 100e<sup>−πζ/√(1−ζ²)</sup> %, π/(ω<sub>n</sub>√(1−ζ²)) and 4/(ζω<sub>n</sub>).
- **Check**: **Use this plant** closes the loop ω<sub>n</sub><sup>2</sup>/(*s*(*s* + 2ζω<sub>n</sub>)) with P control (*K*<sub>P</sub> = 1), so the closed loop is *T*(*s*); compare with the response metrics (the formula of the settling time is an estimate) (Figure [8.7](#fig-quiz-second)).

<!-- BEGIN:exq_second -->
**Example** (exercise number 1)

**Problem**

$$T(s)=\dfrac{16}{s^{2} + 3.2s + 16}$$

**Step 1.** Compare the denominator with s² + 2ζωn s + ωn²:

$$\omega_n^2=16\ \Rightarrow\ \omega_n=4,\qquad 2\zeta\omega_n=3.2\ \Rightarrow\ \zeta=0.4$$

**Step 2.** The maximum overshoot:

$$100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}=25.38\ \%$$

**Step 3.** The peak time:

$$t_p=\dfrac{\pi}{\omega_n\sqrt{1-\zeta^2}}=0.8569\ {\rm s}$$

**Step 4.** The settling time (2 %):

$$t_s\approx\dfrac{4}{\zeta\omega_n}=2.5\ {\rm s}$$

**Answers** Damping ratio ζ = 0.4, Natural frequency ωn [rad/s] = 4, Maximum overshoot [%] = 25.38, Peak time [s] = 0.8569, Settling time 4/(ζωn) [s] = 2.5
<!-- END:exq_second -->

![Checking the second-order transient response](img/quiz-second.en.webp)

<a id="fig-quiz-second"></a>**Figure 8.7** The time response after **Use this plant** in "Transient response of a second-order system" (exercise number 1). Numbers: ① the peak 1.25 at *t* = 0.857 s (the peak time of the formula), ② the maximum overshoot 25.6 % (25.4 % by the formula), ③ the settling time (±2 %) 2.10 s (the formula 4/(ζω<sub>n</sub>) = 2.5 s is an estimate).

#### Poles and step responses

- **Problem**: the poles of a second-order system, and the unit step responses of four systems of different ζ and ω<sub>n</sub>, numbered 1 to 4.
- **Answers**: the number of the response of the system whose poles are drawn.
- **How**: the size of the real part ζω<sub>n</sub> tells how fast the response decays, the imaginary part ω<sub>d</sub> how fast it oscillates, and the angle from the origin the damping ratio. Two poles on the real axis give a response without oscillation.

<!-- BEGIN:exq_poles -->
**Example** (exercise number 1)

**Problem**

(ζ, ω<sub>n</sub>) of the four systems: 1: (0.15, 1), 2: (1.5, 1), 3: (0.4, 1), 4: (1.5, 3). The poles drawn: $s=-0.15+j0.9887,\ -0.15-j0.9887$

**Step 1.** The poles are -0.15 ± j0.9887: their distance from the origin is ωn = 1 and cos θ = ζ = 0.15 (θ from the negative real axis).

**Step 2.** The overshoot is 62.09 %, and the response settles in about 4/(ζωn) = 26.67 s.

**Step 3.** Response 1 has this overshoot and speed.

**Answers** Number of the matching step response = 1
<!-- END:exq_poles -->

![The exercise on poles and step responses](img/quiz-poles.en.webp)

<a id="fig-quiz-poles"></a>**Figure 8.8** The plots of the self-check exercise "Poles and step responses" (exercise number 1). Numbers: ① the poles drawn, −0.15 ± *j*0.989, ② the response of their system, 1 (an overshoot of 62 %, an oscillation that decays slowly).

#### Partial fractions and the step response

- **Problem**: *G*(*s*) = *K*/((*s* + *a*)(*s* + *b*)) or *K*(*s* + *z*)/((*s* + *a*)(*s* + *b*)).
- **Answers**: the coefficients of the unit step response *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup>, and its value *y*(1) at *t* = 1 s.
- **How**: expand *Y*(*s*) = *G*(*s*)/*s* = *A*<sub>0</sub>/*s* + *A*<sub>1</sub>/(*s* + *a*) + *A*<sub>2</sub>/(*s* + *b*); each coefficient is *Y*(*s*) times its factor at that pole (the residue). *A*<sub>0</sub> is the final value *G*(0), and *A*<sub>0</sub> + *A*<sub>1</sub> + *A*<sub>2</sub> = *y*(0) = 0 checks the result.
- **Check**: **Use this plant** draws the unit step response of the plant alone in the time response, where *y*(1) and the final value can be read (the tab **Modes** shows the terms of the closed loop, not of this problem) (Figure [8.9](#fig-quiz-pfrac)).

<!-- BEGIN:exq_pfrac -->
**Example** (exercise number 1)

**Problem**

$$G(s)=\dfrac{12(s+3)}{(s+1)(s+4)}$$

The form of the answer: $y(t)=A_0+A_1e^{-1t}+A_2e^{-4t}$

**Step 1.** The step response is Y(s) = G(s)/s; expand it in partial fractions:

$$\begin{aligned}Y(s)&=\dfrac{12s + 36}{s(s+1)(s+4)}\\&=\dfrac{A_0}{s}+\dfrac{A_1}{s+1}+\dfrac{A_2}{s+4}\end{aligned}$$

**Step 2.** Each coefficient: multiply Y(s) by its factor and put s at that pole (the cover-up rule).

$$\begin{aligned}A_0&=\left.\dfrac{12s + 36}{(s+1)(s+4)}\right|_{s=0}=9\\A_1&=\left.\dfrac{12s + 36}{s(s+4)}\right|_{s=-1}=-8\\A_2&=\left.\dfrac{12s + 36}{s(s+1)}\right|_{s=-4}=-1\end{aligned}$$

**Step 3.** The inverse Laplace transform of each term (1/s → 1, 1/(s + a) → e^(−at)):

$$y(t)=9-8e^{-t}-e^{-4t}$$

**Step 4.** At t = 1 s:

$$y(1)=9-8e^{-1}-e^{-4}=6.039$$

**Answers** A0 = y(∞) = 9, A1 (coefficient of e^(−at)) = -8, A2 (coefficient of e^(−bt)) = -1, y(1) = 6.039
<!-- END:exq_pfrac -->

![Checking the partial fractions](img/quiz-pfrac.en.webp)

<a id="fig-quiz-pfrac"></a>**Figure 8.9** The time response after **Use this plant** in "Partial fractions and the step response" (exercise number 1): the unit step response of the plant alone *G*(*s*) = 12(*s*+3)/((*s*+1)(*s*+4)). Numbers: ① *y*(1) = 6.04, ② the final value *A*<sub>0</sub> = *G*(0) = 9.

#### Routh table

- **Problem**: the characteristic equation 1 + *K*/*D*(*s*) = 0 (*D*(*s*) of order 3 or 4) and its polynomial for a given *K*.
- **Answers**: the first column of the Routh table for that *K*, its sign changes (the closed-loop poles in the right half-plane), and the largest *K* for a stable closed loop.
- **How**: make the Routh table and count the sign changes of the first column. For the limit, write the first column in *K* and find where it is all positive.
- **Check**: **Use this plant** sets that *K*; compare with the table of the panel **Routh–Hurwitz test**.

<!-- BEGIN:exq_routh -->
**Example** (exercise number 1)

**Problem**

$$1+\dfrac{K}{D(s)}=0,\quad D(s)=s(s+1)(s+2),\quad K=9.7:\ s^{3} + 3s^{2} + 2s + 9.7=0$$

**Step 1.** The characteristic equation with K = 9.7:

$$s^{3} + 3s^{2} + 2s + 9.7=0$$

**Step 2.** The first two rows are its coefficients taken alternately; each further entry is made from the two rows above it.

$$b_1=\dfrac{a_1a_2-a_0a_3}{a_1},\quad b_2=\dfrac{a_1a_4-a_0a_5}{a_1},\ \ldots$$

**Step 3.** The Routh table:

$$\begin{array}{l|rr}s^{3} & 1 & 2\\s^{2} & 3 & 9.7\\s^{1} & -1.233 & 0\\s^{0} & 9.7 & 0\end{array}$$

**Step 4.** The first column is 1, 3, -1.233, 9.7: it changes sign 2 times, so 2 closed-loop poles are in the right half-plane.

**Step 5.** With K as a variable, the first column stays positive only for 0 < K < 6; at K = 6 a row becomes zero and the closed loop has poles on the imaginary axis.

**Answers** First column, row s³ = 1, First column, row s² = 3, First column, row s¹ = -1.233, First column, row s⁰ = 9.7, Number of sign changes = 2, Stable for 0 < K < = 6
<!-- END:exq_routh -->

#### Steady-state error

- **Problem**: the loop *L*(*s*) of a unity feedback system (of type 0, 1 or 2; the closed loop is stable).
- **Answers**: the type and the errors to a unit step, ramp and parabola of the reference; enter ∞ for an error that grows without bound.
- **How**: the type is the number of poles at the origin. From the error constants *K*<sub>p</sub> = *L*(0), *K*<sub>v</sub> = lim *sL*(*s*) and *K*<sub>a</sub> = lim *s*<sup>2</sup>*L*(*s*), the errors are 1/(1 + *K*<sub>p</sub>), 1/*K*<sub>v</sub> and 1/*K*<sub>a</sub>.
- **Check**: after **Use this plant**, compare with the panel **Steady-state error**.

<!-- BEGIN:exq_sse -->
**Example** (exercise number 1)

**Problem**

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Step 1.** L(s) has 0 pole(s) at the origin, so the system is of type 0.

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Step 2.** The error constants:

$$K_p=\lim_{s\to0}L(s)=5,\quad K_v=\lim_{s\to0}sL(s)=0,\quad K_a=\lim_{s\to0}s^2L(s)=0$$

**Step 3.** The steady-state errors:

$$e_{\rm step}=\dfrac{1}{1+K_p}=0.1667,\quad e_{\rm ramp}=\dfrac{1}{K_v}=\infty,\quad e_{\rm parabola}=\dfrac{1}{K_a}=\infty$$

**Answers** System type = 0, Steady-state error to a unit step = 0.1667, Steady-state error to a unit ramp = ∞, Steady-state error to a unit parabola = ∞
<!-- END:exq_sse -->

#### Steady-state response to a sine input

- **Problem**: a stable *G*(*s*) (a first-order lag, two lags or a second-order system) and the input *u*(*t*) = *A* sin ω*t*.
- **Answers**: the amplitude ratio \|*G*(*j*ω)\|, the amplitude of the output and the phase shift ∠*G*(*j*ω) [°] (negative for a lag).
- **How**: in the steady state the output is *A*\|*G*(*j*ω)\| sin(ω*t* + ∠*G*(*j*ω)). Put *s* = *j*ω, multiply the magnitudes of the factors and add their phases; a lag 1/(*Ts* + 1) has the magnitude 1/√(1 + (ω*T*)<sup>2</sup>) and the phase −arctan ω*T*.
- **Check**: **Use this plant** makes *A* sin ω*t* the reference of the plant alone and opens the tab **Sine input** under the Bode plot, where the simulated amplitude ratio and phase shift stand beside the answers (Figure [8.10](#fig-quiz-sine)).

<!-- BEGIN:exq_sine -->
**Example** (exercise number 1)

**Problem**

$$G(s)=\dfrac{5}{(s+1)(0.1s+1)},\quad u(t)=2\sin 0.5t$$

**Step 1.** In the steady state the output of a stable system is a sine of the same frequency, scaled by \|G(jω)\| and shifted by ∠G(jω):

$$y(t)=A\,|G(j\omega)|\sin\bigl(\omega t+\angle G(j\omega)\bigr)$$

**Step 2.** Put s = jω with ω = 0.5 rad/s:

$$|G(j\omega)|=\dfrac{5}{\sqrt{1+(0.5/1)^2}\sqrt{1+(0.5/10)^2}}=4.467$$

**Step 3.** The phase:

$$\angle G(j\omega)=-\arctan\dfrac{0.5}{1}-\arctan\dfrac{0.5}{10}=-29.43^\circ$$

**Step 4.** The output:

$$y(t)=2\cdot4.467\,\sin(0.5t-0.5136)=8.933\sin(0.5t-0.5136)$$

**Answers** Amplitude ratio \|G(jω)\| = 4.467, Amplitude of the output = 8.933, Phase shift ∠G(jω) [°] = -29.43
<!-- END:exq_sine -->

![Checking the steady-state sine response](img/quiz-sine.en.webp)

<a id="fig-quiz-sine"></a>**Figure 8.10** The Bode plot and the tab **Sine input** after **Use this plant** in "Steady-state response to a sine input" (exercise number 1; *G*(*s*) = 5/((*s*+1)(0.1*s*+1)), *u* = 2 sin 0.5*t*). Numbers: ① the gain 13.0 dB at ω = 0.5 rad/s (\|*G*(*j*ω)\| = 4.47), ② the phase −29.4°, ③ the simulated amplitude ratio and phase shift (as on the Bode plot).

#### Asymptotes of the Bode plot

- **Problem**: *L*(*s*) = *K*/*s*<sup>*m*</sup> (*m* = 0 or 1) times two first-order lags and, half of the time, a first-order lead.
- **Answers**: the slope at low frequencies, the gain [dB] of the low-frequency asymptote at ω = 1 rad/s, the break frequencies (separated by commas) and the slope at high frequencies.
- **How**: write each factor as (*s*/ω<sub>b</sub> + 1): ω<sub>b</sub> is its break frequency. The low-frequency asymptote is *K*/ω<sup>*m*</sup>, with the slope −20*m* dB/dec and the gain 20 log<sub>10</sub>*K* at ω = 1. At each break the slope changes by −20 dB/dec for a pole and by +20 dB/dec for a zero.
- **Check**: after **Use this plant**, compare with the asymptotes drawn on the Bode plot and the tab **Break frequencies** under it (Figure [8.11](#fig-quiz-asym)).

<!-- BEGIN:exq_asym -->
**Example** (exercise number 1)

**Problem**

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Step 1.** Write each factor as (s/ωb + 1) = (Ts + 1) with T = 1/ωb: the break frequencies are 0.1, 1, 5 rad/s.

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Step 2.** Below the lowest break frequency, L(jω) ≈ K/(jω)^m: the asymptote falls by 20m = 20 dB/dec and passes 20 log₁₀ K = 40 dB at ω = 1 rad/s.

**Step 3.** At each break frequency the slope changes by −20 dB/dec for a pole and by +20 dB/dec for a zero. The slope after each [dB/dec]:

$$\omega=0.1:\ -40,\quad \omega=1:\ -20,\quad \omega=5:\ -40$$

**Step 4.** Above the highest break frequency the slope is -40 dB/dec.

**Answers** Slope at low frequencies [dB/dec] = -20, Gain of the low-frequency asymptote at ω = 1 rad/s [dB] = 40, Break frequencies [rad/s] = 0.1, 1, 5, Slope at high frequencies [dB/dec] = -40
<!-- END:exq_asym -->

![Checking the asymptotes](img/quiz-asym.en.webp)

<a id="fig-quiz-asym"></a>**Figure 8.11** The Bode plot with the curve **L asymptotes** and the tab **Break frequencies** after **Use this plant** in "Asymptotes of the Bode plot" (exercise number 1; *L*(*s*) = 100(*s*+1)/(*s*(10*s*+1)(0.2*s*+1))). Numbers: ① the break at 0.1 rad/s (the slope −20 → −40 dB/dec), ② the break at 1 rad/s (a zero: −40 → −20), ③ the break at 5 rad/s (−20 → −40), ④ the table of breaks and slopes.

#### Nyquist stability criterion

- **Problem**: *L*(*s*) and its Nyquist plot (ω > 0 solid with arrows, ω < 0 dashed, −1 marked); some loops have a pole in the right half-plane.
- **Answers**: the number *P* of open-loop poles in the right half-plane, the clockwise encirclements *N* of −1 (counterclockwise ones count as negative) and the number *Z* = *N* + *P* of closed-loop poles in the right half-plane.
- **How**: count *P* from the denominator of *L*(*s*). Count *N* from the directions in which the plot crosses a ray from −1 to the right. The closed loop is stable when *Z* = 0.
- **Check**: after **Use this plant**, compare with the tab **Nyquist criterion** under the Nyquist plot.

<!-- BEGIN:exq_nyquist -->
**Example** (exercise number 1)

**Problem**

$$L(s)=\dfrac{9.3}{(s-1)(s+6)}$$

**Step 1.** The poles of L(s) are -6, 1: P = 1 of them are in the right half-plane.

**Step 2.** The plot starts at L(j0) = -1.55 and does not cross the negative real axis anywhere else; compare this point with −1.

**Step 3.** Following the plot from ω = −∞ to ∞, it goes around −1 N = -1 times clockwise (a negative number: counterclockwise).

**Step 4.** Z = N + P = 0: the closed loop is stable.

**Answers** Open-loop poles in the right half-plane P = 1, Clockwise encirclements of −1 N = -1, Closed-loop poles in the right half-plane Z = 0
<!-- END:exq_nyquist -->

![The exercise on the Nyquist stability criterion](img/quiz-nyquist.en.webp)

<a id="fig-quiz-nyquist"></a>**Figure 8.12** The problem and plot of the self-check exercise "Nyquist stability criterion" (exercise number 1). Numbers: ① the problem *L*(*s*) (one pole in the right half-plane: *P* = 1), ② the point −1 (encircled once counterclockwise: *N* = −1, *Z* = 0).

#### Stability margins from the Bode plot

- **Problem**: the Bode plot of a hidden loop (with lines at 0 dB and −180°); hovering reads ω, the gain and the phase.
- **Answers**: the gain margin [dB] (within 1 dB), the phase crossover frequency, the phase margin [°] (within 3°) and the gain crossover frequency (within 10 %).
- **How**: at the frequency where the gain is 0 dB (gain crossover) read the phase and add 180° for the phase margin; at the frequency where the phase is −180° (phase crossover) read the gain and change its sign for the gain margin.
- **Check**: after **Use this plant**, compare with the tab **Stability margins** under the Bode plot.

<!-- BEGIN:exq_margins -->
**Example** (exercise number 1)

**Problem**

The card draws the Bode plot of this loop (without its formula).

$$L(s)=\dfrac{8.5}{2.621s^{3} + 8.982s^{2} + 6.19s + 1}$$

**Step 1.** Find the gain crossover frequency, where the gain is 0 dB: ωgc = 0.9843 rad/s.

**Step 2.** The phase there is -155°, so the phase margin is 180° + (-155°) = 25.01°.

**Step 3.** Find the phase crossover frequency, where the phase is −180°: ωpc = 1.537 rad/s.

**Step 4.** The gain there is -7.525 dB, so the gain margin is 0 dB − (-7.525 dB) = 7.525 dB.

**Answers** Gain margin [dB] = 7.525, Phase crossover frequency ωpc [rad/s] = 1.537, Phase margin [°] = 25.01, Gain crossover frequency ωgc [rad/s] = 0.9843
<!-- END:exq_margins -->

![The exercise on the stability margins from the Bode plot](img/quiz-margins.en.webp)

<a id="fig-quiz-margins"></a>**Figure 8.13** The plots of the self-check exercise "Stability margins from the Bode plot" (exercise number 1). Numbers: ① the gain crossover (0 dB at ω = 0.984 rad/s), ② the phase there, −155° (phase margin 25.0°), ③ the phase crossover (−180° at ω = 1.54 rad/s), ④ the gain there, −7.53 dB (gain margin 7.53 dB).

#### Construction rules of the root locus

- **Problem**: a loop such as *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) with its poles (×) and zeros (○).
- **Answers**: the centroid and angles of the asymptotes, the breakaway and break-in points on the real axis, and the ω where the locus crosses the imaginary axis with its *K* (empty when it does not). Several values are separated by commas.
- **How**: the centroid is (sum of poles − sum of zeros)/(*n* − *m*) and the angles 180°(2*k* + 1)/(*n* − *m*); the breakaway points are the real roots of d*K*/d*s* = 0 that lie on the locus; the crossing is found with the Routh table.
- **Check**: after **Use this plant**, compare with the root locus on the pole-zero map and the tab **Locus rules** under it.

<!-- BEGIN:exq_locus -->
**Example** (exercise number 1)

**Problem**

$$L(s)=\dfrac{K}{s(s+1)(s+2)(s+4)}$$

**Step 1.** Poles: -4, -2, -1, 0; zeros: —. With n − m = 4, the locus has 4 asymptotes.

**Step 2.** The centroid of the asymptotes is (sum of the poles − sum of the zeros)/(n − m):

$$\sigma=\dfrac{-7-(0)}{4}=-1.75$$

**Step 3.** The angles of the asymptotes are (2k + 1)·180°/(n − m): 45, 135, -135, -45°.

**Step 4.** Breakaway and break-in points: the roots of dK/ds = 0 with K(s) = −D(s)/N(s) that lie on the locus of the real axis: -3.326, -0.3927.

**Step 5.** Put s = jω into D(s) + K N(s) = 0 (or use the row of zeros of the Routh table): the real and imaginary parts vanish at ω = 1.069 rad/s with K = 14.69.

**Answers** Centroid of the asymptotes σ = -1.75, Angles of the asymptotes [°] = 45, 135, -135, -45, Breakaway and break-in points = -3.326, -0.3927, Imaginary-axis crossing ω [rad/s] = 1.069, Gain K at the crossing = 14.69
<!-- END:exq_locus -->

![The exercise on the construction rules of the root locus](img/quiz-locus.en.webp)

<a id="fig-quiz-locus"></a>**Figure 8.14** The problem and plot of the self-check exercise "Construction rules of the root locus" (exercise number 1). Numbers: ① the problem *L*(*s*), ② one of the poles (×), −4. The poles are 0, −1, −2 and −4, with no zeros.

#### Gain on the root locus

- **Problem**: the root locus (*K* from 0 to ∞) of *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) or *K*/(*s*(*s* + *a*)(*s* + *b*)(*s* + *c*)) and the line of a damping ratio ζ (Figure [8.15](#fig-quiz-rlgain)).
- **Answers**: the closed-loop pole *s* = σ + *j*ω<sub>d</sub> where the line meets the locus (nearest to the origin), and its gain *K* (within 3 %).
- **How**: the line of ζ makes the angle arccos ζ with the negative real axis. Find the point of the line where the angles of the vectors from the poles add up to 180° (the angle condition); *K* is the product of the distances from the poles to it (the magnitude condition \|*L*(*s*)\| = 1).
- **Check**: **Use this plant** sets P control with that *K*, so the pole-zero map shows the closed-loop poles on the line of ζ.

<!-- BEGIN:exq_rlgain -->
**Example** (exercise number 1)

**Problem**

$$L(s)=\dfrac{K}{s(s+1)(s+3)(s+4)},\quad \zeta=0.4$$

**Step 1.** The poles with damping ratio ζ lie on the line from the origin at the angle θ = arccos ζ = 66.4° from the negative real axis:

$$s=r\left(-0.4+j\,0.9165\right),\quad r>0$$

**Step 2.** The angle condition: the angles from the poles of L(s) to s add up to 180°. Moving along the line, it holds at s = -0.2873 + j0.6583:

$$\begin{gathered}\angle s+\angle (s+1)+\angle (s+3)+\angle (s+4)\\=113.6^\circ+42.7^\circ+13.6^\circ+10.1^\circ=180^\circ\end{gathered}$$

**Step 3.** The magnitude condition \|L(s)\| = 1: K is the product of the distances from the poles to s.

$$\begin{gathered}K=|s||(s+1)||(s+3)||(s+4)|\\=0.7182\cdot0.9702\cdot2.791\cdot3.771=7.335\end{gathered}$$

**Answers** Real part σ of the pole = -0.2873, Imaginary part ωd of the pole = 0.6583, Gain K = 7.335
<!-- END:exq_rlgain -->

![The gain on the root locus exercise](img/quiz-rlgain.en.webp)

<a id="fig-quiz-rlgain"></a>**Figure 8.15** The problem and plot of the self-check exercise "Gain on the root locus" (exercise number 1): the root locus (blue) of *L*(*s*) and the line of ζ = 0.4 (dashed). Numbers: ① the problem *L*(*s*) and ζ, ② where the locus meets the line (the answer: the pole −0.287 + *j*0.658 with *K* = 7.33).

### 8.3 Design tasks

The card **Design tasks** makes a plant and specifications from the **Exercise number**. Table [8.3](#tab-kinds-design-task) lists the kinds.

| Kind | Plant and conditions | Specifications | Example design |
|---|---|---|---|
| Specifications of the step response | a first-order lag with dead time, or a second- or third-order lag | overshoot, settling time, steady-state error | PID (IMC rule) |
| Stability margins and settling time | as above | phase margin, gain margin, settling time | PI (IMC rule) |
| Lead and lag compensator | a type 1 plant (a pole at the origin) | phase margin, velocity error constant *K*<sub>v</sub> (the error to a unit ramp is 1/*K*<sub>v</sub>) | lead compensator (section [7.3](#73-lead-and-lag-compensator-design)) |
| Disturbance rejection | a step disturbance at the plant input after the reference has settled | the largest deviation and the recovery time after the disturbance, phase margin | PID (CHR rule for disturbances) |
| Two-degree-of-freedom control | the same disturbance; the 2-DOF PID on with *b* = *c* = 1 | overshoot to the reference, deviation and recovery time | the same PID with the weights *b* and *c* = 0 |
| Stabilizing an unstable plant | magnetic levitation or the inverted pendulum with given parameters; the 2-DOF PID on with *b* = *c* = 1 | overshoot, settling time, phase margin | PID with three closed-loop poles at −2*a*, with the weights *b* and *c* = 0 |
| Saturation and anti-windup | \|*u*\| ≤ *u*<sub>max</sub>, the anti-windup off | overshoot, settling time | PI (IMC rule) with the anti-windup |

<a id="tab-kinds-design-task"></a>**Table 8.3** The kinds of design task (*a*: the size of the unstable pole)

1. **Set up the task** sets the plant, a unit step reference, the simulation time, the specifications and the conditions of Table [8.3](#tab-kinds-design-task) (disturbance, saturation, 2-DOF PID). The specifications are shown on the plots as with **Design specifications**.
2. Design the controller, of any kind; the aids of chapter [7](#7-design-aids) (auto-tuning, compensator design, sweep) can be used. The 2-DOF weights and the anti-windup may be changed freely.
3. **Grade** checks the closed loop against each specification and shows ✓ or ✗ with the measured value; an unstable closed loop fails all of them. It refuses when the plant, the reference, the simulation time, the disturbance or the saturation is not that of the task.
4. Every task is given only after its example design of Table [8.3](#tab-kinds-design-task) has been checked to meet it; **Show an example design** sets that controller.

![The design task card](img/task-card.en.webp)

<a id="fig-task-card"></a>**Figure 8.16** The design task "Specifications of the step response" (exercise number 2): design a controller for the plant 2e<sup>−2.5*s*</sup>/(5*s*+1) with an overshoot of at most 23 %, a settling time of at most 14 s and a steady-state error of at most 0.01. Numbers: ① exercise number, ② plant and specifications, ③ Set up the task, ④ Grade, ⑤ Show an example design.

Each task follows: what it asks, how to think about it, and its example design.

#### Specifications of the step response

- **Task**: a first-order lag with dead time, or a second- or third-order lag, with limits on the maximum overshoot, the settling time and the steady-state error (at most 0.01).
- **How**: the steady-state error needs an integral term. The overshoot and the settling time are balanced by the size of the gains; the longer the dead time, the less the gain can be raised. The auto-tuning of chapter [7](#7-design-aids) (the IMC rule and others) is a good start (Figure [8.17](#fig-task-time)).
- **Example design**: PID by the IMC rule.

<!-- BEGIN:ext_time -->
**Example** (exercise number 2)

**Problem**

$$P(s)=\dfrac{2}{5s+1}e^{-2.5s}$$

**Right after Set up the task**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Grading:

- ✓ Max overshoot ≤ 23 %: 0 %
- ✗ Settling time (±2%) ≤ 14 s: Not settled
- ✗ Steady-state error \|e\| ≤ 0.01: 0.3333

**The example design**: PID ($K_P$ = 0.96, $K_I$ = 0.15, $K_D$ = 0.96, $N$ = 10). Grading:

- ✓ Max overshoot ≤ 23 %: 15.59 %
- ✓ Settling time (±2%) ≤ 14 s: 10.53 s
- ✓ Steady-state error \|e\| ≤ 0.01: 2.979e-10
<!-- END:ext_time -->

![The example design for the step-response specifications](img/task-time.en.webp)

<a id="fig-task-time"></a>**Figure 8.17** The time response of the example design of the design task "Specifications of the step response" (exercise number 2; the red dashed lines are the specifications). Numbers: ① the peak 1.16, ② the maximum overshoot 15.6 % (at most 23 % asked), ③ the settling time 10.5 s (at most 14 s asked).

#### Stability margins and settling time

- **Task**: the same kinds of plant, with limits on the phase margin, the gain margin and the settling time.
- **How**: a higher gain makes the response faster and the settling time shorter, but takes the stability margins. Tune while watching the Bode plot and its tab **Stability margins** (Figure [8.18](#fig-task-margins)).
- **Example design**: PI by the IMC rule.

<!-- BEGIN:ext_margins -->
**Example** (exercise number 1)

**Problem**

$$P(s)=\dfrac{3}{2s+1}e^{-0.3s}$$

**Right after Set up the task**: PI ($K_P$ = 1, $K_I$ = 0). Grading:

- ✓ Phase margin ≥ 45°: 85.16°
- ✓ Gain margin ≥ 5 dB: 11.38 dB
- ✗ Settling time (±2%) ≤ 4 s: Not settled

**The example design**: PI ($K_P$ = 1.4, $K_I$ = 0.65). Grading:

- ✓ Phase margin ≥ 45°: 54.97°
- ✓ Gain margin ≥ 5 dB: 7.978 dB
- ✓ Settling time (±2%) ≤ 4 s: 2.334 s
<!-- END:ext_margins -->

![The example design for the stability margins](img/task-margins.en.webp)

<a id="fig-task-margins"></a>**Figure 8.18** The Bode plot of the example design of the design task "Stability margins and settling time" (exercise number 1). Numbers: ① the gain crossover ω = 2.09 rad/s, ② the phase there, −125° (phase margin 55.0°), ③ the phase crossover ω = 5.26 rad/s, ④ the gain there, −7.98 dB (gain margin 7.98 dB).

#### Lead and lag compensator

- **Task**: a type 1 plant (a pole at the origin), with limits on the phase margin and the velocity error constant *K*<sub>v</sub> (the error to a unit ramp is 1/*K*<sub>v</sub>). **Set up the task** sets the lead compensator with *K*<sub>c</sub> = 1, *T*<sub>1</sub> = 1, α = 1 (no compensation).
- **How**: choose the gain *K*<sub>c</sub> for *K*<sub>v</sub> first. With that gain the phase margin is short: add phase near the crossover with a lead, or lower the gain at high frequencies with a lag. The card **Lead and lag compensator design** (section [7.3](#73-lead-and-lag-compensator-design)) helps. The tasks are made so that the gain alone does not pass (Figure [8.19](#fig-task-comp)).
- **Example design**: a lead compensator designed as in section [7.3](#73-lead-and-lag-compensator-design).

<!-- BEGIN:ext_comp -->
**Example** (exercise number 1)

**Problem**

$$P(s)=\dfrac{5}{s(0.5s+1)}$$

**Right after Set up the task**: Lead and lag compensator ($K_c$ = 1, $T_1$ = 1, α = 1). Grading:

- ✗ Phase margin ≥ 45°: 34.93°
- ✗ Kv ≥ 50: 5

**The example design**: Lead and lag compensator ($K_c$ = 10, $T_1$ = 0.15, α = 0.18). Grading:

- ✓ Phase margin ≥ 45°: 51.56°
- ✓ Kv ≥ 50: 50
<!-- END:ext_comp -->

![The example lead compensator](img/task-comp.en.webp)

<a id="fig-task-comp"></a>**Figure 8.19** The Bode plot of the example design of the design task "Lead and lag compensator" (exercise number 1; *P*(*s*) = 5/(*s*(0.5*s*+1)), *K*<sub>v</sub> ≥ 50). The gain *K*<sub>c</sub> = 10 alone leaves a phase margin of only 11.4° at the crossover 9.90 rad/s. Numbers: ① the gain crossover with the lead, ω = 15.1 rad/s, ② the phase there, −128.4° (phase margin 51.6°; at least 45° asked), ③ the tab of the stability margins.

#### Disturbance rejection

- **Task**: a step disturbance *d* = 0.5 enters the plant input at *t*<sub>d</sub>, after the response to the reference has settled. Limits on the largest deviation of *y*, the recovery time (back within 2 % of *r*) and the phase margin.
- **How**: the disturbance reaches the output through *P*/(1 + *CP*). A higher gain makes the deviation smaller but takes phase margin; the integral brings the deviation back to 0, and a stronger integral recovers sooner. The deviation and the recovery time are shown in the tab **Response metrics** under the time response (Figure [8.20](#fig-task-dist)).
- **Example design**: PID by the CHR rule for disturbances.

<!-- BEGIN:ext_dist -->
**Example** (exercise number 1)

**Problem**

$$P(s)=\dfrac{3}{(2s+1)(0.42s+1)}$$

a step disturbance *d* = 0.5 at the plant input at 20 s

**Right after Set up the task**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Grading:

- ✓ Phase margin ≥ 20°: 84.65°
- ✗ Max deviation by the disturbance ≤ 0.15: 0.3987
- ✗ Recovery time after the disturbance ≤ 2.5 s: —

**The example design**: PID ($K_P$ = 4.3, $K_I$ = 8.2, $K_D$ = 0.4, $N$ = 10). Grading:

- ✓ Phase margin ≥ 20°: 29.81°
- ✓ Max deviation by the disturbance ≤ 0.15: 0.09605
- ✓ Recovery time after the disturbance ≤ 2.5 s: 1.743 s
<!-- END:ext_dist -->

![The example design for disturbance rejection](img/task-dist.en.webp)

<a id="fig-task-dist"></a>**Figure 8.20** The time response of the design task "Disturbance rejection" (exercise number 1; the disturbance *d* = 0.5 at *t* = 20 s): grey, the P control (*K*<sub>P</sub> = 1) right after Set up the task; blue, the example PID. Numbers: ① with *K*<sub>P</sub> = 1 a deviation of 0.40 stays (no integral to bring it back), ② with the example the deviation is 0.096 (at most 0.15 asked), ③ the largest deviation, ④ the recovery time 1.75 s (at most 2.5 s asked).

#### Two-degree-of-freedom control

- **Task**: the disturbance of the task above, plus a limit on the overshoot to the reference. **Set up the task** turns on the 2-DOF PID with *b* = *c* = 1.
- **How**: a PID tuned for the disturbance overshoots the reference much. The set-point weights *b* (proportional) and *c* (derivative) change only the path of the reference *C*<sub>r</sub>(*s*), not the feedback *C*(*s*), so they lower the overshoot and leave the response to the disturbance as it is (Figure [8.21](#fig-task-tdof)). With *b* = *c* = 1 the task does not pass.
- **Example design**: the PID for the disturbance with the *b* that gives the smallest overshoot and *c* = 0.

<!-- BEGIN:ext_tdof -->
**Example** (exercise number 1)

**Problem**

$$P(s)=\dfrac{2}{(3s+1)(0.64s+1)(0.2s+1)}$$

a step disturbance *d* = 0.5 at the plant input at 50 s, the 2-DOF PID on with *b* = *c* = 1

**Right after Set up the task**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Grading:

- ✓ Max overshoot ≤ 15 %: 0 %
- ✗ Max deviation by the disturbance ≤ 0.15: 0.3533
- ✗ Recovery time after the disturbance ≤ 5 s: —

**The example design**: PID ($K_P$ = 4.2, $K_I$ = 3.4, $K_D$ = 0.92, $N$ = 10, $b$ = 0, $c$ = 0). Grading:

- ✓ Max overshoot ≤ 15 %: 9.51 %
- ✓ Max deviation by the disturbance ≤ 0.15: 0.1087
- ✓ Recovery time after the disturbance ≤ 5 s: 3.683 s
<!-- END:ext_tdof -->

![The time response of the 2-DOF design task](img/task-tdof.en.webp)

<a id="fig-task-tdof"></a>**Figure 8.21** The time response of the design task "Two-degree-of-freedom control" (exercise number 1): grey, the PID with *b* = *c* = 1; blue, the example design (*b* = 0, *c* = 0). Numbers: ① an overshoot of about 51 % with *b* = *c* = 1, ② about 10 % with the weights (at most 15 % asked), ③ the same response to the disturbance at *t* = 50 s (the feedback is unchanged).

#### Stabilizing an unstable plant

- **Task**: stabilize the physical model magnetic levitation or the inverted pendulum, with given parameters, with limits on the overshoot and the settling time of the step response and on the phase margin. **Set up the task** sets the model with those parameters and the 2-DOF PID with *b* = *c* = 1.
- **How**: *P*(*s*) = *b*/(*s*<sup>2</sup> − *a*<sup>2</sup>) has the pole *a* in the right half-plane, which neither P nor PI control can stabilize: the derivative term must add phase. The zeros of the stabilizing PID make the step response overshoot much, and the 2-DOF weights lower it. Check on the pole-zero map that every closed-loop pole is in the left half-plane while tuning (Figure [8.22](#fig-task-unstable)).
- **Example design**: PID with three closed-loop poles at −2*a*, with the weights *b* and *c* = 0.

<!-- BEGIN:ext_unstable -->
**Example** (exercise number 1)

**Problem**

Inverted pendulum on a cart (angle): Cart mass $M$ [kg] = 2, Pendulum mass $m$ [kg] = 0.2, Pendulum length $l$ [m] = 0.5

$$P(s)=\dfrac{1}{s^{2} - 21.58}$$

the 2-DOF PID on with *b* = *c* = 1

**Right after Set up the task**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Grading:

the closed loop is unstable (all fail)

- ✗ Max overshoot ≤ 5 %: 21080 %
- ✗ Settling time (±2%) ≤ 0.7 s: Not settled
- ✗ Phase margin ≥ 45°: ∞

**The example design**: PID ($K_P$ = 280, $K_I$ = 800, $K_D$ = 28, $N$ = 93, $b$ = 0.4, $c$ = 0). Grading:

- ✓ Max overshoot ≤ 5 %: 0.4061 %
- ✓ Settling time (±2%) ≤ 0.7 s: 0.537 s
- ✓ Phase margin ≥ 45°: 54.39°
<!-- END:ext_unstable -->

![The example design for the unstable plant](img/task-unstable.en.webp)

<a id="fig-task-unstable"></a>**Figure 8.22** The time response of the design task "Stabilizing an unstable plant" (exercise number 1; the inverted pendulum, *P*(*s*) = 1/(*s*<sup>2</sup> − 21.58)): grey, the example PID with *b* = *c* = 1; blue, the example design (*b* = 0.4, *c* = 0). Numbers: ① an overshoot of 30.2 % with *b* = *c* = 1, ② 0.4 % with the weights, ③ the maximum overshoot (at most 5 % asked).

#### Saturation and anti-windup

- **Task**: the input is limited to \|*u*\| ≤ *u*<sub>max</sub> (1.2 times its steady value 1/*K*), with limits on the maximum overshoot and the settling time. **Set up the task** turns the anti-windup off.
- **How**: while the input is saturated the integral keeps growing (windup), and the response overshoots and settles late. The anti-windup of the card **Actuator saturation** stops the integration while the input is saturated. A lower gain also lessens the overshoot, but makes the response slower. The plot of the control input *u* shows how long it is saturated (Figure [8.23](#fig-task-sat)).
- **Example design**: PI by the IMC rule with the anti-windup; the same PI does not pass without it.

<!-- BEGIN:ext_sat -->
**Example** (exercise number 1)

**Problem**

$$P(s)=\dfrac{1}{(2s+1)(0.45s+1)(0.14s+1)}$$

the input limited to \|*u*\| ≤ 1.2, the anti-windup off

**Right after Set up the task**: PI ($K_P$ = 1, $K_I$ = 0). Grading:

- ✓ Max overshoot ≤ 5 %: 0 %
- ✗ Settling time (±2%) ≤ 15 s: Not settled

**The example design**: PI ($K_P$ = 4.2, $K_I$ = 1.3, Anti-windup (conditional integration)). Grading:

- ✓ Max overshoot ≤ 5 %: 0 %
- ✓ Settling time (±2%) ≤ 15 s: 10.92 s
<!-- END:ext_sat -->

![The example design with the anti-windup](img/task-sat.en.webp)

<a id="fig-task-sat"></a>**Figure 8.23** The time response of the design task "Saturation and anti-windup" (exercise number 1; \|*u*\| ≤ 1.2): grey, the example PI without the anti-windup; blue, with it. Numbers: ① without the anti-windup an overshoot of 17.3 % (at most 5 % asked), ② the input stays at its limit 1.2, ③ the settling time 10.9 s (at most 15 s asked; 15.9 s without).


## 9. Saving and sharing

### 9.1 Saving a scenario

The card **File › Save and load** saves all settings as a **scenario** with a name and a task or note (shown when it is loaded). The layout can be saved too, and you choose whether to apply it when loading. Table [9.1](#tab-buttons-saving-loading) lists the buttons.

| Button | What it does |
|---|---|
| Save in this browser | saves in this browser; load or delete from the list below |
| Save to a file / Load from a file | a .json file to keep or hand out (a file with several scenarios can be loaded too) |
| Copy as text / Load from text | text to paste into a message or document, and back |
| Copy link | a link that opens the page with the scenario (when the page is served directly) |

<a id="tab-buttons-saving-loading"></a>**Table 9.1** The buttons of saving and loading

![The card of saving and loading](img/scen-card.en.webp)

<a id="fig-scen-card"></a>**Figure 9.1** The card "Save and load". Enter a name and a task or note at the top to save; load a practice scenario from **Examples** below. Numbers: ① name, ② Save in this browser, ③ Copy link, ④ Save to a file, ⑤ lists of saved scenarios and examples.


The list **Examples** has scenarios for practice (chapter [10](#10-trying-the-exercises)). Loading one shows its task above the plots.

### 9.2 Handing out in class

- **Link**: with the task set, press **Copy link** and share it through the learning management system or a message. Opening the link shows the same settings with the task and note. The settings are in the address after `#`, which is not sent to the server.
- **File**: save several scenarios in one .json file to hand out; students load it with **Load from a file**.
- **Text**: paste a short setting into a document with **Copy as text**; students use it with **Load from text**.
- **Exercise number**: exercises and design tasks are fixed by their number, so "Self-check exercises, Routh table, number 12" gives everyone the same problem.

## 10. Trying the exercises

The simulator comes with four practice scenarios. Press **Load** in the list **Examples** of **File › Save and load**; the task appears above the plots. The numbers below are what the simulator shows for the settings described (rounded). The scenarios of sections [10.5](#105-exercise-5-a-non-minimum-phase-plant-and-the-limit-of-speed) to [10.9](#109-exercise-9-level-control-of-two-water-tanks) are not in the list; enter their settings by hand. Sections [10.6](#106-exercise-6-angle-control-of-a-dc-motor) to [10.9](#109-exercise-9-level-control-of-two-water-tanks) use the physical models (section [4.1](#41-plant-ps)) as the plant, to see how the physical parameters act on the response and the design.

Before starting, choose **Show the specifications on the plots** in **Analysis & design › Design specifications** and add the plots you need from **Plots to show**. To compare with the response before a change, press **File › Compare & reset › Hold current response** first.

### 10.1 Exercise 1: PID control of a third-order plant

Plant 1/(*s*+1)<sup>3</sup>, PID (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.3, *K*<sub>D</sub> = 0.5). Specifications: overshoot at most 12 %, settling time at most 10 s, phase margin at least 45° (and gain margin at least 6 dB).

**Controller and structure of the system**: a PID controller, with a first-order filter of coefficient *N* on the derivative (*N* = 20, the default):

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s^2+(K_PN+K_I)s+K_IN}{s(s+N)}
$$

With the first settings, *C*(*s*) = 1 + 0.3/*s* + 10*s*/(*s* + 20) = (11*s*<sup>2</sup> + 20.3*s* + 6)/(*s*(*s* + 20)). The system is a one-degree-of-freedom feedback loop (Figure [10.1](#fig-diag-ex1)).

![The block diagram of exercise 1](img/diag-ex1.en.webp)

<a id="fig-diag-ex1"></a>**Figure 10.1** The block diagram of exercise 1 (panel **Block diagram**). The error *e* = *r* − *y* goes into *C*(*s*), whose output *u* drives *P*(*s*).

1. Add the **Bode plot**. At first the overshoot is 0 % and the phase margin about 88°, but the settling time is about 15 s (✗): stable but slow. Figure [10.2](#fig-ex1-bode) shows the Bode plot and the margins.

![A figure of exercise 1](img/ex1-bode.en.webp)

<a id="fig-ex1-bode"></a>**Figure 10.2** The Bode plot of *L*(*j*ω) with the first setting (*K*<sub>I</sub> = 0.3) and the tab **Stability margins**. Numbers: ① gain crossover frequency ω<sub>gc</sub> ≈ 0.36 rad/s (gain 0 dB), ② the phase there, about −92° (phase margin about 88° = 180° − 92°), ③ phase crossover frequency ω<sub>pc</sub> ≈ 4.9 rad/s (phase −180°), ④ the gain there, about −33 dB (gain margin about 33 dB), ⑤ list of the margins.

2. Raise *K*<sub>I</sub> from 0.3 to 0.4. The settling time becomes about 8.4 s and every specification is ✓ (phase margin about 76°, Figure [10.3](#fig-ex1-time)).

![Time response of exercise 1](../../src/help-img/ex1-time.en.webp)

<a id="fig-ex1-time"></a>**Figure 10.3** *K*<sub>I</sub> = 0.4 (blue) against the first setting *K*<sub>I</sub> = 0.3 (gray, held). The red dashed line is the overshoot limit, the green dotted lines the settling band. The metrics under the plot get ✓.

3. Compare with the tuning rules (**Analysis & design › Auto-tuning (tuning rules)**, controller type PID, **Apply to the controller**). Table [10.1](#tab-exercise-1-tuning-rules) gives the results.

| Rule | Overshoot | Settling time | Phase margin |
|---|---|---|---|
| Ziegler–Nichols (step response) | about 55 % | about 13 s | about 21° |
| CHR (set-point, 0% overshoot) | about 11 % | about 7.3 s | about 52° |
| IMC | about 15 % | about 11 s | about 48° |

<a id="tab-exercise-1-tuning-rules"></a>**Table 10.1** Exercise 1: tuning rules for PID compared

Only CHR (set-point, 0% overshoot) meets every specification (its overshoot of about 11 % is within the 12 % limit). Ziegler–Nichols aims at a fast response with a quarter decay ratio, so its overshoot is large and its phase margin small.

### 10.2 Exercise 2: PI control of a plant with dead time

Plant *e*<sup>−*s*</sup>/(2*s*+1), PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2). Specifications: phase margin at least 60°, gain margin at least 6 dB, peak sensitivity Ms at most 1.6.

**Controller and structure of the system**: a PI controller:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_Ps+K_I}{s}
$$

With the first settings *C*(*s*) = (0.5*s* + 0.2)/*s*, and with the setting chosen in step 2 (0.7*s* + 0.4)/*s*. The plant has a dead time: *P*(*s*) = e<sup>−*s*</sup>/(2*s* + 1) (Figure [10.4](#fig-diag-ex2)).

![The block diagram of exercise 2](img/diag-ex2.en.webp)

<a id="fig-diag-ex2"></a>**Figure 10.4** The block diagram of exercise 2: the same structure as exercise 1, with a dead time in *P*(*s*).

1. Add the **Bode plot** and the **Nyquist plot** (with the 1/Ms circle). The margins are large (phase margin about 83°, Ms about 1.22) but the response is slow (settling time about 19 s).
2. Set *K*<sub>P</sub> = 0.7, then check **Analysis & design › Parameter sweep**, choose *K*<sub>I</sub> and enter the values `0.2, 0.3, 0.4, 0.5, 0.6`. A line of its own color is overlaid for each value, and the sweep table compares them (Figure [10.6](#fig-ex2-table)). Figure [10.5](#fig-ex2-time) compares the time response with *K*<sub>I</sub> = 0.4 and the first setting.

![A figure of exercise 2](img/ex2-time.en.webp)

<a id="fig-ex2-time"></a>**Figure 10.5** *K*<sub>P</sub> = 0.7, *K*<sub>I</sub> = 0.4 (blue) against the first setting *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2 (grey, held). Numbers: ① the slow response of the first setting (settling time about 19 s), ② the faster response (overshoot about 2.5 %), ③ settling time (about 8.8 s).


![The sweep table](../../src/help-img/ex2-table.en.webp)

<a id="fig-ex2-table"></a>**Figure 10.6** The sweep table (*K*<sub>P</sub> = 0.7). PM is the phase margin, GM the gain margin; the last column tells whether every specification is met.

With *K*<sub>I</sub> = 0.4 the settling time is about 8.8 s, the phase margin about 64° and Ms 1.41. From 0.5 the phase margin falls below 60° (about 55°), and at 0.6 Ms also exceeds 1.6 (1.70). 0.2 meets every specification but is slow (about 22 s). The larger *K*<sub>I</sub>, the closer the Nyquist curve comes to −1 (Figure [10.7](#fig-ex2-nyq)). Click the row of 0.4 to use it: the fastest setting that meets every specification.

![The swept Nyquist plot](../../src/help-img/ex2-nyq.en.webp)

<a id="fig-ex2-nyq"></a>**Figure 10.7** The Nyquist plot near −1 (zoomed with the wheel). The purple circle has the radius 1/Ms of the current setting, the green dotted circle that of the specification Ms = 1.6.

3. For comparison, among the PI tuning rules Ziegler–Nichols (step response) gives Ms about 2.3 and a gain margin of about 5.7 dB (✗), CHR (set-point, 0% overshoot) meets everything but is slower (about 12 s), and IMC gives Ms about 2.0 (✗).

### 10.3 Exercise 3: set-point weighting (2-DOF PID)

Plant *e*<sup>−0.5*s*</sup>/(*s*+1), a 2-DOF PID tuned for disturbance rejection (*K*<sub>P</sub> = 1.9, *K*<sub>I</sub> = 1.583, *K*<sub>D</sub> = 0.399), weights *b* = *c* = 1, and a disturbance *d* = 0.5 from *t* = 15 s. Specification: overshoot at most 10 %.

**Controller and structure of the system**: a 2-DOF PID controller, with the weights *b* and *c* on the reference in the proportional and derivative terms:

$$
u=K_P(br-y)+\frac{K_I}{s}(r-y)+\frac{K_DNs}{s+N}(cr-y)
$$

It splits into the path of the reference *C*<sub>r</sub>(*s*) and the feedback path *C*(*s*): *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*), with

$$
C_r(s)=bK_P+\frac{K_I}{s}+c\,\frac{K_DNs}{s+N},\qquad C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}
$$

With *b* = *c* = 1, *C*<sub>r</sub> = *C*: the usual PID. With *b* = 0.7 and *c* = 0 (step 2), *C*<sub>r</sub>(*s*) = 1.33 + 1.583/*s*, while *C*(*s*) = 1.9 + 1.583/*s* + 7.98*s*/(*s* + 20) does not change. The disturbance *d* enters at the input of the plant (Figure [10.8](#fig-diag-ex3)). The stability margins and the response to the disturbance depend only on the feedback path *C*(*s*), so the weights do not change them (steps 3 and 4).

![The block diagram of exercise 3](img/diag-ex3.en.webp)

<a id="fig-diag-ex3"></a>**Figure 10.8** The block diagram of exercise 3: the reference passes through *C*<sub>r</sub>(*s*) and the output through *C*(*s*) before they are added, and the disturbance *d* enters at the input of *P*(*s*).

1. The step response overshoots by about 19 % (✗, gray line in Figure [10.9](#fig-ex3-time)). After *t* = 15 s, the disturbance causes a largest deviation of about 0.21 with a recovery time of about 3.2 s.
2. In **System setup › Controller C(s)**, set *b* = 0.7 and *c* = 0. The overshoot falls to about 0.3 % (✓, blue line in Figure [10.9](#fig-ex3-time)). With *b* = 0.5 it is almost 0 %, but the response is slower (settling time about 2.4 s → about 3.6 s).
3. Look at the disturbance response after *t* = 15 s: the largest deviation, the recovery time and the stability margins do not change. The weights act only on the path from the reference (*C*<sub>r</sub>), not on the feedback. In the Bode plot too, *G*<sub>yr</sub> changes and *G*<sub>yd</sub> does not.

![Time response of exercise 3](../../src/help-img/ex3-time.en.webp)

<a id="fig-ex3-time"></a>**Figure 10.9** *b* = 0.7, *c* = 0 (blue) against *b* = *c* = 1 (gray, held). The overshoot to the reference is gone, and the two responses to the disturbance after *t* = 15 s coincide.

4. No choice of *b* and *c* brings the gain margin (about 4.9 dB) to 6 dB: it is set by the feedback gains.

### 10.4 Exercise 4: stabilizing an unstable plant

Plant 1/(*s*−1), P control (*K*<sub>P</sub> = 0.5). Specification: damping ratio ζ at least 0.5.

**Controller and structure of the system**: P control *C*(*s*) = *K*<sub>P</sub> = 0.5 at first, PI control in step 3:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

With *K*<sub>P</sub> = 3 and *K*<sub>I</sub> = 2, *C*(*s*) = (3*s* + 2)/*s*. The PI controller has a pole at the origin and the zero −*K*<sub>I</sub>/*K*<sub>P</sub> (the cause of the overshoot in step 4). The structure is that of exercise 1 (Figure [10.10](#fig-diag-ex4)).

![The block diagram of exercise 4](img/diag-ex4.en.webp)

<a id="fig-diag-ex4"></a>**Figure 10.10** The block diagram of exercise 4, with the unstable plant *P*(*s*) = 1/(*s* − 1).

1. The output grows without bound: the closed loop is unstable. Add the **Pole-zero map**: the closed-loop pole is in the right half-plane (Figure [10.11](#fig-ex4-pz)), and the note gives the stable range of the gain factor, *k* > 2, that is *K*<sub>P</sub> > 1.

![Pole-zero map of exercise 4](../../src/help-img/ex4-pz.en.webp)

<a id="fig-ex4-pz"></a>**Figure 10.11** P control (*K*<sub>P</sub> = 0.5): the closed-loop pole (●) at +0.5 lies in the right half-plane (shaded). The tab **Gain ranges** shows the stable range *k* > 2.

2. Click a point of the root locus left of the origin, or set *K*<sub>P</sub> = 2: the loop is stable, but the output settles at 2, not 1; with *K*<sub>P</sub> = 5 at 1.25. Under P control the final value is *K*<sub>P</sub>/(*K*<sub>P</sub> − 1), never 1. Figure [10.12](#fig-ex4-time-p) shows the responses with *K*<sub>P</sub> = 2 and 5.

![A figure of exercise 4](img/ex4-time-p.en.webp)

<a id="fig-ex4-time-p"></a>**Figure 10.12** P control with *K*<sub>P</sub> = 2 (blue) and *K*<sub>P</sub> = 5 (grey, held). Numbers: ① final value 2 with *K*<sub>P</sub> = 2, ② final value 1.25 with *K*<sub>P</sub> = 5, ③ the reference 1. The final value *K*<sub>P</sub>/(*K*<sub>P</sub> − 1) never reaches 1.

3. Change the controller to **PI** with *K*<sub>P</sub> = 3 and *K*<sub>I</sub> = 2. The closed-loop poles are −1 ± *j* (ζ ≈ 0.71, ✓), the steady-state error is 0 and the settling time about 3.3 s (Figure [10.13](#fig-ex4-time)).

![Time response of exercise 4 with PI control](../../src/help-img/ex4-time.en.webp)

<a id="fig-ex4-time"></a>**Figure 10.13** PI (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 2): the output settles at 1. The large overshoot comes from the zero of the controller (next step).

4. Try *K*<sub>I</sub> = 1 as well: the poles meet at −1 (ζ = 1), yet the overshoot stays at about 45 %. It comes not from the poles but from the controller zero −*K*<sub>I</sub>/*K*<sub>P</sub>. Figure [10.14](#fig-ex4-time-ki) overlays it on the response with *K*<sub>I</sub> = 2.

![A figure of exercise 4](img/ex4-time-ki.en.webp)

<a id="fig-ex4-time-ki"></a>**Figure 10.14** PI control (*K*<sub>P</sub> = 3) with *K*<sub>I</sub> = 1 (blue) and *K*<sub>I</sub> = 2 (grey, held). Numbers: ① overshoot with *K*<sub>I</sub> = 2, ② overshoot with *K*<sub>I</sub> = 1 (about as high, although the poles coincide at −1 with ζ = 1), ③ overshoot (about 45 %).


### 10.5 Exercise 5: a non-minimum-phase plant and the limit of speed

Plant **Physical models › Non-minimum phase (inverse response)** $P(s)=K(1-\tau s)/((T_1s+1)(T_2s+1))$ (defaults *K* = 1, τ = 1 s, *T*<sub>1</sub> = 2 s, *T*<sub>2</sub> = 0.5 s), PI control. This shows how the right half-plane zero *s* = 1/τ limits how fast the loop can be made.

![The figure of the physical model](img/model-nmp.en.webp)

<a id="fig-model-nmp"></a>**Figure 10.15** The figure of the physical model "Non-minimum phase (inverse response)": after a step of the input *u*, the output *y* first moves the wrong way, then heads to its final value.

**Derivation of the transfer function**: in this model the input acts on the output through two paths with opposite signs. A small, fast negative effect (gain *K*<sub>b</sub>, time constant *T*<sub>2</sub>) is subtracted from a large, slow positive one (gain *K*<sub>a</sub>, time constant *T*<sub>1</sub>):

$$
P(s)=\frac{K_a}{T_1s+1}-\frac{K_b}{T_2s+1}=\frac{(K_aT_2-K_bT_1)s+(K_a-K_b)}{(T_1s+1)(T_2s+1)}
$$

Choosing *K*<sub>a</sub> − *K*<sub>b</sub> = *K* (the final value) and *K*<sub>a</sub>*T*<sub>2</sub> − *K*<sub>b</sub>*T*<sub>1</sub> = −*K*τ gives *K*<sub>a</sub> = *K*(*T*<sub>1</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>) and *K*<sub>b</sub> = *K*(*T*<sub>2</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>), and the form

$$
P(s)=\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

Its zero *s* = 1/τ lies in the right half-plane. By the initial value theorem, the step response starts with the slope lim<sub>*s*→∞</sub> *sP*(*s*) = −*K*τ/(*T*<sub>1</sub>*T*<sub>2</sub>) < 0: the output first moves the wrong way.

**Controller and structure of the system**: a PI controller, written to show the zero −*K*<sub>I</sub>/*K*<sub>P</sub>:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

$$
L(s)=C(s)P(s)=\frac{K_P(s+K_I/K_P)}{s}\cdot\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

In step 1, *C*(*s*) = (0.5*s* + 0.3)/*s*. Step 3 keeps the ratio *K*<sub>I</sub>/*K*<sub>P</sub> = 0.5, so the zero stays at −0.5 and only the gain *K*<sub>P</sub> changes. The structure is that of exercise 1 (Figure [10.16](#fig-diag-ex5)).

![The block diagram of exercise 5](img/diag-ex5.en.webp)

<a id="fig-diag-ex5"></a>**Figure 10.16** The block diagram of exercise 5, with a right half-plane zero in *P*(*s*).

1. Choose the plant, then **PI control** with *K*<sub>P</sub> = 0.5 and *K*<sub>I</sub> = 0.3. The step response first moves the wrong way (down to about −0.13) before heading to 1. The phase margin is about 61° and the settling time about 11.7 s.
2. Add the **Bode plot** and choose **Open loop L(s)** in the tab **Gain and phase** under it. At the gain crossover ω<sub>gc</sub> ≈ 0.30 rad/s, the extra lag of the right half-plane zero is about 33° (2·arctan(0.30·τ) ≈ 33°). Figure [10.17](#fig-ex5-gainphase) shows the tab.

![A figure of exercise 5](img/ex5-gainphase.en.webp)

<a id="fig-ex5-gainphase"></a>**Figure 10.17** The tab **Gain and phase** (open loop *L*(*s*)) for PI control (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3) of the non-minimum-phase plant. Numbers: ① choice of the system, ② phase of *L* at ω<sub>gc</sub> ≈ 0.30 rad/s (about −119°, phase margin about 61°), ③ phase of the minimum-phase system with the same gain (about −86°), ④ explanation of the extra lag (about 33°).

3. To make the loop faster, raise the gains keeping the ratio *K*<sub>I</sub>/*K*<sub>P</sub> (Table [10.2](#tab-exercise-5-extra-lag)). The higher ω<sub>gc</sub>, the larger the extra lag, and the phase margin drops quickly. With *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 the loop is at the stability limit (extra lag 109.5° at ω<sub>gc</sub> = 1.414 rad/s). Figure [10.18](#fig-ex5-time) compares the response with *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 and the first setting.

![A figure of exercise 5](img/ex5-time.en.webp)

<a id="fig-ex5-time"></a>**Figure 10.18** *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 (blue) against the first setting *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3 (grey, held). Numbers: ① inverse response of the first setting (lowest point about −0.13), ② inverse response with the higher gains (about −0.48), ③ overshoot (about 77 %). The harder the loop is pushed, the larger both the wrong-way move and the overshoot.


| *K*<sub>P</sub>, *K*<sub>I</sub> | ω<sub>gc</sub> [rad/s] | Extra lag | Phase margin | Overshoot | Lowest point of the inverse response |
|---|---|---|---|---|---|
| 0.5, 0.3 | 0.30 | about 33° | about 61° | about 3.6 % | about −0.13 |
| 1, 0.5 | 0.55 | about 58° | about 46° | about 21 % | about −0.28 |
| 1.5, 0.75 | 0.93 | about 86° | about 22° | about 77 % | about −0.48 |
| 2, 1 | 1.41 | about 110° | 0° | (sustained oscillation) | about −0.81 |

<a id="tab-exercise-5-extra-lag"></a>**Table 10.2** Exercise 5: extra lag and phase margin as the gains are raised (τ = 1 s)

4. For comparison, set τ to 0 (no right half-plane zero). With *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5 the phase margin is about 76°, and even with *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 it is about 66°, with a settling time down to about 4.2 s. The tab **Gain and phase** now says the loop is minimum-phase.
5. In short: with the same gain, a right half-plane zero only delays the phase. As a rule of thumb, ω<sub>gc</sub> must stay well below 1/τ (section [11.8](#118-minimum-phase-systems-and-bodes-gain-phase-relation)).

### 10.6 Exercise 6: angle control of a DC motor

Plant **Physical models › DC motor (angle)** (defaults *J* = 0.1 kg·m², *b* = 0.05 N·m·s/rad, *K*<sub>m</sub> = 0.5 N·m/A, *R*<sub>a</sub> = 2 Ω, *L*<sub>a</sub> = 0.1 H). The input is the armature voltage *u* [V] and the output the angle θ [rad]. The transfer function is $P(s)=K_m/(s\{(Js+b)(L_as+R_a)+K_m^2\})=0.5/(s(0.01s^2+0.205s+0.35))$, with poles at 0, −1.88 and −18.6: with its pole at the origin, the plant is of type 1. Specifications: overshoot at most 10 %, settling time at most 2 s (set the settling time to 2 s in **Analysis & design › Design specifications**). The simulation time is 10 s.

![The figure of the physical model](img/model-motorA.en.webp)

<a id="fig-model-motorA"></a>**Figure 10.19** The figure of the physical model "DC motor (angle)": the armature circuit (voltage *u*, resistance *R*<sub>a</sub>, inductance *L*<sub>a</sub>, current *i*) drives the motor (motor constant *K*<sub>m</sub>), and the angle θ of the rotor with moment of inertia *J* and viscous friction *b* is the output *y*.

**Derivation of the transfer function**: in the armature circuit, the voltage *u* equals the drops across the resistance and the inductance plus the back emf *K*<sub>m</sub>ω (Kirchhoff's voltage law). On the rotor, the motor torque *K*<sub>m</sub>*i* balances the inertia and the viscous friction (in SI units the back emf constant equals the torque constant). The angle θ is the integral of the speed ω:

$$
L_a\frac{di}{dt}+R_ai=u-K_m\omega,\qquad J\frac{d\omega}{dt}+b\omega=K_mi,\qquad \frac{d\theta}{dt}=\omega
$$

The Laplace transform with zero initial values gives (*L*<sub>a</sub>*s* + *R*<sub>a</sub>)*I*(*s*) = *U*(*s*) − *K*<sub>m</sub>Ω(*s*) and (*Js* + *b*)Ω(*s*) = *K*<sub>m</sub>*I*(*s*). Putting *I*(*s*) = (*Js* + *b*)Ω(*s*)/*K*<sub>m</sub> from the second into the first eliminates *I*, and with Θ(*s*) = Ω(*s*)/*s*:

$$
P(s)=\frac{\Theta(s)}{U(s)}=\frac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}
$$

With the defaults, (0.1*s* + 0.05)(0.1*s* + 2) + 0.25 = 0.01*s*<sup>2</sup> + 0.205*s* + 0.35, and the poles are 0, −1.88 and −18.6. The pole −18.6 belongs mostly to the electrical time constant *L*<sub>a</sub>/*R*<sub>a</sub> = 0.05 s, and −1.88 to the mechanical one (including the braking by the back emf). The term *K*<sub>m</sub><sup>2</sup> in the denominator is this electrical braking: the back emf opposes the rotation.

**Controller and structure of the system**: P control *C*(*s*) = *K*<sub>P</sub> in steps 1 and 2, PD control in step 3:

$$
C(s)=K_P+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s+K_PN}{s+N}
$$

With *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2 and *N* = 20, *C*(*s*) = (45*s* + 100)/(*s* + 20). The PI-D of step 4 applies the derivative term to the output *y* only: the path of the reference is *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> and the feedback path is the *C*(*s*) above, *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*) (Figure [10.20](#fig-diag-ex6)). With the same *C*(*s*), the loop *L* = *CP* and the stability margins are those of the PD, and only the transfer function from the reference to *y*, *C*<sub>r</sub>*P*/(1 + *CP*), changes. The step of the reference is not differentiated, so there is no derivative kick.

![The block diagram of exercise 6](img/diag-ex6.en.webp)

<a id="fig-diag-ex6"></a>**Figure 10.20** The block diagram of exercise 6 (PI-D): the reference passes through *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> and the output through the PD *C*(*s*).

1. Choose the plant, then **P control** with *K*<sub>P</sub> = 1. The overshoot is about 14 % and the settling time about 4.7 s, both ✗. The steady-state error, however, is 0: the plant integrates (the angle is the integral of the speed), so even P control follows a step reference without error. The phase margin is about 54° and the gain margin about 23 dB.
2. Raise *K*<sub>P</sub> to 5. The rise time drops from about 1.0 s to about 0.33 s, but the overshoot becomes about 60 % and the phase margin about 19°. From the gain margin of about 23 dB (about 14 times), the stability limit is *K*<sub>P</sub> ≈ 14.3 (the Routh–Hurwitz test gives 0.205 × 0.35/(0.01 × 0.5) = 14.35). Figure [10.21](#fig-ex6-time-p) compares it with *K*<sub>P</sub> = 1.

![A figure of exercise 6](img/ex6-time-p.en.webp)

<a id="fig-ex6-time-p"></a>**Figure 10.21** P control of the DC motor (angle), *K*<sub>P</sub> = 5 (blue) and *K*<sub>P</sub> = 1 (grey, held). Numbers: ① overshoot with *K*<sub>P</sub> = 5 (about 60 %), ② overshoot with *K*<sub>P</sub> = 1 (about 14 %), ③ overshoot. Both end at 1, without a steady-state error.

3. Choose **PD control** with *K*<sub>P</sub> = 5 and *K*<sub>D</sub> = 2 (derivative filter coefficient *N* = 20). The phase margin is back to about 54° and the settling time is about 0.77 s, but the overshoot is about 15 % (✗) and the input peaks at about 45 V: the derivative of the step reference makes the voltage jump at *t* = 0 (derivative kick). Now press **File › Compare & reset › Hold current response**.
4. In **System setup › Controller C(s)**, choose **PI-D (derivative acts on output y only)**. The overshoot is 0 % and the settling time about 1.75 s, so all the specifications are met, and the largest input drops to 5 V (*K*<sub>P</sub> × the reference) (Figure [10.22](#fig-ex6-motor); a simulation time of 5 s makes it easier to see). The feedback path is unchanged, so the phase margin and the closed-loop poles are those of step 3.

![The time response of exercise 6](img/ex6-motor.en.webp)

<a id="fig-ex6-motor"></a>**Figure 10.22** PD control (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) of the angle of the DC motor: the PD of step 3 in grey (held) and the PI-D in blue. Numbers: ① overshoot of the PD (about 15 %), ② response of the PI-D (overshoot 0 %), ③ input of the PI-D (5 V at *t* = 0), ④ largest input (about 45 V with the PD).

5. Check what happens when the load changes. With the controller of step 4, changing the **Moment of inertia *J*** gives Table [10.3](#tab-exercise-6-response-other). The larger *J*, the slower the loop (lower ω<sub>gc</sub>); with *J* = 0.5 the phase margin falls to about 40° and the overshoot exceeds the specification. Figure [10.23](#fig-ex6-time-j) compares the response with *J* = 0.5 and the default.

![A figure of exercise 6](img/ex6-time-j.en.webp)

<a id="fig-ex6-time-j"></a>**Figure 10.23** PI-D (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) with *J* = 0.5 (blue) and *J* = 0.1 (grey, held). Numbers: ① overshoot with *J* = 0.5 (about 25 %), ② response with *J* = 0.1 (no overshoot), ③ overshoot.


| *J* [kg·m²] | ω<sub>gc</sub> [rad/s] | Phase margin | Overshoot | Settling time |
|---|---|---|---|---|
| 0.05 | 9.8 | about 44° | 0 % | about 2.0 s |
| 0.1 (default) | 5.7 | about 54° | 0 % | about 1.75 s |
| 0.2 | 3.3 | about 52° | about 4.2 % | about 2.0 s |
| 0.5 | 1.8 | about 40° | about 25 % | about 5.1 s |

<a id="tab-exercise-6-response-other"></a>**Table 10.3** Exercise 6: the response for other moments of inertia *J* (PI-D, *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2)

6. Set *J* back to 0.1 and choose the reference **Ramp (constant velocity)** in **System setup › Reference r(t)**. The steady-state velocity error is 0.54. In a type 1 loop the velocity error is 1/*K*<sub>v</sub> (*K*<sub>v</sub> = 5 × 0.5/0.35 ≈ 7.14, hence 0.14), but the PI-D does not differentiate the reference, which adds *K*<sub>D</sub>/*K*<sub>P</sub> = 0.4. Without the PI-D it is 0.14 again: a trade-off between the overshoot to a step and following a ramp. Holding the response of the PD before choosing the PI-D shows the difference (Figure [10.24](#fig-ex6-ramp)).

![A figure of exercise 6](img/ex6-ramp.en.webp)

<a id="fig-ex6-ramp"></a>**Figure 10.24** The end of the response to the ramp reference (zoomed to *t* = 8.5 to 10 s): PI-D in blue, PD in grey (held). Numbers: ① output of the PI-D (0.54 behind the reference), ② output of the PD (0.14 behind), ③ the reference *r* = *t*, ④ steady-state velocity error.


### 10.7 Exercise 7: stabilizing a magnetic levitation

Plant **Physical models › Magnetic levitation (ball height)** (defaults *y*<sub>0</sub> = 0.02 m, *i*<sub>0</sub> = 1 A). The input is the change of the current *u* [A] and the output the height *y* of the ball above the operating point [m]. The transfer function is $P(s)=(2g/i_0)/(s^2-2g/y_0)=19.62/(s^2-981)$, with poles at ±31.3 rad/s. The right half-plane pole +31.3 is the instability of a ball that is pulled harder the closer it gets to the magnet. In **System setup › Reference r(t)**, set the size of the reference to 0.001 (lift the ball by 1 mm), and set the simulation time to 0.5 s.

![The figure of the physical model](img/model-maglev.en.webp)

<a id="fig-model-maglev"></a>**Figure 10.25** The figure of the physical model "Magnetic levitation (ball height)": the change *u* of the current of the electromagnet moves the height *y* of the ball (mass *m*) from the operating point (gap *y*<sub>0</sub>).

**Derivation of the transfer function**: the steel ball of mass *m* at the gap *z* below the electromagnet (positive downward) feels its weight *mg* and the attraction *k i*<sup>2</sup>/*z*<sup>2</sup>, proportional to the square of the current *i* and inversely to the square of the gap:

$$
m\frac{d^2z}{dt^2}=mg-k\frac{i^2}{z^2}
$$

At the operating point (*z* = *y*<sub>0</sub>, *i* = *i*<sub>0</sub>) the forces balance: *mg* = *k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>2</sup>. Expanding the right-hand side to first order about it (linearizing), the partial derivatives are 2*k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>3</sup> = 2*mg*/*y*<sub>0</sub> in *z* and −2*k i*<sub>0</sub>/*y*<sub>0</sub><sup>2</sup> = −2*mg*/*i*<sub>0</sub> in *i*. Written with the height of the ball *y* = *y*<sub>0</sub> − *z* (positive upward) and the change of the current *u* = *i* − *i*<sub>0</sub>, *m* and *k* drop out:

$$
\frac{d^2y}{dt^2}=\frac{2g}{y_0}\,y+\frac{2g}{i_0}\,u,\qquad P(s)=\frac{Y(s)}{U(s)}=\frac{2g/i_0}{s^2-2g/y_0}
$$

The positive coefficient 2*g*/*y*<sub>0</sub> of *y* (the higher the ball, the stronger the pull) causes the right half-plane pole +√(2*g*/*y*<sub>0</sub>). With the defaults, 2*g*/*i*<sub>0</sub> = 19.62 and 2*g*/*y*<sub>0</sub> = 981, and the poles are ±31.3 rad/s.

**Controller and structure of the system**: P control in step 1, PD control *C*(*s*) = *K*<sub>P</sub> + *K*<sub>D</sub>*Ns*/(*s* + *N*) in step 2, PID control in step 3:

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=180+\frac{1000}{s}+\frac{1800s}{s+500}
$$

Here *K*<sub>P</sub> = 180, *K*<sub>I</sub> = 1000, *K*<sub>D</sub> = 3.6 and *N* = 500. The derivative term *K*<sub>D</sub>*Ns*/(*s* + *N*) acts as the derivative *K*<sub>D</sub>*s*, and leads the phase, only below its corner *s* = *N*. That corner must lie well above the unstable pole at 31.3 rad/s, which is why Table [10.4](#tab-exercise-7-derivative-filter) of step 2 looks as it does. With the PI-D of step 4, the path of the reference becomes *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> + *K*<sub>I</sub>/*s*. The structure is shown in Figure [10.26](#fig-diag-ex7).

![The block diagram of exercise 7](img/diag-ex7.en.webp)

<a id="fig-diag-ex7"></a>**Figure 10.26** The block diagram of exercise 7 (PID), with the unstable plant *P*(*s*) = 19.62/(*s*<sup>2</sup> − 981).

1. Choose **P control** with *K*<sub>P</sub> = 40. The closed-loop poles are at ±14.0, and the ball drifts away (the response diverges). With *K*<sub>P</sub> = 60 the poles move onto the imaginary axis at ±14.0*j*, and the oscillation does not die out (Figure [10.27](#fig-ex7-maglev)). The characteristic equation *s*<sup>2</sup> − 981 + 19.62*K*<sub>P</sub> = 0 has no term in *s*, so no *K*<sub>P</sub> makes the loop asymptotically stable; the tab **Gain ranges** says "none". Damping the oscillation needs feedback of the velocity (a derivative).

![The pole-zero map of exercise 7](img/ex7-maglev.en.webp)

<a id="fig-ex7-maglev"></a>**Figure 10.27** P control (*K*<sub>P</sub> = 60) of the magnetic levitation. The root locus lies only on the real and imaginary axes and never enters the left half-plane. Numbers: ① unstable pole of the plant (+31.3), ② closed-loop poles (±14.0*j*, on the imaginary axis), ③ range of the gain factor for stability (none).

2. Choose **PD control** with *K*<sub>P</sub> = 180 and *K*<sub>D</sub> = 3.6. With the default derivative filter coefficient *N* = 20, the phase margin is only about 4.9°, and the closed-loop poles −3.4 ± 62.1*j* give a violent oscillation: the corner *N* = 20 rad/s of the derivative filter lies below the unstable pole at 31.3 rad/s, so the derivative adds too little phase lead. Entering a larger value in **Derivative filter coefficient *N*** of **System setup › Controller C(s)** improves the loop as in Table [10.4](#tab-exercise-7-derivative-filter). Figure [10.28](#fig-ex7-time-n) shows the responses with *N* = 20 and 500.

![A figure of exercise 7](img/ex7-time-n.en.webp)

<a id="fig-ex7-time-n"></a>**Figure 10.28** PD control (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6) of the magnetic levitation, *N* = 500 (blue) and *N* = 20 (grey, held). Numbers: ① the slowly decaying oscillation with *N* = 20, ② response with *N* = 500 (settling at 1.38 mm), ③ the reference 1 mm.


| *N* | Phase margin | Dominant closed-loop poles | Largest current |
|---|---|---|---|
| 20 (default) | about 4.9° | −3.4 ± 62.1*j* | about 0.33 A |
| 100 | about 29° | −32.6 ± 79.3*j* | about 0.54 A |
| 200 | about 42° | −68.0 ± 57.9*j* | about 0.90 A |
| 500 | about 51° | −41.8 ± 36.3*j* | about 1.97 A |

<a id="tab-exercise-7-derivative-filter"></a>**Table 10.4** Exercise 7: the derivative filter coefficient *N* and the stability margin of PD control (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6, reference 1 mm)

3. With the PD and *N* = 500, the ball settles at 1.38 mm: the steady-state error is about −0.38 mm (shown as −0.0004). With the unstable plant the DC gain of the loop is negative, *L*(0) = 180 × 19.62/(−981) = −3.6, and the final value *L*(0)/(1 + *L*(0)) ≈ 1.38 times the reference overshoots it. Choose **PID control** and add *K*<sub>I</sub> = 1000: the steady-state error becomes 0, with a settling time of about 0.34 s and a phase margin of about 49°. Figure [10.29](#fig-ex7-time-pid) compares it with the PD.

![A figure of exercise 7](img/ex7-time-pid.en.webp)

<a id="fig-ex7-time-pid"></a>**Figure 10.29** PID (*K*<sub>I</sub> = 1000, blue) and PD (grey, held), *N* = 500. Numbers: ① final value 1.38 mm of the PD, ② final value 1 mm of the PID (no steady-state error), ③ the overshoot that remains with the PID (about 58 %).

4. The overshoot is large, about 58 %, and the **PI-D** brings it down only to about 54 % (while the largest current drops from about 1.97 A to about 0.18 A). With a real pole *p* in the right half-plane, no controller can avoid an overshoot of the step response: the error *e*(*t*) must satisfy ∫*e*(*t*)e<sup>−*pt*</sup>d*t* = 0, so it changes sign on the way.

### 10.8 Exercise 8: stabilizing an inverted pendulum

Plant **Physical models › Inverted pendulum on a cart (angle)** (defaults *M* = 1 kg, *m* = 0.1 kg, *l* = 0.5 m). The input is the force *u* [N] pushing the cart and the output the angle *y* [rad] of the pendulum from upright (the cart position is not controlled). The transfer function is $P(s)=1/(Mls^2-(M+m)g)=1/(0.5s^2-10.79)$, with poles at $\pm\sqrt{(M+m)g/(Ml)}=\pm 4.65$ rad/s. The aim is to keep the pendulum upright, so in **System setup › Reference r(t)** set the size of the reference to 0, and in **System setup › Disturbance d** choose **Add step disturbance (at plant input)** with the disturbance magnitude *d* = 0.5 and the disturbance time 1 s (a push of 0.5 N from *t* = 1 s on). The simulation time is 5 s.

![The figure of the physical model](img/model-pendulum.en.webp)

<a id="fig-model-pendulum"></a>**Figure 10.30** The figure of the physical model "Inverted pendulum on a cart (angle)": the force *u* pushes the cart (mass *M*), and the output *y* is the angle from upright of the pendulum with the mass *m* at the length *l* (positive against the direction of *u*).

**Derivation of the transfer function**: let *x* be the position of the cart and θ the angle of the pendulum from upright (positive in the direction of *u*), with the mass *m* of the pendulum at its tip. The horizontal motion of the cart and the pendulum together, and the rotation of the pendulum about its pivot, give:

$$
(M+m)\ddot x+ml(\ddot\theta\cos\theta-\dot\theta^2\sin\theta)=u,\qquad \ddot x\cos\theta+l\ddot\theta=g\sin\theta
$$

For a small θ about upright, linearize with sin θ ≈ θ, cos θ ≈ 1 and $\dot\theta^2$ ≈ 0:

$$
(M+m)\ddot x+ml\ddot\theta=u,\qquad \ddot x+l\ddot\theta=g\theta
$$

Putting $\ddot x=g\theta-l\ddot\theta$ from the second into the first eliminates the acceleration of the cart: (*M* + *m*)*g*θ − *Ml*$\ddot\theta$ = *u*. With the output *y* = −θ (positive against the direction of *u*), *Ml*$\ddot y$ − (*M* + *m*)*g y* = *u*, and the Laplace transform gives:

$$
P(s)=\frac{Y(s)}{U(s)}=\frac{1}{Mls^2-(M+m)g},\qquad s=\pm\sqrt{\frac{(M+m)g}{Ml}}
$$

With the defaults, *Ml* = 0.5 and (*M* + *m*)*g* = 10.79, and the poles are ±4.65 rad/s. The smaller *l*, the larger the poles, and the faster the pendulum falls (Table [10.5](#tab-exercise-8-pendulum-length)).

**Controller and structure of the system**: P control in step 1, PD control *C*(*s*) = 30 + 80*s*/(*s* + 20) (*K*<sub>D</sub> = 4, *N* = 20) in step 2, PID control in step 3:

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=30+\frac{30}{s}+\frac{80s}{s+20}
$$

The reference is 0, and the push on the cart enters at the input of the plant as the disturbance *d* (Figure [10.31](#fig-diag-ex8)). The transfer function from the disturbance to the output is

$$
G_{yd}(s)=\frac{P(s)}{1+C(s)P(s)}
$$

and the final tilt under the steady push *d* = 0.5 is *G*<sub>yd</sub>(0)·0.5. With the PD, *C*(0) = 30, so *G*<sub>yd</sub>(0) = *P*(0)/(1 + 30*P*(0)) ≠ 0 and the tilt remains. With the PID, *C*(*s*) has a pole at the origin, *G*<sub>yd</sub>(0) = 0, and the pendulum comes back upright.

![The block diagram of exercise 8](img/diag-ex8.en.webp)

<a id="fig-diag-ex8"></a>**Figure 10.31** The block diagram of exercise 8 (PID): the push *d* on the cart enters at the input of *P*(*s*).

1. With **P control** and *K*<sub>P</sub> = 5, the closed-loop poles are at ±3.40 and the pendulum falls over. With *K*<sub>P</sub> = 15 they move to ±2.90*j*, and the pendulum keeps swinging. As with the magnetic levitation (section [10.7](#107-exercise-7-stabilizing-a-magnetic-levitation)), damping needs a derivative term. Figure [10.32](#fig-ex8-time-p) shows the response with *K*<sub>P</sub> = 15.

![A figure of exercise 8](img/ex8-time-p.en.webp)

<a id="fig-ex8-time-p"></a>**Figure 10.32** P control (*K*<sub>P</sub> = 15) of the inverted pendulum, pushed with 0.5 N from *t* = 1 s. Numbers: ① largest swing (about 0.24 rad), ② smallest (about 0). With the poles on the imaginary axis (±2.90*j*), the oscillation with a period of about 2.2 s does not decay.

2. Choose **PD control** with *K*<sub>P</sub> = 30 and *K*<sub>D</sub> = 4. The closed-loop poles are −6.38 ± 8.08*j* and −7.25, and the phase margin is about 35°. The push does not make the pendulum fall: it tilts by at most about 0.026 rad (about 1.5°), but stays tilted while it is pushed (grey in Figure [10.33](#fig-ex8-pendulum)). With *K*<sub>D</sub> = 2 the phase margin drops to about 20° and the swinging lasts longer. Now press **Hold current response**.
3. Choose **PID control** and add *K*<sub>I</sub> = 30. The pendulum is upright again after about 1.4 s (largest deviation about 0.023 rad, blue in Figure [10.33](#fig-ex8-pendulum)). The input settles at −0.5 N, which cancels the push exactly.

![The time response of exercise 8](img/ex8-pendulum.en.webp)

<a id="fig-ex8-pendulum"></a>**Figure 10.33** The inverted pendulum pushed with 0.5 N from *t* = 1 s on: PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4, held) in grey and PID (with *K*<sub>I</sub> = 30 added) in blue. Numbers: ① time of the disturbance, ② the PD leaves the pendulum tilted (about 0.026 rad), ③ the PID brings it back upright, ④ the input settles at −0.5 N and cancels the push, ⑤ recovery time after the disturbance (about 1.42 s).

4. Go back to the PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4) and shorten the **Pendulum length *l*** (Table [10.5](#tab-exercise-8-pendulum-length)). The shorter the pendulum, the farther right its unstable pole (it falls faster), and the smaller the phase margin with the same controller: balancing a short pencil on your hand is harder than balancing a long stick.

| *l* [m] | Unstable pole [rad/s] | ω<sub>gc</sub> [rad/s] | Phase margin |
|---|---|---|---|
| 0.5 (default) | 4.65 | 9.3 | about 35° |
| 0.25 | 6.57 | 15.6 | about 33° |
| 0.1 | 10.4 | 28.4 | about 24° |
| 0.05 | 14.7 | 42.3 | about 18° |
| 0.02 | 23.2 | 69.0 | about 12° |

<a id="tab-exercise-8-pendulum-length"></a>**Table 10.5** Exercise 8: the pendulum length *l* and the phase margin of PD control (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4)

### 10.9 Exercise 9: level control of two water tanks

Plant **Physical models › Two water tanks in series** (defaults *A*<sub>1</sub> = 1 m², *A*<sub>2</sub> = 2 m², *R*<sub>1</sub> = *R*<sub>2</sub> = 1 s/m²). The input is the inflow *u* into tank 1 [m³/s] and the output the level *y* of tank 2 [m]. The transfer function is $P(s)=R_2/((A_1R_1s+1)(A_2R_2s+1))=1/((s+1)(2s+1))$: each time constant is the cross-section of a tank times its outflow resistance (1 s and 2 s). The specifications are the defaults (overshoot at most 10 %, settling time at most 10 s), and the simulation time is 30 s.

![The figure of the physical model](img/model-tanks.en.webp)

<a id="fig-model-tanks"></a>**Figure 10.34** The figure of the physical model "Two water tanks in series": the inflow *u* enters tank 1 (cross-section *A*<sub>1</sub>), flows through the outflow resistance *R*<sub>1</sub> into tank 2 (cross-section *A*<sub>2</sub>), and leaves through *R*<sub>2</sub>. The output is the level *y* = *h*<sub>2</sub> of tank 2.

**Derivation of the transfer function**: the volume of water in a tank changes by the inflow minus the outflow. The outflow is taken as proportional to the level (linearized), with the outflow resistance *R* as the inverse of the factor: *h*<sub>1</sub>/*R*<sub>1</sub> flows from tank 1 into tank 2, and *h*<sub>2</sub>/*R*<sub>2</sub> out of tank 2:

$$
A_1\frac{dh_1}{dt}=u-\frac{h_1}{R_1},\qquad A_2\frac{dh_2}{dt}=\frac{h_1}{R_1}-\frac{h_2}{R_2}
$$

The Laplace transform gives (*A*<sub>1</sub>*R*<sub>1</sub>*s* + 1)*H*<sub>1</sub>(*s*) = *R*<sub>1</sub>*U*(*s*) and (*A*<sub>2</sub>*R*<sub>2</sub>*s* + 1)*H*<sub>2</sub>(*s*) = (*R*<sub>2</sub>/*R*<sub>1</sub>)*H*<sub>1</sub>(*s*). Eliminating *H*<sub>1</sub>:

$$
P(s)=\frac{H_2(s)}{U(s)}=\frac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}
$$

The water of tank 1 falls into tank 2 from above, so the outflow of tank 1 does not depend on *h*<sub>2</sub>. The plant is therefore the product of two first-order lags (in series), with the time constants *T*<sub>1</sub> = *A*<sub>1</sub>*R*<sub>1</sub> and *T*<sub>2</sub> = *A*<sub>2</sub>*R*<sub>2</sub> and the DC gain *R*<sub>2</sub>. With the defaults it is 1/((*s* + 1)(2*s* + 1)).

**Controller and structure of the system**: P control *C*(*s*) = *K*<sub>P</sub> = 2 in step 1, PI control from step 2 on. Written to show the zero −*K*<sub>I</sub>/*K*<sub>P</sub>:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

In step 2, *C*(*s*) = (*s* + 0.5)/*s*, and in step 4, *C*(*s*) = 2(*s* + 0.25)/*s*. The structure is that of exercise 1 (Figure [10.35](#fig-diag-ex9)).

![The block diagram of exercise 9](img/diag-ex9.en.webp)

<a id="fig-diag-ex9"></a>**Figure 10.35** The block diagram of exercise 9: *u* is the inflow into tank 1 and *y* the level of tank 2.

1. Choose **P control** with *K*<sub>P</sub> = 2. The level stops at 2/3: the steady-state error is 1/3 = 1/(1 + *K*<sub>P</sub>*R*<sub>2</sub>). Holding a level needs a steady inflow, and with P control that inflow needs an error.
2. Choose **PI control** and place the zero −*K*<sub>I</sub>/*K*<sub>P</sub> of the integral action on the slow pole −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.5 (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). The zero cancels the pole, and the loop becomes *L*(*s*) = 1/(2*s*(*s* + 1)). The closed-loop poles are −0.5 ± 0.5*j* (ζ ≈ 0.71), the overshoot is about 4.4 %, the settling time about 8.4 s and the phase margin about 66°, with no steady-state error. For comparison, *K*<sub>I</sub> = 0.3 is slow (settling time about 15 s) and *K*<sub>I</sub> = 1 oscillates (overshoot about 31 %). Holding the response of the P control before choosing the PI control gives Figure [10.36](#fig-ex9-time-p). Showing **Controller poles (×) and zeros (○)** on the **Pole-zero map** shows the cancellation (Figure [10.37](#fig-ex9-pz)).

![A figure of exercise 9](img/ex9-time-p.en.webp)

<a id="fig-ex9-time-p"></a>**Figure 10.36** PI control (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, blue) and P control (*K*<sub>P</sub> = 2, grey, held) of the tanks. Numbers: ① level 2/3 with P control (steady-state error 1/3), ② level 1 with PI control (no steady-state error), ③ steady-state error.


![A figure of exercise 9](img/ex9-pz.en.webp)

<a id="fig-ex9-pz"></a>**Figure 10.37** The pole-zero map (zoomed) and the tab **Pole list** for PI control (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). Numbers: ① the zero −0.5 of the controller lies on the pole −0.5 of the plant and cancels it (that pole stays among the closed-loop poles), ② closed-loop poles −0.5 ± 0.5*j* (ζ ≈ 0.71), ③ the other pole of the plant, −1, ④ the pole of the controller at 0 (the integral).

3. Make the **Cross-section of tank 2 *A*<sub>2</sub>** 4 m². The time constant grows to 4 s, the cancellation no longer holds, and the overshoot becomes about 17 % and the settling time about 19.5 s, both ✗. Now press **Hold current response**.
4. Place the zero again on the new slow pole −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.25, and keep the gain of the loop: *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5. Then *L*(*s*) = 2(*s* + 0.25)/*s* · 1/((*s* + 1)(4*s* + 1)) = 1/(2*s*(*s* + 1)), and the response is that of step 2 again (overshoot about 4.4 %, settling time about 8.4 s; Figure [10.38](#fig-ex9-tanks)). The largest input (inflow), however, grows from about 1.32 m³/s to about 2.15 m³/s: filling a larger tank as fast takes more water.

![The time response of exercise 9](img/ex9-tanks.en.webp)

<a id="fig-ex9-tanks"></a>**Figure 10.38** PI control of the tanks with *A*<sub>2</sub> = 4 m²: the first PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, held) in grey and the redesigned PI (*K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5) in blue. Numbers: ① overshoot of the first PI (about 17 %), ② response of the redesigned PI, ③ overshoot (about 4.4 %).

5. In short: the physical parameters set the time constants, and cancelling a pole with the zero is possible only when that time constant is known. When the parameters change, the cancellation no longer holds: redesign, or choose a design that tolerates the change (with larger margins).

## 11. Control engineering essentials and the simulator

This chapter sums up, with figures and formulas, the classical control behind the plots and metrics of the simulator. Each section ends with where it can be checked in the simulator, and section [11.9](#119-examples-solved-by-hand-and-checked-in-the-simulator) has examples solved by hand and then checked in it.

### 11.1 Transfer functions, poles and stability

The closed loop is stable when all roots of the characteristic equation $1+L(s)=0$ (the closed-loop poles) are in the left half-plane. A pole $p=\sigma+j\omega$ adds terms $e^{\sigma t}(\cos\omega t,\ \sin\omega t)$ to the response: the more negative σ, the faster it decays; the larger ω, the faster it oscillates (Figure [11.1](#fig-poles)).

![Where the poles are and the responses](fig/poles.en.svg)

<a id="fig-poles"></a>**Figure 11.1** Places of poles (left) and the shape of the impulse response of each (right). Poles in the left half-plane decay, poles on the imaginary axis oscillate forever, and poles in the right half-plane grow.

| Place of the pole | Term of the response | Behavior |
|---|---|---|
| on the negative real axis, *s* = −*a* | $e^{-at}$ | decays without oscillating; time constant 1/*a* |
| complex in the left half-plane, $-\sigma\pm j\omega$ | $e^{-\sigma t}\sin\omega t$ | decaying oscillation |
| on the imaginary axis, $\pm j\omega$ | $\sin\omega t$ | sustained oscillation (stability limit) |
| at the origin, *s* = 0 | 1 (a step) | a constant remains (integration) |
| in the right half-plane | $e^{at}$ and so on (*a* > 0) | grows (unstable) |

<a id="tab-places-poles-responses"></a>**Table 11.1** Places of poles and responses

The unit step response of a first-order system $K/(Ts+1)$ is $y(t)=K(1-e^{-t/T})$: it reaches 63.2 % of its final value at *t* = *T* and 98.2 % at *t* = 4*T*. The time constant *T* is the inverse of the size of the pole −1/*T*.

- **In the simulator**: the pole-zero map (section [5.10](#510-pole-zero-map-and-root-locus)), the table of poles and zeros (5.4), the tab **Modes** of the time response (a term for each pole), the Routh–Hurwitz test (5.5), and the self-check exercise **Poles and step responses**. Drag a pole of the plant on the pole-zero map to see the response change at once (section [4.6](#46-dragging-poles-and-zeros)).

### 11.2 Transient metrics and second-order systems

For the unit step response of the closed loop $G(s)=\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ with 0 < ζ < 1,

$$
M_p=100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}\ [\%],\qquad t_p=\frac{\pi}{\omega_n\sqrt{1-\zeta^2}},\qquad t_s\approx\frac{4}{\zeta\omega_n}\ (\pm2\,\%)
$$

(*M*<sub>p</sub>: overshoot, *t*<sub>p</sub>: peak time, *t*<sub>s</sub>: settling time). The poles are $-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$: ζ sets their direction (with θ the angle between the negative real axis and the line from the origin to the pole, ζ = cos θ) and ω<sub>n</sub> their distance from the origin. The smaller ζ, the more oscillatory the response (Figure [11.2](#fig-zeta)).

![Damping ratio and step response](fig/zeta.en.svg)

<a id="fig-zeta"></a>**Figure 11.2** Step responses of second-order systems (ω<sub>n</sub> = 1). The smaller ζ, the larger the overshoot and the longer the oscillation; for ζ ≥ 1 there is no overshoot.

In the frequency response, a resonance occurs for ζ < 1/√2, with the resonant peak $M_r=1/(2\zeta\sqrt{1-\zeta^2})$ at $\omega_r=\omega_n\sqrt{1-2\zeta^2}$. For the second-order loop $\omega_n^2/(s(s+2\zeta\omega_n))$, ζ relates to the overshoot, phase margin and resonant peak as in Table [11.2](#tab-damping-ratio-second-order). As a rule of thumb, the phase margin in degrees is about 100ζ.

| ζ | Overshoot *M*<sub>p</sub> | Phase margin PM | Resonant peak *M*<sub>r</sub> |
|---|---|---|---|
| 0.2 | 52.7 % | 22.6° | 8.14 dB |
| 0.3 | 37.2 % | 33.3° | 4.85 dB |
| 0.4 | 25.4 % | 43.1° | 2.70 dB |
| 0.5 | 16.3 % | 51.8° | 1.25 dB |
| 0.6 | 9.5 % | 59.2° | 0.35 dB |
| 0.7 | 4.6 % | 65.2° | — |
| 1.0 | 0 % | 76.3° | — |

<a id="tab-damping-ratio-second-order"></a>**Table 11.2** Damping ratio of the second-order loop with the overshoot, phase margin and resonant peak (no resonant peak for ζ ≥ 1/√2)

A higher-order system is approximated by these formulas when one complex pair nearest the imaginary axis (the dominant poles) dominates.

- **In the simulator**: the tab **Second-order approximation** of the time response (with whether the approximation holds), the tab **Frequency and time response** of the Bode plot (Figure [5.10](#fig-bode-freqtime)), and the self-check exercise **Transient response of a second-order system**. Moving ζ of the plant **Second-order system** reproduces Figure [11.2](#fig-zeta).

### 11.3 Steady-state error

When the open loop *L*(*s*) has *q* poles at the origin, the system is of type *q*. Applying the final value theorem $e(\infty)=\lim_{s\to0}sE(s)$ to the error $E(s)=R(s)/(1+L(s))$, the error constants

$$
K_p=\lim_{s\to0}L(s),\qquad K_v=\lim_{s\to0}sL(s),\qquad K_a=\lim_{s\to0}s^2L(s)
$$

give the steady-state errors for unit inputs in Table [11.3](#tab-system-type-steady-state) (when the closed loop is stable).

| Type | Step | Ramp | Parabola |
|---|---|---|---|
| 0 | 1/(1+*K*<sub>p</sub>) | ∞ | ∞ |
| 1 | 0 | 1/*K*<sub>v</sub> | ∞ |
| 2 | 0 | 0 | 1/*K*<sub>a</sub> |

<a id="tab-system-type-steady-state"></a>**Table 11.3** System type and steady-state error

![Steady-state error to a ramp](fig/ramp.en.svg)

<a id="fig-ramp"></a>**Figure 11.3** Ramp response of the type-1 loop *L*(*s*) = 2/(*s*(*s*+1)). The output follows with the same slope as the reference, but a constant lag 1/*K*<sub>v</sub> = 0.5 remains.

- **In the simulator**: the panel **Steady-state error** (section [5.6](#56-steady-state-error), Figure [5.7](#fig-sse)) and the self-check exercise **Steady-state error**. Setting *K*<sub>I</sub> to 0 shows how the integrator of PI control raises the type by one. A **Ramp (constant velocity)** reference reproduces Figure [11.3](#fig-ramp).

### 11.4 Frequency response and the Bode plot

A sine $\sin\omega t$ into a stable system gives the steady-state output $\lvert G(j\omega)\rvert\sin(\omega t+\angle G(j\omega))$. The Bode plot draws the gain $20\log_{10}\lvert G(j\omega)\rvert$ [dB] and the phase ∠*G*(*j*ω) against a logarithmic frequency.

For a product of transfer functions, the gains [dB] and the phases add, so the plot is drawn by adding the straight lines of the factors. A first-order pole $1/(Ts+1)$ changes the slope of the gain by −20 dB/dec beyond its break frequency 1/*T*, and the phase from 0° to −90° between 0.1/*T* and 10/*T* (Figure [11.4](#fig-first-order)). A first-order zero does the opposite; an integrator 1/*s* gives −20 dB/dec and −90°; a dead time $e^{-Ls}$ gives 0 dB and the phase −ω*L*.

![Bode plot of a first-order lag with its asymptotes](fig/first-order.en.svg)

<a id="fig-first-order"></a>**Figure 11.4** Bode plot of the first-order lag 1/(*Ts*+1) with its asymptotes. At the break ω = 1/*T* the true gain is −3 dB (the largest gap to the asymptote) and the phase −45°.

| Factor | Asymptote of the gain | Phase |
|---|---|---|
| *K* | 20 log<sub>10</sub>\|*K*\| dB (flat) | 0° (−180° for *K* < 0) |
| 1/*s* | −20 dB/dec, 0 dB at ω = 1 | −90° |
| 1/(*Ts*+1) | 0 dB below 1/*T*, then −20 dB/dec | 0° → −90° |
| *Ts*+1 | 0 dB below 1/*T*, then +20 dB/dec | 0° → +90° |
| second-order lag (ω<sub>n</sub>, ζ) | 0 dB below ω<sub>n</sub>, then −40 dB/dec | 0° → −180° |
| $e^{-Ls}$ | 0 dB | −ω*L* (lags without bound) |

<a id="tab-bode-plots-factors"></a>**Table 11.4** Bode plots of the factors

- **In the simulator**: **L asymptotes**, **Factors of the asymptotes** and the tab **Break frequencies** of the Bode plot (section [5.7](#57-bode-plot), Figure [5.8](#fig-bode-asym)). The tab **Sine input** shows that the amplitude ratio and phase shift of the steady state equal *G*(*j*ω) (Figure [5.9](#fig-bode-sine)).

### 11.5 Stability margins and sensitivity

At the phase crossover ω<sub>pc</sub> (∠*L* = −180°) and the gain crossover ω<sub>gc</sub> (\|*L*\| = 1) [1],

$$
\mathrm{GM}=-20\log_{10}\lvert L(j\omega_{pc})\rvert\ [\mathrm{dB}],\qquad \mathrm{PM}=180^\circ+\angle L(j\omega_{gc})
$$

The gain margin says how many times the gain may grow before the loop becomes unstable, the phase margin how many degrees the phase may lag (Figures [11.5](#fig-bode-margins) and [11.6](#fig-nyquist-margins)).

![Stability margins on the Bode plot](fig/bode-margins.en.svg)

<a id="fig-bode-margins"></a>**Figure 11.5** Gain and phase margins on the Bode plot (*L*(*s*) = 1/(*s*(*s*+1)(0.5*s*+1))). At ω<sub>pc</sub> = √2, where the phase is −180°, the gain is −9.5 dB, so GM = 9.5 dB (three times the gain reaches the stability limit); at ω<sub>gc</sub> = 0.75, where the gain is 0 dB, the phase is −147.4°, so PM = 32.6°.

![Stability margins on the Nyquist plot](fig/nyquist-margins.en.svg)

<a id="fig-nyquist-margins"></a>**Figure 11.6** The Nyquist plot of the same *L* as Figure [11.5](#fig-bode-margins). The crossing of the negative real axis at −1/3 gives GM = 3 (9.5 dB), and the angle where the curve meets the unit circle gives PM = 32.6°. The purple circle about −1 has the radius 1/*M*<sub>s</sub>; the curve touches it.

The peak sensitivity $M_s=\max_\omega\lvert S(j\omega)\rvert$ is the inverse of the shortest distance 1/*M*<sub>s</sub> from the Nyquist plot to −1, and $\mathrm{GM}\ge M_s/(M_s-1)$, $\mathrm{PM}\ge2\arcsin(1/(2M_s))$. *M*<sub>s</sub> = 2 gives GM ≥ 6 dB and PM ≥ 29°. The sensitivity and complementary sensitivity satisfy $S+T=1$; the basis of design is a small \|*S*\| at low frequencies (rejecting disturbances, following the reference) and a small \|*T*\| at high frequencies (reducing the effect of noise).

- **In the simulator**: the tab **Stability margins** of the Bode plot, the 1/Ms circle of the Nyquist plot, and the design specifications (section [7.1](#71-design-specifications)). The tab **Frequency and time response** shows how the phase margin relates to the overshoot (Figure [5.10](#fig-bode-freqtime)).

### 11.6 The Nyquist stability criterion

With *P* the number of right half-plane poles of *L*(*s*) and *N* the number of clockwise encirclements of −1 by *L*(*j*ω) as ω goes from −∞ to ∞, the number of closed-loop poles in the right half-plane is

$$
Z=N+P
$$

The closed loop is stable when *Z* = 0, that is, when *L*(*j*ω) encircles −1 counterclockwise as many times as there are unstable open-loop poles. When the open loop is stable (*P* = 0), the condition is that *L*(*j*ω) does not encircle −1 (the simplified Nyquist criterion).

Example: *L*(*s*) = *K*/(*s* − 1) (*P* = 1). *L*(*j*ω) draws a circle from −*K* at ω = 0 to 0 as ω → ±∞. For *K* > 1 it encircles −1 once counterclockwise (*N* = −1), so *Z* = 0 and the loop is stable; for *K* < 1 it does not (*N* = 0), so *Z* = 1 and the loop is unstable. This agrees with section [10.4](#104-exercise-4-stabilizing-an-unstable-plant) (stable for *K*<sub>P</sub> > 1).

- **In the simulator**: the tabs **Nyquist stability criterion** and **Contour mapping** of the Nyquist plot (section [5.8](#58-nyquist-plot), Figures [5.12](#fig-nyq-crit) and [5.13](#fig-nyq-map)), and the self-check exercise **Nyquist stability criterion**.

### 11.7 The root locus

The path of the roots of $1+kL(s)=0$ as *k* goes from 0 to ∞ has these properties:

- the angle condition $\angle L(s)=(2q+1)\cdot180^\circ$ and the magnitude condition $k=1/\lvert L(s)\rvert$;
- *n* branches start at the open-loop poles, *m* end at the zeros, and *n* − *m* go to infinity along asymptotes at the angles $(2q+1)\cdot180^\circ/(n-m)$ from the center $(\sum p_i-\sum z_i)/(n-m)$;
- on the real axis, the locus is where the number of real poles and zeros to the right is odd; breakaway and break-in points are the roots of $dk/ds=0$ that lie on the locus;
- the imaginary-axis crossings are at the *k* where a row of the Routh table becomes zero, at the roots of the auxiliary equation then (example 1 of section [11.9](#119-examples-solved-by-hand-and-checked-in-the-simulator)).

Example: *L*(*s*) = 1/(*s*+1)<sup>3</sup> (*n* = 3, *m* = 0). The asymptotes are at 60°, 180° and −60° from the center (−3)/3 = −1, and the locus crosses the imaginary axis at *k* = 8, *s* = ±*j*√3 (Figure [5.15](#fig-pz-rules) shows *k* = 4 because *K*<sub>P</sub> = 2).

- **In the simulator**: **Construction rules of the root locus** and the tab **Locus rules** of the pole-zero map (section [5.10](#510-pole-zero-map-and-root-locus)), the self-check exercise **Construction rules of the root locus**, and **Lead compensator (root locus)** (section [7.3](#73-lead-and-lag-compensator-design)).

### 11.8 Minimum-phase systems and Bode's gain-phase relation

A system whose zeros and poles all lie in the closed left half-plane, without dead time and with a positive static gain, is **minimum-phase**. Among systems with the same gain it has the least phase lag, and its phase is fixed by its gain (Bode's gain-phase relation): [11]

$$
\angle G(j\omega_0)=\frac{1}{\pi}\int_{-\infty}^{\infty}\frac{d\ln\lvert G\rvert}{du}\,\ln\coth\frac{\lvert u\rvert}{2}\,du,\qquad u=\ln\frac{\omega}{\omega_0}
$$

Where the gain falls with a slope of *n*·20 dB/dec over a wide band, the phase is about *n*·90° (Figure [11.7](#fig-gain-phase)). So a loop whose gain falls at −20 dB/dec near ω<sub>gc</sub> has a large phase margin, and one falling at −40 dB/dec has little.

![The slope of the gain and the phase](fig/gain-phase.en.svg)

<a id="fig-gain-phase"></a>**Figure 11.7** Gain and phase of the minimum-phase system (*s*+1)/(*s*(10*s*+1)(0.1*s*+1)). As the slope of the gain goes −20 → −40 → −20 → −40 dB/dec, the phase moves between −90° and −180°. The dashed line is 90° × slope/(20 dB/dec); the wider a band of constant slope, the closer it comes to the phase.

A right half-plane zero at *s* = *a* adds a lag of 2·arctan(ω/*a*) (up to 180°) without changing the gain, and a dead time *L* a lag of ω*L*. Both reduce the phase margin the faster the loop is made (the higher ω<sub>gc</sub>), which limits the speed that can be reached (section [10.5](#105-exercise-5-a-non-minimum-phase-plant-and-the-limit-of-speed)).

- **In the simulator**: the tab **Gain and phase** of the Bode plot (section [5.7](#57-bode-plot), Figure [5.11](#fig-bode-gainphase)) and the physical model **Non-minimum phase (inverse response)**.

### 11.9 Examples solved by hand and checked in the simulator

Textbook problems solved by hand, with the steps of the calculation and how to check the answer in the simulator.

#### Example 1: the Routh–Hurwitz test

*P*(*s*) = 1/(*s*+1)<sup>3</sup>, *C*(*s*) = *K* (P control). The characteristic equation is $(s+1)^3+K=s^3+3s^2+3s+(1+K)=0$, with the Routh table of Table [11.5](#tab-routh-table-example-1).

| Row | First column | Second column |
|---|---|---|
| *s*<sup>3</sup> | 1 | 3 |
| *s*<sup>2</sup> | 3 | 1 + *K* |
| *s*<sup>1</sup> | (3·3 − 1·(1+*K*))/3 = (8 − *K*)/3 | 0 |
| *s*<sup>0</sup> | 1 + *K* | |

<a id="tab-routh-table-example-1"></a>**Table 11.5** The Routh table of example 1

The first column is all positive for −1 < *K* < 8, the stable range. At *K* = 8 the row *s*<sup>1</sup> becomes zero, and the auxiliary equation $3s^2+9=0$ gives the poles on the imaginary axis, $s=\pm j\sqrt3$.

Check: choose the plant **Third-order lag (equal time constants)** (*K* = 1, *T* = 1) and **P control**, and show the panel **Routh–Hurwitz test**. With *K*<sub>P</sub> = 2 the first column is 1, 3, 2, 3 (Figure [5.6](#fig-routh)), and the range of the gain factor 0 < *k* < 4, that is *K*<sub>P</sub> < 8, is shown. With *K*<sub>P</sub> = 8 the time response oscillates forever with the period 2π/√3 ≈ 3.63 s.

#### Example 2: steady-state error

*L*(*s*) = 2/(*s*(*s*+1)) has one pole at the origin, so it is of type 1, with $K_v=\lim_{s\to0}s\cdot2/(s(s+1))=2$. The roots of the closed-loop characteristic equation *s*<sup>2</sup> + *s* + 2 = 0 are in the left half-plane, so the loop is stable: the steady-state error is 0 for a unit step and 1/*K*<sub>v</sub> = 0.5 for a unit ramp.

Check: choose the plant **Integrator + first-order lag** (*K* = 1, *T* = 1) and **P control** (*K*<sub>P</sub> = 2), and show the panel **Steady-state error** (Figure [5.7](#fig-sse)). With a **Ramp (constant velocity)** reference, the error in the time response also approaches 0.5 (Figure [11.3](#fig-ramp)).

#### Example 3: phase margin and the second-order response

*L*(*s*) = 1/(*s*(*s*+1)). The gain crossover satisfies \|*L*(*j*ω)\| = 1, that is $\omega^2(\omega^2+1)=1$, so $\omega^2=(\sqrt5-1)/2$ and ω<sub>gc</sub> = 0.786 rad/s. The phase is $\angle L=-90^\circ-\arctan\omega$, so

$$
\mathrm{PM}=180^\circ-90^\circ-\arctan0.786=51.8^\circ
$$

The closed loop $1/(s^2+s+1)$ has ω<sub>n</sub> = 1 and ζ = 0.5, so *M*<sub>p</sub> = 16.3 %, *t*<sub>p</sub> = π/√0.75 = 3.63 s and *t*<sub>s</sub> ≈ 4/(0.5·1) = 8 s (the row ζ = 0.5 of Table [11.2](#tab-damping-ratio-second-order)).

Check: choose the plant **Integrator + first-order lag** (*K* = 1, *T* = 1) and **P control** (*K*<sub>P</sub> = 1); the tab **Stability margins** of the Bode plot shows the phase margin of 51.8° at ω<sub>gc</sub> = 0.786 rad/s, and the tab **Frequency and time response** the overshoot and settling time (Figure [5.10](#fig-bode-freqtime)).

#### Example 4: asymptotes of the Bode plot and the phase margin

*L*(*s*) = 10/((*s*+1)(0.1*s*+1)). The gain at low frequencies is 20 log<sub>10</sub>10 = 20 dB, falling at −20 dB/dec from the break at 1 rad/s and at −40 dB/dec from the break at 10 rad/s. The asymptote gives 20 − 20 = 0 dB at ω = 10, but the true gain is

$$
\lvert L(j10)\rvert=\frac{10}{\sqrt{1+100}\sqrt{1+1}}=0.704\ (-3.05\ \mathrm{dB})
$$

showing the gap at a break. The exact gain crossover from $(1+\omega^2)(1+0.01\omega^2)=100$ is ω<sub>gc</sub> = 7.82 rad/s, where the phase is $-\arctan7.82-\arctan0.782=-120.7^\circ$, so PM = 59.3°. The system is of second order, so the phase never reaches −180° and the gain margin is infinite.

Check: choose the plant **Enter transfer function** with numerator `10`, denominator `(s+1)(0.1s+1)` and dead time 0, and **P control** (*K*<sub>P</sub> = 1); choose **L asymptotes** and **Factors of the asymptotes** in the Bode plot (Figure [5.8](#fig-bode-asym)). The tab **Stability margins** shows the phase margin of 59.3°.

#### Common mistakes

| Mistake | In fact |
|---|---|
| Judging stability by the poles of the open loop *L* | Stability is set by the closed-loop poles (roots of 1 + *L* = 0); feedback can stabilize an unstable plant (section [10.4](#104-exercise-4-stabilizing-an-unstable-plant)) |
| Expecting a higher gain always to make the loop faster and more accurate | The phase margin falls, the response oscillates, and at last the loop becomes unstable (sections [10.1](#101-exercise-1-pid-control-of-a-third-order-plant), [11.5](#115-stability-margins-and-sensitivity)) |
| Using the steady-state error formulas for an unstable loop | The final value theorem holds only when the closed loop is stable |
| Applying the second-order formulas to any higher-order system | They approximate it only when the dominant poles dominate and no zero is nearby (Figure [5.3](#fig-time-so2)) |
| Reading the phase margin away from the gain crossover | PM is the phase at the frequency where \|*L*\| = 1 (0 dB) |
| Looking for a dead time in the gain of the Bode plot | A dead time does not change the gain; it only delays the phase (Table [11.4](#tab-bode-plots-factors)) |

<a id="tab-common-mistakes"></a>**Table 11.6** Common mistakes

## 12. Using the simulator in class

### 12.1 In lectures

- The plots change as a slider moves, so the relation between a parameter and the response can be shown in front of students. On a projector, show only the plots needed, large, with **View settings › Plot arrangement**.
- **Hold current response** keeps the earlier response, to explain the effect of a change.
- The simulator shows the same quantities as the theory (chapter [11](#11-control-engineering-essentials-and-the-simulator)) — phase margin, error constants, Routh table, *Z* = *N* + *P* — so calculations on the board can be checked on the spot.

### 12.2 Giving exercises and tasks

- Save the settings with a task and note as a **scenario** and hand it out as a link or file (section [9.2](#92-handing-out-in-class)).
- **Self-check exercises** and **Estimation exercise** give everyone the same problem by kind and number; students study with **Check** and **Show the steps**.
- **Design tasks** differ by number in plant and specifications, so assigning each student a number gives each a task of their own. The simulator grades it, and students can save their result as a scenario to hand in.

### 12.3 A course plan

Table [12.1](#tab-course-plan) suggests features for each week of a classical control course.

| Week | Topic | Features |
|---|---|---|
| 1 | The idea of feedback | Block diagram, time response, comparison with the plant alone |
| 2 | Transfer functions and block diagrams | Entering transfer functions, loop transfer functions, physical models, exercises on the transfer function of a physical model and block diagram reduction |
| 3 | First- and second-order responses | First- and second-order lags, second-order approximation, physical models, estimation exercise (step response) |
| 4 | Poles and response | Pole-zero map, modes, dragging poles, exercises on poles and step responses and on partial fractions |
| 5 | Stability tests | Routh–Hurwitz, Routh table exercise, unstable plants (exercise 4; magnetic levitation and inverted pendulum, exercises 7 and 8) |
| 6 | Steady-state error | Steady-state error panel, kinds of reference, steady-state error exercise, a type 1 plant (DC motor, exercise 6) |
| 7 | Frequency response | Bode plot, sine input, asymptotes, exercises on the sine response and the asymptotes, estimation exercise (Bode plot) |
| 8 | Nyquist criterion | Nyquist plot, contour mapping, Nyquist exercise |
| 9 | Stability margins | Stability margins, Nichols chart, frequency and time response, margins exercise |
| 10 | Root locus | Root locus, construction rules, parameter root locus, exercises on the construction rules and the gain on the locus |
| 11 | PID control | PID, auto-tuning, sweep (exercises 1 and 2), pole-zero cancellation (water tanks, exercise 9), design tasks "Disturbance rejection" and "Stabilizing an unstable plant" |
| 12 | Compensator design | Lead and lag compensator design (frequency response and root locus), design task "Lead and lag compensator" |
| 13 | 2-DOF control and feedforward | 2-DOF PID (exercise 3), feedforward and cascade, design task "Two-degree-of-freedom control" |
| 14 | Limits of control | Dead time, non-minimum phase, gain and phase (exercise 5), saturation and anti-windup, design task "Saturation and anti-windup" |
| 15 | Final design exercise | Design tasks, design specifications |

<a id="tab-course-plan"></a>**Table 12.1** A course plan

## 13. Language, phones, keyboard and data

- **Language**: choose Japanese, English, Chinese, Korean, Thai, French, German, Spanish, Portuguese or Russian at the top right; the choice is remembered.
- **Narrow screens**: the panels go in one column and the menus drop their icons. On phones, the bar at the bottom switches between **Settings** and **Plots**.
- **Keyboard**: every menu, handle and button works from the keyboard. In a menu, <span class="kbd">↑</span> <span class="kbd">↓</span> move and <span class="kbd">Enter</span> chooses; <span class="kbd">Esc</span> closes a menu or the manual.
- **Data**: the computation runs in the browser, and the simulator sends no settings or results anywhere. Saved scenarios, the layout and the language are kept only in this browser. When the page opens, the browser loads fonts from Google Fonts and MathJax (for the formulas) from jsDelivr; as for any web page, those services and the server of the page see the IP address and the kind of browser, but not the settings. A link made with **Copy link** puts the settings after `#` in the address, a part the browser does not send to the server.

## 14. Numerical accuracy

The results come from numerical computation and carry small errors. Compared with exact solutions or values computed far more accurately by other means, the errors stay within these bounds.

- **Time response** (state space, discretized exactly with the matrix exponential [15]): a linear loop (no dead time, saturation or noise; a step, ramp, parabola or sine reference) is solved exactly, with only rounding errors, and its overshoot, rise and settling times are found exactly between the recorded points. Other loops: about 0.3 % of the size of the response (overshoot within 0.1 percentage point, rise and settling times within 0.5 %), with a time step smaller in proportion to ζ for lightly damped loops.
- **Bode and Nyquist plots**: computed directly from the transfer function (dead time exact). The phase and gain margins and the bandwidth are found exactly between the frequency points (rounding errors only), Ms within a relative error of 10<sup>−6</sup>. The results agree with python-control.
- **Poles and zeros** (the Durand–Kerner method [16]): within 10<sup>−9</sup> when distinct. A pole of multiplicity *k* can only be found to a few times 10<sup>−16/*k*</sup> (2×10<sup>−5</sup> for a triple pole), a limit of the problem itself, not of the method.
- **Dead time**: the time and frequency responses use the exact delay. Poles and the root locus use the third-order Padé approximation [34]; for *L*/*T* ≤ 3 the main poles are within about 10<sup>−3</sup>.
- **Loop analyses**: the stable range of *k* (Routh–Hurwitz and root locus), steady-state errors, Nyquist encirclements, asymptotes and the construction rules of the root locus agree with exact values within 10<sup>−9</sup> (with a dead time the stable range of *k* uses the Padé approximation). The peaks of Mt and \|*G*<sub>yd</sub>\| are within 10<sup>−5</sup> and the bandwidth within 2×10<sup>−4</sup> (relative).

Note: the response is recorded at 4000 points over the simulation time, so changes much faster than (simulation time)/4000 are missed; shorten the simulation time then. The plotted *u* is also taken at these points, so a very short peak (such as the derivative kick that fades in about 1/*N*) may look lower than it is.

The method and all results are in [ACCURACY.md](https://github.com/m-koga/sigmaomega/blob/main/ACCURACY.md) on GitHub.

## 15. Speed

All computation runs in the browser at every change. Measured in Chrome on an ordinary computer, and with the processor slowed down 4 times (about a smartphone):

- **Opening the page**: after the download (about 1.4 MB, plus 0.7 MB for the formulas the first time), the plots appear in about 0.33 s (1.3 s slowed down), and the formulas a little later.
- **Changing a value**: redoing all computation and drawing takes 4–23 ms with the plots shown at first, 31–60 ms with every plot shown (0.16–0.28 s slowed down): it feels immediate.
- **Dragging a slider**: the plots follow about 20–30 times a second (5–7 slowed down), each time with complete results.
- **Parameter sweep**: one change computes all 8 values, in 0.06–0.22 s (up to about 1 s slowed down).
- **Changing the language**: rewrites every text of the page, in about 0.15 s (0.7 s slowed down).

The work of one change has upper limits (at most 400,000 time steps, 2400 frequencies and 8 sweep values), so the page never stops for long. On a slow device, hide the plots you do not use (the pole-zero map with the root locus is the heaviest) and turn the sweep off while moving sliders.

The method and all results are in [PERFORMANCE.md](https://github.com/m-koga/sigmaomega/blob/main/PERFORMANCE.md) on GitHub.

## 16. Troubleshooting

**No metrics, and the lines run off the plot**  
The closed loop is unstable and the response diverges. Lower the gain, or check the pole-zero map and the stable range of *k*.

**Only part of a line is visible**  
The plot may be zoomed: press **Fit** or double-click it. For the Bode plot, also check whether the frequency range was set by hand (**auto** returns).

**A transfer function is not accepted**  
Read the message under the box. A plant must be strictly proper and a controller proper. Write an ideal derivative *K*<sub>D</sub>*s* with a filter, as *K*<sub>D</sub>*s*/(τ*s*+1).

**No settling time is shown**  
The response has not entered the ±2 % band within the simulation time. Lengthen it in the tab **Simulation time** under the time response.

**The steady-state error panel and the simulation disagree**  
The simulation may be too short to reach the steady state. The panel also leaves out the disturbance, noise and saturation.

**With a dead time, the poles and the root locus differ a little**  
They use the third-order Padé approximation of the dead time; the time and frequency responses are exact (chapter [14](#14-numerical-accuracy)).

**Formulas are not shown**  
MathJax, which shows the formulas, could not be loaded from the internet. Check the connection and open the page again; the computation and plots work without it.

**Files or pictures are not saved**  
Some environments cannot download. The simulator then copies to the clipboard (or, failing that, shows the text selected for copying by hand).

**The layout is broken**  
Use **View settings › Reset the layout**; the settings stay.

**Going back to the first settings**  
Use **File › Compare & reset › Reset to defaults**; saved scenarios are kept.

## 17. Feature reference

This chapter describes every feature of the simulator, by menu and place on the screen, in tables of the same form. The columns are:

- **Feature**: the name on the screen (in bold) and where it is; ①②… are the numbers in the figure at the start of each section.
- **What it does**: what the feature is for.
- **How to use it**: the steps.
- **What to look at**: what to check when using it, and the point for learning, with the section that explains it in detail.

To find a feature from what you want to do, use the table of section [17.9](#179-finding-a-feature-from-what-you-want-to-do).

### 17.1 The screen and the header

![The screen and the header](img/ref-header.en.webp)

<a id="fig-ref-header"></a>**Figure 17.1** The screen with the scenario "Exercise: PID control of a third-order plant" loaded. Numbers: ① Language, ② Version, ③ Help, ④ Settings panel, ⑤ task banner.

| Feature | What it does | How to use it | What to look at |
|---|---|---|---|
| ① **Language** (top right) | Chooses the language of the screen among 10 | Choose in the menu at the top right; the choice is remembered | Also handy for checking a term in Japanese (Appendix [D](#appendix-d-glossary)) |
| ② **Version** (top right) | Opens the change log | Press the version number | New features and fixes |
| ③ **Help** (right end of the menu bar) | Opens the user manual in the app | Press it: a dialog with contents opens; <span class="kbd">Esc</span> closes it | A short form of this manual, with the steps of the four exercises |
| ④ **Settings** panel (left) | Shows the chosen card | **≪** folds it, **≫** opens it, **⇔** widens it to half the window; drag its right edge to resize | The menu of the card is underlined in red |
| ⑤ **Task banner** (above the plots) | Shows the name and the task or note of a loaded scenario | Appears when a scenario is loaded; **×** closes it | The conditions of a task handed out in class |
| **Narrow screens** (phones) | Puts the panels in one column | Switch with **Setup** and **Plots** in the bar at the bottom | Settings and plots in turn on a tall screen |
| **Install as an app** | Opens the simulator from the home screen or desktop | On the GitHub Pages site, the browser's "Add to Home Screen" or "Install" | Even installed, the page is opened from the internet; offline, open a downloaded `index.html` (section [1.3](#13-requirements-and-opening-the-simulator)) |
| **Keyboard** | Works without a mouse | Menus with <span class="kbd">↑</span> <span class="kbd">↓</span> and <span class="kbd">Enter</span>, handles with the arrow keys, <span class="kbd">Esc</span> closes | Every menu, handle and button |

<a id="tab-features-screen-header"></a>**Table 17.1** Features of the screen and the header

### 17.2 Menu "File"

![Menu "File"](img/ref-file.en.webp)

<a id="fig-ref-file"></a>**Figure 17.2** The card "Save and load" (menu **File**). Numbers: ① name and task or note, ② Save in this browser, ③ Copy as text, ④ Copy link, ⑤ Save to a file, ⑥ Save the layout too, ⑦ lists of saved scenarios and examples.

| Feature | What it does | How to use it | What to look at |
|---|---|---|---|
| ① **Save and load › Name, Task or note** | Gives a scenario a name and a text shown when it is loaded | Type them, then press a save button | The task or note appears above the plots (17.1) |
| ② **Save in this browser** | Saves the current settings in this browser as a scenario | Press it: the scenario joins the list below; **Load** or delete it there | Not carried over to another browser or device |
| ③ **Copy as text** / **Load from text** | Passes the settings as text | Paste the copied text into a message; the receiver pastes it into the box and presses **Load from text** | Handy for short settings (section [9.2](#92-handing-out-in-class)) |
| ④ **Copy link** | Makes a link that opens the page with the settings | Press it and share the link | The settings are after `#` in the address and are not sent to the server |
| ⑤ **Save to a file** / **Load from a file** | Keeps or hands out scenarios as a .json file | Hand out the saved file; load it with **Load from a file** | Several scenarios can go in one file |
| ⑥ **Save the layout too** / **Apply the layout saved in a scenario** | Puts the shown plots and their arrangement into the scenario | Check before saving; choose whether to apply it when loading | To hand out the same screen in class |
| ⑦ **Examples** list | Loads the four practice scenarios | Press **Load** | Used in the steps of chapter [10](#10-trying-the-exercises) |
| **Compare & reset › Hold current response** | Keeps the current response as a gray line (up to 4) | Press it, then change a setting | Before and after on the same plot (section [7.6](#76-comparing-responses)) |
| **Clear held** | Removes the held lines | Press it | |
| **Reset to defaults** | Returns all settings to the first ones | Press it | Saved scenarios are kept |

<a id="tab-features-menu-file"></a>**Table 17.2** Features of the menu "File"

### 17.3 Menu "Plots to show"

![Menu "Plots to show"](img/ref-panels.en.webp)

<a id="fig-ref-panels"></a>**Figure 17.3** The menu **Plots to show** opened; ✓ marks the panels shown. Numbers: ① Block diagram, ② Time response, ③ Transfer functions, ④ Loop transfer functions, ⑤ Poles and zeros, ⑥ Bode plot, ⑦ Nyquist plot, ⑧ Nichols chart, ⑨ Pole-zero map, ⑩ All.

Shows or hides the panels; several can be chosen in turn, and ⑩ **All** shows every panel of the list.

| Panel | What it does | How to use it | What to look at |
|---|---|---|---|
| ① **Block diagram** | Shows the structure of the current loop | Switch between **Feedback system** and **Plant alone** at the top right | Saturation, disturbance and noise are drawn only when used (section [5.1](#51-block-diagram)) |
| ② **Time response** (output and reference, control input) | Shows *y*, *r*, *u* over time with the response metrics | The tabs below switch between metrics, second-order approximation, modes, simulation time and display | Overshoot and settling time (section [5.2](#52-time-response)) |
| ③ **Transfer functions P(s), C(s)** | Shows the formulas of the plant and the controller | **MATLAB** and **Python** copy them as code | Both in the parameters and with their values |
| ④ **Loop transfer functions** | Shows the formulas of *L*, *S*, *T*, *G*<sub>yr</sub>, *G*<sub>yd</sub> | Choose with the buttons of the panel | The denominator is the characteristic polynomial (section [5.3](#53-transfer-functions-and-loop-transfer-functions)) |
| ⑤ **Poles and zeros** | Shows a table of the poles and zeros of the chosen transfer function | Choose with the buttons of the panel | Right half-plane poles in red |
| **Routh–Hurwitz test** | Shows the Routh table and the stable range of *k* | Shown from the bottom of the menu **Analysis & design** | The sign changes of the first column (section [5.5](#55-routhhurwitz-test)) |
| **Steady-state error** | Shows the system type, error constants and steady-state errors | Shown from the bottom of the menu **Analysis & design** | Valid only for a stable closed loop (section [5.6](#56-steady-state-error)) |
| ⑥ **Bode plot** | Shows the gain, the phase and the stability margins | The tabs below switch between curves, margins, sine input and more | Phase and gain margins (section [5.7](#57-bode-plot)) |
| ⑦ **Nyquist plot** | Shows *L*(*j*ω) against −1 | The tabs below switch between the criterion and the contour mapping | *Z* = *N* + *P* (section [5.8](#58-nyquist-plot)) |
| ⑧ **Nichols chart** | Shows gain against phase with the M contours | Zoom near −180° and 0 dB | The resonant peak *M*<sub>t</sub> (section [5.9](#59-nichols-chart)) |
| ⑨ **Pole-zero map** | Shows the closed-loop poles and the root locus | The tabs below switch between display items, stability, locus rules and more | Whether the poles are in the left half-plane (section [5.10](#510-pole-zero-map-and-root-locus)) |

<a id="tab-panels"></a>**Table 17.3** The panels

### 17.4 Menu "System setup"

![Menu "System setup"](img/ref-system.en.webp)

<a id="fig-ref-system"></a>**Figure 17.4** The menu **System setup** opened; choosing an item shows its card in the settings panel. Numbers: ① plant, ② controller, ③ reference, ④ disturbance, ⑤ measurement noise, ⑥ actuator saturation.

| Feature | What it does | How to use it | What to look at |
|---|---|---|---|
| ① **Plant P(s)** › basic systems | Chooses a first-order lag, second-order system, third-order lag, first-order lag + dead time, integrator + first-order lag or unstable first-order | Choose in the menu; change the parameters with the sliders | Formulas and ranges in Appendix [A](#appendix-a-plants) |
| ① **Plant P(s)** › **Physical models** | Chooses the mass–spring–damper, RLC circuit, DC motors, water tanks, inverted pendulum, magnetic levitation or non-minimum phase | Choose from the group at the bottom of the menu; change the physical quantities | The figure, equations and transfer function in the card (Figure [4.2](#fig-plant-card)) |
| ① **Enter transfer function** | Enters any numerator and denominator | Write them as `(s+1)^2` or `[1 3 2]`; a dead time can be added | Poles, zeros and stability are shown as you type (section [4.2](#42-writing-a-transfer-function)) |
| ② **Controller C(s)** › P, PI, PD, PID | Chooses a PID-type controller and its gains | Sliders or the boxes (<span class="kbd">Enter</span> also accepts values outside the range) | The derivative has a filter coefficient *N* (Table [4.2](#tab-transfer-functions-controllers)) |
| ② **Controller C(s)** › lead, lag, lead-lag compensators | Chooses a compensator and its *K*<sub>c</sub>, *T*, α, β | The card of section [7.3](#73-lead-and-lag-compensator-design) can also set them with **Apply to the controller** | How a compensator adds phase (section [7.3](#73-lead-and-lag-compensator-design)) |
| ② **Controller C(s)** › Enter transfer function | Makes the controller any transfer function | Enter the numerator and denominator; it can be converted from the current PID settings | It only needs to be proper |
| ② **PI-D** | Makes the D term act on the output *y* only | Check it (for PID-type controllers) | A step of the reference no longer kicks the control input |
| ② **2-DOF PID** | Changes only the response to the reference with the weights *b*, *c* | Check it and change *b*, *c* | Stability margins and disturbance response do not change (section [10.3](#103-exercise-3-set-point-weighting-2-dof-pid)) |
| ③ **Reference r(t)** | Chooses a step, ramp, parabola, trapezoid, pulse, square wave, sine or impulse | Choose the kind and set its size, start time, period and so on | Formulas in Appendix [B](#appendix-b-reference-signals) |
| ④ **Disturbance d** › **Add step disturbance (at plant input)** | Adds a step disturbance *d* at the plant input from a given time | Check it and set its size and time | Largest deviation and recovery time (Table [5.1](#tab-response-metrics)) |
| ⑤ **Measurement noise n** | Adds white noise of standard deviation σ<sub>n</sub> to the measured output | Check **Add measurement noise (on the measured output)** and set σ<sub>n</sub> | The same settings give the same noise every time |
| ⑥ **Actuator saturation** | Limits the control input to \|*u*\| ≤ *u*<sub>max</sub> | Check **Enable saturation** and change *u*<sub>max</sub> | *u* levels off even with a large gain |
| ⑥ **Anti-windup** | Stops the integrator while saturated | Compare the response with and without it | With saturation, an integrator that winds up overshoots far |

<a id="tab-features-menu-system-setup"></a>**Table 17.4** Features of the menu "System setup"

### 17.5 Menu "Analysis & design"

![Menu "Analysis & design"](img/ref-ana.en.webp)

<a id="fig-ref-ana"></a>**Figure 17.5** The menu **Analysis & design** opened; the top five are cards, the bottom two show or hide panels. Numbers: ① Design specifications, ② Auto-tuning, ③ Lead and lag compensator design, ④ Feedforward and cascade control, ⑤ Parameter sweep, ⑥ Routh–Hurwitz test, ⑦ Steady-state error.

| Feature | What it does | How to use it | What to look at |
|---|---|---|---|
| ① **Design specifications** | Checks specifications on overshoot, settling time, rise time, steady-state error, phase margin, gain margin, peak sensitivity and damping ratio | Check the ones to use and enter their values; **Show the specifications on the plots** draws their lines and regions | Time-domain specifications are checked for step and trapezoid references only; the region on the pole-zero map uses second-order approximations (Appendix [C](#appendix-c-design-specifications)) |
| ② **Auto-tuning (tuning rules)** | Finds PID gains with a tuning rule | Choose the rule and the controller type, then **Apply to the controller** | Different rules give very different responses (Table [7.1](#tab-tuning-rules), section [10.1](#101-exercise-1-pid-control-of-a-third-order-plant)) |
| ③ **Lead and lag compensator design** | Designs a compensator by the frequency response or the root locus | Enter the target phase margin, gain and allowance (or ζ and ω<sub>n</sub>), read the steps, then **Apply to the controller** | Whether the final phase margin reaches the target (section [7.3](#73-lead-and-lag-compensator-design)) |
| ④ **Feedforward and cascade control** | Compares a changed structure with feedback alone | Choose the **Structure** and change its parameters | Largest deviation, recovery time and IAE in the table (section [7.4](#74-feedforward-and-cascade-control)) |
| ⑤ **Parameter sweep** | Overlays the results for up to 8 values of one parameter | Check it and choose the parameter and values; **Values around the current setting** fills them in; press a row of the table to use that value | Overlaid on the time response, the Bode and Nyquist plots of *L* and the closed-loop poles (section [7.5](#75-parameter-sweep)) |
| ⑥ **Routh–Hurwitz test** (panel) | Finds the stability and the stable range of *k* with the Routh table | Shown with the item at the bottom of the menu | Example 1 of section [11.9](#119-examples-solved-by-hand-and-checked-in-the-simulator) |
| ⑦ **Steady-state error** (panel) | Finds the system type and the steady-state errors | Shown with the item at the bottom of the menu | Example 2 of section [11.9](#119-examples-solved-by-hand-and-checked-in-the-simulator) |

<a id="tab-features-menu-analysis-design"></a>**Table 17.5** Features of the menu "Analysis & design"

### 17.6 Menu "Exercises"

![Menu "Exercises"](img/ref-exer.en.webp)

<a id="fig-ref-exer"></a>**Figure 17.6** The menu **Exercises** opened: the kinds of exercise grouped by topic in the order of learning, the topics in columns side by side (one column on a phone, where the list scrolls). Numbers: ① a topic, numbered in the order of learning, ② a kind of the estimation exercise, ③ a kind of the self-check exercises, ④ a kind of the design tasks.

| Feature | What it does | How to use it | What to look at |
|---|---|---|---|
| ① Topics (1. Transfer functions and block diagrams to 6. Controller design) | Orders the exercises as they are learned | Work down from the first topic | The course plan in Table [12.1](#tab-course-plan) |
| ② **Estimation exercise** (estimating the plant from its step response or its Bode plot) | Estimates the parameters of a hidden plant read off a plot | Choose the **Exercise number**, enter the estimates and press **Check** | ✓ within 10 %; how to estimate in section [8.1](#81-estimation-exercise) |
| ③ **Self-check exercises** (13 kinds) | Problems on physical models, block diagrams, second-order systems, poles and responses, partial fractions, Routh tables, steady-state errors, sine inputs, Bode asymptotes, Nyquist, margins, root loci and the gain on the locus | Choose the kind and number, enter the answers and press **Check** | **Show the steps** gives the solution step by step (Table [8.2](#tab-kinds-self-check-exercise)) |
| ④ **Design tasks** (7 kinds) | Designs a controller for the plant and specifications of a number | **Set up the task** → adjust the controller → **Grade** | **Show an example design** gives a reference design (section [8.3](#83-design-tasks)) |
| **Exercise number**, **New exercise** | Fixes the problem by a number | Enter a number, or pick one at random with **New exercise** | The same number gives everyone the same problem |
| **Use this plant** | Makes the system of the exercise the plant of the simulator | Press it after checking | The answer can be checked on the other plots |

<a id="tab-features-menu-exercises"></a>**Table 17.6** Features of the menu "Exercises"

### 17.7 Menu "View settings"

![Menu "View settings"](img/ref-view.en.webp)

<a id="fig-ref-view"></a>**Figure 17.7** The menu **View settings** opened; ✓ marks the current choice. Numbers: ① one column (two columns and one row alike), ② Free, ③ Rows, ④ Metrics display, ⑤ Reset the layout.

| Feature | What it does | How to use it | What to look at |
|---|---|---|---|
| ① **Plot arrangement** › one column, two columns, one row | The block diagram across the top, the other panels below | Just choose it | One column or one row reads well on a projector |
| ② **Plot arrangement** › Free (drag ⠿) | Arranges the panels freely in up to 4 columns | Drag a panel's **⠿** or its title | Put the plots to compare side by side |
| ③ **Plot arrangement** › Rows (drag ⠿) | 1 to 3 panels side by side in each row | Drag **⠿** to another row | The panels of a row have the same height |
| ④ **Metrics display** › Cards, Table | Shows the response metrics as cards or a table | Just choose it | A table suits many metrics at a glance |
| ⑤ **Reset the layout** | Returns the arrangement and sizes of the plots to the first ones | Press it | The settings stay |

<a id="tab-features-menu-view-settings"></a>**Table 17.7** Features of the menu "View settings"

### 17.8 Working in the plot panels

![Working in the plot panels](img/ref-plot.en.webp)

<a id="fig-ref-plot"></a>**Figure 17.8** The pole-zero map panel, with the pointer over the plot. Numbers: ① zoom, Fit and PNG buttons, ② Save data (CSV), ③ ⠿ (moves the panel), ④ tabs below, ⑤ display items of the tab "Display".

The operations common to all plots, and the display items and tabs of each panel.

| Feature | What it does | How to use it | What to look at |
|---|---|---|---|
| ① Zoom and move | Looks closely at part of a plot | Wheel (<span class="kbd">Shift</span>: horizontal, <span class="kbd">Alt</span>: vertical only), drag to move, double-click to **Fit** | The buttons **＋**, **−**, **Fit** and **PNG** appear on hovering |
| Reading values | Reads the value of a curve | Hover over the curve | Used to read plots in the exercises |
| ② **Save data (CSV)**, **PNG** | Saves data and pictures | Press the buttons in the panel's title | Copied to the clipboard where files cannot be saved |
| **MATLAB**, **Python** | Copies the transfer functions as code | Press the buttons of the transfer-function panels | For reports and other tools (section [6.3](#63-saving-data-and-pictures)) |
| ③ **⠿**, **×**, bottom edge | Moves, hides or resizes a panel | Drag, **×**, drag the bottom edge (double-click: original height) | The last panel cannot be hidden |
| Tab **Display** of the time response | Overlays the response of the plant alone to *r*(*t*) | Check it | The effect of feedback (against the open loop) |
| Tabs **Second-order approximation**, **Modes** | Draws the approximate response or the term of each pole | Check the box in the tab | Figures [5.3](#fig-time-so2) and [5.4](#fig-time-modes) |
| Tab **Curves** of the Bode plot | Draws *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub>, *G*<sub>yr</sub>; overlays **L asymptotes** and **Factors of the asymptotes** | Choose with the buttons and boxes | Figure [5.8](#fig-bode-asym) |
| **Frequency range** of the Bode plot | Sets the range of the frequency axis by hand | Enter the values; **auto** returns | The margins always use the automatic range |
| Tab **Options** of the Nyquist plot | Draws the 1/Ms circle and the crossings of the real axis left of −1 | Check them | The ▲ and ▼ of the crossings add up to *N* |
| ⑤ Tab **Display** of the pole-zero map | Chooses plant and controller poles and zeros, closed-loop poles, root locus, construction rules, ζ and ω<sub>n</sub> grid; **Parameter** chooses the parameter of the locus | Boxes and the menu | Figures [5.15](#fig-pz-rules) and [5.16](#fig-pz-param) |
| ④ Tabs of the pole-zero map (Stability, Gain ranges, Locus rules, Pole list, Note, How to use) | Shows the stability, the stable range of *k*, the values of the rules and the list of poles | Choose the tab | Clicking the root locus applies that *k* to the controller |
| Dragging poles and zeros | Moves the poles and zeros of the plant | Drag × or ○ on the pole-zero map | How the place of a pole changes the response (section [4.6](#46-dragging-poles-and-zeros)) |

<a id="tab-working-plot-panels"></a>**Table 17.8** Working in the plot panels

### 17.9 Finding a feature from what you want to do

| You want to | Use | See |
|---|---|---|
| See how the response changes with a gain | Move its slider; to compare several values at once, **Parameter sweep** | Chapter [2](#2-quick-start), section [7.5](#75-parameter-sweep) |
| Compare before and after a change | **Hold current response** | Section [7.6](#76-comparing-responses) |
| Know whether the closed loop is stable | **Pole-zero map**, **Routh–Hurwitz test**, **Nyquist plot** | Sections [5.5](#55-routhhurwitz-test), [5.8](#58-nyquist-plot), [5.10](#510-pole-zero-map-and-root-locus) |
| Know how far the gain can go | Tab **Gain ranges** of the pole-zero map, the range of *k* of the Routh table | Sections [5.10](#510-pole-zero-map-and-root-locus), [11.9](#119-examples-solved-by-hand-and-checked-in-the-simulator) |
| Check the specifications | **Design specifications** and **Show the specifications on the plots** | Section [7.1](#71-design-specifications) |
| Choose PID gains | A starting point from **Auto-tuning (tuning rules)**, then fine tuning with the **sweep** | Sections [7.2](#72-auto-tuning-rules), [10.1](#101-exercise-1-pid-control-of-a-third-order-plant) |
| Reach a target phase margin | **Lead and lag compensator design** | Section [7.3](#73-lead-and-lag-compensator-design) |
| Check a Bode plot drawn by hand | **L asymptotes**, **Factors of the asymptotes**, tab **Break frequencies** | Sections [5.7](#57-bode-plot), [11.9](#119-examples-solved-by-hand-and-checked-in-the-simulator) |
| Check a root locus drawn by hand | **Construction rules of the root locus** and the tab **Locus rules** | Sections [5.10](#510-pole-zero-map-and-root-locus), [11.7](#117-the-root-locus) |
| Get a feel for the frequency response | Tab **Sine input** of the Bode plot | Section [5.7](#57-bode-plot) |
| Relate the phase margin to the overshoot | Tab **Frequency and time response** | Section [5.7](#57-bode-plot), Table [11.2](#tab-damping-ratio-second-order) |
| See the effect of a disturbance | **Add step disturbance**, *G*<sub>yd</sub>, **Feedforward and cascade control** | Sections [4.4](#44-reference-disturbance-and-noise), [7.4](#74-feedforward-and-cascade-control) |
| Reduce only the overshoot to the reference | Weights *b*, *c* of the **2-DOF PID** | Section [10.3](#103-exercise-3-set-point-weighting-2-dof-pid) |
| Work with an unstable plant | **Unstable first-order**, **inverted pendulum**, **magnetic levitation** | Sections [10.4](#104-exercise-4-stabilizing-an-unstable-plant), [10.7](#107-exercise-7-stabilizing-a-magnetic-levitation), [10.8](#108-exercise-8-stabilizing-an-inverted-pendulum) |
| Try control on a physical model | **Physical models** (DC motor, magnetic levitation, inverted pendulum, water tanks) | Sections [4.1](#41-plant-ps), [10.6](#106-exercise-6-angle-control-of-a-dc-motor) to [10.9](#109-exercise-9-level-control-of-two-water-tanks) |
| Know why a loop cannot be made faster | **Non-minimum phase**, tab **Gain and phase** | Sections [10.5](#105-exercise-5-a-non-minimum-phase-plant-and-the-limit-of-speed), [11.8](#118-minimum-phase-systems-and-bodes-gain-phase-relation) |
| Check your understanding | **Self-check exercises**, **Estimation exercise** | Chapter [8](#8-exercises-and-design-tasks) |
| Hand out or hand in settings | **Copy link**, **Save to a file** | Chapter [9](#9-saving-and-sharing) |
| Use plots in a report | **PNG**, **Save data (CSV)**, **MATLAB**, **Python** | Section [6.3](#63-saving-data-and-pictures) |

<a id="tab-finding-feature-from-what"></a>**Table 17.9** Finding a feature from what you want to do

## Appendix A. Plants

<!-- BEGIN:plants -->
| Name | Transfer function | Parameters (default, range of the slider) |
|---|---|---|
| First-order lag | $P(s)=\dfrac{K}{Ts+1}$ | Gain $K$: 1 (0.1–5)<br>Time constant $T$ [s]: 1 (0.1–10) |
| Second-order system | $P(s)=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$ | Gain $K$: 1 (0.1–5)<br>Damping ratio $\zeta$: 0.3 (0–2)<br>Natural frequency $\omega_n$ [rad/s]: 1 (0.1–10) |
| Third-order lag (equal time constants) | $P(s)=\dfrac{K}{(Ts+1)^3}$ | Gain $K$: 1 (0.1–5)<br>Time constant $T$ [s]: 1 (0.1–10) |
| First-order lag + dead time | $P(s)=\dfrac{K}{Ts+1}e^{-Ls}$ | Gain $K$: 1 (0.1–5)<br>Time constant $T$ [s]: 1 (0.1–10)<br>Dead time $L$ [s]: 0.5 (0–5) |
| Integrator + first-order lag | $P(s)=\dfrac{K}{s(Ts+1)}$ | Gain $K$: 1 (0.1–5)<br>Time constant $T$ [s]: 1 (0.1–10) |
| Unstable first-order | $P(s)=\dfrac{K}{Ts-1}$ | Gain $K$: 1 (0.1–5)<br>Time constant $T$ [s]: 1 (0.1–10) |
| Mass–spring–damper (physical model) | $P(s)=\dfrac{1}{ms^2+cs+k}$ | Mass $m$ [kg]: 1 (0.1–10)<br>Damping coefficient $c$ [N·s/m]: 1 (0–10)<br>Spring constant $k$ [N/m]: 2 (0–20) |
| RLC circuit (physical model) | $P(s)=\dfrac{1}{LCs^2+RCs+1}$ | Resistance $R$ [Ω]: 1 (0–10)<br>Inductance $L$ [H]: 0.5 (0.01–5)<br>Capacitance $C$ [F]: 0.5 (0.01–5) |
| DC motor (speed) (physical model) | $P(s)=\dfrac{K_m}{(Js+b)(L_as+R_a)+K_m^2}$ | Moment of inertia $J$ [kg·m²]: 0.1 (0.01–1)<br>Viscous friction $b$ [N·m·s/rad]: 0.05 (0–1)<br>Motor constant $K_m$ [N·m/A]: 0.5 (0.01–2)<br>Armature resistance $R_a$ [Ω]: 2 (0.1–10)<br>Armature inductance $L_a$ [H]: 0.1 (0.001–1) |
| DC motor (angle) (physical model) | $P(s)=\dfrac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}$ | Moment of inertia $J$ [kg·m²]: 0.1 (0.01–1)<br>Viscous friction $b$ [N·m·s/rad]: 0.05 (0–1)<br>Motor constant $K_m$ [N·m/A]: 0.5 (0.01–2)<br>Armature resistance $R_a$ [Ω]: 2 (0.1–10)<br>Armature inductance $L_a$ [H]: 0.1 (0.001–1) |
| Two water tanks in series (physical model) | $P(s)=\dfrac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}$ | Cross-section of tank 1 $A_1$ [m²]: 1 (0.1–10)<br>Cross-section of tank 2 $A_2$ [m²]: 2 (0.1–10)<br>Outflow resistance of tank 1 $R_1$ [s/m²]: 1 (0.1–10)<br>Outflow resistance of tank 2 $R_2$ [s/m²]: 1 (0.1–10) |
| Inverted pendulum on a cart (angle) (physical model) | $P(s)=\dfrac{1}{Mls^2-(M+m)g}$ | Cart mass $M$ [kg]: 1 (0.1–5)<br>Pendulum mass $m$ [kg]: 0.1 (0–2)<br>Pendulum length $l$ [m]: 0.5 (0.05–2) |
| Magnetic levitation (ball height) (physical model) | $P(s)=\dfrac{2g/i_0}{s^2-2g/y_0}$ | Gap at the operating point $y_0$ [m]: 0.02 (0.002–0.05)<br>Current at the operating point $i_0$ [A]: 1 (0.1–5) |
| Non-minimum phase (inverse response) (physical model) | $P(s)=\dfrac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}$ | Gain $K$: 1 (0.1–5)<br>Time constant of the right half-plane zero $\tau$ [s]: 1 (0–5)<br>Time constant $T_1$ [s]: 2 (0.1–10)<br>Time constant $T_2$ [s]: 0.5 (0.1–10) |
| Enter transfer function | numerator and denominator entered (up to degree 10, strictly proper), with a dead time $L$ | Dead time $L$ [s]: 0.5 (0–5) |
<!-- END:plants -->

## Appendix B. Reference signals

<!-- BEGIN:refs -->
| Name | Signal | Parameters (default, range of the slider) |
|---|---|---|
| Step | $r(t)=r_0\quad(t\ge t_0)$ | Start time $t_0$ [s]: 0 (0–100) |
| Ramp (constant velocity) | $r(t)=v\,(t-t_0)\quad(t\ge t_0)$ | Start time $t_0$ [s]: 0 (0–100) |
| Parabola (constant acceleration) | $r(t)=\tfrac{a}{2}(t-t_0)^2\quad(t\ge t_0)$ | Start time $t_0$ [s]: 0 (0–100) |
| Trapezoid (ramp, then hold) | $r(t)=r_0\min\{(t-t_0)/T_w,\,1\}\quad(t\ge t_0)$ | Start time $t_0$ [s]: 0 (0–100)<br>: 2 (0.1–50) |
| Pulse (single) | $r(t)=r_0\quad(t_0\le t<t_0+T_w)$ | Start time $t_0$ [s]: 0 (0–100)<br>: 2 (0.1–50) |
| Square wave | $r(t)=\begin{cases}r_0&(0\le\tau<T_p/2)\\0&(T_p/2\le\tau<T_p)\end{cases},\ \tau=(t-t_0)\bmod T_p$ | Start time $t_0$ [s]: 0 (0–100)<br>Period $T_p$ [s]: 5 (0.2–50) |
| Impulse | $r(t)=A\,\delta(t-t_0)$ | Start time $t_0$ [s]: 0 (0–100) |
| Sine wave | $r(t)=A\sin\dfrac{2\pi(t-t_0)}{T_p}\quad(t\ge t_0)$ | Start time $t_0$ [s]: 0 (0–100)<br>Period $T_p$ [s]: 5 (0.2–50) |
<!-- END:refs -->

## Appendix C. Design specifications

<!-- BEGIN:specs -->
| Specification | Default | On at first |
|---|---|---|
| Max overshoot ≤ | 10 % | ✓ |
| Settling time (±2%) ≤ | 10 s | ✓ |
| Rise time (10–90%) ≤ | 2 s |  |
| Steady-state error \|e\| ≤ | 0.01 |  |
| Phase margin ≥ | 45 ° | ✓ |
| Gain margin ≥ | 6 dB | ✓ |
| Peak sensitivity Ms ≤ | 2 |  |
| Damping ratio ζ of the closed-loop poles ≥ | 0.5 |  |
<!-- END:specs -->

## Appendix D. Glossary

| Term | Japanese | Meaning |
|---|---|---|
| plant | 制御対象 | the system to be controlled, *P*(*s*) |
| controller | 制御器 | the element that computes the control input, *C*(*s*) |
| reference | 目標値 | the signal the output should follow, *r* |
| control input | 操作量 | the output of the controller, *u* |
| disturbance | 外乱 | a signal added at the plant input, *d* |
| open-loop (loop) transfer function | 開ループ伝達関数（一巡伝達関数） | *L* = *CP* |
| sensitivity function | 感度関数 | *S* = 1/(1+*L*) |
| complementary sensitivity function | 相補感度関数 | *T* = *L*/(1+*L*) |
| closed-loop pole | 閉ループ極 | a root of 1 + *L*(*s*) = 0 |
| dominant poles | 代表極 | the poles nearest the imaginary axis, which dominate the response |
| damping ratio | 減衰係数 | ζ |
| natural frequency | 固有角周波数 | ω<sub>n</sub> |
| overshoot | オーバーシュート（最大行き過ぎ量） | the largest excess over the final value |
| settling time | 整定時間 | the time to stay within ±2 % of the final value |
| rise time | 立ち上がり時間 | the time from 10 % to 90 % |
| steady-state error | 定常偏差 | *r* − *y* after a long time |
| system type | 系の型 | the number of poles of *L* at the origin |
| gain margin | ゲイン余裕 | GM |
| phase margin | 位相余裕 | PM |
| gain crossover frequency | ゲイン交差周波数 | ω<sub>gc</sub>, where \|*L*\| = 1 |
| phase crossover frequency | 位相交差周波数 | ω<sub>pc</sub>, where ∠*L* = −180° |
| peak sensitivity | 最大感度 | *M*<sub>s</sub> = max \|*S*\| |
| bandwidth | 帯域幅 | ω<sub>BW</sub> |
| break (corner) frequency | 折れ点周波数 | where the slope of the asymptote changes |
| root locus | 根軌跡 | the path of the closed-loop poles as the gain changes |
| minimum-phase system | 最小位相系 | a system without right half-plane zeros or poles and without dead time |
| dead time | むだ時間 | the delay *L* before an input shows in the output |
| Padé approximation | パデ近似 | a rational approximation of a dead time |
| anti-windup | アンチワインドアップ | stopping the integrator while saturated |
| two-degree-of-freedom control | 2自由度制御 | a structure that sets the reference response and the feedback separately |

## Appendix E. Comparison with other tools

Many other tools analyze and design feedback control systems. SigmaOmega is a simulator that keeps to learning classical control (single-input single-output continuous-time systems): it runs in the browser without installation, and every plot is redrawn at once as a value changes. Table [E.1](#tab-tools-similar-purpose-related) compares it with tools of similar purpose and related tools, and Table [E.2](#tab-main-points-compared) compares the main points (from what each tool publishes, as of December 2026; the tools, papers and web pages are [17]–[33]).

| Tool | Kind | How it is used | Cost and license | Strengths |
|---|---|---|---|---|
| **SigmaOmega** | simulator in the browser | the controls on the page (formulas can be typed) | free (Apache License 2.0) | learning classical control: linked plots, graded exercises, 10 languages |
| **MATLAB** with Control System Toolbox [21] | numerical environment and its control toolbox | commands, scripts and GUI apps (Control System Designer, PID Tuner, …) | commercial (often a campus-wide license; the limited MATLAB Online (basic) is free for 20 hours a month [22]) | the standard of research and industry: MIMO, state space, discrete time, robust control, Simulink |
| **GNU Octave** with the control package [24][25] | numerical environment with nearly the syntax of MATLAB | commands and scripts | free (GPL) | a replacement for MATLAB in courses; functions based on SLICOT [26] |
| **Python** with python-control [18][27] | Python library | scripts (Jupyter notebooks, …) | free (BSD) | combined with the rest of Python; root locus tuning by clicking in `sisotool` |
| **Julia** with ControlSystems.jl [19][28] | Julia library | scripts | free (MIT) | fast computation, combined with optimization and automatic differentiation |
| **Scilab**/Xcos [29] | numerical environment and block-diagram simulator | scripts and block diagrams | free (GPL) | modelling and simulation as block diagrams |
| **Wolfram Language** (Mathematica) [30] | symbolic and numerical environment | notebooks | commercial (demonstrations run in the free Wolfram Player) | symbolic computation, interactive plots with `Manipulate` (Wolfram Demonstrations [31]) |
| **Interactive teaching tools** (the Sysquake [32] modules of Guzmán, Åström and others, …) [17][20] | small interactive programs, one per topic | controls on the screen | free executables | one topic, such as PID control, explored in depth by moving the plots |
| **Control Tutorials for MATLAB and Simulink** (CTMS) [33] | web course material | read beside MATLAB and run its code | the material is free (MATLAB needed to run it) | analysis and design along worked examples (cruise control, inverted pendulum, …) |

<a id="tab-tools-similar-purpose-related"></a>**Table E.1** Tools of similar purpose and related tools

| Point | SigmaOmega | MATLAB, Octave, Python, Julia, Scilab | Interactive teaching tools |
|---|---|---|---|
| Getting started | open it in a browser (a phone too) | install or an online environment; a license (MATLAB) | download an executable |
| Operation | sliders and boxes; every plot changes together | write commands to draw plots (interactive in the apps) | sliders and dragging on plots |
| Systems | single-input single-output continuous-time linear systems (dead time, saturation, disturbance, noise) | MIMO, state space, discrete time, nonlinear too | one topic per tool |
| Plots | time response, Bode, Nyquist, Nichols, pole-zero map with root locus, block diagram, all at once | one function per plot; combined by the user | the plots of each tool |
| Design aids | design specifications checked, tuning rules, lead and lag compensator design, sweep | many (tuning by optimization, loop shaping, …) | depends on the topic |
| Exercises | estimation exercises, self-check exercises and design tasks (22 kinds, the same problem by number, the steps of the solution) | another system needed (MATLAB Grader [23], …) | — |
| Languages | 10 languages, including Japanese and English | mainly English | mainly English |
| Using the results | CSV and PNG, copy as MATLAB and Python code (section [6.3](#63-saving-data-and-pictures)), scenarios and links to share them (chapter [9](#9-saving-and-sharing)) | kept as scripts, to repeat and extend | screenshots |

<a id="tab-main-points-compared"></a>**Table E.2** The main points compared

**Which to use when**

- **While learning the concepts**, a tool like SigmaOmega, where a change of a value shows its effect on the plots at once, fits best; its exercises check the understanding.
- **For larger problems** (MIMO, state-space design, discrete-time controllers, identification from data, code generation), general tools such as MATLAB or Python are needed. SigmaOmega does not do these.
- The two work together: a system studied in SigmaOmega becomes code to paste with the buttons **MATLAB** and **Python** (section [6.3](#63-saving-data-and-pictures)). Table [E.3](#tab-features-sigmaomega-functions-matlab) lists the main features with the functions of MATLAB (Control System Toolbox [21]; Octave nearly the same [25]) and Python (python-control [27]).

| SigmaOmega | MATLAB | Python (python-control) |
|---|---|---|
| entering a transfer function | `tf(num, den)` | `control.tf(num, den)` |
| closing the loop | `feedback(C*P, 1)` | `control.feedback(C*P, 1)` |
| time response (step) | `step` | `control.step_response` |
| Bode plot | `bode` | `control.bode_plot` |
| Nyquist plot | `nyquist` | `control.nyquist_plot` |
| Nichols chart | `nichols` | `control.nichols_plot` |
| root locus | `rlocus` | `control.root_locus` |
| stability margins | `margin` | `control.margin` |
| poles and zeros | `pole`, `zero` | `control.poles`, `control.zeros` |
| auto-tuning | `pidtune`, PID Tuner | — |
| interactive design | Control System Designer | `control.sisotool` |

<a id="tab-features-sigmaomega-functions-matlab"></a>**Table E.3** The features of SigmaOmega and the functions of MATLAB and Python

## Appendix F. References

The works referred to in the text, and books for further study; the text refers to them by [number]. The textbooks [1]–[4] cover classical control as a whole, and [5] PID control in depth. [21]–[33] are the products, papers and web pages of the tools compared in Appendix [E](#appendix-e-comparison-with-other-tools), and [34]–[36] the sources of the Padé approximation of the dead time, the Nichols chart and the 2-DOF PID controller.

1. K. J. Åström and R. M. Murray, *Feedback Systems: An Introduction for Scientists and Engineers*, 2nd ed., Princeton University Press, 2021.
2. G. F. Franklin, J. D. Powell and A. Emami-Naeini, *Feedback Control of Dynamic Systems*, 8th ed., Pearson, 2019.
3. K. Ogata, *Modern Control Engineering*, 5th ed., Prentice Hall, 2010.
4. 杉江俊治・藤田政之『フィードバック制御入門』コロナ社, 1999.
5. K. J. Åström and T. Hägglund, *Advanced PID Control*, ISA, 2006.
6. J. G. Ziegler and N. B. Nichols, "Optimum settings for automatic controllers," *Transactions of the ASME*, vol. 64, pp. 759–768, 1942.
7. K. L. Chien, J. A. Hrones and J. B. Reswick, "On the automatic control of generalized passive systems," *Transactions of the ASME*, vol. 74, pp. 175–183, 1952.
8. D. E. Rivera, M. Morari and S. Skogestad, "Internal model control: PID controller design," *Industrial & Engineering Chemistry Process Design and Development*, vol. 25, no. 1, pp. 252–265, 1986.
9. S. Skogestad, "Simple analytic rules for model reduction and PID controller tuning," *Journal of Process Control*, vol. 13, pp. 291–309, 2003.
10. H. Nyquist, "Regeneration theory," *Bell System Technical Journal*, vol. 11, no. 1, pp. 126–147, 1932.
11. H. W. Bode, *Network Analysis and Feedback Amplifier Design*, Van Nostrand, 1945.
12. W. R. Evans, "Graphical analysis of control systems," *Transactions of the AIEE*, vol. 67, pp. 547–551, 1948.
13. E. J. Routh, *A Treatise on the Stability of a Given State of Motion*, Macmillan, 1877.
14. A. Hurwitz, "Ueber die Bedingungen, unter welchen eine Gleichung nur Wurzeln mit negativen reellen Theilen besitzt," *Mathematische Annalen*, vol. 46, pp. 273–284, 1895.
15. C. Moler and C. Van Loan, "Nineteen dubious ways to compute the exponential of a matrix, twenty-five years later," *SIAM Review*, vol. 45, no. 1, pp. 3–49, 2003.
16. I. O. Kerner, "Ein Gesamtschrittverfahren zur Berechnung der Nullstellen von Polynomen," *Numerische Mathematik*, vol. 8, pp. 290–294, 1966.
17. J. L. Guzmán et al., *Automatic Control with Interactive Tools*, Springer, 2023.
18. S. Fuller, B. Greiner, J. Moore, R. M. Murray, R. van Paassen and R. Yorke, "The Python Control Systems Library (python-control)," in *Proc. 60th IEEE Conference on Decision and Control (CDC)*, pp. 4875–4881, 2021.
19. F. Bagge Carlson, M. Fält, A. Heimerson and O. Troeng, "ControlSystems.jl: A control toolbox in Julia," in *Proc. 60th IEEE Conference on Decision and Control (CDC)*, 2021.
20. M. Johansson, M. Gäfvert and K. J. Åström, "Interactive tools for education in automatic control," *IEEE Control Systems Magazine*, vol. 18, no. 3, pp. 33–40, 1998.
21. MathWorks, *Control System Toolbox*, <https://www.mathworks.com/products/control.html> (accessed 2 December 2026).
22. MathWorks, *MATLAB Online Versions*, <https://www.mathworks.com/products/matlab-online/matlab-online-versions.html> (accessed 2 December 2026).
23. MathWorks, *MATLAB Grader*, <https://www.mathworks.com/products/matlab-grader.html> (accessed 2 December 2026).
24. GNU Octave project, *GNU Octave*, <https://octave.org> (accessed 2 December 2026).
25. GNU Octave project, *Control package for GNU Octave*, <https://gnu-octave.github.io/pkg-control/> (accessed 2 December 2026).
26. P. Benner, V. Mehrmann, V. Sima, S. Van Huffel and A. Varga, "SLICOT — A subroutine library in systems and control theory," in *Applied and Computational Control, Signals, and Circuits*, vol. 1, pp. 505–546, Birkhäuser, 1999.
27. python-control developers, *Python Control Systems Library*, <https://python-control.org> (accessed 2 December 2026).
28. JuliaControl, *ControlSystems.jl Manual*, <https://juliacontrol.github.io/ControlSystems.jl/> (accessed 2 December 2026).
29. Dassault Systèmes, *Scilab and Xcos*, <https://www.scilab.org> (accessed 2 December 2026).
30. Wolfram Research, *Wolfram Control Systems*, <https://www.wolfram.com/language/core-areas/controls/> (accessed 2 December 2026).
31. Wolfram Research, *Wolfram Demonstrations Project*, <https://demonstrations.wolfram.com> (accessed 2 December 2026).
32. Calerga, *Sysquake*, <https://calerga.com> (accessed 2 December 2026).
33. B. Messner, D. Tilbury and R. Hill, *Control Tutorials for MATLAB and Simulink*, <https://ctms.engin.umich.edu/CTMS/> (accessed 2 December 2026).
34. H. Padé, "Sur la représentation approchée d'une fonction par des fractions rationnelles," *Annales scientifiques de l'École Normale Supérieure*, sér. 3, vol. 9, suppl., pp. 3–93, 1892.
35. H. M. James, N. B. Nichols and R. S. Phillips (eds.), *Theory of Servomechanisms*, MIT Radiation Laboratory Series, vol. 25, McGraw-Hill, 1947.
36. M. Araki and H. Taguchi, "Two-degree-of-freedom PID controllers," *International Journal of Control, Automation, and Systems*, vol. 1, no. 4, pp. 401–411, 2003.
