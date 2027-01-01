# Phase260 — unordered distinct run triples

k indexed runs, b long, k−b short. Unordered triples choose(k,3); all same-length count choose(b,3)+choose(k−b,3); mixed count difference. If k<3 denominator zero and fraction null. Seven finite list brute-force checks. This is deterministic combinatorial comparison only, not empirical distribution. No physical result.

สรุปไทย: ขยายจากคู่เป็นชุดสามตำแหน่งโดยไม่ซ้ำกัน คำนวณจำนวนชุดความยาวเหมือนกันทั้งหมดและชุดผสมตรงตามสูตรเลือก ถ้ามีไม่ถึงสามตำแหน่งต้องระบุไม่กำหนด.

Original [Phase259](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/58654fa84184606b5534a3d920e57a3e45ce5e17/research_tracks/QGR-009_PHASE259_UNORDERED_RUN_PAIR_COUNTS_2026-12-31.md). Next exact hypergeometric distribution of long count.

[Result](./QGR-009_PHASE260_UNORDERED_RUN_TRIPLE_COUNTS_2026-12-31.json), `node scripts/qgr009_phase260_triple_counts.mjs`; V8 checked. Review pending.
