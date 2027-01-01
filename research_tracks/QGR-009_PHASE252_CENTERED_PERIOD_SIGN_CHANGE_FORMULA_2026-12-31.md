# Phase252 — exact centered period sign-change formula

For reduced n=d/g,m=15/g odd, index centered values in ascending progression x=(R/g+m−1)/2. Modulo m, increment W advances x by s=−n(m+1)/2 mod m (inverse of2). Set k=min(s,m−s); by reversing cyclic order if needed take positive step k. Positive and negative blocks each length(m−1)/2, separated by zero index. Direct positive→negative crossings k, reverse k−1, then deletion of zero reconnects one reverse crossing, total2k. Thus exact sign changes 2 min(s,m−s), verified seven odd d. No physical result.

สรุปไทย: จำนวนครั้งเปลี่ยนเครื่องหมายในคาบคำนวณจากระยะก้าวแบบโมดูลาร์ได้ตรง หลังตัดศูนย์ออกผลคือ 2 min(s,m−s) ไม่ใช่การวัดจริง.

Original [Phase251](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/d5ceee5d725d63bf85cbf60e03093061cf158433/research_tracks/QGR-009_PHASE251_PREFIX_SPAN_POSITIVE_MASS_EQUALITY_2026-12-31.md). Next exact one-run classifications by residue.

[Result](./QGR-009_PHASE252_CENTERED_PERIOD_SIGN_CHANGE_FORMULA_2026-12-31.json), `node scripts/qgr009_phase252_sign_change_formula.mjs`; V8 checked. Review pending.
