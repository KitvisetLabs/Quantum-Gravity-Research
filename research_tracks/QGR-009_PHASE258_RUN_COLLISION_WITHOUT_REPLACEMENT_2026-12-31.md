# Phase258 — run-length comparison without replacement

From k sign runs, b long, k−b short, ordered distinct-index pairs total k(k−1), different lengths2b(k−b). Fraction without replacement equals previous with-replacement fraction multiplied by k/(k−1) if k>1. For k=1 denominator zero, mark null, not zero probability. Verify seven deterministic lists by enumeration. No physical or empirical result.

สรุปไทย: เมื่อเลือกคู่โดยไม่ซ้ำตำแหน่ง ตัวส่วนเปลี่ยนเป็น k(k−1) ส่วนกรณี k=1 ไม่มีคู่ให้เลือก จึงไม่ใช้ศูนย์แทนค่าที่ไม่กำหนด.

Original [Phase257](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/a51f9b498c84caf512ed3d14e50085aeb29e67f3/research_tracks/QGR-009_PHASE257_SIGN_RUN_LENGTH_COLLISION_FRACTION_2026-12-31.md). Next unordered pair counting equality.

[Result](./QGR-009_PHASE258_RUN_COLLISION_WITHOUT_REPLACEMENT_2026-12-31.json), `node scripts/qgr009_phase258_without_replacement.mjs`; V8 checked. Review pending.
