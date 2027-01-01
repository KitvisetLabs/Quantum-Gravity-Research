# Phase240 — admissible integer weight fraction convergence

For even d or odd d≥15 all W+1 integer high-half weights are admitted at tolerance1/10. For odd d<15, limiting fraction is d/15 as W grows. Count lies between K and K+1 with K=floor(Wd/15) (possible zero), so absolute error of count/(W+1) from d/15 ≤2/(W+1). Verify 512 cases d1–16,W1–32 by independent enumeration. This is deterministic counting proportion, not observed probability. No physical result.

สรุปไทย: คำนวณสัดส่วนค่าน้ำหนักที่ผ่านเกณฑ์เมื่อจำนวนเต็มเพิ่มขึ้น พร้อมขอบความคลาดเคลื่อน ไม่ใช่ความน่าจะเป็นจากการทดลองจริง.

Original [Phase239](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/c83dfbe558cca1355b88c8bef0c751af1af4e161/research_tracks/QGR-009_PHASE239_INTEGER_WEIGHT_FEASIBLE_COUNT_2026-12-31.md). Next tighter asymmetric error bound.

[Result](./QGR-009_PHASE240_ADMISSIBLE_WEIGHT_FRACTION_BOUND_2026-12-31.json), `node scripts/qgr009_phase240_weight_fraction.mjs`; V8 checked. Review pending.
