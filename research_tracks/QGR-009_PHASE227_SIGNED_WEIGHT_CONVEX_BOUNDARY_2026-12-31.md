# Phase227 — signed weights and convex boundary

For toy n=ms+r+C t(1−t), s=3, use vertices (r,C)=(0,0),(1,−4),(1,4). Exact weights w/2. Vertex and edge with zero weights pass; signed weights (2,1,−1)/2 yield r=0,C=−4 lower×8=−8; (−4,3,3)/2 yield r=3,C=0 upper×8=0, strict failure. The wrong sum case (1,1,1)/2 is held without classification. All vertices individually satisfy constraints but signed combinations need not. Pure mathematical example, no physical result.

สรุปไทย: น้ำหนักศูนย์ใช้ได้ แต่ค่าน้ำหนักติดลบแม้รวมเป็นหนึ่งอาจทำให้ขอบล่างผิดหรือขอบบนเท่ากับศูนย์ ไม่รับรองกรณีผลรวมน้ำหนักผิด.

Original arithmetic from [Phase226](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/5cb45f9be43786deab2c56a3be323964e115ee06/research_tracks/QGR-009_PHASE226_CONVEX_HULL_PARAMETER_CONTROL_2026-12-31.md). Next exact feasible interval on signed line.

[Result](./QGR-009_PHASE227_SIGNED_WEIGHT_CONVEX_BOUNDARY_2026-12-31.json), `node scripts/qgr009_phase227_weights.mjs`; V8 checked. Review pending.
