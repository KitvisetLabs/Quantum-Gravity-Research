# QGR-009 Phase 5: Lorentzian causal classification versus doctrinal relation labels (2026-12-29 15:10 ICT)

Continue [epistemic contrast and gauge check](QGR_008_009_EPISTEMIC_CONTRAST_AND_GAUGE_CHECK_2026-12-29.md) alongside [QGR-008 canonical relation analysis](QGR-008_PHASE12_PRESENCE_ABSENCE_AND_RELATION_LOSS_2026-12-29.md). This is a standard mathematical baseline, not a new theory, propulsion model or experimental result.

Primary comparator: Harvey Reall, Cambridge *Part III General Relativity*, 12 October 2022, [§2.2, equations 2.9–2.10 and causal-vector definition, printed pp.26–27](https://www.damtp.cam.ac.uk/user/hsr1000/part3_gr_lectures.pdf), accessed 2026-12-29. No explicit license seen; reference only, no text, diagrams or code imported. The source distinguishes timelike, nonzero null and spacelike tangent vectors by metric norm; a Lorentz transformation preserves it.

In a local flat 1+1 subspace use coordinate components v=(t,x), with t representing cΔt for the interval illustration; both are normalized common length units. Let invariant s²=−t²+x². Choose rational Lorentz transformation v'=( (5t−3x)/4, (5x−3t)/4 ); direct expansion gives s'²=s². This is only a local tangent-space calculation, not global causal ordering.

| v | v' | invariant s² | classification |
|---|---|---:|---|
| (8,4) | (7,−1) | −48 | timelike |
| (4,4) | (2,2) | 0 | nonzero null |
| (4,8) | (−1,7) | +48 | spacelike |
| (0,0) | (0,0) | 0 | zero vector, not a null causal vector |

All four exact cases and two discriminating counterexamples passed in JavaScript V8, 2026-12-29. [Original script](../scripts/qgr009_lorentzian_relation_counterexamples.js), [exact output](QGR-009_PHASE5_LORENTZIAN_CONDITIONALITY_COUNTEREXAMPLES_2026-12-29.json). Run `node scripts/qgr009_lorentzian_relation_counterexamples.js` from root; Node not used in this round.

The first and third examples share positive initial coordinate time but cannot share physical causal classification; spacelike coordinate-time sign changes. The second and fourth share norm zero but differ by the nonzero condition. Therefore a rule using only before/after, presence/absence, or equality with zero is insufficient to recover even this textbook classification. The Paṭṭhāna examples do not supply a Lorentzian metric, a mapping to tangent vectors, an invariant or measured predictions. **Neither source is invalidated; their domains differ.** Any claimed relationship must supply and independently justify the missing mathematical structure and predictions. No identity of doctrine, vacuum or quantum-gravity mechanism established.

Next: independent GR reviewer, extend distinct ordinary causal-set comparison within QGR-003 before any cross-domain hypothesis; preserve explicit zero-vector and spacelike counterexamples.
