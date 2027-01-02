# SigmaOmega — Classical Control Simulator: Specification

English | [日本語](SPEC.ja.md)

SigmaOmega (Classical Control Simulator) is teaching software for control engineering that runs entirely in the browser. When you choose a plant and a controller and change their values, the time response, frequency response and pole-zero map are redrawn at once. This document describes version 1.61.4 (24 November 2026).

## 1. Overview

| Item | Description |
| --- | --- |
| Name | SigmaOmega, with the subtitle Classical Control Simulator (translated with the page; the name is not; it was Feedback Control Simulator until 1.147.1). From *s* = σ + *j*ω. The keys of the browser storage and of saved files keep the earlier short name `ctrlsim` |
| Author | Masanobu Koga, Kyushu Institute of Technology |
| License | Apache License 2.0 (`LICENSE`, `NOTICE`; shown with the copyright notice; every source file starts with `SPDX-License-Identifier: Apache-2.0` and the copyright line) |
| Copyright | Copyright © 2026 Masanobu Koga (at the top of the page source and at the bottom of the change log and the user manual; the years run from the first to the last entry of the change log) |
| Purpose | Let students try the analysis and design of feedback control systems, based on block diagrams, in lectures and exercises |
| Main users | Students of control engineering; teachers showing examples in lectures |
| How it is used | Open one HTML file (`index.html`) in a browser. No server-side computation or sign-in |
| Publication | A claude.ai artifact (shared within the organization); source on GitHub (`m-koga/sigmaomega`). A version tag pushed by the maintainer makes a GitHub release with `index.html` and the site as a zip file, and deploys the site to GitHub Pages when Pages is set to GitHub Actions (`.github/workflows/release.yml`); `CITATION.cff` gives the reference. For the GitHub Pages site, `npm run pages` writes the page with a web app manifest and its icons (192×192, 512×512 and a maskable 512×512), so that the site can be installed as an app |
| Systems covered | Single-input single-output linear time-invariant systems (dead time included) in a single feedback loop |

Terms: P(s) is the plant, C(s) the controller, L(s) = C(s)P(s) the open-loop transfer function, S = 1/(1+L) the sensitivity function and T = L/(1+L) the complementary sensitivity function. A "panel" is a frame that shows one plot, a "card" is a group of inputs in the settings panel, and a "scenario" is a named copy of all the settings.

## 2. Screen layout

From top to bottom the screen has three bands: the header, the menu bar, and the settings panel (left) beside the plot panels (right). The header holds the icon (σ and ω on the axes of the s-plane, also the icon of the browser tab, and as a 180×180 PNG the icon added to the home screen of a phone), the name SigmaOmega with the subtitle Classical Control Simulator, also the title of the browser tab (the subtitle is left out on screens 480 px wide or less), the version number (which opens the change log) and the language selector.

### 2.1 Menu bar

All menus sit in the menu bar in the order below. The menu bar is a dark band; each menu shows a line icon before its name (left out below about 960 px wide, so that the menus stay on one line). Each is a drop-down: when closed it shows only its name; when open, the selected items carry a ✓. The open menu, and the menu whose card is in the settings panel, are underlined in red; the lists fade in under the bar and are moved left when they would run past the right edge.

| Menu | Items | Choosing an item |
| --- | --- | --- |
| File | Save and load, Compare & reset | Shows that one card in the settings panel |
| Plots to show | Block diagram, Time response, Transfer functions, Loop transfer functions, Poles and zeros, Bode plot, Nyquist plot, Nichols chart, Pole-zero map, All | Shows or hides plot panels (several at once; the list stays open; the last panel cannot be hidden); All shows these nine |
| System setup | Plant P(s), Controller C(s), Reference r(t), Disturbance d, Measurement noise n, Actuator saturation | Shows that card in the settings panel |
| Analysis & design | Design specifications, Auto-tuning (tuning rules), Lead and lag compensator design, Parameter sweep; below a separator, Routh–Hurwitz test, Steady-state error | A card: shows it in the settings panel. The last two show or hide their panels like the items of Plots to show (checked when shown; the list stays open) |
| Exercises | The kinds of the three exercise cards (Estimation exercise, Self-check exercises, Design tasks), grouped by topic in the order of learning, the topics numbered: 1. Transfer functions and block diagrams: Transfer function of a physical model, Block diagram reduction; 2. Transient response: Estimating the plant from its step response, Transient response of a second-order system, Poles and step responses, Partial fractions and the step response; 3. Stability and steady-state error: Routh table, Steady-state error; 4. Frequency response: Steady-state response to a sine input, Asymptotes of the Bode plot, Estimating the plant from its Bode plot, Nyquist stability criterion, Stability margins from the Bode plot; 5. Root locus: Construction rules of the root locus, Gain on the root locus; 6. Controller design: Design task: specifications of the step response, Design task: stability margins and settling time, Design task: lead and lag compensator, Design task: disturbance rejection, Design task: two-degree-of-freedom control, Design task: stabilizing an unstable plant, Design task: saturation and anti-windup | Shows the card of that kind of exercise with that kind (the kind is named after the card's heading; the chosen kind is checked). Every kind is listed once (EXER_TOPICS in 820-menubar.ts). The topics stand side by side in as many columns of at least 270 px as fit (each topic whole; one column on a phone), and the list ends above the bottom of the window and scrolls |
| View settings | Under "Plot arrangement": 1 column, 2 columns, 1 row, Free (drag ⠿), Rows (drag ⠿); under "Metrics display": Cards, Table; under a line, the actions Reset the layout (6.3) and Reopen the separate windows | Changes how the plot panels are arranged, or how the response metrics are shown (the chosen item of each is checked) |
| Help (button at the right end) | — | Opens the user manual in a dialog: a list of its thirteen sections (the second, Quick start, takes a first look in ten steps; another walks through the four exercises step by step, with screenshots of the plots and tables it describes, of the screen in the language of the page); figures and tables are numbered by section (Fig. 9.1, Table 3.1) with captions, and a reference in the text scrolls to its figure or table beside the text (above it on phones), written in every language of the page (src/help/<lang>.html); a search field above the list of sections marks every place of the words typed (case and full-width letters ignored), lists them with their section and the words around them in place of the list of sections, and Enter / Shift+Enter or a click goes to the next / earlier / chosen one (Esc clears the field first); × , Esc or a click beside it closes it. On phones the button shows only its icon |

A drop-down opens and closes with its button, and closes on a click outside the list or on Esc. While it is open, ↑ and ↓ move between items and Enter chooses one. Only one drop-down is open at a time.

### 2.2 Settings panel

- The panel shows only the one card chosen from a menu (at first, Plant P(s)). The menu that holds the shown card is marked on its button.
- Its width is 330 px (at most 40 % of the window) by default. Dragging its right edge sets the width, up to the window width less 420 px for the plots; ⇔ widens it to half the window (at least 480 px, within the same limit) and, pressed again, returns to the default width (double-clicking the edge too). The width is kept with the layout, and the plots of the card shown are drawn again at the new width. ≪ folds it into a narrow strip. Choosing a card while it is folded opens it again.

### 2.3 Plot panels

There are eleven panels: block diagram, time response, transfer functions, loop transfer functions, poles and zeros, Routh–Hurwitz test, steady-state error, Bode plot, Nyquist plot, Nichols chart and pole-zero map. At first the block diagram (full width at the top) and the time response and transfer functions (side by side below it) are shown. The ⠿ handle in each panel's title moves the panel, and its bottom edge changes its height (section 7). The plot buttons (+, −, Fit, PNG) appear only while the mouse is over the plot, while it has keyboard focus, or while it is zoomed. The × at the right end of each panel's title hides the panel, like its item in "Plots to show" (which shows it again); it is not available for the last panel shown.

### 2.4 Narrow screens and smartphones

| Screen width | Display |
| --- | --- |
| About 770 px or more | Menu bar on one line; settings panel and plots side by side |
| 920 px or less | Plot panels in one column (the ⠿ handles are hidden) |
| Under about 770 px | Menu bar wraps onto two lines |
| 640 px or less | The menus show short names (File, Plots, System, Design, Practice, View) and Help only its icon, so that the menu bar takes at most two lines in every language |
| Smartphone | A bar at the bottom switches between "Settings" and "Plots". The menu bar stays at the top and lists open across the full screen width. Choosing a card switches to "Settings"; choosing plots, an arrangement or a metrics display switches to "Plots" |

## 3. System settings

The system is a single loop: reference r → controller C(s) → control input u → plant P(s) → output y. The disturbance d is added at the plant input and the measurement noise n at the measured output. Values are entered with sliders or number fields; a number field also accepts, on Enter, values outside the slider's range.

### 3.1 Plant P(s)

| Kind | Transfer function | Parameters |
| --- | --- | --- |
| First-order lag | K/(Ts+1) | K, T |
| Second-order system | Kωn²/(s²+2ζωn s+ωn²) | K, ζ, ωn |
| Third-order lag (equal time constants) | K/(Ts+1)³ | K, T |
| First-order lag + dead time | K e^(−Ls)/(Ts+1) | K, T, L |
| Integrator + first-order lag | K/(s(Ts+1)) | K, T |
| Unstable first-order | K/(Ts−1) | K, T |
| Enter transfer function | N(s)/D(s)·e^(−Ls) | Numerator and denominator polynomials, dead time L |
| Mass–spring–damper (input force u [N], output position [m]: m ÿ + c ẏ + k y = u) | 1/(ms²+cs+k) | m [kg], c [N·s/m], k [N/m] |
| RLC circuit (input voltage [V], output voltage of the capacitor [V]: LC ÿ + RC ẏ + y = u) | 1/(LCs²+RCs+1) | R [Ω], L [H], C [F] |
| DC motor (speed) (input armature voltage [V], output speed ω [rad/s]: L_a i̇ + R_a i = u − K_m ω, J ω̇ + b ω = K_m i) | K_m/((Js+b)(L_a s+R_a)+K_m²) | J [kg·m²], b [N·m·s/rad], K_m [N·m/A], R_a [Ω], L_a [H] |
| DC motor (angle) (the same, output angle θ [rad], θ̇ = ω) | K_m/(s((Js+b)(L_a s+R_a)+K_m²)) | the same |
| Two water tanks in series (input inflow [m³/s], output level of tank 2 [m]: A_1 ḣ_1 = u − h_1/R_1, A_2 ḣ_2 = h_1/R_1 − h_2/R_2) | R_2/((A_1R_1s+1)(A_2R_2s+1)) | A_1, A_2 [m²], R_1, R_2 [s/m²] |
| Inverted pendulum on a cart (angle) (input force on the cart [N], output angle from upright [rad], positive against u: (M+m)ẍ + m l θ̈ = u, ẍ + l θ̈ = g θ, θ = −y; unstable) | 1/(M l s² − (M+m) g) | M, m [kg], l [m] |
| Magnetic levitation (ball height) (input change of the current [A], output height of the ball above the operating point [m]: m z̈ = m g − k i²/z², linearized at the gap y_0 and the current i_0; unstable) | (2g/i_0)/(s² − 2g/y_0) | y_0 [m], i_0 [A] |
| Non-minimum phase (inverse response) (a fast effect of the input in the opposite direction and a slower, larger one, as the drum level of a boiler; zero 1/τ in the right half-plane) | K(1−τs)/((T_1s+1)(T_2s+1)) | K, τ, T_1, T_2 [s] |

The menu lists the presets and "Enter transfer function" first, then the physical models in the group "Physical models" at the end (an option group of the menu).

The card of a physical model shows what it is with its equations and a figure (SVG: the input u in the colour of u(t), the output y in that of y(t), labelled with the symbols of the parameters), and the transfer function derived from the equations by the Laplace transform with zero initial values, in the physical parameters (the second-order standard form with K, ωn and ζ for the mass–spring–damper and the RLC circuit, the expanded denominator and the DC gain for the DC motor, the DC gain and the time constants for the tanks), above its parameters. The transfer functions panel shows P(s) of a physical model in the parameters and then with their values.

An entered transfer function is written as an expression in s, such as `2*s + 1` or `(s+1)^2(0.5s+1)`, or as a coefficient vector in descending powers, such as `[1 3 2]`. The denominator may be up to degree 10, and the numerator degree must be less than the denominator degree (strictly proper). The poles, zeros, DC gain and stability are shown as it is typed, and errors are explained.

### 3.2 Controller C(s)

| Kind | Parameters | Notes |
| --- | --- | --- |
| P / PI / PD / PID | K_P, K_I, K_D, derivative filter coefficient N | The derivative is filtered: K_D s·N/(s+N) |
| PI-D | Same | The derivative acts on the output y only |
| Two-degree-of-freedom PID | Same, plus set-point weights b and c | u = C_r(s) r − C(s) y; the block diagram changes to this form |
| Lead, lag and lead-lag compensators | K_c, T_1, α (0<α<1), T_2, β (β>1) | |
| Enter transfer function | Numerator N_c(s), denominator D_c(s) | Must be proper. Can be converted from P/PI/PD/PID settings |

Anti-windup (conditional integration) and PI-D are available only for P/PI/PD/PID.

### 3.3 Reference, disturbance and noise

Each is set in its own card of System setup: Reference r(t), Disturbance d and Measurement noise n (one card until 1.130). The disturbance and the noise are each turned on with a check box in their card (their inputs are dimmed while off); the noise is added only when it is on and its standard deviation σ_n is above 0 (by default 0.02). A scenario saved before the noise had its check box (1.132.0) turns it on when its σ_n is above 0.

- Reference r(t): step, ramp (constant velocity), parabola (constant acceleration), trapezoid, pulse (single), square wave, sine wave, impulse A δ(t − t_0). The start time t_0 is set, together with the size, slope, period T_p and so on for each kind. The impulse is applied in the simulation as a pulse of area A over the substep that contains t_0; the recorded r and u leave it out (a vertical line marks t_0).
- Disturbance: a step added at the plant input, with its size d and the time it is applied.
- Measurement noise: normally distributed with standard deviation σ_n. The random seed is fixed, so the same settings always give the same waveform.

### 3.4 Actuator saturation

A saturation \|u\| ≤ u_max can be added. With PID-type controllers, anti-windup can stop the integration while the input is saturated. Saturation, disturbance and noise appear in the block diagram only when they are used.

## 4. Analysis

Every change of a setting recomputes all shown plots and metrics. In every plot the wheel zooms, dragging pans and a double-click resets the view.

| Plot | Shows | Main metrics |
| --- | --- | --- |
| Block diagram | The current structure (one or two degrees of freedom; saturation, disturbance and noise only when used), or the plant alone u → P(s) → y; radio buttons in its header choose "Feedback system" or "Plant alone", and the time response simulates the system chosen | — |
| Transfer functions | P(s) and C(s) (and C_r(s) with two degrees of freedom) in one column, aligned at "=" | — |
| Loop transfer functions | The ones chosen with the buttons of the panel among L(s), S(s), T(s), G_yr(s) and G_yd(s) (at first L(s) and G_yr(s)), each as "name = definition = rational function with the numbers", aligned at the first "="; the dead time is kept as e^(−Ls), the denominator made monic, common factors kept. When the numerator and the denominator (with dead time: the numerator and both parts of the denominator) have common factors, a second line under the first "=" gives the reduced form (roots matched within a relative tolerance of 10⁻⁵, coefficients to 10 significant digits) | — |
| Poles and zeros | A table of the poles and zeros of the transfer functions chosen with the buttons of the panel among P(s), C(s), L(s), S(s), T(s), G_yr(s) and G_yd(s) (at first P(s), C(s) and T(s)), as written in the loop transfer functions panel (common factors not cancelled; the dead time has no zeros): a conjugate pair as one entry, sorted from the right, the poles and the zeros side by side; poles with Re > 0 in red. With a dead time the closed-loop poles come from the third-order Padé approximation (noted under the table) | — |
| Routh–Hurwitz test | The characteristic equation 1 + L(s) = 0 (numerator plus denominator of L, as written in the loop transfer functions panel) and its Routh table for the current setting: the first column in bold, negative entries in red, the number of sign changes (= closed-loop poles with Re > 0) and the verdict. A zero first entry is replaced by ε → +0; a row of zeros (marked *) by the derivative of the auxiliary polynomial (poles on the imaginary axis: marginally stable). Below: with the controller multiplied by a gain factor k, the first column as a0, Δ1, Δ2/Δ1, …, Δn/Δn−1 (Hurwitz determinants, polynomials in k), the range of k > 0 where each is positive, the range where all are positive (with P control also as K_P), and the range from the root locus for comparison. With a dead time, the third-order Padé approximation is used (noted) | — |
| Steady-state error | The system type of L(s) (poles at the origin, from N(s)/D(s) without the dead time, since e^(−Ls) → 1) with L(s) ≃ K/s^type, and the error constants K_p = lim L, K_v = lim sL, K_a = lim s²L (∞ above the type, 0 below; all 0 when L(s) has a zero at the origin). The steady-state errors of e = r − y to a step, ramp and parabola of the reference, from the Taylor series of E(s)/R(s) = 1 − G_yr(s) at s = 0 (per unit input; for the current reference — step or trapezoid, ramp, parabola — also with its amplitude, the row highlighted, beside the simulated error at the end of the window before the disturbance). Without set-point weights these equal r0/(1+K_p), v/K_v, a/K_a; with them the formula values are shown in small type. The error to a step disturbance at the plant input, −d·G_yd(0), beside its simulated change. A warning when the closed loop is unstable or has a pole at the origin; notes on dead time, saturation and noise | — |
| Time response | r, y, u and the held responses for comparison (gray, up to 4); optionally (tab “Display”, off at first) the response of the plant alone to r(t) — P(s) with its dead time driven by r itself (an impulse as in the closed loop), without the controller, the feedback, the saturation, the disturbance and the noise, on the same time points; a diverging response stops and leaves the plot. “Plant alone”, chosen in the block diagram panel (radio buttons “Feedback system”, the default, and “Plant alone”; saved with the layout of a scenario as view.diagPlant, and view.timePlantOnly of older scenarios still read), shows the plant by itself instead: the titles change, the upper plot has only the plant's output and the lower one its input (the signal set as the reference; an impulse marked by a line), the metrics are the plant's own — for a step or trapezoid the final value, rise time, overshoot and settling time relative to the final value and the steady-state gain y/u, for an impulse its peak, time and area, otherwise y at the end and the largest |y| — and a diverging plant gets its own banner; the block diagram shows the plant alone, u → P(s) → y (with the dead-time note). Tab “Second-order approximation”: the dominant closed-loop poles (the stable poles nearest the imaginary axis, leaving out those within 2 % of a zero of G_yr, which nearly cancels them) with ζ, ωn and ωd (or τ for a real pole), how many times farther the next pole is (good from 5), the zeros of G_yr within 5 times the dominant real part or in the right half-plane; a table of the overshoot 100e^(−πζ/√(1−ζ²)) %, peak time π/ωd, settling time 4/(ζωn) and rise time (1 + 1.039ζ − 0.417ζ² + 1.76ζ³)/ωn (real pole: 0 %, —, 4τ, 2.2τ) beside the simulated values, all relative to the final value R·G_yr(0) (step reference only); option (off at first): the step response of the approximation, dashed. Tab “Modes”: for a step, ramp, parabola, impulse or sine reference, y(t) as the sum of the terms of the poles of Y(s) = G_yr(s)R(s) from its partial fractions (repeated poles with powers of t; a complex pair as 2|c|e^(σt)cos(ωt + ∠c); with a dead time from its Padé approximation; the disturbance, the noise and the saturation left out), as a formula and as a table (pole, term, time constant, forced response or transient), with the largest difference from the simulation; option (off at first): each term as a thin curve (at most 8; the forced response dashed). These two tabs make the area taller only while shown | Rise time (10% → 90%), overshoot, settling time (±2%), steady-state error, peak deviation and recovery time after a disturbance; for a sine reference, amplitude ratio and phase difference; for an impulse, the peak of y and its time, the area ∫y dt beside its theory A·T(0) (A·Gyr(0) with set-point weights), y at the end and the largest |u| without the impulse |
| Bode plot | L, P, C, S, T, G_yd = P/(1+L) and G_yr = C_r P/(1+L), switched with buttons; the legend is shown even for one curve; the frequency range can be set by hand (section 9); the button “L asymptotes” (off at first) adds the straight-line approximation of the gain of L — K/ω^q at low frequencies, a change of slope of ±20 dB/dec per real pole or zero and ±40 per complex pair at |s|, the dead time left out — and of its phase — −90°·q at low frequencies, a change of ∓90° per real pole or zero along a straight line from ω_b/10 to 10ω_b and ∓180° per complex pair from ω_n·10^(−ζ) to ω_n·10^ζ (opposite signs in the right half-plane), plus the exact −ωL of the dead time, shifted by a multiple of 360° onto the plotted phase — with the break frequencies (○); the button “Factors of the asymptotes” (off at first) draws the gain and phase lines of each factor — K/s^q (carrying the 360° shift), each distinct pole and zero (a complex pair as one, with its multiplicity), the dead time — in its own color, named in the legend; their sum is the asymptote. With a sine reference r = A sin ω(t − t0), a vertical line marks ω, a circle G_yr(jω) and a cross the steady state of the simulation (phases shifted by whole turns onto the curve of G_yr) | Gain margin, phase margin, peak sensitivity Ms, Mt, closed-loop bandwidth, peak disturbance gain; break frequencies (tab: the low-frequency line, each break frequency with its poles and zeros, the change of slope, the slope after, the true gain minus the asymptote there, and the change of phase with the frequencies over which it is made; this tab makes the area taller only while shown); note (the frequency range of the margins, and the method of the straight-line approximation for the gain, the phase and the dead time; this tab also makes the area taller only while shown); sine input of the system chosen in the block diagram panel (an angular frequency ω, chosen within the frequency range of the Bode plot with a slider on a logarithmic scale (two significant digits while dragging) or typed in, the buttons − and + and the arrow keys stepping on 1, 2, …, 9 of each decade — by 0.1 between 0.1 and 1, by 0.01 between 0.01 and 0.1, by 1 between 1 and 10 — and the button "Input a sine at this ω": the reference becomes A sin ω t with t0 = 0, A = 1 if it was 0, the simulation time long enough for 5/σ of the slowest pole (of the plant, plus its dead time, for the plant alone; of the closed loop for the feedback system) and three periods (rounded up to 1, 2, 5 × 10^k s, at most 200 periods so that a period has 20 points or more), and the curve that the points lie on shown on the Bode plot (P for the plant alone, G_yr for the feedback system); the system chosen in the block diagram panel is not changed; a new ω applies at once while the reference is a sine, and choosing the other system shows its comparison at once. The table gives the input (u = r for the plant alone, r for the feedback system), the amplitude ratio |y|/A, the time delay of y behind the input (−phase/360° × the period, brought within one period: 0 ≤ delay < period) and the phase shift (continuous with the curve, so it can pass −360°) of the sine fitted by least squares (sin, cos and a constant) to the last whole period of the output, and |P(jω)| and ∠P(jω) with the dead time or |G_yr(jω)| and ∠G_yr(jω); notes say whether the plant or the closed loop is unstable, the plant has a pole on the imaginary axis, fewer than two periods are simulated, the response has not settled (the amplitude and mean level of the last period differ from those of the period before by more than 1 % of the amplitude, or its phase by more than 1°), or it has settled and agrees, whether the disturbance, noise or saturation also acts (feedback system), and ask for the curve when it is off); frequency and time response (taller only while shown: the overshoot against the phase margin of the standard loop ωn²/(s(s + 2ζωn)) for ζ = 0.01 … 1, PM = atan(2ζ/√(√(1 + 4ζ⁴) − 2ζ²)), overshoot 100 e^(−πζ/√(1−ζ²)) %, with this loop at its PM (o: predicted, ×: simulated); a table of ζ from the PM (bisection), the overshoot, the settling time 4/(ζωn) with ωn = ωgc/√(√(1 + 4ζ⁴) − 2ζ²), the 10–90 % rise time from ωBW (ωBW/ωn = √(1 − 2ζ² + √(4ζ⁴ − 4ζ² + 2)), the rise time of the second-order step response), and the products ωgc·ts and ωBW·tr, beside the step response of the simulation measured from the final value of y (only with a step reference and when the last tenth of the time stays within 0.5 % of it); no comparison when the closed loop is unstable or the PM is not in (0°, 90°)); gain and phase (taller only while shown; the plant P or the open loop L chosen with buttons, not saved: G = K Π(s − zi)/Π(s − pi) e^{−Ls} beside the minimum-phase system with the same gain, |K| Π(s − zi')/Π(s − pi') with every root in the right half-plane reflected (a → −ā) and no dead time, whose phase is fixed by the gain; the gain, the two phases and n·90° from the slope n·20 dB/dec of the gain (central differences) over the frequencies of the Bode plot; what makes G non-minimum-phase: right half-plane zeros and poles, dead time, and a negative static gain K Π(−zi)/Π(−pi) over the roots not at s = 0; the extra lag of G at the gain crossover of L) |
| Nyquist plot | L(jω), the point −1, a circle of radius 1/Ms, the crossings of the real axis to the left of −1 (option, off at first: ▲ from below to above = clockwise +1, ▼ = −1, with the count of the crossings at that point, ω > 0 and ω < 0 together) | The Nyquist criterion (tab: P open-loop poles in the right half-plane, N clockwise encirclements of −1 along the Nyquist contour — passing poles on the imaginary axis by small half circles on their right, with the exact dead time — Z = N + P with the verdict, the crossings one by one with ω or on a half circle, their sum; when L(jω) passes through −1, marginally stable and N not defined; this tab makes the area taller only while shown); contour mapping (tab: the Nyquist contour drawn in the s-plane with the poles and zeros of L — up the imaginary axis, around its poles by small half circles, back along a half circle standing for |s| → ∞ — and a slider or a play button (about 10 s) moving a point along it: the point, its image L(s) on the Nyquist plot with an arrow from −1, where it is, L(s), and the clockwise turns of the arrow so far, N, P and Z at the end; the mark is drawn only while this tab is shown), note |
| Nichols chart | The gain of L(jω) [dB] against its phase [deg] (ω > 0, with the sweep), over the M contours of the closed loop |T| = |L/(1+L)| for M = 12, 6, 3, 1, 0.5, 0, −1, −3, −6, −12, −20 dB (repeating every 360°, labels at the critical point for M ≥ 0 and to its right for M < 0), the critical points (−180° − 360°k, 0 dB) and a line at −180°; zoomed like the other plots | Note (how to read Mt and the margins) |
| Pole-zero map | Closed-loop poles, zeros, root locus (loop gain scaled by k), construction rules of the root locus (option, off at first: real-axis segments as a band, asymptotes dashed from their centroid, breakaway and break-in points □, imaginary-axis crossings ◇, departure and arrival angles as arrows with their values), ζ and ωn grid, design region; a pole or zero of the plant (shown) is dragged to move it — a real one along the real axis, a complex pair together (to a double real root within 6 px of the axis), snapped to a step of a few pixels, the view kept — and the plant becomes “Enter transfer function” with the factors written out (4 significant digits; its gain at s = 0 kept when it is finite and not zero before and after, otherwise the factor K; the dead time kept) | Stability, range of k for stability, the construction rules (tab “Locus rules”: n and m, real-axis segments, asymptote angles and centroid, breakaway and break-in points with k, imaginary-axis crossings with k, departure and arrival angles; for the 0° locus when the leading coefficients of N and D have opposite signs; with a dead time from the Padé approximation; this tab makes the area taller only while shown), list of poles (ζ, ωn) |

### 4.1 Using the root locus

- Hovering over the locus shows k, the pole, ζ and ωn at that point.
- Clicking applies that k as a factor on the controller gain (also for a controller entered as a transfer function).
- "Parameter" beside "Root locus" (the loop gain k, or a parameter of the current plant or controller other than the dead time and the set-point weights) draws the parameter root locus instead: the closed-loop poles for 481 values of the parameter from 1/1000 to 1000 times its current value on a logarithmic scale (around a tenth of its slider range when it is 0), with 0 when allowed, within its limits, the branches followed from one value to the next. Hovering shows the value, the pole, ζ and ωn; clicking applies the value; the legend names the parameter; the construction rules (those of the gain) are not drawn. The text under the map adds the ranges of the parameter, within the values examined, for which every closed-loop pole is in the left half-plane (each end by bisection; an end of the values examined leaves the range open on that side). The choice is not saved, and falls back to k when the parameter no longer applies.
- Dead time is replaced by a third-order Padé approximation to compute the poles, and a note says so. When saturation is used, a note says the pole-zero map is that of the linear system without saturation.

### 4.2 Metrics display

Metrics are shown in the area under each plot, as cards or as a table, chosen under "Metrics display" in the "View settings" menu. The area has tabs (for the time response: response metrics, second-order approximation, modes, simulation time and display), a handle to resize it, and can be hidden; the button ▴ at the right of its tabs minimizes it to the tabs (▾ or a tab restores it; kept with the layout). When the response diverges, no metrics are shown and the divergence is reported.

### 4.3 Comparison

Holding the current response in the "Compare & reset" card overlays it as a gray line on later responses, in y(t) and in u(t) (up to 4); a label typed before holding (empty: "Held n") names it in the legends, and the labels of the held responses can be changed in a list in the card. The same card clears the held responses and resets the settings to their defaults.

## 5. Design support

Five cards in the "Analysis & design" menu check design specifications, tune controllers with tuning rules, design lead and lag compensators, compare feedforward and cascade structures with feedback alone, and sweep parameters. The "Exercises" menu shows three cards, the estimation exercise, the self-check exercises and the design tasks, with the kind of exercise chosen in the menu, where the kinds are grouped by topic in the order of learning (section 2.1).

### 5.1 Design specifications

Each specification is switched on or off, and each one that is on is checked with ✓/✗.

| Specification | Unit | Shown in |
| --- | --- | --- |
| Overshoot (at most) | % | Limit line in the time response; ζ boundary in the pole-zero map |
| Settling time (at most) | s | Limit line in the time response; −Re ≥ 4/t_s in the pole-zero map |
| Rise time (at most) | s | Limit line in the time response |
| Steady-state error (at most) | — | — |
| Phase margin (at least) | ° | Bode plot |
| Gain margin (at least) | dB | Bode plot |
| Peak sensitivity Ms (at most) | — | Circle in the Nyquist plot |
| Damping ratio ζ (at least) | — | Design region in the pole-zero map |

The overshoot, settling-time and ζ specifications define a design region for the poles (second-order approximation), and the range of k on the root locus that keeps the poles in that region is shown.

### 5.2 Auto-tuning (tuning rules)

A model is identified from the plant, and the gains for the chosen rule and controller type (P, PI, PID) are computed and shown. The "Apply" button puts them into the controller.

| Rule | Model used |
| --- | --- |
| Ziegler–Nichols (step response) | First-order lag + dead time identified from the step response |
| Ziegler–Nichols (ultimate sensitivity) | Ultimate gain and ultimate period |
| CHR (set-point, 0% / 20% overshoot) | Step-response model |
| CHR (disturbance, 0% / 20% overshoot) | Step-response model |
| IMC | First-order lag + dead time model. Filter time constant λ given, or automatic (max(1.7L, 0.25T) for PI, max(0.8L, 0.25T) for PID) |
| SIMC (Skogestad) | PI from the first-order lag + dead time model of the step response (also with an integrator); PID from the second-order + dead time model of the half rule (k, τ1, τ2, θ from the transfer function: real poles, zeros only in the right half-plane, or a single complex pair; the series form Kc = τ1/(k(τc + θ)), τI = min(τ1, 4(τc + θ)), τD = τ2 converted to the ideal form; for a complex pair 2τ0ζ/(k(τc + θ)), 2τ0ζ, τ0/(2ζ)). PI: K_P = 1/(R(τc + L)), T_I = min(T, 4(τc + L)) (4(τc + L) with an integrator), where R = K/T is the slope of the model; the closed-loop time constant τc given, or the dead time of the model (L, or θ for PID) (Skogestad 2003; without dead time τc must be given) |

For unstable plants, or types a rule does not cover, the reason is shown instead of gains.

### 5.3 Lead and lag compensator design

The kinds lead, lag and lead-lag are designed from the frequency response; the lead (root locus) on the root locus (below). From the frequency response of K_c P(s) (K_c given, for the steady-state error; the dead time included), with the target phase margin PM* and the allowance θ:

| Kind | Steps | Compensator |
| --- | --- | --- |
| Lead | ω_gc and PM of K_c P; φ_m = PM* − PM + θ; α = (1 − sin φ_m)/(1 + sin φ_m); ω_m where \|K_c P(jω)\| = √α; T_1 = 1/(ω_m √α) | C(s) = K_c (T_1 s + 1)/(α T_1 s + 1) |
| Lag | ω_gc and PM of K_c P; ω where the phase of K_c P is −180° + PM* + θ; β = \|K_c P(jω)\| there; T_2 = 10/ω | C(s) = K_c (T_2 s + 1)/(β T_2 s + 1) |
| Lead-lag | ω_gc and PM of K_c P; the new crossover ω_c (the phase crossover of K_c P, where its phase is −180°, or given); φ_m = PM* + θ − (180° + ∠K_c P(jω_c)); α as for the lead; T_1 = 1/(ω_c √α); β = \|K_c P(jω_c)\|/√α; T_2 = 10/ω_c | C(s) = K_c (T_1 s + 1)/(α T_1 s + 1) · (T_2 s + 1)/(β T_2 s + 1) |

The phase margin of C(s)P(s) is then computed. No design is made when K_c P has no gain crossover, when its phase margin already meets PM*, when a lead would have to add more than 80°, or when no frequency has the required gain or phase; for the lead-lag also when no phase lead is needed at ω_c (a lag is enough) or no attenuation (a lead is enough). The new crossover ω_c is asked only for the lead-lag (blank: automatic). "Apply to the controller" sets the compensator (rounded to 4 significant digits). The settings are kept with the scenario.

Lead (root locus): with the damping ratio ζ (0 < ζ < 1) and natural frequency ωn of the dominant poles s_d = −ζωn ± jωn√(1 − ζ²) (instead of PM*, K_c and θ): the phase of P(s_d) as the sum Σ∠(s_d − z_i) − Σ∠(s_d − p_i) − ω_d L; the phase to add φ = −180° − ∠P(s_d) (modulo 360°); γ = ∠s_d; by the bisector method the zero and pole of C(s) = K (s − z)/(s − p) are the points of the real axis seen from s_d at γ/2 + φ/2 and γ/2 − φ/2 from the horizontal; K = |s_d − p|/(|s_d − z| |P(s_d)|) from the magnitude condition; the controller set is the lead K_c (T_1 s + 1)/(α T_1 s + 1) with K_c = K z/p, T_1 = −1/z, α = z/p. The closed-loop poles with it are listed, with a warning when a pole at least as slow as s_d remains, and its phase margin. No design when s_d is already on the locus (|φ| < 0.5°: the gain alone is given), when φ < 0 (a phase lag is needed) or φ > γ − 1° (more than one stage adds).

### 5.4 Parameter sweep

One parameter of the plant or the controller is given up to 8 values, and the results for every value are overlaid in all plots in different colors. A table lists overshoot, settling time, stability margins, stability and the specification checks for each value; choosing a row applies that value to the settings.

### 5.5 Estimation exercise

The exercise number n (from 1) determines a hidden plant K e^(−Ls)/(Ts + 1) through a seeded random generator: K in 0.5 … 3 (2 decimals), T in 0.5 … 5 s (1 decimal), L in 0.1 … min(2, T) s (steps of 0.05). The card draws its unit step response over 0 … L + 5T (rounded up to an even number of seconds) with the unit step, and shows t and y under the mouse. "Check" draws the response of the estimates over it and marks each estimate ✓ when its relative error is at most 10 %; "Show the answer" gives the true values; "Use this plant" sets the plant to the first-order lag + dead time with those values. "New exercise" chooses n at random; n is kept with the scenario. The exercise does not change the simulation until "Use this plant".

The kind "Bode plot" (menu "Exercises"; kept with the scenario) switches to the Bode plot. The exercise number n then determines, through another seeded generator, one of three hidden plants, each about as often: K/((T1 s + 1)(T2 s + 1)) with K in 0.5 … 5 (2 decimals), T1 in 1 … 10 s (1 decimal), T2 = T1/(5 … 20) (2 significant digits); K e^(−Ls)/(Ts + 1) with the ranges above; K ωn²/(s² + 2ζωn s + ωn²) with K in 0.5 … 3 (2 decimals), ωn in 0.5 … 10 rad/s (log-uniform, 2 significant digits), ζ in 0.1 … 0.7 (steps of 0.05). The card draws the gain [dB] and the continuous phase [deg] over whole decades from a decade below the lowest corner (1/T1, 1/T or ωn/100) to beyond the highest (10/T2, 10/T or 100 ωn), in the vertical range of the true curves, and shows ω, the gain and the phase under the mouse. The labels of the three inputs follow the plant. The check is the same (T1 and T2 may be entered in either order); "Use this plant" sets the transfer function K/((T1 s + 1)(T2 s + 1)) (entered transfer function, L = 0), the first-order lag + dead time, or the second-order system.

### 5.6 Self-check exercises

Problems made from the exercise number (the same number always gives the same problem; "New exercise" picks one at random), checked against the answers computed by the simulator:

| Kind | Problem | Answers (within) |
| --- | --- | --- |
| Stability margins from the Bode plot | The Bode plot (gain with 0 dB, phase with −180°) of a hidden loop: K/(s(T1 s+1)(T2 s+1)), K/(Ts+1)³ or K/((T1 s+1)(T2 s+1)(T3 s+1)), K chosen from the ultimate gain for a gain margin of 4–16 dB; the mouse reads ω, the gain and the phase | Gain margin (1 dB), phase crossover frequency (10 %), phase margin (3°), gain crossover frequency (10 %) |
| Routh table | 1 + K/D(s) = 0 with D(s) = s(s+a)(s+b), (s+a)(s+b)(s+c) or s(s+a)(s+b)(s+c) (a, b, c distinct whole numbers 1–6), and a K between 0.4 and 2 times the limit (not near it) with its polynomial | The first column for that K (1 % or 0.01), the number of sign changes (exact), the limit of K for stability (2 %) |
| Construction rules of the root locus | L(s) = K/(s(s+a)(s+b)), K/(s(s+a)(s+b)(s+c)) or K(s+z)/(s(s+a)(s+b)) with the zero beyond the poles, its poles (×) and zeros (○) drawn | The centroid (0.02 or 2 %), the angles of the asymptotes (1°, as a set, modulo 360°), the breakaway and break-in points (as a set, 2 %), the imaginary-axis crossing ω and K (3 %; empty when there is none) |
| Steady-state error | L(s) = K/((s+a)(s+b)) with K_p = 1–9, K/(s(s+a)(s+b)) with K at 10–60 % of the limit ab(a+b), or K(s+z)/(s²(s+a)) with a > z (whole numbers; the closed loop is stable) | The system type (exact), the errors to a unit step, ramp and parabola of the reference (2 % or 0.002; ∞ for an unbounded error) |
| Transient response of a second-order system | T(s) = ωn²/(s² + 2ζωn s + ωn²) with numbers, ζ = 0.1–0.8 (steps of 0.05), ωn = 1–10 rad/s (whole numbers); the loop is ωn²/(s(s + 2ζωn)) | ζ (2 % or 0.01), ωn (2 %), the maximum overshoot 100 e^(−πζ/√(1−ζ²)) % (0.5 points), the peak time π/(ωn√(1−ζ²)) and the settling time 4/(ζωn) (2 %) |
| Nyquist stability criterion | L(s) = K/((s+a)(s+b)(s+c)) or K/((s−a)(s+b)) with a < b, K at 30–70 % or 1.4–2.5 times the limit of stability (2 significant digits), and its Nyquist plot (ω > 0 solid with arrows, ω < 0 dashed, −1 marked) | P, N (clockwise encirclements of −1, counterclockwise negative) and Z = N + P (exact) |
| Poles and step responses | The poles of one of four different systems ωn²/(s² + 2ζωn s + ωn²) from ζ ∈ {0.15, 0.4, 0.7, 1.5}, ωn ∈ {1, 3}, drawn in the same range for every exercise, and the four unit step responses numbered 1–4 | The number of its response (exact) |
| Block diagram reduction | One of five block diagrams drawn with its blocks: G1 G2 in series in a loop with H1; G1 and G2 in parallel in a loop with H1; a minor loop (G2 with H1) after G1 in a unity loop; two loops (G1 with H1, G2 with H2) in series; a loop G1 G2 with H1 and a feedforward G3 from r to the input of G2. Forward blocks K/(s+a), K/s or K, feedback blocks 1, K or 1/(s+a) (whole numbers 1–5; G3 = 1–3) | The numerator and the denominator of Y(s)/R(s) as polynomials in s (any form the parser of the custom transfer function accepts); right when N·D_true = N_true·D (relative 10⁻⁶), so that any equivalent form is right; one verdict for both entries. The answer is given in whole coefficients with the common factors cancelled. "Use this plant" is not offered |
| Transfer function of a physical model | The figure, the equations and the values of the parameters of a mass–spring–damper (m ∈ {0.5, 1, 2, 4}, k ∈ {1, 2, 4, 8, 10}, c from ζ), an RLC circuit (L ∈ {0.1, 0.2, 0.5, 1}, C ∈ {0.01, 0.02, 0.05, 0.1}, R from ζ), two water tanks (A ∈ {0.5, 1, 2, 4}, R ∈ {0.5, 1, 2}) or a DC motor (speed; J, b, K_m, R_a, L_a from small sets), as on the card "Physical model" | Mass–spring–damper and RLC: the DC gain P(0), ωn and ζ; tanks: P(0) = R2 and the time constants A1R1, A2R2; motor: the coefficients a2 = J L_a, a1 = J R_a + b L_a, a0 = b R_a + K_m² of the denominator and P(0) (all 2 %). "Use this plant" sets the physical model with those parameters and P control with K_P = 1 |
| Asymptotes of the Bode plot | L(s) = K/s^m with two first-order lags and, half of the time, a first-order lead (m ∈ {0, 1}, K ∈ {1, 2, 5, 10, 20, 50, 100}, distinct break frequencies from 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50 rad/s) | The slope at low frequencies −20m dB/dec (exact), the gain of the low-frequency asymptote K/ω^m at ω = 1 rad/s, 20 log10 K (0.5 dB), the break frequencies (as a list, 2 %) and the slope at high frequencies (exact) |
| Gain on the root locus | L(s) = K/(s(s+a)(s+b)) (60 %) or K/(s(s+a)(s+b)(s+c)) (a, b, c distinct whole numbers 1–6) and ζ ∈ {0.4, 0.5, 0.6, 0.707}; the root locus drawn with the line of ζ from the origin | The first point of the locus on that line from the origin, s = σ + jωd, and its gain K = −D(s)/N(s) (3 % each). "Use this plant" sets P control with K_P = K (2 significant digits) |
| Partial fractions and the step response | G(s) = K/((s+a)(s+b)) or K(s+z)/((s+a)(s+b)) (a < b and z distinct whole numbers 1–6, K from 1 to 12) | A0 = G(0), A1, A2 of y(t) = A0 + A1 e^(−at) + A2 e^(−bt) and y(1) (2 % or 0.005). "Use this plant" also makes the unit step (from t = 0) the reference of the plant alone (the system of the block diagram panel), with a simulation time of about 6/a (2, 5, 10, 20 or 50 s), so the time response is y(t) itself |
| Steady-state response to a sine input | G(s) = K/(Ts+1), K/((T1 s+1)(T2 s+1)) or K ωn²/(s² + 2ζωn s + ωn²) (K ∈ {1, 2, 5, 10}, ζ ∈ {0.2, 0.3, 0.5, 0.7}) and u(t) = A sin ωt (A ∈ {0.5, 1, 2}, ω 0.5–5 times a break frequency or ωn) | The amplitude ratio |G(jω)|, the amplitude of the output A|G(jω)| (2 %) and the phase ∠G(jω) in degrees, negative for a lag (2°). "Use this plant" also makes A sin ωt (from t = 0) the reference of the plant alone (the system of the block diagram panel), with a simulation time long enough to settle, and shows the tab "Sine input" of the Bode plot |

"Check" marks each entry ✓/✗ with the count; "Show the steps" shows the solution one step at a time with the numbers of the problem (the button then reads "Next step"; the steps follow the language of the page and are cleared with another exercise); "Show the answer" gives every value, after which (or after the last step) "Use this plant" sets the loop as the plant (custom transfer function, P control with K_P = 1, or the K of the Routh problem). The kind and the number are kept with the scenario.

### 5.7 Design tasks

The exercise number gives a plant and specifications (the same number, the same task): the plant is K e^(−Ls)/(Ts+1), K/((T1 s+1)(T2 s+1)) or K/((T1 s+1)(T2 s+1)(T3 s+1)) (K = 1–3, T = T1 = 1–5 s, L = 10–50 % of T, T2 = T1/(2–5), T3 = T2/(1.5–3.5)) with a simulation time of about 8 times the sum of its time constants and dead time (10, 20, 30, 50, 100 or 200 s). A reference design is made with the IMC rule (PID for "Specifications of the step response", PI for "Stability margins and settling time", gains to 2 significant digits) and simulated; the specifications are set from it with room to spare: maximum overshoot ≤ 1.3 × its overshoot + 2 % (at least 5 %), settling time ≤ 1.3 × its settling time and steady-state error ≤ 0.01; or phase margin ≥ its margin − 5° (multiples of 5°, at least 30°), gain margin ≥ its margin − 2 dB (whole dB, at least 3 dB) and settling time ≤ 1.5 × its settling time (limits rounded so that they are easy to read). A plant is kept only if the reference design passes the grading below; otherwise another is drawn.

"Set up the task" sets the plant (entered transfer function), a unit step reference without two-degree-of-freedom weights, saturation, disturbance or noise, the simulation time, the specifications (only those of the task on, shown on the plots) and the controller of the kind with K_P = 1, K_I = K_D = 0. The student may then change the controller freely. "Grade" refuses when the plant, the reference or the simulation time is not that of the task; otherwise it marks each specification ✓/✗ with the measured value, from the same evaluation as the card "Design specifications" (a closed loop that is not stable fails every specification), and says whether all are met. "Show an example design" sets up the task with the reference controller.

The kind "Lead and lag compensator" uses a type 1 plant K/(s(T1 s+1)) or K/(s(T1 s+1)(T2 s+1)) (K ∈ {1, 2, 5}, T1 ∈ {0.1, 0.2, 0.5, 1} s, T2 = T1/(5–10)), a phase margin ≥ 45° or 50° and a velocity error constant K_v ≥ 5, 10, 20 or 50 (the error to a unit ramp ≤ 1/K_v; graded from the K_v of the loop). Its reference design is the lead compensator of the card "Compensator design" with K_c = K_v/K and 10° of margin (T1 and α to 2 significant digits); a task is kept only if that design meets both specifications with a stable closed loop. "Set up the task" sets the lead compensator with K_c = 1, T1 = 1, α = 1.

Four more kinds set conditions besides the plant (the plants of the first kinds unless said otherwise; a simulation time twice the usual one):

| Kind | Conditions | Specifications | Reference design |
| --- | --- | --- | --- |
| Disturbance rejection | A step disturbance d = 0.5 at the plant input at t_d = the usual simulation time | The largest deviation of y after t_d ≤ 1.2 × that of the reference design and the time to come back within 2 % of r ≤ 1.3 × (both rounded up), phase margin ≥ its margin − 5° (at least 20°) | PID by the CHR rule for disturbances (0 % overshoot), N = 10 |
| Two-degree-of-freedom control | The same disturbance; the 2-DOF PID on with b = c = 1 | Maximum overshoot ≤ 1.3 × that with the best b + 2 % (at least 5 %), below that of b = c = 1 by more than 5 points; the deviation and recovery as above | The same PID with the b of 0, 0.2, …, 0.8 that gives the smallest overshoot and c = 0 |
| Stabilizing an unstable plant | The physical model magnetic levitation (y0 ∈ {0.01, 0.015, 0.02, 0.03} m, i0 ∈ {0.5, 1, 2} A) or inverted pendulum (M ∈ {0.5, 1, 2} kg, m ∈ {0.1, 0.2, 0.5} kg, l ∈ {0.3, 0.5, 1} m) with those parameters, P(s) = b/(s² − a²); the 2-DOF PID on with b = c = 1 | Maximum overshoot ≤ 1.3 × that of the reference design + 2 % (at least 5 %), below that of b = c = 1 by more than 5 points; settling time ≤ 1.3 × that of the reference design; phase margin ≥ its margin − 5° (at least 20°) | PID with three closed-loop poles at −2a, N = 20a (2 significant digits), c = 0 and the b of 0, 0.2, …, 0.8 with the shortest settling time among those with an overshoot of 5 % or less (else the smallest overshoot) |
| Saturation and anti-windup | \|u\| ≤ umax = 1.2/K (2 significant digits), the anti-windup off | Maximum overshoot ≤ 1.3 × + 2 % (at least 5 %), settling time ≤ 1.3 × that of the reference design | PI by the IMC rule with the anti-windup; a task is kept only if the same PI without it fails |

"Set up the task" also sets these conditions. "Grade" refuses when the plant, the reference, the simulation time, the disturbance or the saturation is not that of the task; the controller, the 2-DOF weights and the anti-windup may be changed freely. The deviation and the recovery time are those of the time response panel (the disturbance metrics). The kind and the number are kept with the scenario.

### 5.8 Feedforward and cascade control

When applied, one of three structures is simulated with the plant, the controller C(s), the reference, the noise, the saturation (on the actuator input, with the anti-windup of C) and the simulation time of the settings, and beside it the same without the structure ("Feedback alone"). The other panels stay those of the single loop.

| Structure | With the structure | Feedback alone |
| --- | --- | --- |
| Reference feedforward | u = C(s)(r − y) + K_ff r; K_ff empty: 1/P(0); the disturbance of the settings | u = C(s)(r − y) |
| Disturbance feedforward | u = C(s)(r − y) − K_d d_m, d_m = d/(T_m s + 1) (T_m = 0: d itself); the step disturbance d from t_d of the settings (4.1, used only when it is on) added at the plant input after the dead time, as in 4.1 | u = C(s)(r − y) |
| Cascade control | actuator y1 = K1/(T1 s + 1)(u + d) before the plant (its input to P(s) through the dead time); u = C1(s)(r1 − y1) with C1(s) = K_c(1 + 1/(T_i s)) (P control when T_i = 0; its integral held while the actuator saturates) and r1 = C(s)(r − y) | u = C(s)(r − y) into the same actuator, with the same disturbance |

The card shows the check box Apply, the block diagram of the structure (SVG) and its parameters; the responses and the table are shown in the time response when applied (below). The table: with reference feedforward and a step reference, the overshoot, settling time and rise time (as in 3.1); otherwise the largest deviation of y caused by the disturbance (from the response of the same structure without it) and the recovery time from t_d after which that deviation stays within 2 % of |r| (10 % of the largest deviation when r = 0); and IAE = ∫|r − y| dt. The structure and its parameters are kept with the scenario.

With "Apply" checked (S.ffc.on, kept with the scenario), the panel Time response draws these two responses (feedback alone dashed) in place of the output y and the input u of the settings, and shows this table under it in place of the metric cards; the panel Block diagram shows the drawing of the structure, where r, C(s), P(s) and d open their cards and the blocks of the structure itself (K_ff, K_d/(T_m s + 1), C1(s), P1(s)) open the card of the structure. A change in the card redraws the time response. The structures use the step disturbance of the settings (System setup › Disturbance d: on, d, t_d); checking Apply turns that disturbance on; scenarios of earlier versions lose the d and t_d of the card.

## 6. Files

Scenarios are handled in the "Save and load" card of the "File" menu, and each plot's buttons export its data and image. "Compare & reset" holds responses (4.3) and resets to defaults.

### 6.1 Scenarios

A scenario holds all the settings with a name and a task text. Whether it includes the layout (plots shown, arrangement and sizes), and whether loading applies a saved layout, can each be chosen. Loaded values are checked; out-of-range or broken content is rejected with a reason.

| Action | Destination / format |
| --- | --- |
| Save in this browser | Browser storage (`ctrlsim-scenarios-v1`) |
| Save to / load from a file | .json file; a file with several scenarios can also be loaded |
| Copy as text | Clipboard; paste the text to load it |
| Copy as link | Encoded in `#s=` of the page URL; opening the link loads the scenario. A link may also give the language before it (`#lang=ja&s=…`): the page opens in that language, kept as the choice of the browser. In a running page, a new address after `#` opens its scenario and language without reloading; the tab is named `sigmaomega` and answers the textbook's pages of the same site on the BroadcastChannel `sigmaomega` (a question `ping` → `pong` with the tab and when it was last used; `open` with the tab and the address after `#`), so a link of the textbook reuses an open page instead of opening a new tab |
| Delete | Confirmed by a second click |

Three exercise scenarios are included (for example: PID control of a third-order plant with at most 12% overshoot, a settling time of at most 10 s and a phase margin of at least 45°; PI control of a plant with dead time with a phase margin of at least 60° and Ms of at most 1.6).

### 6.2 Export

| Plot or panel | CSV columns | PNG |
| --- | --- | --- |
| Time response | t, r, y, u, y and u for each swept value, and y of the plant alone when it is shown (with only the plant alone: t, u, y of the plant, file plant_response.csv) | Yes |
| Bode plot | ω and the gain [dB] and phase [deg] of L, P, C, S, T, G_yd and G_yr | Yes |
| Nyquist plot | ω, Re L, Im L | Yes |
| Nichols chart | ω, phase of L [deg], gain of L [dB] | Yes |
| Pole-zero map | Kind, Re, Im, ζ, ωn | Yes |
| Transfer functions P(s), C(s) | One row for each numerator and denominator of P(s), C(s) (and C_r(s) with a 2-DOF PID): name, part, whether it is multiplied by e^(−Ls), L [s], and the coefficients in columns s^n … s^0 aligned across the rows (file transfer_functions.csv) | — |
| Loop transfer functions | The same for all five of L(s), S(s), T(s), G_yr(s) and G_yd(s), each as N(s) e^(−Ls)/(D0(s) + D1(s) e^(−Ls)) with the second denominator row only when it has the dead time, not reduced (file loop_transfer_functions.csv) | — |

The panels "Transfer functions P(s), C(s)" and "Loop transfer functions" also have the buttons MATLAB and Python, which copy code to the clipboard (where copying fails, it is saved as transfer_functions.m/.py or loop_transfer_functions.m/.py): `P = tf(num, den)` (with `'InputDelay', L` for dead time), `C = tf(...)` and `Cr = tf(...)` with a 2-DOF PID; for the loop, `L = C*P; S = feedback(1, L); T = feedback(L, 1); Gyr = feedback(L, 1)` (or `Cr*feedback(P, C)`) `; Gyd = feedback(P, C)`. The Python code uses python-control (`import control as ct`, `ct.tf`, `ct.feedback`), which has no dead time: e^(−Ls) is replaced by the third-order Padé approximation `ct.pade(L, 3)`, the same as the simulator uses for poles and zeros.

Where files cannot be saved (for example in the artifact viewer), the content is copied to the clipboard instead; if that also fails, the text is shown selected so it can be copied by hand.

### 6.3 Reset the layout

"Reset the layout" at the end of the menu "View settings" brings back the first layout: the plots shown, their arrangement and the panel sizes. The system settings, the card shown and the metrics display are kept.

## 7. Display and layout

The plot panels are arranged in one of five ways, and their positions, widths and heights are remembered in the browser (storage key `ctrlsim-layout-v1`).

| Arrangement | Layout | What can be changed |
| --- | --- | --- |
| 1 column | Block diagram full width at the top, then the plots in one column | Heights |
| 2 columns | Block diagram full width at the top, then two columns | Heights |
| 1 row | Block diagram full width at the top, then one row | Heights |
| Free (drag ⠿) | Up to 4 columns, each a stack of panels | Move a panel within a column, to another column or to a new column by dragging ⠿ or with the arrow keys; column widths at the column borders |
| Rows (drag ⠿) | Each row holds 1, 2 or 3 panels side by side; panels in a row take the height of the tallest | Move a panel to another row or a new row with ⠿ (a full row takes no more); widths at the borders within a row |

Common operations:

- Borders and bottom handles work by dragging, with the arrow keys, and by double-click (reset). Esc cancels a drag.
- A hidden panel keeps its place in the layout and returns there when shown again.
- In every arrangement, a panel can be placed under the settings panel, at its width, with the button ⇤ in its title or by dragging ⠿ onto the settings panel; ⇥ (or dragging it back) returns it to its place in the plot area. The plot area always keeps one panel. The panels there are hidden while the settings panel is folded, and are kept with the layout (`side`).
- Every panel (button ⧉ in its title) and every card of the settings panel (⧉ at its top right) can be opened in a separate window of the browser. The window shows the same panel or card, working as in the page: a panel is kept up to date with the settings, and a card changes the system of the page. ↩ or closing the window brings it back to its place. While a card is in its window, the settings panel shows the other cards as before; choosing that card shows a note with buttons to show its window or bring it back. The plot area keeps one panel. The user manual can be opened in a separate window too (⧉ in its title; × closes the window, and Help then brings it to the front while it is open). If the browser blocks the new window, a message says so. The windows close with the page; the ones open when the page is left are kept with their places on the screen (layout `wins`; a window closed by hand is forgotten), and View settings › Reopen the separate windows opens them again. A browser may open only one window per click: the ones it does not open are offered in a bar, one per click.
- In the free arrangement, the area's bottom edge resizes all plots by the same factor, stopping when the first plot reaches its limit.

### 7.1 Transfer functions panel

- P(s) and C(s) are shown in that order, left-aligned in one column, with their "=" aligned and equal spacing between formulas. With two-degree-of-freedom PID, C_r(s) is added in the same way.
- Changing the panel height at its bottom edge scales the formulas to fit the height, stopping at the panel width.
- When the window narrows or a formula grows longer, the formulas shrink automatically, and return to their size when there is room again.

### 7.2 Loop transfer functions panel

- The buttons at the top choose the formulas; with none chosen, a note says so. The choice is saved with the layout of a scenario.
- The bottom edge scales the formulas as in the transfer functions panel (7.1), with a size of its own (stored with the layout); they also shrink to fit the width.
- G_yr(s) is defined with C_r(s) when set-point weights (or PI-D) make the controller act on the reference differently, otherwise with C(s).

### 7.3 Block diagram panel

- Its width and height can be changed, and the diagram never exceeds the panel width. The height handle stops where the diagram fills the width.
- Like the plots, it has the buttons +, −, Fit and PNG (shown while the mouse is over it, while one of them has keyboard focus, or while zoomed). Zooming changes only the part of the drawing shown, not the size of the panel: the wheel zooms at the pointer (up to 8 times), a drag pans, a double-click or Fit shows the whole drawing again, and so does a new drawing (another structure or language). PNG saves the part shown, at twice its size on the screen, as block_diagram.png.
- In the free and rows arrangements, plots can be placed to its left and right like any other panel.
- A click on a block shows its card of System setup, as when it is chosen from the menu (the settings panel is unfolded, and on a phone the settings are shown): P(s) (in both the feedback system and the plant alone) the card Plant P(s); C(s), and in the 2-DOF form C_r(s) and C(s) on the feedback path, the card Controller C(s); the saturation, when it is drawn, the card Actuator saturation; the signals r, d and n (d and n when they are drawn) the cards Reference r(t), Disturbance d and Measurement noise n. A block is marked in red under the pointer, can be reached with Tab (from left to right, then the feedback path) and opened with Enter or Space, and is named “Show the settings of …” with the name of its card. A drag that pans the zoomed diagram opens no card.

### 7.4 Accessibility

All menus, handles and moves can be operated with the keyboard. Plot buttons also appear when the plot has keyboard focus.

## 8. Languages

The interface can be shown in five languages, chosen at the top right of the header.

| Item | Specification |
| --- | --- |
| Languages | English, Japanese, Chinese (Simplified), Korean, Thai, French, German, Spanish, Portuguese, Russian |
| First language | The first supported language in the browser's language settings; otherwise English |
| Remembered | The chosen language is saved in the browser (`ctrlsim-lang`) |
| Dictionary | `src/i18n.json`. Keys are the English strings; 629 entries in version 1.97.0, each with Japanese, Chinese, Korean, Thai, French, German, Spanish, Portuguese and Russian translations |
| Covered | Menus, cards, metrics, notes, messages, tooltips, the change log (English and Japanese), names and task texts of the exercise scenarios |

Formulas are shown with MathJax (TeX, SVG output); TeX inside translated text is used as is in every language. Tests check that placeholders such as `{n}` match in every translation (section 11).

## 9. Computation methods

The time response is computed by exact discretization of the plant; the frequency response is computed directly by substituting s = jω into the transfer functions. Everything runs in JavaScript in the browser.

| Computation | Method |
| --- | --- |
| State-space model | Transfer function converted to controllable canonical form |
| Discretization | Exact zero-order-hold discretization with the matrix exponential (scaling and squaring + Taylor series) |
| Linear loops solved exactly | Version 1.148: with no dead time, saturation or noise and a reference with a strictly proper rational transform (step, ramp, parabola, sine), the plant, the controller, a generator of the reference and the disturbance are one autonomous system dX/dt = FX (158-exact-loop.ts; the algebraic loop of a plant with D ≠ 0 solved), advanced by e^(Fh) with the substep that contains t0 or td split there; the output at any time is available to the metrics. The other loops, and the responses of the card Feedforward and cascade, use the substeps below |
| Time step | 4,000 recorded points (dt = simulation time / 4000). Each step is split into up to 100 substeps h so that ωh ≤ 0.02 (phase error at most 0.6°) at the gain crossover frequency, at the frequency of a periodic reference and at the fastest dynamics of the controller (the derivative filter N, or the largest pole of a controller given as a transfer function); when the least damped oscillating closed-loop pole (a dead time by the third-order Padé approximation) has ζ < 0.7, the limit is 0.02·max(ζ, 0.05)/0.7, as the delay of h/2 of the held controller output lowers the damping and would show over the many periods of a lightly damped response; the controller is updated at each substep |
| Controller | The output held over each substep is the exact average of the continuous controller's output over it, for the error held over the substep: for PID types the integral part adds e·h/2 and the filtered derivative part is scaled by (1 − e^(−Nh))/(Nh); a controller given as a transfer function uses the average obtained from the exponential of an augmented matrix. So a PID and the same controller entered as a transfer function give the same response |
| Dead time | In the time response, a buffer delaying the input by L/h substeps; when L/h is not a whole number, the delayed input over a substep is the average of the two held values it overlaps (no rounding). In the frequency response, e^(−jωL) exactly. For the poles, a third-order Padé approximation |
| Noise | Seeded pseudo-random numbers (Mulberry32) with the Box–Muller method |
| Divergence | The simulation stops when y or u is no longer finite or the magnitude of y exceeds a limit |
| Response metrics | Rise 10% → 90% and settling ±2%, with the crossing times interpolated linearly between the recorded points; overshoot from a parabola through the largest recorded point and its neighbours (a linear loop solved exactly: the crossings, the peak and the recovery time after a disturbance found exactly between the points by the Illinois method, 035-numeric.ts); steady-state error at the last point. For a sine reference, amplitude ratio and phase difference from the Fourier coefficients over the last whole periods. The stability margins and the bandwidth: found between two frequency points, then exactly from L(jω) (version 1.148). Ms, Mt and the peak of |Gyd|: the largest value on the frequency grid, refined between the neighbouring grid points by golden-section search |
| Frequency range | Chosen automatically from the poles and zeros of the plant and controller, the dead time and the simulation time (from 1/100 of the smallest to 100 times the largest, in whole decades); logarithmically spaced, 150 points per decade (at most 2,400). The range of the Bode plot can be set by hand under the plot ("Frequency range", 10⁻⁷ – 10⁷ rad/s); it stays until "Auto" is pressed or the poles, zeros, dead time or simulation time change (a gain alone keeps it), and also applies to the curves of a parameter sweep and to the CSV of the Bode plot. The stability margins and the other frequency-domain metrics, and the Nyquist plot, always use the automatic range |
| Polynomial roots | Durand–Kerner method |
| Root locus | Roots of the characteristic polynomial for each loop-gain factor k, starting from the roots for the previous k so that branches connect |
| Disturbance metrics | Peak deviation after the disturbance is applied, and the recovery time after it |

The numerical accuracy of these methods, the way it was evaluated and the results are in [ACCURACY.md](ACCURACY.md) (`npm run accuracy` prints the tables; `tests/accuracy.test.ts` checks the bounds). Tests also check that the time response matches the analytic solutions of first- and second-order closed loops, and that the frequency response matches simulations with sine inputs (section 11).

The work for one change has upper limits: at most 4000 recorded points × 100 time steps, 2400 frequencies, 642 gain values for the root locus (only while the pole-zero map is shown) and 8 sweep values. The times measured in Chrome, at normal speed and with the processor slowed down 4 times, are in [PERFORMANCE.md](PERFORMANCE.md) (`npm run performance`; `tests/performance.test.ts` checks that the heaviest computations stay fast).

## 10. Non-functional requirements

| Item | Requirement |
| --- | --- |
| Distribution | One HTML file (about 531 KB in version 1.61.4) containing the stylesheet, script, translation dictionary and change log |
| External dependencies | MathJax 3 from the jsDelivr CDN only. Everything except formulas works without it |
| Server | None for computing. All computation and storage happens in the browser, and the simulator sends no settings or results anywhere. When the page opens, the browser loads the fonts (Google Fonts) and MathJax (jsDelivr); these requests carry the IP address and browser, as for any web page, but no settings. A link made with Copy link keeps the settings after `#`, which is not sent to the server |
| Environment | Current browsers (tested with Chromium). Desktop, tablet and smartphone screen widths (section 2.4) |
| Responsiveness | Moving a slider redraws all plots immediately |
| Storage | `ctrlsim-layout-v1` (layout), `ctrlsim-scenarios-v1` (scenarios), `ctrlsim-lang` (language). Content saved by earlier versions is converted so it can still be loaded |
| Failure handling | When browser storage is full, broken or unavailable, when files cannot be saved, or when copying fails, the page keeps working and shows the reason and an alternative |
| Input checking | Numbers are range-checked and the corrected value is shown. Transfer functions and scenario text, files and links are rejected with a reason when wrong |
| Reproducibility | The same settings give the same results, noise included |
| Operability | Mouse, touch and keyboard (section 7.4) |

## 11. Development and quality assurance

The source is TypeScript in `src/` (99 script files in layers, one topic each, about 19,600 lines), built into `index.html`. The number of a file says its layer; a file uses only files with a lower number, and the files below 400 do not touch the page (`tests/modules.test.ts`). The numbers have three digits and go in tens, leaving room for new files between any two. In version 1.140.2 all 331 unit tests and 173 browser tests pass.

### 11.1 Source layout

| File | Contents |
| --- | --- |
| `src/index.html`, `src/css/*.css`, `src/i18n.json` | Page template, stylesheet (one file for each part of the page), translation dictionary |
| `010-changelog` to `060-rational`, `080-physical-figures`, `090-physical-models` | Basics: change log (recent versions; the older ones in `src/changelog-old.json`), translation, complex numbers and polynomials, transfer-function parser; the hooks through which a lower file calls the files above it (`on`/`emit` with typed arguments, and `onPanel` for the drawing of a panel); rational functions with exact cancellation for the answers of the exercises; the figures of the physical models and the parts they are drawn with; the plants that are physical models (their parameters and transfer functions, added to the tables of `100-parameters` and `110-kinds`) |
| `100-parameters`, `110-kinds`, `120-cards`, `130-state`, `140-settings-changes` | Model: definitions of the parameters; of the kinds of controller, reference and plant, and of the specifications; of the plots and the cards of the settings panel; the settings, what follows from them, and the last results; the changes of settings that go together (the kind of plant and its dead time, an entered transfer function, the kind of controller with its parameters, the step reference, the check of loaded settings) |
| `145-saved-formats` | Formats of the saved data (layout, scenarios): their numbers, and the steps that bring older data to the current format |
| `150-frequency` to `390-min-phase` | Computing (no access to the page): frequency response, simulation, the loop and root locus, Routh–Hurwitz test, Bode asymptotes, Nyquist criterion (and the sampled contour), root-locus rules, steady-state error, analyses of the current loop, the plant from its poles and zeros, the second-order approximation, the modes of the response, the problems of the self-check exercises (and the second-order step response) and the steps of their solutions, the design tasks and their reference designs, the steady state of a sine input, the relations of the frequency and transient responses of the standard second-order loop, the simulation of the feedforward and cascade structures, the parameter root locus, the minimum-phase system with the same gain (`390-min-phase`), auto-tuning rules, compensator design, estimation exercises, design specifications, parameter sweep |
| `400-dom`, `410-view`, `420-layout`, `430-changelog-dialog`, `440-locus-param` | Page basics: elements, files, messages and translation of the page; the colours, the panels of the plot area, the zoomed views of the plots and their options (`viewOn`); the layout (the arrangements of the panels, the shown plots, the areas under the plots, and its defaults `defaultLayout()`); the change log in its dialog; the parameter of the root locus on the pole-zero map |
| `450-plot` to `670-locus-rules-draw` | Showing: the plots (one file each) and the pole-zero map, the block diagram, the contents of the panels and formulas, `update()` and `redraw()` (they emit the hooks `computed`, `sweepComputed` and `redraw` and draw the shown panels through `drawPanel`; the files that draw a panel or a tab register themselves, and `620-update` names none of them); small SVG block diagrams (`660-block-svg`); the construction rules of the root locus drawn on the pole-zero map (`670-locus-rules-draw`, through the hooks `pzUnder` and `pzOver` that `500-pole-zero-map` emits) |
| `700-controls` to `740-settings-panel`, `750-zoom`, `760-export` | Settings panel and its events (controller input, estimation exercise, design controls); zoom and pan of every plot (`750-zoom`); export |
| `770-rows`, `780-tiles`, `790-layout` | Arrangement in rows, free arrangement in columns, layout of the page |
| `800-scenarios`, `810-scenario-card` | Scenarios: what is saved and how it is applied; their card (save and load) |
| `820-menubar` | Menu bar and the shared drop-down `dropdown()` |
| `830-diagram-zoom` | Zoom, pan and PNG of the block diagram |
| `840-help` | User manual (its dialog; the text of each language is in `src/help/<lang>.html` and the screenshots in `src/help-img/`) |
| `850-language` | Switching the language |
| `860-nyquist-map-controls` | Nyquist plot: its options, and following the Nyquist contour (the slider and the play button) |
| `870-quiz-plots`, `920-quiz-card` | Self-check exercises: the plots of the exercise; the card (the task, the inputs, checking, the steps and the answer) |
| `880-design-task-card` | Design tasks card |
| `890-sine-input` | Tab "Sine input" under the Bode plot |
| `900-freq-time-tab` | Tab "Frequency and time response" under the Bode plot |
| `930-gain-phase-tab` | Tab "Gain and phase" under the Bode plot |
| `940-pole-zero-controls` | Pole-zero map: zoom and pan, tooltip, a click on the root locus, dragging the plant's poles and zeros, its options |
| `950-bode-controls` | Bode plot: its curve buttons (redraw, description) and the frequency range set by hand |
| `960-time-controls` | Time response: its options, and the system chosen in the block diagram panel |
| `970-panel-windows` | Panels, settings cards and the user manual in separate windows of the browser (the kinds of parts in one table); reopening them after a reload |
| `980-sizes` | Sizes of the plots, panels and areas: the handles under the plots, the bottom edges of the panels and of the panels of formulas, the border of the settings panel, the handles of the areas under the plots |
| `910-structures-card` | Feedforward and cascade control card |
| `990-init` | Start-up |

### 11.2 From build to release

1. Edit `src/` (never edit `index.html` directly).
2. `npm run build`: bundle the modules of `src/ts` with esbuild into one script of the page (an IIFE, in file-name order, not minified), so that a change in one file changes only its part of the page and a new version can be published as a few exact text replacements. The unit tests use the same bundle without `990-init.ts`; the coverage maps it back to `src/ts` with its source map.
3. `npm test`: type check and unit tests. For changes to the page, also run `npm run test:ui`.
4. Update the version number and the change log (English and Japanese), and generate CHANGELOG.md and CHANGELOG.ja.md with `npm run docs`. When the specification changes, update this document (SPEC.md and SPEC.ja.md) too.
5. Pushing to GitHub runs GitHub Actions: build up to date, formatting, unit tests and browser tests (Node.js 22).
6. Update and publish the artifact: the owner's account uploads `index.html`; another account that may edit the shared artifact replaces only the changed text (`npm run edits -- <live version>` makes the replacements, at most 64 and 64 KiB of replaced text; a larger change is published by the owner; afterwards the changed lines are read back and compared). Tags are made by the author by hand.

### 11.3 Tests

| Kind | Files | Main checks |
| --- | --- | --- |
| Unit tests (`tests/`, 35 files) | simulation, frequency, pole-zero, design, kinds, smoke, parser | Agreement with analytic solutions and published tuning tables, every combination of plant and controller, parsing |
| | files, tiles, rows | Scenarios, checking and converting saved layouts, moving panels |
| | i18n, leftovers | Missing translations, hard-coded UI strings, unused translations, CSS and stored items |
| | learning, physical, quiz | Moving a pole or zero of the plant, the second-order approximation, the modes (partial fractions), the sampled Nyquist contour and its turns; the transfer functions of the physical models |
| | build, version, publish-edits, tutorial, help, pages | `index.html` up to date, version number and change log consistent, the bundled page script, publishing as text replacements, the numbers quoted in the manual's walkthrough of the exercises, the manual's figures, tables and references, the files of the GitHub Pages site |
| Browser tests (`ui/`, Playwright, 19 files) | layout, plots, interaction, tiles, rows | Menus, panel arrangement and sizes, formula scaling, zoom and pan, smartphones |
| | learning | Dragging a pole on the pole-zero map, the tabs of the second-order approximation and the modes, the lead design on the root locus, following the Nyquist contour |
| | design, files, failures, details, i18n, help | Design support, scenarios, failure handling, rarely used operations, display in every language, the user manual |

Coverage is measured with `npm run coverage` (98.9% of lines and 1009 of 1018 functions as of version 1.73.6). Changes that should not alter the look of the page are checked by comparing screenshots before and after pixel by pixel.
