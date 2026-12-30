# QGR009 Phase182 — numeric check of second-order coefficient

Bisection local cubic positive/negative offsets separately using Phase175 bracket; calculate (v−u−ε/(6K²))/ε² at ε=1,.1,.01. These floating results agree with Phase181 limit to within 0.1% for tested cases. Not a rigorous error certificate on the computed floating numbers; cancellation worsens for very small ε. Preserve symbolic proof separately. Pure math only. Next interval arithmetic or higher precision.

Source: Original numeric bisection check against Phase181 symbolic limit; David Tong [QM sec2](https://www.damtp.cam.ac.uk/user/tong/qm/qmhtml/S2.html) conceptual reference only; rights not established.

[Structured result](QGR-009_PHASE182_COMMON_SHIFT_SECOND_ORDER_NUMERIC_CHECK_2026-12-30.json), reproduce `node scripts/qgr009_phase182.mjs`; V8 independently evaluated, independent review pending.
