# SCM2 crosswalk — independent fifth-anchor error refinement

Before fifth-anchor observation error, projected AB and CD predictions [-50,75] and[80,135]µs respectively; earlier anchor errors remain ±10. With independently stipulated fifth-anchor error r, add [-r,r] to each interval. They overlap iff 75+r≥80−r ⇒ r≥2.5µs; at equality only77.5 included, smaller bound separates. Examples r=0,1,2,2.5,3,5,10 shown. Smaller error is an assumed independent calibration, not post-hoc tuning; separation of two stipulated alternatives does not identify real source. No actual sensor, camera, source identity, entity, communication or surveillance. UQ SCM historical home. Next combined anchor uncertainties.

Source: QGR [R106 fifth anchor projected overlap](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/3b30befe29b79e2f9bd0cbe96ced22c8a79bb3b0/research_tracks/QGR-008_G_PHASE16_SCM2_EXTRA_ANCHOR_FEASIBLE_INTERVAL_OVERLAP_2026-12-30.md); NIST [measurement traceability](https://www.nist.gov/publications/traceability-considerations-characterization-and-use-measuring-systems) reference only; original synthetic numbers.

[Structured result](QGR-008_G_PHASE17_SCM2_INDEPENDENT_ANCHOR_ERROR_REFINEMENT_2026-12-30.json), reproduce `node scripts/qgr008g_phase17_anchor_error_refinement.mjs`; V8 independently evaluated, independent review pending.
