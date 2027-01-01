# Phase210 — asymmetric remainder criterion

Let q=2138394E, denominator step=(width+1)q for one-sided widening. Upper numerator U, lower U−q. For U−q nonnegative, floor multiplier split exactly iff U mod step<q (since q≤step). Verify at new e=14,18,22,26 and k7541,15081,15082,22621,22622, 40 finite style-scale checks. Eight splits agree; e14 k22621 and e22 k22622 both styles split. No extra physical or general precision claim; arithmetic criterion on declared positive domain only.

Original arithmetic from [Phase209](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/524d7006ce1a11417a36963aa54688b2d3d237c1/research_tracks/QGR-009_PHASE209_ASYMMETRIC_MULTIPLIER_SPLIT_2026-12-31.md). [Result](./QGR-009_PHASE210_ASYMMETRIC_REMAINDER_CRITERION_2026-12-31.json), `node scripts/qgr009_phase210_remainder.mjs`; V8 verified. Next generalize criterion for multiple tick widths. Review pending.
