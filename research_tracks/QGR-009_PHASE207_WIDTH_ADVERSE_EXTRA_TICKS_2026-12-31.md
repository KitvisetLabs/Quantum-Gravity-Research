# Phase207 — adverse extra-tick interval widening

At e=13,17,21,25, P=k10^(2e+11) for k7541,15081,22622,30163, compare exact gate on original and deliberately widened intervals (subtract one tick from lower, add one to upper). Direct width1→3, paired2→4. At previous passing k7541 direct and15081 paired, widened both reject. Widened direct passes k22622 while paired rejects; both pass k30163, for all four e. Not a minimality proof: these are 16 finite scales, two styles and two widths. Explicit adverse mathematical bound, no physical result.

Original arithmetic from [Phase206](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/4ccec00df44a23d5a7639fe8ca4d4514475ca6e8/research_tracks/QGR-009_PHASE206_LOCAL_THOUSANDTH_GRID_2026-12-31.md). [Result](./QGR-009_PHASE207_WIDTH_ADVERSE_EXTRA_TICKS_2026-12-31.json), `node scripts/qgr009_phase207_extra_ticks.mjs`; V8 verified. Next asymmetric widening to isolate lower bound's role. Review pending.
