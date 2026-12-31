# Phase233 — translated rational-grid offset counts

For translated grid r=(i+α)/d, b=(j+β)/d, α,β∈[0,1), the half-open feasible rectangle [0,3)×[0,3/2) has exactly 3d ceil(3d/2−β) points. Independent α has no effect. For even d all β yield same count; odd d gives high branch β<1/2 and low branch β≥1/2, boundary included in low due strict upper. Exact quarter offsets α,β∈{0,1/4,1/2,3/4} and d1–8 verified 128 cases. No physical result.

สรุปไทย: เลื่อนกริดแล้วจำนวนจุดแกว่งเฉพาะกรณีตัวส่วนคี่ ขอบที่ครึ่งหน่วยต้องนับตามเงื่อนไขไม่รวมขอบบน เป็นคณิตศาสตร์ล้วน.

Original [Phase232](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/6331f1d77c9636cb7eadeb92433b7c97e00daa1c/research_tracks/QGR-009_PHASE232_GRID_AREA_PARITY_ERROR_2026-12-31.md). Next averaging two complementary offsets.

[Result](./QGR-009_PHASE233_TRANSLATED_GRID_OFFSET_COUNT_2026-12-31.json), `node scripts/qgr009_phase233_grid_offsets.mjs`; V8 checked. Review pending.
