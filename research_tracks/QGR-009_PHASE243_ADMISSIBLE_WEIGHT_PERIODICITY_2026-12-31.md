# Phase243 — exact period in integer weight count

For fixed odd d<15, K=floor(Wd/15); W→W+15 increases K by d. Both odd increments flip parity, so same-parity indicator unchanged. Therefore C(W+15)=C(W)+d, and signed density error numerator 15C−d(W+1) repeats exactly after15 even though denominator grows. Verify 448 cases (odd d1–13,W1–64). No physical result.

สรุปไทย: เมื่อเพิ่ม W ทีละ 15 จำนวนค่าที่ผ่านเพิ่ม d พอดี และตัวเศษความคลาดเคลื่อนวนซ้ำเป็นคาบ 15 แต่ตัวส่วนโตขึ้น จึงเป็นผลคณิตศาสตร์ล้วน.

Original [Phase242](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/8995ec33bbcf130026e655d763c40561a672a133/research_tracks/QGR-009_PHASE242_ADMISSIBLE_WEIGHT_PARITY_COUNT_2026-12-31.md). Next minimal period 15/gcd(d,15).

[Result](./QGR-009_PHASE243_ADMISSIBLE_WEIGHT_PERIODICITY_2026-12-31.json), `node scripts/qgr009_phase243_weight_periodicity.mjs`; V8 checked. Review pending.
