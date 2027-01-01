# Phase209 — exact asymmetric multiplier split

Use Phase208 scales e=13,17,21,25 and k7541,15081,15082,22621,22622. When widen only upper versus only lower by a tick, max integer gate multiplier floor differs by either zero or one (formula). Across 40 style-scale cases five split: e21,k22622 both styles; e25,k15081 both; e25,k22621 direct only. At each split choose upperMax: upper passes and lower rejects, despite equal width. E.g. direct e25,k15081 upperMax10000262, lower10000261. Artificial multiplier control; not the unchanged original gate, not universal bound or physical result.

Original arithmetic from [Phase208](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/e899b92f141c0ed3847e0095fc287ac3b7202278/research_tracks/QGR-009_PHASE208_ASYMMETRIC_WIDTH_MARGIN_2026-12-31.md). [Result](./QGR-009_PHASE209_ASYMMETRIC_MULTIPLIER_SPLIT_2026-12-31.json), `node scripts/qgr009_phase209_split.mjs`; V8 verified. Next derive exact remainder criterion. Review pending.
