# Phase261 — exact triple long-run count distribution

k deterministic indexed runs, b long. Number of unordered distinct triples with exactly j long values is choose(b,j)choose(k−b,3−j), j=0…3. Sum choose(k,3) via partition by j; undefined fraction if k<3. Verify all seven odd d by explicit loops. This is a finite combinatorial sampling model, not an empirical probability. No physical result.

สรุปไทย: แจกแจงจำนวนชุดสามตำแหน่งที่มีช่วงยาว j ชุดได้ด้วยสูตรเลือกสองกลุ่ม และตรวจผลรวมกับจำนวนชุดทั้งหมด ไม่ใช่ความน่าจะเป็นจากการวัดจริง.

Original [Phase260](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/f9c843a8bbee76f0306b50cd306f85aa83776d31/research_tracks/QGR-009_PHASE260_UNORDERED_RUN_TRIPLE_COUNTS_2026-12-31.md). Next exact mean and variance of j.

[Result](./QGR-009_PHASE261_RUN_TRIPLE_LONG_COUNT_DISTRIBUTION_2026-12-31.json), `node scripts/qgr009_phase261_triple_distribution.mjs`; V8 checked. Review pending.
