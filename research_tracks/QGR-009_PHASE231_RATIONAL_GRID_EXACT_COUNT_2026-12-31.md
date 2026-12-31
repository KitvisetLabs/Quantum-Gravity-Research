# Phase231 — general rational grid exact count

In Phase230 coordinates r=a+b,b, grid denominator d≥1 yields integer R=dr∈[0,3d) and B=db∈[0,3d/2). Exact feasible count 3d ceil(3d/2), including lower boundaries and excluding upper. Convex certificate triangle count (d+1)(d+2)/2. If both strict upper edges mistakenly included, count becomes (3d+1)(floor(3d/2)+1); parity matters at b upper edge. Exhaustive independent loops verify d=1…8. No physical result.

สรุปไทย: จำนวนจุดกริดคำนวณได้ตรงโดยคำนึงถึงขอบบนแบบไม่รวม และจำนวนจุดในสามเหลี่ยมใบรับรองต่างกัน ไม่ใช่การวัดทางฟิสิกส์.

Original [Phase230](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/619b999bfeafbc1bd439e26d051b8f94a7aa4f63/research_tracks/QGR-009_PHASE230_FEASIBLE_REGION_AREA_AND_GRID_2026-12-31.md). Next exact normalized count error by parity.

[Result](./QGR-009_PHASE231_RATIONAL_GRID_EXACT_COUNT_2026-12-31.json), `node scripts/qgr009_phase231_rational_grid.mjs`; V8 checked. Review pending.
