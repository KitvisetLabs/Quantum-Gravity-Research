# Phase254 — exact sign-run length distribution

After deleting zero, cyclic positive and negative intervals each h=(m−1)/2 points. Rotate in the shorter stride k=min(s,m−s), 1≤k≤h (reversing traversal if needed). Each sign interval entered at its first k positions; successive k-step visits within it give run lengths floor(h/k) or ceil(h/k). Thus k runs per sign, h mod k long runs, remainder short; zero deletion joins opposite signs, not same. Verify all seven odd d. No physical result.

สรุปไทย: จำนวนจุดบวกและลบต่อช่วงแจกแจงได้ด้วยผลหารและเศษของ h/k พอดี เป็นสูตรความยาวช่วงเครื่องหมาย ไม่ใช่การวัดจริง.

Original [Phase253](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/b9e2e9fd384f6fd33b7f0f2b10cd7965598c4690/research_tracks/QGR-009_PHASE253_ONE_RUN_REDUCED_RESIDUE_CLASS_2026-12-31.md). Next exact squared run-length sum.

[Result](./QGR-009_PHASE254_CENTERED_PERIOD_SIGN_RUN_LENGTHS_2026-12-31.json), `node scripts/qgr009_phase254_run_lengths.mjs`; V8 checked. Review pending.
