# Phase265 — finite sample binomial inversion

Given binomial moment sums M_j=Σ_x choose(x,j)N_x, recover counts N_x=Σ_{j≥x}(−1)^(j−x)choose(j,x)M_j. This follows by expanding Σ_j M_j(z−1)^j into the generating polynomial Σ_x N_x z^x. Exact integer inversion reproduces the independently enumerated counts for all q and seven odd d. No measured uncertainty.

สรุปไทย: กู้แจกแจงจำนวนช่วงยาวจากโมเมนต์ทวินามด้วยการกลับผลรวมสลับเครื่องหมาย ตรวจสอบด้วยการนับตรง.

Original [Phase264](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/de13e3949e9170cc1eb48d639273a21422f6ea38/research_tracks/QGR-009_PHASE264_GENERAL_SAMPLE_FACTORIAL_MOMENTS_2026-12-31.md). Next polynomial values and symmetry.

[Result](./QGR-009_PHASE265_SAMPLE_BINOMIAL_INVERSION_2026-12-31.json), `node scripts/qgr009_phase265_binomial_inversion.mjs`; V8 checked. Review pending.
