# Phase250 — exact attainable prefix span

Any zero-sum period has contiguous cyclic block sum equal to a difference of prefix values; choose start at minimum prefix and end at maximum, wrapping if necessary. This block attains positive span; reverse attains negative span. Thus prefix span is exact supremum over arbitrary contiguous blocks, not just a bound. For each of seven odd d record start/end/length and compare positive-mass bound; no physical result.

สรุปไทย: เลือกจุดเริ่มที่ผลรวมสะสมต่ำสุดและปลายที่สูงสุดได้ช่วงที่บรรลุขอบเขตพอดี จึงเป็นค่ามากสุดจริงของลำดับคณิตศาสตร์นี้.

Original [Phase249](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/df088d79e343bdd420d3d340f4412b1bb435a1b0/research_tracks/QGR-009_PHASE249_CENTERED_PERIOD_PREFIX_BOUND_2026-12-31.md). Next span normalized by period and gcd.

[Result](./QGR-009_PHASE250_PREFIX_SPAN_ATTAINABILITY_2026-12-31.json), `node scripts/qgr009_phase250_span_attainment.mjs`; V8 checked. Review pending.
