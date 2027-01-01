# QGR009 Phase127 — feasible finite-spectrum local interior minimum

Actual synthetic nonnegative six-value list (1,3,4,7,0,0) has p=15,q=75,r=435, p²=nq/2. Vary first three positive entries with last three fixed. Jacobian of q,r has independent rows (2,6,8),(3,27,48); cross product gives tangent (72,−72,36), nonzero derivative of p=36. Implicit function theorem gives local curve of positive first three entries at fixed q,r with p changing on both sides. W derivative zero at p15, second derivative180>0, so W has strict local minimum along actual finite nonnegative spectra. Exact integer gradient checks; no numerical construction of neighboring points claimed. This strengthens Phase126, which had only necessary gates. No physical evidence. Next explicit local numerical witnesses with residual bounds.

Source: Original finite theoretical algebra Phase126 necessary moment gates; David Tong [QM §2.2](https://www.damtp.cam.ac.uk/user/tong/qm/qmhtml/S2.html) reference only.

[Structured result](QGR-009_PHASE127_FEASIBLE_SPECTRUM_LOCAL_INTERIOR_MINIMUM_2026-12-30.json), reproduce `node scripts/qgr009_phase127_feasible_spectrum_local_min.mjs`; V8 verified, independent review pending.
