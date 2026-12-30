# QGR009 Phase184 — finer exact second-order enclosures

Increase integer scale to 10^50 and compute exact rational sign brackets for ε=10^-8,10^-10,10^-12. Retain numerator/denominator for coefficient bounds after subtracting first-order term. This avoids floating subtraction cancellation and checks much smaller ε independently from Phase182/183. Decimal presentations may collapse endpoints to identical double values; exact fractions retained, not claim exact equality. Pure math only. Next explicit rational enclosure of symbolic coefficient and convergence error.

Source: Original integer-scaled local cubic bisection from Phase183, finer independent precision grid; David Tong [QM sec2](https://www.damtp.cam.ac.uk/user/tong/qm/qmhtml/S2.html) reference only, rights not established.

[Structured result](QGR-009_PHASE184_COMMON_SHIFT_SECOND_ORDER_FINE_SCALE_ENCLOSURE_2026-12-30.json), reproduce `node scripts/qgr009_phase184.mjs`; V8 independently evaluated, independent review pending.
