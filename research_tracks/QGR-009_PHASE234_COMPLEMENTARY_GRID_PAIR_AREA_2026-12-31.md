# Phase234 — exact area via complementary translated grids

For offset β in [0,1), take partner β′=(β+1/2) mod1. Previous count N=3d ceil(3d/2−β). If d even both counts are9d²/2; if odd the half-offset partner occupies the opposite high/low branch and sum9d². Hence pair-average normalized count exactly9/2 for every positive integer d, including the strict upper boundary β=1/2. Independent α irrelevant. Verify 128 exact cases d1–16 and eighth offsets. No physical result.

สรุปไทย: ใช้กริดสองชุดที่เหลื่อมกันครึ่งหน่วยแล้วค่าเฉลี่ยจำนวนจุดต่อพื้นที่กริดเท่ากับพื้นที่จริง 9/2 พอดี แม้ตัวส่วนเป็นเลขคี่.

Original [Phase233](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/6e6c7fbd78c5facb063ca4e179ae1658990a4b41/research_tracks/QGR-009_PHASE233_TRANSLATED_GRID_OFFSET_COUNT_2026-12-31.md). Next non-complementary offset counterexample.

[Result](./QGR-009_PHASE234_COMPLEMENTARY_GRID_PAIR_AREA_2026-12-31.json), `node scripts/qgr009_phase234_complementary_offsets.mjs`; V8 checked. Review pending.
