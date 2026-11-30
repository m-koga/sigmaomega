# SigmaOmega User Manual

Feedback Control Simulator

<!-- BEGIN:version -->
**Version 1.122.1** (2026-11-30)
<!-- END:version -->

Masanobu Koga, Kyushu Institute of Technology

English | [日本語](manual.ja.md) · PDF: [SigmaOmega-manual.en.pdf](SigmaOmega-manual.en.pdf)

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
- [11. Control engineering essentials and the simulator](#11-control-engineering-essentials-and-the-simulator)
  - [11.1 Transfer functions, poles and stability](#111-transfer-functions-poles-and-stability)
  - [11.2 Transient metrics and second-order systems](#112-transient-metrics-and-second-order-systems)
  - [11.3 Steady-state error](#113-steady-state-error)
  - [11.4 Frequency response and the Bode plot](#114-frequency-response-and-the-bode-plot)
  - [11.5 Stability margins and sensitivity](#115-stability-margins-and-sensitivity)
  - [11.6 The Nyquist stability criterion](#116-the-nyquist-stability-criterion)
  - [11.7 The root locus](#117-the-root-locus)
  - [11.8 Minimum-phase systems and Bode's gain-phase relation](#118-minimum-phase-systems-and-bodes-gain-phase-relation)
- [12. Using the simulator in class](#12-using-the-simulator-in-class)
  - [12.1 In lectures](#121-in-lectures)
  - [12.2 Giving exercises and tasks](#122-giving-exercises-and-tasks)
  - [12.3 A course plan](#123-a-course-plan)
- [13. Language, phones, keyboard and data](#13-language-phones-keyboard-and-data)
- [14. Numerical accuracy](#14-numerical-accuracy)
- [15. Speed](#15-speed)
- [16. Troubleshooting](#16-troubleshooting)
- [Appendix A. Plants](#appendix-a-plants)
- [Appendix B. Reference signals](#appendix-b-reference-signals)
- [Appendix C. Design specifications](#appendix-c-design-specifications)
- [Appendix D. Glossary](#appendix-d-glossary)
<!-- END:toc -->

## 1. Introduction

### 1.1 What SigmaOmega is

**SigmaOmega** (Feedback Control Simulator) lets you analyze and design feedback control systems in the browser. Choose a plant and a controller and change their values: the time response, Bode plot, Nyquist plot, Nichols chart and pole-zero map are redrawn at once. All computation runs in the browser; the simulator sends no settings or results anywhere (what the page loads from the internet is in chapter 13).

The name comes from the complex variable of the Laplace transform, $s=\sigma+j\omega$. The real part σ of a pole sets how fast the response decays (or grows), and the frequency response is taken on the imaginary axis, $s=j\omega$. The simulator shows the whole *s*-plane and both of these views together.

It simulates one loop: the reference *r* enters the controller *C*(*s*), whose output (the control input) *u* drives the plant *P*(*s*) to give the output *y*. A disturbance *d* can be added at the plant input and noise *n* to the measured output.

$$
L(s)=C(s)P(s),\qquad S(s)=\frac{1}{1+L(s)},\qquad T(s)=\frac{L(s)}{1+L(s)}
$$

*L* is the open-loop (loop) transfer function, *S* the sensitivity function and *T* the complementary sensitivity function. The transfer function from the reference to the output is *G*<sub>yr</sub> = *T* (with set-point weights, $C_r P/(1+L)$), and from the disturbance to the output *G*<sub>yd</sub> = *P*/(1+*L*).

### 1.2 How to read this manual

| If you want to | Read |
|---|---|
| Try it first | Chapter 2, Quick start |
| Know where things are on the screen | Chapters 3 and 6 |
| Set the plant, controller and reference | Chapter 4, Appendices A and B |
| Understand the plots and tables | Chapters 5 and 11 |
| Design a controller | Chapters 7 and 10 |
| Work on exercises and tasks (students) | Chapters 8 and 10 |
| Use it in class (teachers) | Chapters 9 and 12 |
| Know how accurate and fast it is | Chapters 14 and 15 |
| Fix something that does not work | Chapter 16 |

Terms: a **panel** is the frame of one plot or table, a **card** is a group of inputs in the settings panel, a **tab** switches what the area under a panel shows, and a **scenario** is all the settings saved under a name.

### 1.3 Requirements and opening the simulator

- **Browser**: a recent Chrome, Edge, Firefox or Safari (computer, tablet or smartphone). Nothing to install.
- **Online**: open <https://m-koga.github.io/sigmaomega/>. On phones and computers it can be installed as an app (add to the home screen, or "Install" in the browser's menu). In class, you may also open it from a link your teacher shares.
- **Download**: save `index.html` from a [GitHub release](https://github.com/m-koga/sigmaomega/releases) and open it in the browser. The whole simulator is in this one file. To show formulas it loads MathJax from the internet the first time (the computation and plots work without it).

### 1.4 How names are written

This manual writes menu items as **Menu › Item**: **System setup › Plant P(s)** means open the menu **System setup** in the menu bar and choose **Plant P(s)**. Keys are shown as <span class="kbd">Enter</span>.

## 2. Quick start

Figure 2.1 shows the screen as it opens: the settings panel on the left and the plot panels on the right.

![The screen as it opens](img/overview.en.webp)

**Figure 2.1** The screen as it opens: the plant card in the settings panel on the left; the block diagram, time response and transfer functions on the right.

Follow these steps to see what PID control does.

1. In **System setup › Plant P(s)**, choose **Third-order lag (equal time constants)**: *P*(*s*) = *K*/(*Ts*+1)<sup>3</sup>.
2. In **System setup › Controller C(s)**, choose **PID control**.
3. Move the slider of *K*<sub>P</sub>. The step response and the metrics under the plot (rise time, overshoot, settling time, steady-state error) follow as you drag.
4. Set *K*<sub>I</sub> to 0: a steady-state error remains; any *K*<sub>I</sub> > 0 removes it (section 11.3).
5. Choose **Plots to show › Bode plot**. The tab **Stability margins** under it shows the gain and phase margins. Raise *K*<sub>P</sub>: the phase margin falls and the overshoot grows.
6. Choose **Plots to show › Pole-zero map**. The closed-loop poles (●) and the root locus (purple) are drawn. Clicking a point of the locus applies its gain to the controller.
7. In **Analysis & design › Design specifications**, enter limits for the overshoot and settling time and choose **Show the specifications on the plots**. The metrics get ✓ or ✗.
8. Press **File › Compare & reset › Hold current response** before changing a value: the earlier response stays as a gray line to compare with.
9. In **Analysis & design › Auto-tuning**, choose a rule and press **Apply to the controller** to see the response with the gains of the rule.
10. Save a setting you like as a scenario with **File › Save and load** (chapter 9).

Worked examples are in chapter 10, **Trying the exercises**.

## 3. The screen

### 3.1 Overview

From top to bottom: the **header** (title, language, version number), the **menu bar**, and below it the **settings panel** (left) beside the **plot panels** (right). The version number at the top right opens the change log.

### 3.2 The menu bar

Table 3.1 lists the menus of the menu bar.

| Menu | What it does |
|---|---|
| File | Cards **Save and load** and **Compare & reset** |
| Plots to show | Shows or hides the panels (several at once; **All** shows every panel of the list) |
| System setup | Cards for the plant, the controller, the reference, disturbance and noise, and the actuator saturation |
| Analysis & design | Cards **Design specifications**, **Auto-tuning**, **Lead and lag compensator design**, **Feedforward and cascade control**, **Parameter sweep**; below them, the panels **Routh–Hurwitz test** and **Steady-state error** are shown or hidden |
| Exercises | **Estimation exercise** (step response, Bode plot), **Self-check exercises** (eight kinds), **Design tasks** (two kinds); choosing one shows its card |
| View settings | **Plot arrangement**: how the panels are arranged (chapter 6); **Metrics display**: metrics as cards or as a table |
| Help | The user manual in the app |

**Table 3.1** The menus of the menu bar

### 3.3 The settings panel

- The settings panel shows one card at a time, the one chosen from a menu; that menu is underlined in red.
- Drag the right edge of the panel to change its width (up to the window less room for the plots), widen it to half the window with **⇔** (again: the default width), and use **≪** to fold it into a narrow strip.
- Change a value with its slider or type it in the box beside it. In the box, <span class="kbd">Enter</span> also accepts values outside the range of the slider.

### 3.4 Plot panels and tabs

- Choose the panels in **Plots to show**. The **×** at the right of a title also hides a panel (the last one stays).
- Under the time response, Bode plot, Nyquist plot and pole-zero map, **tabs** switch between details (response metrics, stability margins, sine input, locus rules and so on). Chapter 5 describes them.
- The handle at the bottom of a panel changes its height; the handle of a tab area scales or hides it.

## 4. Setting up the system

### 4.1 Plant P(s)

Choose the plant in **System setup › Plant P(s)**. Appendix A lists the plants with their transfer functions and parameters.

- **Basic plants**: first-order lag, second-order lag, third-order lag (equal time constants), dead time + first-order lag, integrator + first-order lag, unstable first-order.
- **Physical models**: the group **Physical models** at the bottom of the menu holds the mass–spring–damper, RLC circuit, DC motor (speed), DC motor (angle), two water tanks in series, inverted pendulum on a cart (angle), magnetic levitation (ball height) and non-minimum phase (inverse response). Their parameters are physical quantities (mass, resistance, moment of inertia, …); the card shows a figure of the model (the input *u* and the output *y* in their colors in the plots), its equations, the transfer function obtained by the Laplace transform in the physical parameters, and what it means (gain, ω<sub>n</sub> and ζ, or time constants) (Figure 4.1).
- **Enter transfer function**: type the numerator and denominator (section 4.2), with a dead time *L* if wanted.

![The card of the inverted pendulum](img/plant-card.en.webp)

**Figure 4.1** The card of the physical model "Inverted pendulum on a cart (angle)": the figure, the equations and transfer function, and the sliders of the physical parameters.

The panel of transfer functions shows *P*(*s*) both in its parameters and with their values.

### 4.2 Writing a transfer function

Write a polynomial in *s*, or its coefficients in descending powers (Table 4.1).

| Form | Example | Meaning |
|---|---|---|
| Polynomial | `2*s + 1`, `2s+1` | 2*s* + 1 (`*` may be left out) |
| Products and powers | `(s+1)^2(0.5s+1)` | (*s*+1)<sup>2</sup>(0.5*s*+1) |
| Coefficients (descending) | `[1 3 2]` | *s*<sup>2</sup> + 3*s* + 2 |
| Decimals and exponents | `1e-3 s + 1` | 0.001*s* + 1 |

**Table 4.1** How to write a transfer function

- The denominator of a plant has degree 10 or less, and the numerator a lower degree (strictly proper). A controller needs only to be proper (numerator degree not above the denominator's).
- While you type, the poles, zeros, DC gain and stability are shown, and a mistake is explained.
- An ideal derivative *K*<sub>D</sub>*s* cannot be entered: give it a filter and write the numerator and denominator, e.g. `0.5s/(0.05s+1)`.

### 4.3 Controller C(s)

Choose the controller in **System setup › Controller C(s)**. Table 4.2 gives the transfer functions.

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

**Table 4.2** The transfer functions of the controllers

The PID-type controllers also offer:

- **PI-D** (derivative on the measurement): the D term acts on *y* only, so a step of the reference does not kick the control input.
- **2-DOF PID**: set-point weights *b* (proportional) and *c* (derivative), $u=K_P(br-y)+\dfrac{K_I}{s}(r-y)+\dfrac{K_D N s}{s+N}(cr-y)$. The block diagram changes to the form $u=C_r(s)r-C(s)y$. The weights change only the response to the reference, not the feedback (stability margins, disturbance response) (section 10.3).
- **Anti-windup**: the integrator stops while the control input is saturated (conditional integration).

### 4.4 Reference, disturbance and noise

- **Reference**: step, ramp, parabola, trapezoid, pulse (single), square wave, sine or impulse, with its start time, size, period and so on (formulas in Appendix B).
- **Disturbance**: a step disturbance *d* at the plant input from a given time. The metrics then include the largest deviation it causes and the recovery time.
- **Measurement noise**: white noise of standard deviation σ<sub>n</sub> added to the measured output. The same settings give the same noise every time, so a whole class sees the same result.

### 4.5 Saturation and simulation time

- **Saturation**: limits the control input to \|*u*\| ≤ *u*<sub>max</sub>; the block diagram gets a saturation block. Compare the response with and without anti-windup.
- **Simulation time**: set from 0.01 to 10000 s in the tab **Simulation time** under the time response. The response is recorded at 4000 points (chapter 14).

### 4.6 Dragging poles and zeros

In the **Pole-zero map**, drag a pole (×) or zero (○) of the plant; a complex pair moves together. The plant becomes **Enter transfer function** with the new factors (keeping the gain at *s* = 0), and every plot follows. This shows how the place of a pole changes the response.

## 5. Reading the plots

There are 11 panels. This chapter describes each panel and the tabs under it.

### 5.1 Block diagram

The structure of the current loop; saturation, disturbance and noise are drawn only when used. At the top right, switch between **Feedback system** (default) and **Plant alone**. With the plant alone, the time response shows the response of *P*(*s*) to the input set as the reference (*u* → *P*(*s*) → *y*), with the metrics of that response. The block diagram can be zoomed and moved, and saved as PNG.

### 5.2 Time response

Draws *r*, *y* and *u*, with the response metrics under the plot. Table 5.1 defines them.

| Metric | Definition |
|---|---|
| Rise time | time for *y* to go from 10 % to 90 % of its final value |
| Overshoot | largest excess over the final value (% of the final value) |
| Settling time | first time after which *y* stays within ±2 % of its final value |
| Steady-state error | *r* − *y* at the end of the simulation |
| Disturbance deviation and recovery | largest deviation of *y* after the disturbance and the time it takes to come back |
| Amplitude ratio and phase shift | of the steady-state *y* for a sine reference |

**Table 5.1** Response metrics

When the response diverges, no metrics are shown and the panel says so. The tabs under the plot:

- **Response metrics**: the values of Table 5.1, with ✓ or ✗ when design specifications are used.
- **Second-order approximation**: the overshoot, peak time, settling time and rise time from the textbook formulas for the dominant closed-loop poles (ζ, ω<sub>n</sub>), beside the simulated values (relative to the final value), and whether the approximation holds (the next pole far enough, no zero nearby). The approximate response can be drawn too.
- **Modes**: for a step, ramp, constant-acceleration, impulse or sine reference, *y*(*t*) as the sum of the terms of $Y(s)=G_{yr}(s)R(s)$ for each pole (partial fractions) with their time constants; each term can be drawn.
- **Simulation time**: section 4.5.
- **Display**: overlays the response of the plant alone to *r*(*t*) (open loop: no controller and no feedback; the reference goes straight into *P*(*s*)) to compare with the closed loop.

### 5.3 Transfer functions and loop transfer functions

- **Transfer functions P(s), C(s)**: the formulas of *P*(*s*), *C*(*s*) (and *C*<sub>r</sub>(*s*)).
- **Loop transfer functions**: those of *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) chosen with the buttons of the panel: each definition and the rational function with numbers (dead time kept as e<sup>−*Ls*</sup>; common factors kept, and the reduced form on the next line when they cancel).

### 5.4 Poles and zeros

A table of the poles and zeros of those of *P*(*s*), *C*(*s*), *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) chosen with the buttons (common factors not cancelled). Right half-plane poles are red. With a dead time, the closed-loop poles are those of the third-order Padé approximation.

### 5.5 Routh–Hurwitz test

The characteristic equation 1 + *L*(*s*) = 0 and its Routh table for the current settings: the first column in bold, negative values in red; the number of sign changes is the number of closed-loop poles in the right half-plane. A zero in the first column is replaced by ε, and a row of zeros by the derivative of the auxiliary polynomial. Below, the first column with the controller scaled by a gain factor *k* is given as expressions in *k*, and the range of *k* where all are positive (for P control also the range of *K*<sub>P</sub>) is compared with the range from the root locus (by the third-order Padé approximation with a dead time).

### 5.6 Steady-state error

The type of *L*(*s*) (number of poles at the origin) and the position, velocity and acceleration error constants *K*<sub>p</sub>, *K*<sub>v</sub>, *K*<sub>a</sub>. The steady-state errors for a step, ramp and parabola reference (unit and as set) and for a step disturbance at the plant input, beside the error at the end of the simulation. With set-point weights they are computed from 1 − *G*<sub>yr</sub>(*s*), with the textbook values in small type. The values hold only when the closed loop is stable (section 11.3).

### 5.7 Bode plot

Gain and phase of *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub> and *G*<sub>yr</sub>. The tabs under the plot:

- **Curves**: buttons for the transfer functions drawn. **L asymptotes** adds the straight-line approximations of the gain and phase of *L* with the break frequencies (○); **Factors of the asymptotes** draws the line of each factor (*K*/*s*<sup>*q*</sup>, each pole and zero, the dead time), whose sum is the asymptote.
- **Stability margins**: gain margin, phase margin, Ms, Mt, bandwidth and peak disturbance gain (section 11.5).
- **Sine input**: applies a sine at a chosen ω to the system chosen in the block diagram panel. Choose ω within the frequency range of the plot with the slider or the buttons − and + (by 0.1 below 1 and 0.01 below 0.1). **Input a sine at this ω** makes the reference that sine; the amplitude ratio, time delay and phase shift of the simulated steady state are compared with *P*(*j*ω) for the plant alone or *G*<sub>yr</sub>(*j*ω) for the feedback system, and marked at ω on the plot (× simulation, ○ *P* or *G*<sub>yr</sub>).
- **Frequency and time response**: places the loop on the overshoot–phase-margin curve of the second-order loop $\omega_n^2/(s(s+2\zeta\omega_n))$ and compares the overshoot, settling time and rise time predicted from the phase margin, ω<sub>gc</sub> and ω<sub>BW</sub> with the simulation.
- **Gain and phase**: for the plant *P* or the open loop *L*, draws the phase beside that of the minimum-phase system with the same gain (every zero and pole reflected into the left half-plane, no dead time) and the phase 90° × slope/(20 dB/dec) of Bode's gain-phase relation; lists what makes the system non-minimum-phase (right half-plane zeros and poles, dead time, a negative static gain) and gives the extra lag at ω<sub>gc</sub> (Figure 5.1, section 11.8).
- **Break frequencies**: each break frequency with its poles and zeros, the slope, the gap to the true gain and the change of phase.
- **Note**: the frequency range of the margins and how the straight-line approximation is made (for checking a Bode plot drawn by hand).

![The Bode plot with the tab "Gain and phase"](img/bode-gainphase.en.webp)

**Figure 5.1** PI control (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5) of the non-minimum-phase plant *K*(1 − τ*s*)/((*T*<sub>1</sub>*s*+1)(*T*<sub>2</sub>*s*+1)), with the open loop *L* chosen in the tab "Gain and phase". The phase (blue) lags that of the minimum-phase system with the same gain (orange) by the lag of the right half-plane zero.

The frequency range is set automatically from the poles, zeros, dead time and simulation time. Type values in **Frequency range** under the plot to set it by hand; **auto** returns to the automatic range, as does a change of the poles, zeros, dead time or simulation time. The stability margins always use the automatic range.

### 5.8 Nyquist plot

*L*(*j*ω) around the point −1 (solid for ω > 0, dashed for ω < 0). A circle of radius 1/Ms can be shown.

- **Nyquist stability criterion**: the number *P* of open-loop poles in the right half-plane, the number *N* of clockwise encirclements of −1 (the sum of the crossings of the real axis left of −1, counted one by one), and the number *Z* = *N* + *P* of closed-loop poles in the right half-plane (Figure 5.2). The display item "Crossings of the real axis left of −1" marks the crossings (▲ +1, ▼ −1).
- **Contour mapping**: follow the Nyquist contour in the *s*-plane with the slider or **▶ Play**. The point on the contour, its image *L*(*s*) on the plot and the arrow from −1 move together; the turns of the arrow, clockwise, add up to *N*.

![The Nyquist plot and the criterion](img/nyq-crit.en.webp)

**Figure 5.2** PI control (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 1) of the unstable plant *K*/(*Ts* − 1): *P* = 1 and *N* = −1 (once counterclockwise), so *Z* = 0 and the closed loop is stable.

### 5.9 Nichols chart

The gain [dB] of *L*(*j*ω) against its phase [deg], over the M contours where the closed-loop \|*T*(*j*ω)\| is constant (labelled in dB) and the critical point (−180°, 0 dB). The largest M the curve touches is the resonant peak *M*<sub>t</sub>; the stability margins are read where the curve crosses −180° and 0 dB.

### 5.10 Pole-zero map and root locus

The closed-loop poles (●), the poles and zeros of the plant and controller, the root locus, a grid of ζ and ω<sub>n</sub>, the stability, the stable range of *k* and a list of the poles.

- The **root locus** is the path of the closed-loop poles as the loop gain is multiplied by *k* (0 to ∞). Hovering over it shows *k*, the pole, ζ and ω<sub>n</sub> there; clicking applies that *k* to the gain of the controller. A dead time is handled by the third-order Padé approximation; saturation is not included.
- **Construction rules of the root locus** draws the locus on the real axis, the asymptotes and their center, breakaway and break-in points, imaginary-axis crossings and departure and arrival angles, and the tab **Locus rules** lists how they are found and their values (Figure 5.3). Use it to check a root locus drawn by hand.
- **Parameter** (beside the root locus) draws instead the locus as one parameter of the plant or controller (*K*<sub>I</sub>, *T*, ζ, …) goes from 1/1000 to 1000 times its value (parameter root locus). Hovering shows the value and clicking applies it; the range of the parameter for a stable closed loop is shown under the plot.
- The poles and zeros of the plant can be dragged (section 4.6).

![The construction rules of the root locus](img/pz-rules.en.webp)

**Figure 5.3** Root locus of P control of the third-order lag with its construction rules: asymptotes (60°, 180°, −60°, center −1), imaginary-axis crossings (*s* = ±*j*1.732, *k* = 4) and departure angles.

## 6. Working with the plots

### 6.1 Zooming and moving

- Turn the **wheel** over a plot to zoom (<span class="kbd">Shift</span>: horizontally only, <span class="kbd">Alt</span>: vertically only), **drag** to move, **double-click** to fit. Hovering shows the buttons **＋**, **−**, **Fit** and **PNG**. The block diagram zooms the same way.
- Hovering over a curve shows its value there.

### 6.2 Arrangement and size

Choose the arrangement in **View settings › Plot arrangement** (Table 6.1).

| Plot arrangement | Layout |
|---|---|
| One column, two columns, one row | The block diagram across the top, the other panels below |
| Free (drag ⠿) | Up to 4 columns; drag a panel's **⠿** (or its title) to another place, column or a new column |
| Rows (drag ⠿) | 1 to 3 panels side by side in each row; drag **⠿** to another row or a new row |

**Table 6.1** The choices of the plot arrangement

- Drag the bottom edge of a panel or the border between columns to resize; double-click returns to the original size and <span class="kbd">Esc</span> while dragging cancels. The handles also work with the arrow keys.
- The areas under the plots (metrics, display items, notes) switch with tabs; their handles scale or hide them.
- The layout is remembered by the browser. **File › Compare & reset › Reset the layout** returns to the first one.

### 6.3 Saving data and pictures

- **Save data (CSV)** in a panel's title saves its data, **PNG** its picture. Where files cannot be saved, they are copied to the clipboard instead.
- The panels **Transfer functions P(s), C(s)** and **Loop transfer functions** save the coefficients of the numerator and denominator (highest power of *s* first) with the dead time.
- The buttons **MATLAB** and **Python** copy the transfer functions as code to paste into MATLAB (Control System Toolbox, with the dead time) or Python (python-control, dead time by a Padé approximation), so a system studied in the simulator can go into a report or another tool.

## 7. Design aids

### 7.1 Design specifications

In **Analysis & design › Design specifications**, choose the specifications to use and their values (Appendix C). Each is judged ✓ or ✗. **Show the specifications on the plots** draws their lines on the plots, and on the pole-zero map the region where the poles should lie and the range of *k* on the root locus that keeps them there.

### 7.2 Auto-tuning rules

In **Analysis & design › Auto-tuning**, choose a rule and the controller type (P, PI, PID): the model found from the plant and the computed gains are shown. **Apply to the controller** puts them into the controller. When a rule cannot be used (an unstable plant, for instance), the reason is given.

The step-response, CHR and IMC rules use a first-order lag + dead time model $Ke^{-Ls}/(Ts+1)$ of the step response (*R* = *K*/*T* is the slope of the tangent); the ultimate-sensitivity rule uses the gain *K*<sub>u</sub> at which P control reaches the stability limit and the period *P*<sub>u</sub> of the oscillation. The PID gains are $K_I=K_P/T_i$ and $K_D=K_P T_d$ (Table 7.1).

| Rule | P: *K*<sub>P</sub> | PI: *K*<sub>P</sub>, *T*<sub>i</sub> | PID: *K*<sub>P</sub>, *T*<sub>i</sub>, *T*<sub>d</sub> |
|---|---|---|---|
| Ziegler–Nichols (step response) | 1/(*RL*) | 0.9/(*RL*), 3.33*L* | 1.2/(*RL*), 2*L*, 0.5*L* |
| Ziegler–Nichols (ultimate sensitivity) | 0.5*K*<sub>u</sub> | 0.45*K*<sub>u</sub>, *P*<sub>u</sub>/1.2 | 0.6*K*<sub>u</sub>, *P*<sub>u</sub>/2, *P*<sub>u</sub>/8 |
| CHR (set-point, 0% overshoot) | 0.3/(*RL*) | 0.35/(*RL*), 1.2*T* | 0.6/(*RL*), *T*, 0.5*L* |
| CHR (set-point, 20% overshoot) | 0.7/(*RL*) | 0.6/(*RL*), *T* | 0.95/(*RL*), 1.4*T*, 0.47*L* |
| CHR (disturbance, 0% overshoot) | 0.3/(*RL*) | 0.6/(*RL*), 4*L* | 0.95/(*RL*), 2.4*L*, 0.42*L* |
| CHR (disturbance, 20% overshoot) | 0.7/(*RL*) | 0.7/(*RL*), 2.3*L* | 1.2/(*RL*), 2*L*, 0.42*L* |
| IMC (first-order lag + dead time model) | — | (2*T*+*L*)/(2*K*λ), *T*+*L*/2 | (2*T*+*L*)/(*K*(2λ+*L*)), *T*+*L*/2, *TL*/(2*T*+*L*) |

**Table 7.1** Tuning rules (the IMC filter time constant λ, unless given, is max(1.7*L*, 0.25*T*) for PI and max(0.8*L*, 0.25*T*) for PID)

### 7.3 Lead and lag compensator design

In **Analysis & design › Lead and lag compensator design**, choose a lead or lag compensator and enter the target phase margin PM\*, the gain *K*<sub>c</sub> (set by the steady-state error) and an allowance θ. From the frequency response of *K*<sub>c</sub>*P*(*s*), the card shows each step of the classical procedure:

- **Lead**: the phase to add φ<sub>m</sub>, $\alpha=(1-\sin\varphi_m)/(1+\sin\varphi_m)$, the new crossover ω<sub>m</sub> where \|*K*<sub>c</sub>*P*\| = √α, and $T_1=1/(\omega_m\sqrt{\alpha})$.
- **Lag**: the new crossover ω where the phase is −180° + PM\* + θ, β from the gain there, and *T*<sub>2</sub> = 10/ω.
- **Lead-lag**: the new crossover ω<sub>c</sub> (the phase crossover of *K*<sub>c</sub>*P*, or a value entered), the phase φ<sub>m</sub> to add there, α, $T_1=1/(\omega_c\sqrt{\alpha})$, β = \|*K*<sub>c</sub>*P*(*j*ω<sub>c</sub>)\|/√α and *T*<sub>2</sub> = 10/ω<sub>c</sub>.

The resulting phase margin is shown at the end, and **Apply to the controller** sets the compensator. If the margin falls short of the target (for a lead compensator, when the crossover moves to where the phase falls quickly), increase θ.

**Lead compensator (root locus)** takes the damping ratio ζ and natural frequency ω<sub>n</sub> of the dominant poles $s_d=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$ to place. The card follows the root-locus method: the phase φ the compensator must add at *s*<sub>d</sub> from the angle condition, the zero and pole by the bisector method, and the gain from the magnitude condition. It then shows the compensated closed-loop poles and warns when *s*<sub>d</sub> is not dominant.

### 7.4 Feedforward and cascade control

In **Analysis & design › Feedforward and cascade control**, choose **Reference feedforward**, **Disturbance feedforward** or **Cascade control**. The card shows the structure as a block diagram and simulates it beside feedback alone with the current plant and controller: both outputs and control inputs, and a table (overshoot, settling time, rise time; or the largest deviation and recovery time for a step disturbance; IAE).

- An empty *K*<sub>ff</sub> means 1/*P*(0).
- Disturbance feedforward subtracts *K*<sub>d</sub>*d* measured through a time constant *T*<sub>m</sub>.
- Cascade control adds an actuator *K*<sub>1</sub>/(*T*<sub>1</sub>*s* + 1) and an inner loop *C*<sub>1</sub>(*s*) = *K*<sub>c</sub>(1 + 1/(*T*<sub>i</sub>*s*)).

The other plots keep the single loop.

### 7.5 Parameter sweep

In **Analysis & design › Parameter sweep**, choose one parameter of the plant or controller and enter up to 8 values separated by commas. The results for all values are overlaid in different colors on every plot, and a table gives the overshoot, settling time, stability margins, stability and the specification checks. Clicking a row uses that value. It shows the trend as a parameter changes at a glance (section 10.2).

### 7.6 Comparing responses

**File › Compare & reset › Hold current response** keeps the current response as a gray line (up to 4) to compare with the response after a change. **Clear held** removes them; **Reset to defaults** restores the first settings.

## 8. Exercises and design tasks

The menu **Exercises** opens three cards for students to work on their own. Each makes its problem from the **Exercise number** with a random generator, so the same number gives the same problem: a teacher can give everyone the same problem by its number, and save it in a scenario. **New exercise** picks a number at random.

### 8.1 Estimation exercise

- **Step response**: shows the unit step response of a hidden plant $P(s)=Ke^{-Ls}/(Ts+1)$; hovering reads *t* and *y*. Enter estimates of *K*, *T* and *L* and press **Check**: the response of the estimates is overlaid on the true one, and estimates within 10 % get ✓. **Show the answer** gives the true values, and **Use this plant** sets them as the plant.
- **Bode plot**: draws the gain and phase of a hidden plant; hovering reads ω, the gain and the phase. The exercise number picks one of three plants:
  - $K/((T_1s+1)(T_2s+1))$: *K*, *T*<sub>1</sub>, *T*<sub>2</sub> from the low-frequency gain and the break frequencies (*T*<sub>1</sub> and *T*<sub>2</sub> in either order)
  - $Ke^{-Ls}/(Ts+1)$: *L* from the extra phase lag ω*L*
  - $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$: ω<sub>n</sub> where the phase is −90°, ζ from the resonant peak

### 8.2 Self-check exercises

The card **Self-check exercises** gives problems that check your own answers. Table 8.1 lists the kinds.

| Kind | What you answer |
|---|---|
| Stability margins from the Bode plot | the gain and phase margins and their crossover frequencies, read from the Bode plot of a hidden loop (hover to read values) |
| Routh table | the first column of the Routh table for a given *K*, its sign changes, and the largest stable *K* |
| Construction rules of the root locus | the center and angles of the asymptotes, breakaway and break-in points, imaginary-axis crossings of a drawn locus |
| Steady-state error | the type of a given *L*(*s*) and the errors for a unit step, ramp and parabola (∞ for unbounded) |
| Transient response of a second-order system | ζ and ω<sub>n</sub> of a given closed loop, the overshoot, peak time and settling time 4/(ζω<sub>n</sub>) |
| Nyquist stability criterion | *P*, the clockwise encirclements *N* of −1 by a drawn Nyquist plot, and *Z* = *N* + *P* |
| Poles and step responses | which of four step responses goes with the drawn poles |
| Block diagram reduction | the numerator and denominator of *Y*(*s*)/*R*(*s*) of a block diagram |

**Table 8.1** The kinds of self-check exercise

- **Check** marks each answer ✓ or ✗; **Show the answer** gives all values.
- **Show the steps** shows the solution step by step with the numbers of the problem (the button becomes **Next step**).
- **Use this plant** makes the loop the plant, so the answer can be checked on the simulator's Bode plot, Routh table and pole-zero map.
- **Block diagram reduction** (Figure 8.1) shows a block diagram with series, parallel and feedback connections, minor loops and feedforward paths, and its blocks *G*<sub>1</sub>(*s*), *G*<sub>2</sub>(*s*), …. Enter the numerator and denominator as polynomials in *s* written as for a transfer function (e.g. `(s+1)(s+2)+3` or `[1 3 5]`). Any equivalent form is right; common factors and constants need not cancel. The steps reduce the diagram with the rules *G*<sub>1</sub>*G*<sub>2</sub>, *G*<sub>1</sub> + *G*<sub>2</sub>, *G*/(1 + *GH*) and by moving summing points.

![The block diagram reduction exercise](img/quiz-blocks.en.webp)

**Figure 8.1** The self-check exercise "Block diagram reduction" (exercise number 3).

### 8.3 Design tasks

The card **Design tasks** makes a plant and specifications from the **Exercise number**: **Specifications of the step response** (overshoot, settling time, steady-state error) or **Stability margins and settling time**.

1. **Set up the task** sets the plant, a unit step reference, the simulation time and the specifications (shown on the plots as with **Design specifications**).
2. Design with any kind of controller; the aids of chapter 7 (auto-tuning, compensator design, sweep) can be used.
3. **Grade** checks the closed loop against each specification.
4. Every task is made so that a reference design (a PID or PI controller by the IMC rule) meets it; **Show an example design** sets that controller.

## 9. Saving and sharing

### 9.1 Saving a scenario

The card **File › Save and load** saves all settings as a **scenario** with a name and a task or note (shown when it is loaded). The layout can be saved too, and you choose whether to apply it when loading. Table 9.1 lists the buttons.

| Button | What it does |
|---|---|
| Save in this browser | saves in this browser; load or delete from the list below |
| Save to a file / Load from a file | a .json file to keep or hand out (a file with several scenarios can be loaded too) |
| Copy as text / Load from text | text to paste into a message or document, and back |
| Copy link | a link that opens the page with the scenario (when the page is served directly) |

**Table 9.1** The buttons of saving and loading

The list **Examples** has scenarios for practice (chapter 10). Loading one shows its task above the plots.

### 9.2 Handing out in class

- **Link**: with the task set, press **Copy link** and share it through the learning management system or a message. Opening the link shows the same settings with the task and note. The settings are in the address after `#`, which is not sent to the server.
- **File**: save several scenarios in one .json file to hand out; students load it with **Load from a file**.
- **Text**: paste a short setting into a document with **Copy as text**; students use it with **Load from text**.
- **Exercise number**: exercises and design tasks are fixed by their number, so "Self-check exercises, Routh table, number 12" gives everyone the same problem.

## 10. Trying the exercises

The simulator comes with four practice scenarios. Press **Load** in the list **Examples** of **File › Save and load**; the task appears above the plots. The numbers below are what the simulator shows for the settings described (rounded). The scenario of section 10.5 is not in the list; enter its settings by hand.

Before starting, choose **Show the specifications on the plots** in **Analysis & design › Design specifications** and add the plots you need from **Plots to show**. To compare with the response before a change, press **File › Compare & reset › Hold current response** first.

### 10.1 Exercise 1: PID control of a third-order plant

Plant 1/(*s*+1)<sup>3</sup>, PID (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.3, *K*<sub>D</sub> = 0.5). Specifications: overshoot at most 12 %, settling time at most 10 s, phase margin at least 45° (and gain margin at least 6 dB).

1. Add the **Bode plot**. At first the overshoot is 0 % and the phase margin about 88°, but the settling time is about 15 s (✗): stable but slow.
2. Raise *K*<sub>I</sub> from 0.3 to 0.4. The settling time becomes about 8.4 s and every specification is ✓ (phase margin about 76°, Figure 10.1).

![Time response of exercise 1](../../src/help-img/ex1-time.en.webp)

**Figure 10.1** *K*<sub>I</sub> = 0.4 (blue) against the first setting *K*<sub>I</sub> = 0.3 (gray, held). The red dashed line is the overshoot limit, the green dotted lines the settling band. The metrics under the plot get ✓.

3. Compare with the tuning rules (**Analysis & design › Auto-tuning**, controller type PID, **Apply to the controller**). Table 10.1 gives the results.

| Rule | Overshoot | Settling time | Phase margin |
|---|---|---|---|
| Ziegler–Nichols (step response) | about 55 % | about 13 s | about 21° |
| CHR (set-point, 0% overshoot) | about 11 % | about 7.3 s | about 52° |
| IMC | about 15 % | about 11 s | about 48° |

**Table 10.1** Exercise 1: tuning rules for PID compared

Only CHR (set-point, 0% overshoot) meets every specification (its overshoot of about 11 % is within the 12 % limit). Ziegler–Nichols aims at a fast response with a quarter decay ratio, so its overshoot is large and its phase margin small.

### 10.2 Exercise 2: PI control of a plant with dead time

Plant *e*<sup>−*s*</sup>/(2*s*+1), PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2). Specifications: phase margin at least 60°, gain margin at least 6 dB, peak sensitivity Ms at most 1.6.

1. Add the **Bode plot** and the **Nyquist plot** (with the 1/Ms circle). The margins are large (phase margin about 83°, Ms about 1.22) but the response is slow (settling time about 19 s).
2. Set *K*<sub>P</sub> = 0.7, then check **Analysis & design › Parameter sweep**, choose *K*<sub>I</sub> and enter the values `0.2, 0.3, 0.4, 0.5, 0.6`. A line of its own color is overlaid for each value, and the sweep table compares them (Figure 10.2).

![The sweep table](../../src/help-img/ex2-table.en.webp)

**Figure 10.2** The sweep table (*K*<sub>P</sub> = 0.7). PM is the phase margin, GM the gain margin; the last column tells whether every specification is met.

With *K*<sub>I</sub> = 0.4 the settling time is about 8.8 s, the phase margin about 64° and Ms 1.41. From 0.5 the phase margin falls below 60° (about 55°), and at 0.6 Ms also exceeds 1.6 (1.70). 0.2 meets every specification but is slow (about 22 s). The larger *K*<sub>I</sub>, the closer the Nyquist curve comes to −1 (Figure 10.3). Click the row of 0.4 to use it: the fastest setting that meets every specification.

![The swept Nyquist plot](../../src/help-img/ex2-nyq.en.webp)

**Figure 10.3** The Nyquist plot near −1 (zoomed with the wheel). The purple circle has the radius 1/Ms of the current setting, the green dotted circle that of the specification Ms = 1.6.

3. For comparison, among the PI tuning rules Ziegler–Nichols (step response) gives Ms about 2.3 and a gain margin of about 5.7 dB (✗), CHR (set-point, 0% overshoot) meets everything but is slower (about 12 s), and IMC gives Ms about 2.0 (✗).

### 10.3 Exercise 3: set-point weighting (2-DOF PID)

Plant *e*<sup>−0.5*s*</sup>/(*s*+1), a 2-DOF PID tuned for disturbance rejection (*K*<sub>P</sub> = 1.9, *K*<sub>I</sub> = 1.583, *K*<sub>D</sub> = 0.399), weights *b* = *c* = 1, and a disturbance *d* = 0.5 from *t* = 15 s. Specification: overshoot at most 10 %.

1. The step response overshoots by about 19 % (✗, gray line in Figure 10.4). After *t* = 15 s, the disturbance causes a largest deviation of about 0.21 with a recovery time of about 3.2 s.
2. In **System setup › Controller C(s)**, set *b* = 0.7 and *c* = 0. The overshoot falls to about 0.3 % (✓, blue line in Figure 10.4). With *b* = 0.5 it is almost 0 %, but the response is slower (settling time about 2.4 s → about 3.6 s).
3. Look at the disturbance response after *t* = 15 s: the largest deviation, the recovery time and the stability margins do not change. The weights act only on the path from the reference (*C*<sub>r</sub>), not on the feedback. In the Bode plot too, *G*<sub>yr</sub> changes and *G*<sub>yd</sub> does not.

![Time response of exercise 3](../../src/help-img/ex3-time.en.webp)

**Figure 10.4** *b* = 0.7, *c* = 0 (blue) against *b* = *c* = 1 (gray, held). The overshoot to the reference is gone, and the two responses to the disturbance after *t* = 15 s coincide.

4. No choice of *b* and *c* brings the gain margin (about 4.9 dB) to 6 dB: it is set by the feedback gains.

### 10.4 Exercise 4: stabilizing an unstable plant

Plant 1/(*s*−1), P control (*K*<sub>P</sub> = 0.5). Specification: damping ratio ζ at least 0.5.

1. The output grows without bound: the closed loop is unstable. Add the **Pole-zero map**: the closed-loop pole is in the right half-plane (Figure 10.5), and the note gives the stable range of the gain factor, *k* > 2, that is *K*<sub>P</sub> > 1.

![Pole-zero map of exercise 4](../../src/help-img/ex4-pz.en.webp)

**Figure 10.5** P control (*K*<sub>P</sub> = 0.5): the closed-loop pole (●) at +0.5 lies in the right half-plane (shaded). The tab **Gain ranges** shows the stable range *k* > 2.

2. Click a point of the root locus left of the origin, or set *K*<sub>P</sub> = 2: the loop is stable, but the output settles at 2, not 1; with *K*<sub>P</sub> = 5 at 1.25. Under P control the final value is *K*<sub>P</sub>/(*K*<sub>P</sub> − 1), never 1.
3. Change the controller to **PI** with *K*<sub>P</sub> = 3 and *K*<sub>I</sub> = 2. The closed-loop poles are −1 ± *j* (ζ ≈ 0.71, ✓), the steady-state error is 0 and the settling time about 3.3 s (Figure 10.6).

![Time response of exercise 4 with PI control](../../src/help-img/ex4-time.en.webp)

**Figure 10.6** PI (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 2): the output settles at 1. The large overshoot comes from the zero of the controller (next step).

4. Try *K*<sub>I</sub> = 1 as well: the poles meet at −1 (ζ = 1), yet the overshoot stays at about 45 %. It comes not from the poles but from the controller zero −*K*<sub>I</sub>/*K*<sub>P</sub>.

### 10.5 Exercise 5: a non-minimum-phase plant and the limit of speed

Plant **Physical models › Non-minimum phase (inverse response)** $P(s)=K(1-\tau s)/((T_1s+1)(T_2s+1))$ (defaults *K* = 1, τ = 1 s, *T*<sub>1</sub> = 2 s, *T*<sub>2</sub> = 0.5 s), PI control. This shows how the right half-plane zero *s* = 1/τ limits how fast the loop can be made.

1. Choose the plant, then **PI control** with *K*<sub>P</sub> = 0.5 and *K*<sub>I</sub> = 0.3. The step response first moves the wrong way (down to about −0.13) before heading to 1. The phase margin is about 61° and the settling time about 11.7 s.
2. Add the **Bode plot** and choose **Open loop L(s)** in the tab **Gain and phase** under it. At the gain crossover ω<sub>gc</sub> ≈ 0.30 rad/s, the extra lag of the right half-plane zero is about 33° (2·arctan(0.30·τ) ≈ 33°).
3. To make the loop faster, raise the gains keeping the ratio *K*<sub>I</sub>/*K*<sub>P</sub> (Table 10.2). The higher ω<sub>gc</sub>, the larger the extra lag, and the phase margin drops quickly. With *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 the loop is at the stability limit (extra lag 109.5° at ω<sub>gc</sub> = 1.414 rad/s).

| *K*<sub>P</sub>, *K*<sub>I</sub> | ω<sub>gc</sub> [rad/s] | Extra lag | Phase margin | Overshoot | Lowest point of the inverse response |
|---|---|---|---|---|---|
| 0.5, 0.3 | 0.30 | about 33° | about 61° | about 3.6 % | about −0.13 |
| 1, 0.5 | 0.55 | about 58° | about 46° | about 21 % | about −0.28 |
| 1.5, 0.75 | 0.93 | about 86° | about 22° | about 77 % | about −0.48 |
| 2, 1 | 1.41 | about 110° | 0° | (sustained oscillation) | about −0.81 |

**Table 10.2** Exercise 5: extra lag and phase margin as the gains are raised (τ = 1 s)

4. For comparison, set τ to 0 (no right half-plane zero). With *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5 the phase margin is about 76°, and even with *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 it is about 66°, with a settling time down to about 4.2 s. The tab **Gain and phase** now says the loop is minimum-phase.
5. In short: with the same gain, a right half-plane zero only delays the phase. As a rule of thumb, ω<sub>gc</sub> must stay well below 1/τ (section 11.8).

## 11. Control engineering essentials and the simulator

This chapter sums up the classical control behind the plots and metrics of the simulator, and where each can be checked in it.

### 11.1 Transfer functions, poles and stability

The closed loop is stable when all roots of the characteristic equation $1+L(s)=0$ (the closed-loop poles) are in the left half-plane. A pole $p=\sigma+j\omega$ adds terms $e^{\sigma t}(\cos\omega t,\ \sin\omega t)$ to the response: the more negative σ, the faster it decays; the larger ω, the faster it oscillates.

- **In the simulator**: the pole-zero map (section 5.10), the table of poles and zeros (5.4), the tab **Modes** of the time response (a term for each pole), and the Routh–Hurwitz test (5.5).

### 11.2 Transient metrics and second-order systems

For the unit step response of the closed loop $G(s)=\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ with 0 < ζ < 1,

$$
M_p=100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}\ [\%],\qquad t_p=\frac{\pi}{\omega_n\sqrt{1-\zeta^2}},\qquad t_s\approx\frac{4}{\zeta\omega_n}\ (\pm2\,\%)
$$

(*M*<sub>p</sub>: overshoot, *t*<sub>p</sub>: peak time, *t*<sub>s</sub>: settling time). A higher-order system is approximated by these formulas when one complex pair nearest the imaginary axis (the dominant poles) dominates.

- **In the simulator**: the tab **Second-order approximation** of the time response (with whether the approximation holds), and the self-check exercise **Transient response of a second-order system**.

### 11.3 Steady-state error

When the open loop *L*(*s*) has *q* poles at the origin, the system is of type *q*. With the error constants

$$
K_p=\lim_{s\to0}L(s),\qquad K_v=\lim_{s\to0}sL(s),\qquad K_a=\lim_{s\to0}s^2L(s)
$$

the steady-state errors for unit inputs are those of Table 11.1 (when the closed loop is stable).

| Type | Step | Ramp | Parabola |
|---|---|---|---|
| 0 | 1/(1+*K*<sub>p</sub>) | ∞ | ∞ |
| 1 | 0 | 1/*K*<sub>v</sub> | ∞ |
| 2 | 0 | 0 | 1/*K*<sub>a</sub> |

**Table 11.1** System type and steady-state error

- **In the simulator**: the panel **Steady-state error** (section 5.6) and the self-check exercise **Steady-state error**. Setting *K*<sub>I</sub> to 0 shows how the integrator of PI control raises the type by one.

### 11.4 Frequency response and the Bode plot

A sine $\sin\omega t$ into a stable system gives the steady-state output $\lvert G(j\omega)\rvert\sin(\omega t+\angle G(j\omega))$. The Bode plot draws the gain $20\log_{10}\lvert G(j\omega)\rvert$ [dB] and the phase ∠*G*(*j*ω) against a logarithmic frequency. A first-order pole changes the slope of the gain by −20 dB/dec beyond its break frequency and the phase by −90°; a first-order zero does the opposite.

- **In the simulator**: **L asymptotes**, **Factors of the asymptotes** and the tab **Break frequencies** of the Bode plot (section 5.7). The tab **Sine input** shows that the amplitude ratio and phase shift of the steady state equal *G*(*j*ω).

### 11.5 Stability margins and sensitivity

At the phase crossover ω<sub>pc</sub> (∠*L* = −180°) and the gain crossover ω<sub>gc</sub> (\|*L*\| = 1),

$$
\mathrm{GM}=-20\log_{10}\lvert L(j\omega_{pc})\rvert\ [\mathrm{dB}],\qquad \mathrm{PM}=180^\circ+\angle L(j\omega_{gc})
$$

The peak sensitivity $M_s=\max_\omega\lvert S(j\omega)\rvert$ is the inverse of the shortest distance 1/*M*<sub>s</sub> from the Nyquist plot to −1, and $\mathrm{GM}\ge M_s/(M_s-1)$, $\mathrm{PM}\ge2\arcsin(1/(2M_s))$. *M*<sub>s</sub> = 2 gives GM ≥ 6 dB and PM ≥ 29°.

- **In the simulator**: the tab **Stability margins** of the Bode plot, the 1/Ms circle of the Nyquist plot, and the design specifications (section 7.1). The tab **Frequency and time response** shows how the phase margin relates to the overshoot.

### 11.6 The Nyquist stability criterion

With *P* the number of right half-plane poles of *L*(*s*) and *N* the number of clockwise encirclements of −1 by *L*(*j*ω) as ω goes from −∞ to ∞, the number of closed-loop poles in the right half-plane is

$$
Z=N+P
$$

The closed loop is stable when *Z* = 0, that is, when *L*(*j*ω) encircles −1 counterclockwise as many times as there are unstable open-loop poles.

- **In the simulator**: the tabs **Nyquist stability criterion** and **Contour mapping** of the Nyquist plot (section 5.8), and the self-check exercise **Nyquist stability criterion**.

### 11.7 The root locus

The path of the roots of $1+kL(s)=0$ as *k* goes from 0 to ∞ has these properties:

- the angle condition $\angle L(s)=(2q+1)\cdot180^\circ$ and the magnitude condition $k=1/\lvert L(s)\rvert$;
- *n* branches start at the open-loop poles, *m* end at the zeros, and *n* − *m* go to infinity along asymptotes at the angles $(2q+1)\cdot180^\circ/(n-m)$ from the center $(\sum p_i-\sum z_i)/(n-m)$;
- on the real axis, the locus is where the number of real poles and zeros to the right is odd; breakaway and break-in points are the roots of $dk/ds=0$ that lie on the locus.

- **In the simulator**: **Construction rules of the root locus** and the tab **Locus rules** of the pole-zero map (section 5.10), the self-check exercise **Construction rules of the root locus**, and **Lead compensator (root locus)** (section 7.3).

### 11.8 Minimum-phase systems and Bode's gain-phase relation

A system whose zeros and poles all lie in the closed left half-plane, without dead time and with a positive static gain, is **minimum-phase**. Among systems with the same gain it has the least phase lag, and its phase is fixed by its gain (Bode's gain-phase relation):

$$
\angle G(j\omega_0)=\frac{1}{\pi}\int_{-\infty}^{\infty}\frac{d\ln\lvert G\rvert}{du}\,\ln\coth\frac{\lvert u\rvert}{2}\,du,\qquad u=\ln\frac{\omega}{\omega_0}
$$

Where the gain falls with a slope of *n*·20 dB/dec over a wide band, the phase is about *n*·90°. So a loop whose gain falls at −20 dB/dec near ω<sub>gc</sub> has a large phase margin, and one falling at −40 dB/dec has little.

A right half-plane zero at *s* = *a* adds a lag of 2·arctan(ω/*a*) (up to 180°) without changing the gain, and a dead time *L* a lag of ω*L*. Both reduce the phase margin the faster the loop is made (the higher ω<sub>gc</sub>), which limits the speed that can be reached (section 10.5).

- **In the simulator**: the tab **Gain and phase** of the Bode plot (section 5.7) and the physical model **Non-minimum phase (inverse response)**.

## 12. Using the simulator in class

### 12.1 In lectures

- The plots change as a slider moves, so the relation between a parameter and the response can be shown in front of students. On a projector, show only the plots needed, large, with **View settings › Plot arrangement**.
- **Hold current response** keeps the earlier response, to explain the effect of a change.
- The simulator shows the same quantities as the theory (chapter 11) — phase margin, error constants, Routh table, *Z* = *N* + *P* — so calculations on the board can be checked on the spot.

### 12.2 Giving exercises and tasks

- Save the settings with a task and note as a **scenario** and hand it out as a link or file (section 9.2).
- **Self-check exercises** and **Estimation exercise** give everyone the same problem by kind and number; students study with **Check** and **Show the steps**.
- **Design tasks** differ by number in plant and specifications, so assigning each student a number gives each a task of their own. The simulator grades it, and students can save their result as a scenario to hand in.

### 12.3 A course plan

Table 12.1 suggests features for each week of a classical control course.

| Week | Topic | Features |
|---|---|---|
| 1 | The idea of feedback | Block diagram, time response, comparison with the plant alone |
| 2 | Transfer functions and block diagrams | Entering transfer functions, loop transfer functions, block diagram reduction exercise |
| 3 | First- and second-order responses | First- and second-order lags, second-order approximation, physical models, estimation exercise (step response) |
| 4 | Poles and response | Pole-zero map, modes, dragging poles, poles and step responses exercise |
| 5 | Stability tests | Routh–Hurwitz, Routh table exercise, unstable plant (exercise 4) |
| 6 | Steady-state error | Steady-state error panel, kinds of reference, steady-state error exercise |
| 7 | Frequency response | Bode plot, sine input, asymptotes, estimation exercise (Bode plot) |
| 8 | Nyquist criterion | Nyquist plot, contour mapping, Nyquist exercise |
| 9 | Stability margins | Stability margins, Nichols chart, frequency and time response, margins exercise |
| 10 | Root locus | Root locus, construction rules, parameter root locus, root locus exercise |
| 11 | PID control | PID, auto-tuning, sweep (exercises 1 and 2) |
| 12 | Compensator design | Lead and lag compensator design (frequency response and root locus) |
| 13 | 2-DOF control and feedforward | 2-DOF PID (exercise 3), feedforward and cascade |
| 14 | Limits of control | Dead time, non-minimum phase, gain and phase (exercise 5), saturation and anti-windup |
| 15 | Final design exercise | Design tasks, design specifications |

**Table 12.1** A course plan

## 13. Language, phones, keyboard and data

- **Language**: choose Japanese, English, Chinese, Korean, Thai, French, German, Spanish, Portuguese or Russian at the top right; the choice is remembered.
- **Narrow screens**: the panels go in one column and the menus drop their icons. On phones, the bar at the bottom switches between **Settings** and **Plots**.
- **Keyboard**: every menu, handle and button works from the keyboard. In a menu, <span class="kbd">↑</span> <span class="kbd">↓</span> move and <span class="kbd">Enter</span> chooses; <span class="kbd">Esc</span> closes a menu or the manual.
- **Data**: the computation runs in the browser, and the simulator sends no settings or results anywhere. Saved scenarios, the layout and the language are kept only in this browser. When the page opens, the browser loads fonts from Google Fonts and MathJax (for the formulas) from jsDelivr; as for any web page, those services and the server of the page see the IP address and the kind of browser, but not the settings. A link made with **Copy link** puts the settings after `#` in the address, a part the browser does not send to the server.

## 14. Numerical accuracy

The results come from numerical computation and carry small errors. Compared with exact solutions or values computed far more accurately by other means, the errors stay within these bounds.

- **Time response**: about 0.3 % of the size of the response; overshoot within 0.1 percentage point, rise and settling times within 0.5 %. Lightly damped loops are computed with a time step smaller in proportion to ζ (of the dominant poles), so they get the same accuracy; but for ζ ≤ 0.35 a large overshoot may come out about 0.3 point too high, and the settling time of very lightly damped loops (ζ < 0.1) may be late by a fraction of a period.
- **Bode and Nyquist plots**: computed directly from the transfer function (dead time exact). Phase margin within 0.02°, gain margin within 0.001 dB, Ms within a relative error of 10<sup>−6</sup>.
- **Poles and zeros**: within 10<sup>−9</sup> when distinct. A pole of multiplicity *k* can only be found to a few times 10<sup>−16/*k*</sup> (2×10<sup>−5</sup> for a triple pole), a limit of the problem itself, not of the method.
- **Dead time**: the time and frequency responses use the exact delay. Poles and the root locus use the third-order Padé approximation; for *L*/*T* ≤ 3 the main poles are within about 10<sup>−3</sup>.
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
They use the third-order Padé approximation of the dead time; the time and frequency responses are exact (chapter 14).

**Formulas are not shown**  
MathJax, which shows the formulas, could not be loaded from the internet. Check the connection and open the page again; the computation and plots work without it.

**Files or pictures are not saved**  
Some environments cannot download. The simulator then copies to the clipboard (or, failing that, shows the text selected for copying by hand).

**The layout is broken**  
Use **File › Compare & reset › Reset the layout**; the settings stay.

**Going back to the first settings**  
Use **File › Compare & reset › Reset to defaults**; saved scenarios are kept.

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
