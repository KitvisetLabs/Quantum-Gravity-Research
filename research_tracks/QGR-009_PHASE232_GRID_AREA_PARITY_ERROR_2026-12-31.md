# Phase232 — parity error in normalized grid count

For d≥1, full feasible count N=3d ceil(3d/2). Grid density N/d²=9/2 exactly for even d, and9/2+3/(2d) for odd d; density approaches area but is not identical at odd resolution. Erroneously including both upper edges adds (9d+2)/2 points if d even, or (3d+1)/2 if odd because the odd b-upper edge has no grid points. Exact integer expressions verified d=1…16. No physical result.

สรุปไทย: ความคลาดเคลื่อนจากกริดขึ้นกับเลขคู่หรือคี่ของตัวส่วน และการเปิดขอบบนผิดทำให้จำนวนเพิ่มต่างกัน เป็นผลคณิตศาสตร์ล้วน.

Original [Phase231](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/2a57aaf88be5393f31a447b44d9fc22da567e714/research_tracks/QGR-009_PHASE231_RATIONAL_GRID_EXACT_COUNT_2026-12-31.md). Next translated grid offsets exact counts.

[Result](./QGR-009_PHASE232_GRID_AREA_PARITY_ERROR_2026-12-31.json), `node scripts/qgr009_phase232_grid_parity.mjs`; V8 checked. Review pending.
