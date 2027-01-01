# Phase222 — signed step slope and curvature control

Artificial n=ms+r+Ct(1−t), s=S+qt, t∈[0,1]; require S>0,S+q>0. Lower margin min×4=4r+min(C,0). Upper min vertex iff C>0 and −C<q<C with numerator4C(S−r)−(C−q)^2 over4C; otherwise min endpoint min(S−r,S+q−r). Eight exact sign-slope cases: four pass, two upper fail, one lower fails, one invalid step domain. For q=−u,C=4u, r=S−25u/16−1 passes; equality fails at interior5/8. No physical evidence; mathematical toy only.

สรุปไทย: เมื่อความชันตัวหารเป็นลบต้องตรวจโดเมนบวกก่อน และเลือกจุดต่ำสุดของเกณฑ์ตามตำแหน่งจุดยอดหรือจุดปลายที่ถูกต้อง.

Original arithmetic from [Phase221](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/92cbe02c0e27c11c76ad56bbe6414164d774c2e8/research_tracks/QGR-009_PHASE221_SIGNED_CURVATURE_BOUNDARY_2026-12-31.md). [Result](./QGR-009_PHASE222_SIGNED_SLOPE_CURVATURE_CONTROL_2026-12-31.json), `node scripts/qgr009_phase222_slope.mjs`; V8 checked. Next proof of generalized interval with correlated affine step. Review pending.
