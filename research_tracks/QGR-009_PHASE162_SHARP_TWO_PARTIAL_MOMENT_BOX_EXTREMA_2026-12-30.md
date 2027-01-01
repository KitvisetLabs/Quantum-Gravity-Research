# QGR009 Phase162 — attainable sharp box extrema

Under Phase161 coordinate constraints, e3 increases strictly with q1 and decreases with q2: derivatives (q1²−q2)/2>0 and −q1/2<0. For the minimum Δe3 choose q1A≤q1B and q2A≥q2B (otherwise swapping that coordinate strictly improves the objective); increase differences to r1,r2, possible within both intervals. Write q1B=x, q1A=x−r1, q2B=y, q2A=y+r2. The numerator is −3r1x²+3r1²x−r1³+3r1y−3r2(x−r1)+2Δq3. It decreases in x, increases in y and Δq3, so the exact minimum is at x=70.1,y=1413,Δq3=10. The maximum follows by swapping A/B and taking Δq3=14. The attained endpoints sharpen Phase161 lower bound, with sign positive at r1=.0011 and negative at .0012 for r2=.04. Exact endpoint plus sampled coordinate controls; the theorem is abstract and does not establish realizable physical spectra. Next: use moment feasibility inequalities as a separate gate.

Source: Original exact Newton-identity algebra; prior Phase161 coordinate box. Conceptual reference David Tong [QM section 2](https://www.damtp.cam.ac.uk/user/tong/qm/qmhtml/S2.html), reference-only, license not established.

[Structured result](QGR-009_PHASE162_SHARP_TWO_PARTIAL_MOMENT_BOX_EXTREMA_2026-12-30.json), reproduce `node scripts/qgr009_phase162.mjs`; V8 independently evaluated, independent review pending.
