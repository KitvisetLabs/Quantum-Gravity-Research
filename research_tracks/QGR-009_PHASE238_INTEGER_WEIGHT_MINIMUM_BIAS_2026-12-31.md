# Phase238 — minimum attainable bias with integer weights

For nonnegative integer total W, choosing H integer closest to W/2 gives |2H−W|=0 for even W,1 for odd W. Thus minimum absolute bias is zero if d or W even, otherwise3/(2Wd). For tolerance1/10 and both odd, feasible iff Wd≥15; ties floor/ceil W/2 both attain absolute minimum. Exhaustive d,W1–15 (225 cases). No physical result.

สรุปไทย: น้ำหนักรวมคู่แบ่งครึ่งได้พอดี ส่วนกรณีทั้งตัวส่วนและน้ำหนักรวมคี่ อคติต่ำสุด 3/(2Wd) จึงผ่านเกณฑ์ 1/10 เมื่อ Wd≥15.

Original [Phase237](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/d2a571e5fb8b2646f2411e691b8648cfa7f6297d/research_tracks/QGR-009_PHASE237_WEIGHTED_GRID_BIAS_BOUND_2026-12-31.md). Next exact count of feasible integer H.

[Result](./QGR-009_PHASE238_INTEGER_WEIGHT_MINIMUM_BIAS_2026-12-31.json), `node scripts/qgr009_phase238_minimum_weight_bias.mjs`; V8 checked. Review pending.
