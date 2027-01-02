# SPDX-License-Identifier: Apache-2.0
# Copyright 2026 Masanobu Koga
"""Reference values for the comparison of SigmaOmega with python-control and slycot (SLICOT).

Run with `npm run reference` (needs `pip install control slycot`): scripts/reference.ts writes the open loops L(s) of
the cases of tests/reference/cases.ts into cases.json, and this script writes values.json. Both are committed: the
tests and `npm run accuracy` need no Python.

For each loop: the stability margins (control.stability_margins), the peaks Ms = max |1/(1 + L)| and
Mt = max |L/(1 + L)| (on 200 000 frequencies, refined by scipy.optimize.minimize_scalar), the closed-loop poles
(numpy.roots of den + num), the steady-state error 1 - T(0), and the measures of the unit step response of T relative
to r = 1 (control.step_response on 2 000 001 points; the crossings interpolated linearly, the peak by a parabola)."""
import json, os
import numpy as np
import scipy
import scipy.optimize
import control as ct

HERE = os.path.dirname(os.path.abspath(__file__))


def peak(f, lo=-4, hi=4):
    ws = np.logspace(lo, hi, 200_001)
    v = f(ws)
    k = int(np.argmax(v))
    if 0 < k < len(ws) - 1:
        r = scipy.optimize.minimize_scalar(lambda x: -f(np.array([10 ** x]))[0],
                                           bounds=(np.log10(ws[k - 1]), np.log10(ws[k + 1])), method="bounded",
                                           options={"xatol": 1e-14})
        return float(max(v[k], -r.fun))
    return float(v[k])


def metrics(T, y):
    k = int(np.argmax(y))
    mx = y[k]
    if 0 < k < len(y) - 1:
        c = y[k + 1] - 2 * y[k] + y[k - 1]
        if c < 0:
            mx = y[k] - (y[k + 1] - y[k - 1]) ** 2 / (8 * c)

    def cross(v):
        i = int(np.argmax(y >= v))
        if y[i] < v:
            return None
        return float(T[i - 1] + (v - y[i - 1]) / (y[i] - y[i - 1]) * (T[i] - T[i - 1])) if i > 0 else 0.0
    t10, t90 = cross(0.1), cross(0.9)
    out = np.nonzero(np.abs(y - 1) > 0.02)[0]
    ts = None
    if len(out) == 0:
        ts = 0.0
    elif out[-1] < len(y) - 1:
        j = out[-1]
        lv = 1.02 if y[j] > 1 else 0.98
        ts = float(T[j] + (y[j] - lv) / (y[j] - y[j + 1]) * (T[j + 1] - T[j]))
    return {"os": float(max(0.0, (mx - 1) * 100)), "rise": t90 - t10 if t10 is not None and t90 is not None else None,
            "ts": ts, "dt": float(T[1] - T[0])}


def case(k):
    num, den = np.array(k["num"], dtype=float), np.array(k["den"], dtype=float)
    L = ct.tf(num, den)
    gm, pm, sm, wpc, wgc, wms = ct.stability_margins(L)
    Lw = lambda w: np.asarray(L(1j * w), dtype=complex)
    chr_ = np.polyadd(den, num)
    T = ct.feedback(L, 1)
    t = np.linspace(0, k["Tsim"], 2_000_001)
    y = ct.step_response(T, t).outputs
    fin = lambda x: float(x) if np.isfinite(x) else None
    return {"name": k["name"],
            "gm": fin(20 * np.log10(gm)) if np.isfinite(gm) else None, "wpc": fin(wpc), "pm": fin(pm), "wgc": fin(wgc),
            "ms": peak(lambda w: 1 / np.abs(1 + Lw(w))), "mt": peak(lambda w: np.abs(Lw(w) / (1 + Lw(w)))),
            "poles": [[float(z.real), float(z.imag)] for z in np.roots(chr_)],
            "sse": float(1 - ct.dcgain(T)),
            "step": metrics(t, y)}


cases = json.load(open(os.path.join(HERE, "cases.json")))
values = {"versions": {"control": ct.__version__, "slycot": __import__("slycot").__version__,
                       "numpy": np.__version__, "scipy": scipy.__version__},
          "cases": [case(k) for k in cases]}
with open(os.path.join(HERE, "values.json"), "w") as f:
    json.dump(values, f, indent=1)
    f.write("\n")
print("wrote tests/reference/values.json:", ", ".join(k["name"] for k in cases))
