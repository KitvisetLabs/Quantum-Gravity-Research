# Phase228 — exact feasible interval on signed line

Artificial s=3, n=ms+r+C t(1−t), t∈[0,1]. Using Phase227 vertices (0,0),(1,−4),(1,4) and weights (1,p,−p) yields r=0,C=−8p exactly. Min lower margin×4=min(0,C), min upper×4=12−max(0,C). Feasible iff C≥0 and C<12, equivalently −3/2<p≤0. Six exact quarter-step controls include both endpoints; lower endpoint fails strict upper, upper endpoint passes lower equality. Signed weights may accidentally satisfy constraints, but cannot inherit convex proof. No physical result.

สรุปไทย: สำหรับรูปแบบน้ำหนักที่กำหนด ช่วงคำตอบจริงคือ −3/2<p≤0 โดยขอบซ้ายไม่รวม ขอบขวารวม ไม่ได้อ้างผลกับน้ำหนักแบบอื่น.

Original mathematics [Phase227](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/a7ecc6ec5713cce07a9ff06a5966150521a9c926/research_tracks/QGR-009_PHASE227_SIGNED_WEIGHT_CONVEX_BOUNDARY_2026-12-31.md). Next two independent signed parameters.

[Result](./QGR-009_PHASE228_SIGNED_LINE_EXACT_INTERVAL_2026-12-31.json), `node scripts/qgr009_phase228_signed_interval.mjs`; V8 checked. Review pending.
