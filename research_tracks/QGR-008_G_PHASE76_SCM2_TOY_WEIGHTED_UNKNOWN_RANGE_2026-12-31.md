# Phase76 SCM — weighted unknown range, not observed outcome

Eight toy conditional-value cases. Independently frozen weights1,3,2, mask true,false,true, values2,null,4 and hypothetical missing bound[0,5]. Exact/copy scope yields conditional weighted range [10/6,25/6], never actual observation; zero-fill, changed bound, omitted unknown, changed mask, changed bound minimum and known value hold. Unknown range assumption not verified. Zero independent measurements, no sensing, surveillance, entity or communication evidence.

สรุปไทย: ถ้ากำหนดขอบเขตสมมติของค่าที่หายไว้ จะคำนวณช่วงค่าเฉลี่ยได้ แต่ไม่ใช่ค่าที่วัดจริง และการเปลี่ยนขอบเขตหรือเติมศูนย์ต้องระงับ.

Original toy [Phase75](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/b2e57f03a4e97a4df2fae2f5f3f51490edba870f/research_tracks/QGR-008_G_PHASE75_SCM2_TOY_WEIGHTED_COVERAGE_SCOPE_2026-12-31.md), [SCM roadmap](https://github.com/KitvisetLabs/UQPU-GPU-Replacement-Research/blob/fb09bdafd0252a0fcbeb783e54f672b889d29736/docs/SCM_RESEARCH_PROGRAM_AND_EVIDENCE_ROADMAP_2026-09-27.md). Next conditional range vs threshold classification.

[Result](./QGR-008_G_PHASE76_SCM2_TOY_WEIGHTED_UNKNOWN_RANGE_2026-12-31.json), `node scripts/qgr008g_phase76_weighted_range.mjs`; V8 checked. Review pending.
