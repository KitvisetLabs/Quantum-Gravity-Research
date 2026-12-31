# Phase244 — minimal signed-error numerator period

For odd d<15 let g=gcd(d,15), m=15/g and increment d/g. Both m and increment are odd; K increases exactly d/g when W→W+m, preserving relative parity, so C advances d/g. Signed error numerator repeats. Any integer universal period p must satisfy 15(C(W+p)−C(W))=dp, hence 15 divides dp and p≥m. Thus minimal positive universal period m. Verify seven odd d and W1–64 (448 cases), plus all shorter divisibility negatives. No physical result.

สรุปไทย: คาบที่สั้นที่สุดของตัวเศษความคลาดเคลื่อนคือ 15/gcd(d,15) พิสูจน์จากเงื่อนไขการหารลงตัวและคาบที่สร้างได้จริง.

Original [Phase243](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/788601a667daec974a4d55d4eab6a23fd217918e/research_tracks/QGR-009_PHASE243_ADMISSIBLE_WEIGHT_PERIODICITY_2026-12-31.md). Next exact mean signed numerator per period.

[Result](./QGR-009_PHASE244_MINIMAL_WEIGHT_PERIOD_2026-12-31.json), `node scripts/qgr009_phase244_minimal_period.mjs`; V8 checked. Review pending.
