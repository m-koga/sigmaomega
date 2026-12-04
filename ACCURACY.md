# Numerical accuracy of SigmaOmega

English | [日本語](ACCURACY.ja.md)

SigmaOmega computes its results numerically, so they carry small errors. This document states how large those errors are, how this was found and where the limits lie, so that you can judge how far to trust a number on the screen. It describes version 1.99.2 and covers both the simulation and the analyses of the loop (stability tests, steady-state errors, straight-line approximations, root-locus rules); every table below is printed by `npm run accuracy` (`scripts/accuracy.ts`), and `tests/accuracy.test.ts` checks the bounds on every change.

## Summary

Compared with exact solutions and with independent references computed far more accurately, the results stay within these bounds:

| Result | Accuracy |
| --- | --- |
| Time response y(t) | Within about 0.3 % of the size of the response (often 0.02–0.05 %), also for lightly damped loops (down to ζ = 0.05: the time step is made smaller in proportion to ζ, see [below](#time-response-of-lightly-damped-loops)) |
| Overshoot | Within 0.1 percentage point for well-damped loops; within about 0.3 point when the dominant poles have ζ ≤ 0.35 and the overshoot is large (the app slightly larger) |
| Rise time, settling time | Within 0.5 % (usually within 0.2 %); the settling time of a very lightly damped loop (ζ < 0.1) can be later by part of a period (4 % for ζ = 0.05) |
| Phase margin, gain margin | Within 0.02°, within 0.001 dB |
| Peak sensitivity Ms | Within 10⁻⁶ (relative), sharp peaks included |
| Bode and Nyquist plots | Computed directly from the transfer functions (the dead time exactly); only the rounding of double-precision arithmetic |
| Poles and zeros | Within 10⁻⁹ when distinct; a pole repeated k times only to a few times 10⁻¹⁶ᐟᵏ (2×10⁻⁵ for a triple pole; a limit of the problem itself) |
| Poles with a dead time | Third-order Padé approximation: the dominant poles within about 10⁻³ for L/T ≤ 3 |
| Sine reference: amplitude ratio, phase difference | Within 1 %, within 0.3° |
| Closed-loop Mt, peak disturbance gain max\|Gyd\|, bandwidth ωBW | Within 10⁻⁵, within 10⁻⁵, within 2×10⁻⁴ (relative) |
| Stable range of the gain factor k | Routh–Hurwitz within 10⁻⁹, root locus within 10⁻⁶ (relative); with a dead time, from the Padé approximation (0.04 % off for L/T = 1) |
| System type, error constants, steady-state errors | Exact (up to rounding) |
| Nyquist criterion Z = N + P | Agrees with the roots in all 189 cases tried |
| Straight-line approximation of the Bode plot | Break frequencies equal the \|roots\| (a triple root within 5×10⁻⁸); the lines exact up to rounding |
| Construction rules of the root locus | Centroid, breakaway points, imaginary-axis crossings and angles exact up to rounding (10⁻¹⁵) |

What to keep in mind is in [Limits](#limits-and-what-to-keep-in-mind).

## How the results are computed

All the computations of SigmaOmega run in JavaScript in the browser, in double-precision floating point (about 16 significant digits). This section explains, for each kind of result, how it is obtained and where an error can enter. The formal description is in section 9 of the specification ([SPEC.md](SPEC.md)).

### Computing the time response (simulation)

The time response follows the signals of the block diagram

> reference *r* → controller → (saturation) → dead time → (+ disturbance *d*) → plant → output *y* (measured with + noise)

step by step in time.

1. **The plant as a state-space model.** The transfer function *P*(*s*) = *N*(*s*)/*D*(*s*) is written as the state equation d*x*/d*t* = *Ax* + *Bu*, *y* = *Cx* + *Du* in controllable canonical form. The degree of the denominator is the number of states.
2. **Exact discretization with a zero-order hold.** If the input *u* is constant over a step *h*, the state at the next step is, without any approximation,

   *x*(*t* + *h*) = e<sup>*Ah*</sup> *x*(*t*) + (∫<sub>0</sub><sup>*h*</sup> e<sup>*A*τ</sup> dτ) *B* *u*(*t*).

   The matrix exponential e<sup>*Ah*</sup> and its integral are computed once, from the exponential of an augmented matrix made of *A* and *B*, by "scaling and squaring" (the matrix is divided by a power of 2, its exponential is found from the Taylor series, and the result is squared back). Therefore **as long as the input is constant over a step, the computation of the plant has no truncation error**. Unlike the Runge–Kutta methods, whose error falls as the step is made smaller, it stays stable however fast (stiff) the plant is.
3. **Recorded points and the steps of the controller.** The response is recorded at 4000 points equally spaced over the simulation time (spacing dt). The controller is updated at substeps *h*, which divide each interval dt into at most 100 equal parts. *h* is chosen to satisfy all of the following:
   - ω·*h* ≤ 0.02 at the gain crossover frequency ω<sub>gc</sub>, at the angular frequency of a periodic reference (a sine, for example) and at the fastest dynamics of the controller (the derivative filter *N* of a PID, or the largest magnitude of a pole of a controller given as a transfer function);
   - if the least damped oscillating closed-loop pole (with a dead time handled by the Padé approximation below) has a damping ratio ζ below 0.7, the limit is lowered to 0.02·max(ζ, 0.05)/0.7.

   The only error comes from holding the controller output constant over a substep *h*. On average the hold acts as a delay of *h*/2, which lags the phase at a frequency ω by ω*h*/2. With ω*h* ≤ 0.02 this lag is at most 0.01 rad (about 0.6°). In a lightly damped response this small delay accumulates over many periods, so *h* is made smaller in proportion to ζ (see [Time response of lightly damped loops](#time-response-of-lightly-damped-loops)).

   Example: for a simulation time of 20 s, dt = 5 ms. With ω<sub>gc</sub> = 2 rad/s, *h* ≤ 10 ms, so each interval between recorded points is a single substep. With a derivative filter *N* = 100, *h* ≤ 0.2 ms, and each interval is divided into 25 substeps.
4. **The controller output is the average over the substep.** The value held over a substep is not the value at its start but the exact average over the substep of the output of the continuous-time controller, with the error *e* taken as constant over the substep. For a PID, *e*·*h*/2 is added to the integral term (the average growth of the integral over the substep), and the filtered derivative term is multiplied by (1 − e<sup>−*Nh*</sup>)/(*Nh*) (the average of the exponentially decaying derivative). For a controller given as a transfer function the average is found, as for the plant, from the exponential of an augmented matrix. The same PID entered as a transfer function therefore gives the same response.
5. **Saturation and conditional integration.** With saturation, the controller output is clipped to its limits before it is sent to the plant. With conditional integration (anti-windup), the integration stops only while the output is saturated and the error would drive it further into saturation.
6. **Dead time.** A buffer holding the value of every substep delays the plant input by *L*/*h* substeps. When *L*/*h* is not a whole number it is not rounded: the two held values that the delayed input overlaps are averaged in proportion to the overlap. This removes the error of rounding the dead time to a whole number of steps.
7. **Noise.** The measurement noise is a normal random signal made by a seeded pseudo-random generator (Mulberry32) and the Box–Muller method. The same settings give the same response every time.
8. **Detecting divergence.** When *y* or *u* is no longer a finite number, or the magnitude of *y* exceeds a limit, the computation stops there and the response is shown as divergent.

### Computing the response metrics

They are found from the 4000 recorded points, with the values between the points filled in as follows.

- **Rise time** (10 % → 90 %) and **settling time** (the time after which the output stays within ±2 % of the reference). The time at which a threshold is crossed is interpolated linearly between the two points around it, which gives times finer than the spacing dt.
- **Maximum overshoot.** The peak is the vertex of the parabola through the largest recorded point and its neighbours, so the height of a peak between two recorded points is not missed. The overshoot of SigmaOmega is measured from the reference *r* (with a steady-state error it differs from the overshoot measured from the final value).
- **Steady-state error.** *r* − *y* at the last recorded point (with a disturbance, its value just before the disturbance is applied).
- **Sinusoidal reference.** The amplitude ratio and the phase shift of the output come from the Fourier coefficients over the last whole number of periods.

### Computing the frequency response

The Bode and Nyquist plots, the stability margins and the other frequency-domain results are not simulated: they are computed directly by putting *s* = *j*ω into the transfer functions.

- **Frequency points.** The range is chosen automatically from the poles and zeros of the plant and the controller, the dead time and the simulation time (from 1/100 of the smallest characteristic frequency to 100 times the largest, at whole decades), with 150 points per decade equally spaced on a logarithmic scale (at most 2400 points).
- **Dead time.** e<sup>−*j*ω*L*</sup> is applied as it is (no approximation). The phase is joined so that it stays continuous.
- **Stability margins.** The gain crossover (0 dB) and the phase crossover (−180°) are interpolated linearly between the two points around them, and the phase and gain margins are taken at those frequencies.
- **Peaks and bandwidth.** The maximum sensitivity Ms, the peak Mt of the complementary sensitivity and the peak max|*G*<sub>yd</sub>| of the gain from the disturbance to the output are found as the largest value among the points, then refined between its neighbours by a golden-section search. The bandwidth (where |*T*| is 3 dB below its low-frequency value) is interpolated linearly in dB between the points.

The values at the points (the curves of the Bode and Nyquist plots) contain only rounding errors. The results that fill in between the points, such as the stability margins, are within 0.02° and 0.001 dB in the evaluation.

### Computing the poles, zeros and root locus

- **Roots of polynomials.** All the roots are found together by the Durand–Kerner iteration. The iteration stops when every root moves by less than 10<sup>−13</sup> times its size, or when the value of the polynomial is as small as rounding allows. Repeated roots are numerically sensitive (a root of multiplicity *k* moves with the *k*-th root of an error in the coefficients), so their accuracy is lower, as in the table of [Polynomial roots](#polynomial-roots).
- **Systems with a dead time.** The poles are found as the roots of a polynomial, so e<sup>−*Ls*</sup> is replaced by the third-order Padé approximation

  e<sup>−*Ls*</sup> ≈ (1 − *Ls*/2 + (*Ls*)²/10 − (*Ls*)³/120) / (1 + *Ls*/2 + (*Ls*)²/10 + (*Ls*)³/120).

  The time and frequency responses treat the dead time exactly; the approximation is used only for the poles and zeros, the root locus and the stable range of *k*.
- **Root locus.** The gain factor *k* of the loop is varied finely between 10<sup>−4</sup> and 10<sup>4</sup> (at most 642 values), and the roots of the characteristic polynomial *D*(*s*) + *kN*(*s*) are found for each *k*. The roots for the previous *k* are the starting values, so the branches join smoothly.

### Computing the stable range of the gain factor *k*

- **Routh–Hurwitz.** The Hurwitz determinants of the characteristic polynomial *D*(*s*) + *kN*(*s*) are found as polynomials in *k*; their roots are the boundaries, and the range of *k* where all the determinants are positive is the stable range.
- **Root locus.** The poles are found at the values of *k* above, and the boundary where a pole crosses the imaginary axis is refined by bisection.

### Computing the steady-state error

The type and the error constants (*K*<sub>p</sub>, *K*<sub>v</sub>, *K*<sub>a</sub>) come from the low-order coefficients of the numerator and denominator of *L*(*s*), and the errors from the series of 1 − *G*<sub>yr</sub>(*s*) and *G*<sub>yd</sub>(*s*) about *s* = 0. No simulation is involved, so they are exact apart from rounding (a dead time equals 1 at *s* = 0 and has no effect).

### Computing the Nyquist criterion

The number *P* of unstable open-loop poles is counted from the roots of the open-loop denominator. The number *N* of encirclements of −1 is found by counting, with their direction, the crossings of the real axis to the left of −1 along the Nyquist contour, which avoids poles on the imaginary axis by small semicircles; a dead time is treated exactly. *Z* = *N* + *P* is then compared with the closed-loop poles found directly (see the results).

### Computing the straight-line approximation and the rules of the root locus

They are found from the poles and zeros (repeated ones taken together) by the formulas of the textbooks.

- **Straight-line approximation.** The break frequencies are the magnitudes of the poles and zeros, the slopes are sums of ±20 dB/dec, and the phase changes linearly over one decade on each side of a break frequency.
- **Rules of the root locus.** The centroid and angles of the asymptotes, the breakaway and break-in points (the real roots of *N*′*D* − *ND*′ = 0 that lie on the locus on the real axis), the crossings of the imaginary axis (from the Routh table) and the angles of departure and arrival (from the angle condition).

These are formulas without numerical iteration, so they are exact apart from rounding.

## How the accuracy was evaluated

Each result was compared with a reference that does not share the method under test:

| Result | Reference |
| --- | --- |
| Time response without dead time | The exact closed loop *T*(*s*) = *L*/(1 + *L*), integrated by the classical Runge–Kutta method (RK4) with a step of 10⁻⁴ s; its own error is below 10⁻¹¹ |
| Time response with dead time | The continuous-time PID (with its derivative filter and set-point weights) and the plant with the exact delay, integrated by RK4 with a step of 10⁻⁴ s |
| Overshoot, rise and settling times | The same references sampled at 100,000 points |
| Margins and Ms | *L*(*j*ω) with the exact dead time on 5000 points per decade over 10⁻⁴ … 10⁴ rad/s, crossings refined by bisection and the peak by golden-section search |
| Discretization | The exact step response of 1/(*s*+1)ⁿ: 1 − e⁻ᵗ Σⱼ₌₀ⁿ⁻¹ tʲ/j! |
| Roots | Polynomials with known roots; the error is the largest distance from a computed root to the nearest exact one or the other way round, so that every one of repeated roots counts |
| Poles with a dead time | Newton's method on the exact characteristic equation *s* + 1 + *K*ₚ e⁻ᴸˢ = 0 (first-order lag + dead time with P control), started from the Padé pole |
| Sine reference | The closed-loop frequency response \|*T*(*j*ω)\| and ∠*T*(*j*ω) |
| Mt, max\|Gyd\|, ωBW | \|*T*(*j*ω)\| and \|*P*/(1 + *L*)\| with the exact dead time on 5000 points per decade, the peaks refined by golden-section search and the bandwidth by bisection |
| Stable range of *k* | The gains where a closed-loop pole crosses the imaginary axis, found without the app's methods: 1 + *kL*(*j*ω) = 0 where *L*(*j*ω) is real and negative (a dense scan of Im *L* refined by bisection, with the exact dead time), and our own Routh table between them; closed forms where they exist (0 < *k* < 8 for 1/(*s*+1)³, *k* > 2 for 1/(*s*−1) with *K*<sub>P</sub> = 0.5) |
| Steady-state errors | Values worked out by hand from *L*(*s*) (for example *K*<sub>a</sub> = 0.5 and a parabola error of 2 for (*s*+0.5)/(*s*²(*s*+1))) |
| Nyquist criterion | The number of closed-loop poles in the right half-plane, from the roots of the characteristic polynomial, for 8 plants × 4 controllers × 6 gains |
| Straight-line approximation | Our own piecewise-linear gain and phase built from the exact poles and zeros, on 1e-3 … 1e3 rad/s |
| Root-locus rules | Closed forms (for example the breakaway point −1 + 1/√3 of 1/(*s*(*s*+1)(*s*+2)), its crossing at ω = √2 with *k* = 6, the departure angle −45° of 1/(*s*(*s*²+2*s*+2)), the points −3 ± √6 of (*s*+3)/(*s*(*s*+1))) |

## Results

The errors are absolute, for a unit step reference; "m" is the number of substeps between two recorded points and *h* the substep. The overshoot is measured against the reference, as in the app (a P control that stays below the reference has 0 %).

### Time response (no dead time)

| Case | m | h [s] | Max. error of y | Overshoot [%] app / exact | Rise time [s] app / exact | Settling time [s] app / exact |
|---|---|---|---|---|---|---|
| 1st-order lag + P | 1 | 0.0013 | 3.1×10<sup>-4</sup> | 0.00 / 0.00 | — / — | — / — |
| 1st-order lag + PI | 1 | 0.0025 | 4.6×10<sup>-4</sup> | 0.00 / 0.00 | 2.194 / 2.197 | 3.907 / 3.912 |
| 1st-order lag + PID | 5 | 0.0010 | 2.2×10<sup>-3</sup> | 0.00 / 0.00 | 3.232 / 3.233 | 6.449 / 6.450 |
| 2nd-order (ζ = 0.2) + P | 3 | 0.0025 | 5.9×10<sup>-4</sup> | 0.00 / 0.00 | — / — | — / — |
| 3rd-order lag + PID | 11 | 0.00068 | 1.3×10<sup>-4</sup> | 0.00 / 0.00 | 1.977 / 1.978 | 12.105 / 12.106 |
| 3rd-order lag + PID, N = 100 | 51 | 0.00015 | 2.6×10<sup>-5</sup> | 0.00 / 0.00 | 2.046 / 2.047 | 12.098 / 12.098 |
| 3rd-order lag + PID, fast | 5 | 0.0010 | 4.9×10<sup>-4</sup> | 11.02 / 10.97 | 0.778 / 0.779 | 7.246 / 7.248 |
| Integrator + 1st-order lag + PD | 5 | 0.0010 | 1.8×10<sup>-4</sup> | 3.35 / 3.34 | 1.914 / 1.915 | 5.190 / 5.189 |
| 3rd-order lag + lead | 6 | 0.0013 | 2.2×10<sup>-4</sup> | 0.00 / 0.00 | — / — | — / — |

### Time response of lightly damped loops

Lightly damped loops are where the step of the simulation matters most (see [Limits](#limits-and-what-to-keep-in-mind)), so their time step is made smaller in proportion to ζ (the column m). *K*/(*s*(*Ts* + 1)) with P control gives a pure second-order closed loop with ζ = 1/(2√(*K K*<sub>P</sub> *T*)); its exact overshoot is 100 e<sup>−πζ/√(1−ζ²)</sup> %. The error of *y* is relative to the size of the response. Before version 1.99.2, with the same step for every damping, the error of *y* grew to 1.0 % for ζ = 0.1 and 2.0 % for ζ = 0.05 (the overshoot 1.1 and 1.3 points too large).

| Case | ζ of the dominant poles | m | h [s] | Max. error of y (relative) | Overshoot [%] app / exact | Rise time [s] app / exact | Settling time [s] app / exact |
|---|---|---|---|---|---|---|---|
| Integrator + 1st-order lag + P, ζ = 0.35 | 0.354 | 1 | 0.0075 | 0.26 % | 30.81 / 30.50 | 0.983 / 0.986 | 7.760 / 7.742 |
| Integrator + 1st-order lag + P, ζ = 0.16 | 0.158 | 5 | 0.0015 | 0.18 % | 60.70 / 60.47 | 0.366 / 0.367 | 7.324 / 7.317 |
| Integrator + 1st-order lag + P, ζ = 0.16, 100 s | 0.158 | 17 | 0.0015 | 0.18 % | 60.70 / 60.47 | 0.367 / 0.366 | 7.324 / 7.318 |
| Integrator + 1st-order lag + P, ζ = 0.10 | 0.1 | 13 | 0.00058 | 0.16 % | 73.09 / 72.92 | 0.221 / 0.221 | 7.686 / 7.677 |
| Integrator + 1st-order lag + P, ζ = 0.05 | 0.05 | 53 | 0.00014 | 0.14 % | 85.54 / 85.45 | 0.106 / 0.106 | 7.876 / 7.601 |
| 2nd-order (ζ = 0.2) + PI | 0.2 | 8 | 0.0019 | 0.07 % | 4.86 / 4.78 | 1.329 / 1.330 | 27.674 / 27.666 |

### Time response with dead time

| Case | h [s] | Max. error of y | Overshoot [%] app / exact | Settling time [s] app / exact |
|---|---|---|---|---|
| L = 0.5 (a whole number of substeps), P | 0.0050 | 5.2×10<sup>-4</sup> | 0.00 / 0.00 | — / — |
| L = 0.537 (not a whole number), P | 0.0050 | 5.3×10<sup>-4</sup> | 0.00 / 0.00 | — / — |
| Exercise 2: L = 1, T = 2, PI | 0.010 | 1.2×10<sup>-3</sup> | 2.55 / 2.49 | 8.792 / 8.757 |
| Exercise 3: L = 0.5, PID | 0.00038 | 8.3×10<sup>-4</sup> | 18.62 / 18.61 | 2.686 / 2.684 |

### Frequency response

| Case | Phase margin [°] app / exact | Gain margin [dB] app / exact | Ms app / exact |
|---|---|---|---|
| 1st-order lag + PID | 149.641 / 149.641 | — / — | 0.99999 / 0.99999 |
| 3rd-order lag + PID | 70.117 / 70.116 | 27.0606 / 27.0605 | 1.36560 / 1.36560 |
| 1st-order lag + dead time (L = 1) + PI | 71.037 / 71.038 | 10.8784 / 10.8786 | 1.47156 / 1.47156 |
| 2nd-order (ζ = 0.05) + P | 14.115 / 14.106 | — / — | 4.28068 / 4.28068 |
| 3rd-order lag + P, near instability | 2.168 / 2.166 | 0.5610 / 0.5606 | 31.00000 / 31.00000 |

### Polynomial roots

| Polynomial | Max. error of the roots |
|---|---|
| (s+1)^2 (a 2-fold root) | 7.6×10<sup>-10</sup> |
| (s+1)^3 (a 3-fold root) | 1.7×10<sup>-5</sup> |
| (s+1)^4 (a 4-fold root) | 3.1×10<sup>-4</sup> |
| (s+1)^6 (a 6-fold root) | 6.2×10<sup>-3</sup> |
| (s+1)^8 (a 8-fold root) | 2.7×10<sup>-2</sup> |
| (s+1)(s+2)…(s+10) | 4.4×10<sup>-10</sup> |
| (s+0.001)(s+1000) | 0 |
| s² + 2·0.9·s + 1 | 1.1×10<sup>-16</sup> |

### Discretization of the plant

| Plant | Max. error of the step response |
|---|---|
| 1/(s+1)^1 | 1.1×10<sup>-15</sup> |
| 1/(s+1)^3 | 3.7×10<sup>-15</sup> |
| 1/(s+1)^6 | 4.6×10<sup>-14</sup> |
| 1/(s+1)^10 | 2.4×10<sup>-14</sup> |

### Poles with dead time (third-order Padé approximation)

First-order lag 1/(*s*+1) with the dead time *L* and P control.

| L/T | K_P | Dominant pole: Padé | exact | Error |
|---|---|---|---|---|
| 0.2 | 1 | -2.7244 ± 0.0000j | -2.7244 ± 0.0000j | 3.8×10<sup>-7</sup> |
| 0.5 | 1 | -1.9042 ± 2.4288j | -1.9045 ± 2.4285j | 3.9×10<sup>-4</sup> |
| 1 | 1 | -0.6053 ± 1.7877j | -0.6050 ± 1.7882j | 6.1×10<sup>-4</sup> |
| 2 | 0.5 | -0.4307 ± 1.0356j | -0.4305 ± 1.0366j | 9.8×10<sup>-4</sup> |
| 3 | 0.5 | -0.2566 ± 0.7773j | -0.2557 ± 0.7780j | 1.2×10<sup>-3</sup> |

### Sine reference

First-order lag + PID; errors against |*T*(*j*ω)| and ∠*T*(*j*ω).

| Period [s] | Error of the amplitude ratio | Error of the phase difference [°] |
|---|---|---|
| 20 | 0.01 % | -0.01 |
| 5 | 0.02 % | -0.04 |
| 1 | 0.05 % | -0.13 |
| 0.3 | 0.75 % | -0.30 |

### Closed-loop frequency response

| Case | Mt app / exact | ωBW [rad/s] app / exact | max\|Gyd\| app / exact |
|---|---|---|---|
| 3rd-order lag + PID | 1.00000 / 1.00000 | 1.2768 / 1.2769 | 0.42862 / 0.42862 |
| 2nd-order (ζ = 0.05) + P | 4.08589 / 4.08589 | 1.9001 / 1.9001 | 8.17178 / 8.17178 |
| 1st-order lag + dead time (L = 1) + PI | 1.00000 / 1.00000 | 0.8095 / 0.8095 | 1.01044 / 1.01044 |
| Integrator + 1st-order lag + PD | 1.00000 / 1.00000 | 1.0926 / 1.0926 | 1.00000 / 1.00000 |

### Stable range of the gain factor k

The ranges of *k* (the controller multiplied by *k*; *k* = 1 is the setting) in which the closed loop is stable. The root locus covers 10⁻⁴ ≤ *k* ≤ 10⁴, so a range that goes on beyond 10⁴ is shown as ∞.

| Case | Routh–Hurwitz | Root locus | Exact | Largest error (Routh / locus) |
|---|---|---|---|---|
| 3rd-order lag + P (exact: 0 < k < 8) | 0 … 8 | 0 … 8 | 0 … 8 | 0 / 3.0×10<sup>-9</sup> |
| 3rd-order lag + PID | 0 … 22.5437 | 0 … 22.5437 | 0 … 22.5437 | 1.6×10<sup>-16</sup> / 1.9×10<sup>-9</sup> |
| Unstable 1st-order + P (exact: k > 2) | 2 … ∞ | 2 … ∞ | 2 … ∞ | 0 / 1.0×10<sup>-9</sup> |
| 1/(s(s+1)(s+2)) + PD | 0 … 45.0876 | 0 … 45.0876 | 0 … 45.0876 | 1.6×10<sup>-16</sup> / 1.9×10<sup>-9</sup> |
| 1st-order lag + dead time (L = 1) + P | 0 … 2.26272 | 0 … 2.26272 | 0 … 2.26183 | 4.0×10<sup>-4</sup> / 4.0×10<sup>-4</sup> |

### Steady-state error

The error constant of the type (*K*<sub>p</sub>, *K*<sub>v</sub> or *K*<sub>a</sub>), the error to the reference of that order (step, ramp, parabola) and the error to a unit step disturbance at the plant input.

| Case | Type | Error constant app / exact | Error to the reference app / exact | Error to a step disturbance app / exact |
|---|---|---|---|---|
| 1st-order lag + P (K_p = 2) | 0 / 0 | 2.000000 / 2.000000 | 0.333333 / 0.333333 | -0.333333 / -0.333333 |
| 3rd-order lag + PI (K_v = 0.5) | 1 / 1 | 0.500000 / 0.500000 | 2.000000 / 2.000000 | 0.000000 / 0.000000 |
| Integrator + 1st-order lag + PI (K_a = 0.5) | 2 / 2 | 0.500000 / 0.500000 | 2.000000 / 2.000000 | 0.000000 / 0.000000 |
| 1st-order lag + dead time (L = 1) + PI (K_v = 0.4) | 1 / 1 | 0.400000 / 0.400000 | 2.500000 / 2.500000 | 0.000000 / 0.000000 |

### Nyquist criterion

Every combination of the plant with P, PI, PD and PID control (*K*<sub>P</sub> from 0.1 to 30, *K*<sub>I</sub> = 0.5 *K*<sub>P</sub>, *K*<sub>D</sub> = 0.3 *K*<sub>P</sub>); cases with a closed-loop pole on the imaginary axis, where *N* is not defined, are left out.

| Plant | Cases | Z = N + P equal to the roots in the right half-plane | Left out (a pole on the axis) |
|---|---|---|---|
| 1st-order lag | 24 | 24 | 0 |
| 2nd-order (ζ = 0.2) | 24 | 24 | 0 |
| 3rd-order lag | 24 | 24 | 0 |
| Integrator + 1st-order lag | 24 | 24 | 0 |
| Unstable 1st-order | 21 | 21 | 3 |
| 1/(s(s+1)(s+2)) | 24 | 24 | 0 |
| (s+2)/((s−1)(s+3)) | 24 | 24 | 0 |
| (1−s)/((s+1)(0.1s+1)) | 24 | 24 | 0 |

### Straight-line approximation of the Bode plot

| Case | Break frequencies | Error of the break frequencies | Error of the gain asymptote [dB] | Error of the phase asymptote [°] |
|---|---|---|---|---|
| 3rd-order lag + P: a triple pole at 1 | 1 | 4.6×10<sup>-8</sup> | 1.2×10<sup>-6</sup> | 2.7×10<sup>-6</sup> |
| 2nd-order (ζ = 0.2, ωn = 2) + P | 2 | 0 | 0 | 0 |
| 1st-order lag (T = 0.5) + PI: zero 0.5, pole 2, integrator | 0.5, 2 | 0 | 7.1×10<sup>-15</sup> | 0 |
| (1−s)/((s+1)(0.1s+1)) + P: a zero in the right half-plane | 1, 10 | 0 | 3.6×10<sup>-15</sup> | 0 |

### Construction rules of the root locus

The values found by the app; the last column is the largest difference from the exact values.

| L(s) | Centroid | Breakaway / break-in (s, k) | Imaginary-axis crossings (ω, k) | Departure angle | Largest error |
|---|---|---|---|---|---|
| 1/(s(s+1)(s+2)) | -1.00000 | (-0.42265, 0.38490) | (1.41421, 6.00000) | — | 1.5×10<sup>-16</sup> |
| 1/(s(s²+2s+2)): departure from −1 + j | -0.66667 | — | (1.41421, 4.00000) | -45.000° | 2.2×10<sup>-16</sup> |
| (s+3)/(s(s+1)): breakaway and break-in | — | (-0.55051, 0.10102), (-5.44949, 9.89898) | — | — | 4.3×10<sup>-16</sup> |

## Limits and what to keep in mind

- **The time response is first-order accurate in the substep *h*.** The controller sees the output at the start of each substep and holds its output over it, so the error is proportional to *h*. The substep is chosen to keep it at about 0.3 % or less; shortening the simulation time makes *h* smaller.
- **Lightly damped loops.** Seeing the output once per substep acts like a delay of *h*/2, which lowers the damping a little (the phase at the crossover by about ω·*h*/2). With little damping this adds up over the many periods of the response, so the time step is made smaller in proportion to ζ below 0.7 (by 14 times for ζ = 0.05): the error stays within about 0.3 %, at the price of more steps (still at most 100 per recorded point). The settling time of a very lightly damped loop stays sensitive: its envelope crosses the ±2 % band slowly, so a tiny error can move the time by part of a period (4 % for ζ = 0.05).
- **Very long simulation times.** At most 100 substeps are used between two recorded points. When the simulation time is more than about 8000/ω (ω: the gain crossover frequency, or *N*), *h* becomes larger than the target and the error grows. For example, with a crossover at 10 rad/s, keep the simulation time below about 800 s.
- **Changes faster than the recorded points.** The response is recorded at 4000 points, so a change much faster than (simulation time)/4000 cannot be resolved, even with interpolation. For example, a rise time of 0.125 s simulated for 2000 s (a point every 0.5 s) is shown as about 0.41 s. Shorten the simulation time to see a fast response.
- **The plotted *u*.** The control input is shown at the recorded points, so a very short peak, such as the derivative kick that decays in about 1/*N*, may look lower than it is.
- **Repeated poles.** A pole repeated *k* times can only be computed to a few times 10⁻¹⁶ᐟᵏ (for example 2×10⁻⁵ for a triple pole, 3×10⁻² for an eightfold one), because a tiny rounding error in the coefficients moves such roots that much; their ζ and ωₙ are correspondingly approximate. An imaginary part below 10⁻⁴·(1 + |Re|) is shown as 0.
- **Dead time in the pole-zero map.** The poles, the root locus and the stable range of *k* use a third-order Padé approximation: the dominant poles are close (table above), but the actual system has infinitely many poles, and fast poles of the approximation have no exact counterpart. The Bode and Nyquist plots, the margins and the time response use the exact delay.
- **Frequency grid.** The margins are interpolated between 150 frequencies per decade (errors in the table above), and only the first crossing in the frequency range is reported.
- **The stable range of *k* with a dead time** comes from the Padé approximation, like the pole-zero map (0.04 % off for *L*/*T* = 1, and more for longer delays); the exact limit is the gain margin, read from the Bode or Nyquist plot. The root locus is followed for 10⁻⁴ ≤ *k* ≤ 10⁴ only.
- **The bandwidth** is interpolated linearly in dB between the grid points (within 2×10⁻⁴); a peak of |*G*<sub>yd</sub>| was taken at the grid points only before version 1.98.1, which could make it up to 1.6 % too small for a lightly damped loop (ζ = 0.05).
- **Nyquist count** is not given when *L*(*j*ω) passes through −1 (a closed-loop pole on the imaginary axis).
- **Repeated poles and zeros** in the straight-line approximation and the root-locus rules are grouped by distance (10⁻³), so their break frequencies are as accurate as their mean (5×10⁻⁸ for a triple root).
- **Saturation, anti-windup and noise** are simulated with the same steps, but they have no exact solution to compare with; the accuracy above refers to linear systems.

## Reproducing the evaluation

```
npm ci
npm run accuracy                  # prints the tables above (about 25 s)
node --test tests/accuracy.test.ts  # checks the bounds
```

The references are in `scripts/accuracy.ts`, independent of the simulator's own discretization: the plant and controller are taken from the app as transfer functions, and everything else is computed there.
