# Phase241 — asymmetric finite-grid fraction error bounds

For odd d<15 set p=d/15 and K=floor(pW), admissible integer count C∈{K,K+1}. Since pW−1<K≤pW, error E=C/(W+1)−p satisfies −(1+p)/(W+1)<E≤(1−p)/(W+1). Tighter signed bounds than previous symmetric 2/(W+1). Verify all odd d1–13,W1–64 (448 exact controls). No physical result.

สรุปไทย: ขอบเขตคลาดเคลื่อนด้านบวกและลบไม่สมมาตรกัน คำนวณได้แคบกว่าขอบเดิมโดยใช้การปัดลงของจำนวนจุดกริด.

Original [Phase240](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/2cccbb151f2588c337c0f5a53802c7d9a0d9df7b/research_tracks/QGR-009_PHASE240_ADMISSIBLE_WEIGHT_FRACTION_BOUND_2026-12-31.md). Next parity exact count formula.

[Result](./QGR-009_PHASE241_ADMISSIBLE_WEIGHT_ASYMMETRIC_ERROR_2026-12-31.json), `node scripts/qgr009_phase241_asymmetric_error.mjs`; V8 checked. Review pending.
