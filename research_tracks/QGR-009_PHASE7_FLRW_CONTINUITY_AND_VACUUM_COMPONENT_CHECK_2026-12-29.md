# QGR-009 Phase 7: FLRW continuity and vacuum-component check (2026-12-29 15:20 ICT)

An independent core cosmology mathematical baseline beside [QGR-008 Phase 14](QGR-008_PHASE14_REMAINING_RELATION_EXAMPLES_2026-12-29.md). No measured cosmology parameter quoted and no quantum-vacuum ontology implied.

Source comparator: Ulrich Sperhake, Cambridge *Part II General Relativity*, December 10 2016, [§E.2, printed pp.61–62, conservation and perfect-fluid scaling](https://www.damtp.cam.ac.uk/user/us248/Lectures/Notes/shortgrII.pdf#page=61), and [cosmological constant relation, p.42](https://www.damtp.cam.ac.uk/user/us248/Lectures/Notes/shortgrII.pdf#page=42); accessed 2026-12-29. License not stated on PDF, reference only; no source code/text/graphics imported. For comoving FLRW fluids, with energy density ρ (J/m³), pressure P (Pa=J/m³), w=P/ρ constant, scale factor a dimensionless, conservation gives dρ/da+3(ρ+P)/a=0 for nonzero expansion. Integrate to ρ=ρ₀a^(−n), n=3(1+w), choosing a₀=1. For a comoving coordinate volume V₀a³, E=ρV; direct differentiation gives dE+P dV=0. Each separately conserved component is treated in this check; no interacting components or complete Friedmann solution assumed.

Normalize ρ₀=V₀=1 in their own units. Three components × three scale factors, using analytic derivatives evaluated in JavaScript V8, tolerance 10⁻¹². All nine continuity and pressure-work residuals zero in this execution.

| Component | w | ρ/ρ₀ at a=1,2,4 | E/(ρ₀V₀) at a=1,2,4 |
|---|---:|---|---|
| Dust | 0 | 1, 1/8, 1/64 | 1, 1, 1 |
| Radiation | 1/3 | 1, 1/16, 1/256 | 1, 1/2, 1/4 |
| Constant vacuum-like component | −1 | 1, 1, 1 | 1, 8, 64 |

Explicit counterexample: constant density is not constant total energy in expanding comoving volume, nor zero density. Pressure work term accounts for the difference locally under the stated equation; no globally conserved total energy in general expanding spacetime assumed, no energy extraction conclusion. A cosmological constant can be represented as an effective w=−1 component; this mathematical identity does not settle QFT vacuum-energy renormalization, cosmological constant origin or a doctrinal “absence” equivalence. No physical force/device test.

[Original JS script](../scripts/qgr009_flrw_continuity_check.js), [exact output](QGR-009_PHASE7_FLRW_CONTINUITY_AND_VACUUM_COMPONENT_CHECK_2026-12-29.json). Re-run `node scripts/qgr009_flrw_continuity_check.js`; executed in V8, not Node this round. Independently review sign and units; next distinguish QFT stress-energy counterterm from effective cosmological component with source-grounded math, and observational fit requires separate versioned data.
