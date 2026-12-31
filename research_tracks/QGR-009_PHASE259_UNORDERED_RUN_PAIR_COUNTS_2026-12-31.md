# Phase259 — unordered distinct run pairs

For k distinct indexed runs, b long and k−b short, unordered pair count choose(k,2)=k(k−1)/2. Different lengths b(k−b); same lengths choose(b,2)+choose(k−b,2). Fraction equals ordered no-replacement fraction because both counts halve. k=1 has undefined fraction. Exhaustive seven finite cases. No physical or empirical result.

สรุปไทย: เมื่อนับคู่แบบไม่เรียงลำดับ จำนวนคู่ลดครึ่งหนึ่งแต่สัดส่วนคู่ความยาวต่างกันไม่เปลี่ยน ส่วนกรณีไม่มีคู่ต้องระบุว่าไม่กำหนด.

Original [Phase258](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/d5c9eed23df9ed55d49ef0cb436a10e8fcc8a616/research_tracks/QGR-009_PHASE258_RUN_COLLISION_WITHOUT_REPLACEMENT_2026-12-31.md). Next exact triple counts.

[Result](./QGR-009_PHASE259_UNORDERED_RUN_PAIR_COUNTS_2026-12-31.json), `node scripts/qgr009_phase259_unordered_pairs.mjs`; V8 checked. Review pending.
