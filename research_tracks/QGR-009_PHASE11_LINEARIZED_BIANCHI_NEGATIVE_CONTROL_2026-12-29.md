# QGR-009 Phase 11: linearized Bianchi identity and Ricci-only negative control (2026-12-29 15:40 ICT)

Independent core GR mathematical check following [mass shell](QGR-009_PHASE10_FREE_SCALAR_MASS_SHELL_CHECK_2026-12-29.md), alongside [doctrinal negative-condition method](QGR-008_PHASE18_NEGATIVE_CONDITIONS_AND_NONCOMPLEMENT_2026-12-29.md). The latter inspires preserving context and testing an explicit negative alternative; it supplies no gravity equation or proof.

Source: Harvey Reall, Cambridge *Part III General Relativity*, 12 October 2022, [§4.6 equations 4.32–4.34, printed p.48; §7.1 eq.7.5, printed p.71; §7.5 eq.7.89, printed p.87–88](https://www.damtp.cam.ac.uk/user/hsr1000/part3_gr_lectures.pdf), accessed 2026-12-29. License not stated in accessed PDF; reference only, no text/code/figures imported. Standard contracted Bianchi identity implies divergence of linearized Einstein tensor vanishes independently of solving the field equation.

Set h_ab to an arbitrary symmetric constant amplitude times a harmonic phase, normalized covector k; signature (-,+,+,+). Replace second derivatives by −k_i k_j h_ab to form linearized lower Riemann directly. Contract Ricci, scalar, and Einstein tensor; contract each with raised k. No on-shell constraint imposed, no physical wave amplitude asserted. Results omit common phase and factor i in derivative.

| k category | scalar amplitude R | k^a R_ab | k^a G_ab |
|---|---:|---|---|
| timelike k=(3,1,0,0) | −56 | (−84,−28,0,0) | (0,0,0,0) |
| spacelike k=(1,2,2,0) | 25 | (12.5,25,25,0) | (0,0,0,0) |
| null k=(2,2,0,0) | −16 | (−16,−16,0,0) | (0,0,0,0) |

All exact three cases verify contracted identity k^a R_ab=(1/2) k_b R. The deliberately incorrect Ricci-only divergence-free claim fails all three, demonstrating discriminatory test design even for null k. [Original script](../scripts/qgr009_linearized_bianchi_check.js), [full matrices](QGR-009_PHASE11_LINEARIZED_BIANCHI_NEGATIVE_CONTROL_2026-12-29.json), executed in JavaScript V8, exact assertions passed. Re-run `node scripts/qgr009_linearized_bianchi_check.js`; Node not used in this run. These are normalized off-shell algebraic amplitudes, k in inverse length, h dimensionless, curvature L⁻² and divergence L⁻³; not observations or devices.

No empirical new gravity, propulsion mechanism, quantum gravity or physical doctrine equivalence. Next reviewer reproduce using independent symbolic tensor library, verify convention and differentiate off-shell identity from vacuum equations; do not mistake residual zero for physical validity.
