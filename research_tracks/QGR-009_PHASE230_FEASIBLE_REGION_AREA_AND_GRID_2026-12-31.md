# Phase230 — exact feasible region area and half-grid

In Phase229 coordinates r=a+b and b, rectangular feasible region [0,3)×[0,3/2) has area9/2. Linear coordinate map determinant1 preserves area in (a,b). Convex certificate triangle a,b≥0,a+b≤1 has area1/2, so feasible region area outside it is4 (boundary lines have zero area). Half-grid exactly18 points in full region, 6 in convex triangle and 12 outside; count differs from area ratio. Complete grid certificate follows r2∈{0,…,5}, b2∈{0,1,2}, a2=r2−b2. No physical result.

สรุปไทย: พื้นที่คำตอบจริง 9/2 ขณะที่สามเหลี่ยมใบรับรองเชิงนูนมีพื้นที่ 1/2 บนตารางครึ่งหน่วยมี 18 จุด ผ่านนอกสามเหลี่ยม 12 จุด เป็นผลคณิตศาสตร์ล้วน.

Original [Phase229](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/296015fbe6083feaf9c7a03d58f0a3c3fee632ab/research_tracks/QGR-009_PHASE229_TWO_SIGNED_PARAMETER_REGION_2026-12-31.md). Next rational grid counts with boundary included/excluded.

[Result](./QGR-009_PHASE230_FEASIBLE_REGION_AREA_AND_GRID_2026-12-31.json), `node scripts/qgr009_phase230_area_grid.mjs`; V8 checked. Review pending.
