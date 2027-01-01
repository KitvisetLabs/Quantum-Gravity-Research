# SCM separate B: toy digest collision versus exact bytes

Ordinary synthetic control deliberately uses weak sum-mod256 to force collisions across differing scopes and partitions; digest equality alone fails, exact canonical bytes reject both. Two policy passes, no actual evidence or cryptographic guarantee. Next collision under declared independent algorithm id. 

สรุปไทย: ทำให้แฮชสมมติชนกันโดยตั้งใจเพื่อทดสอบว่าต้องตรวจข้อความตรงกันด้วย ไม่ใช่ผลทดลอง.

[Result](QGR-008_G_PHASE152_SCM2_TOY_CONTEXT_DIGEST_COLLISION_2026-12-31.json), `node scripts/qgr008g_phase152_context_digest_collision.mjs`; V8 checked.
