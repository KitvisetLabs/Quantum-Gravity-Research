# Phase 66 — General finite power projected operator bound

A k-step path starting and ending in levels0..N−1 cannot exceed upper excursion floor(k/2), since reaching and returning each consume at least one step per level. Thus N+floor(k/2) levels suffice for Pq^kP. Test k2–8,N2/3/5 against one fewer and one extra level: all 21 one-fewer cases differ, all sufficient vs extra projections equal within tolerance. This theorem is for bounded polynomial order and oscillator nearest-neighbor ladder, not arbitrary operators or implementation.

Source: KitvisetLabs R06 context_and_operator_path / paired_denominator groups https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/c20c9b1d91e2487bfd1e787de0cae15bbaf5f733/research/integration/CROSS_PROJECT_INTEGRATION_R06.md ; project-owned Apache-2.0 where authorized; original source terms retained. ; David Tong Cambridge QM §2.2 oscillator https://www.damtp.cam.ac.uk/user/tong/qm/qmhtml/S2.html and QFT §2.2 free modes https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S2.html ; reference only, original path proof and computation.

[Structured result](QGR-009_PHASE66_WHOLE_OPERATOR_GENERAL_PATH_BOUND_2026-12-29.json). Reproduce: `node scripts/qgr009_phase66_projection_general_power.mjs`; V8 checked, independent review pending.
