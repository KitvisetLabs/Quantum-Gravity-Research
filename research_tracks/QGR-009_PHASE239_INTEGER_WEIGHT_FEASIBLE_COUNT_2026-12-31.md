# Phase239 — exact count of integer high-half weights

For tolerance1/10, total positive integer weight W, even d admits all W+1 high-half weights. Odd d admits |2H−W|≤K=floor(Wd/15); interval integer lower=max(0,ceil((W−K)/2)), upper=min(W,floor((W+K)/2)), count=max(0,upper−lower+1). Exhaustive d1–16,W1–32 gives512 controls against direct loop. No physical result.

สรุปไทย: นอกจากหาค่าต่ำสุดแล้ว คำนวณจำนวนค่าน้ำหนักจำนวนเต็มทั้งหมดที่ทำให้คลาดเคลื่อนไม่เกิน 1/10 ได้ตรงตามช่วงที่กำหนด.

Original [Phase238](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/5499624cdedf1af16b565a66768833cfa4bd7aa9/research_tracks/QGR-009_PHASE238_INTEGER_WEIGHT_MINIMUM_BIAS_2026-12-31.md). Next exact fraction of admissible integer weights.

[Result](./QGR-009_PHASE239_INTEGER_WEIGHT_FEASIBLE_COUNT_2026-12-31.json), `node scripts/qgr009_phase239_weight_count.mjs`; V8 checked. Review pending.
