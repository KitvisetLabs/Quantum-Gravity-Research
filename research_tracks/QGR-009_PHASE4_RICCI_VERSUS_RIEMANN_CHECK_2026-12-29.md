# QGR-009 Phase 4: Ricci versus full Riemann (2026-12-29, 15:00 ICT round)

Follow-up to [Phase 3](QGR-009_PHASE3_STATIC_HESSIAN_SIGN_CHECK_2026-12-29.md), which found a trace-zero Hessian yields Ricci zero for the matched static scalar metric. Does that imply flat curvature? No.

Source comparator: Harvey Reall, Cambridge *Part III General Relativity*, 12 October 2022, [§7.1 eq. 7.5](https://www.damtp.cam.ac.uk/user/hsr1000/part3_gr_lectures.pdf#page=72), and §4.4, §4.6 symmetries, accessed 2026-12-29; license not stated on accessed PDF, cited as source only. Original independent implementation, not imported code. Same sign and signature as Phase 3.

Set q dimensionless, hₐᵦ=-2qδₐᵦ (both time and spatial diagonal components), static, q Hessian H with units L⁻². Compute all 256 indexed lower Riemann components by the linearized second derivative expression, using commuting spatial partials and zero temporal partials. Check antisymmetry of index pairs, pair exchange, cyclic identity, contraction to Phase 3 Ricci, and R₀ᵢ₀ⱼ=Hᵢⱼ. This is local, linearized textbook algebra only and not a physical experiment or engineering calculation.

| normalized local Hessian | trace | nonzero indexed components (includes symmetry copies) | Ricci | quadratic contraction, normalized L⁻⁴ |
|---|---:|---:|---|---:|
| Mixed | 9 | 72 | diag(9,9,9,9) | 652 |
| Harmonic | 0 | 48 | zero | 224 |
| Zero | 0 | 0 | zero | 0 |

In the harmonic case H=[[2,1,0],[1,-2,3],[0,3,0]], R₀₁₀₁=2 despite vanishing Ricci. This explicitly refutes the inference that vanishing Ricci implies vanishing Riemann in this limited example. The quadratic contraction is formed from linearized curvature; it is not a complete second-order solution. No quantum gravity, antigravity, propulsion or measurable new-physics claim.

[Original script](../scripts/qgr009_static_riemann_check.js), [exact results](QGR-009_PHASE4_RICCI_VERSUS_RIEMANN_CHECK_2026-12-29.json). Executed in JavaScript V8, all three cases passed all assertions over 256 indexed entries each. Re-run using `node scripts/qgr009_static_riemann_check.js`; Node not used in this run. Independent expert review and extension to independently chosen coordinate/gauge example remain open.
