# Phase191: sign resolution under precision loss

At equal grids 10^30 and 10^50, test positive sign of exact second coefficient (s−epsilon·800/2138394)/epsilon² for eps=10^-12,-16,-20,-24. Coefficient sign decided via integer numerators only. Grid 10^30 resolves none; 10^50 resolves first three, last unresolved despite narrower direct interval. Negative result means insufficient numerical resolution, not negative coefficient. No empirical physical spectrum. Next: adaptive precision.

Source: Original integer-grid calculation; [Phase190](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/016f2eb00a036680f6d5c8dc1fd861346d860b99/research_tracks/QGR-009_PHASE190_MATCHED_GRID_SCALAR_CONTAINMENT_2026-12-30.md).

[Structured result](QGR-009_PHASE191_MATCHED_GRID_COEFFICIENT_SIGN_RESOLUTION_2026-12-30.json), reproduce `node scripts/qgr009_phase191_sign_resolution.mjs`; V8 independently evaluated, independent review pending.
