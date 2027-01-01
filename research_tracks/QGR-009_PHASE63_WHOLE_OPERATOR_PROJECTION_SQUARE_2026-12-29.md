# Phase 63 — Projection and square do not commute

For oscillator q=(a+a†)/√2, project onto levels0..N−1. Compute Pq²P using N+1 dimension (sufficient for two-step paths returning to P) and compare (PqP)². Difference is N/2 on the highest included level, zero elsewhere; verify N=2,3,5,8 in complete matrices. Boundary error matters when comparing projected operators, not a QPU or device test. R05 whole-operator context, no physical doctrine equivalence.

Source: KitvisetLabs R05 context-and-state/cost-service groups https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/cac198d9ae83e3177dd28c37276ab8e505702d34/research/integration/CROSS_PROJECT_INTEGRATION_R05.md ; project-owned Apache-2.0 where authorized; source-specific rights retained. ; David Tong Cambridge QM §2.2 oscillator https://www.damtp.cam.ac.uk/user/tong/qm/qmhtml/S2.html ; free scalar modes QFT §2.2 https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S2.html ; reference only, original matrix code.

[Structured result](QGR-009_PHASE63_WHOLE_OPERATOR_PROJECTION_SQUARE_2026-12-29.json). Reproduce: `node scripts/qgr009_phase63_projection_square.mjs`; V8 checked, independent review pending.
