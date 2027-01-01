# QGR-009 Phase 10: free scalar mass-shell and signature check (2026-12-29 15:30 ICT packet B)

Independent core GR/QFT math, following [EFT checks](QGR-009_PHASE9_EFT_DERIVATIVE_POWER_COUNTING_2026-12-29.md) and [Lorentzian classification](QGR-009_PHASE5_LORENTZIAN_CONDITIONALITY_COUNTEREXAMPLES_2026-12-29.md), not a quantum gravity completion or engineering result.

Sources: Harvey Reall, Cambridge *Part III General Relativity*, 12 October 2022, [§6.1 equation 6.6](https://www.damtp.cam.ac.uk/user/hsr1000/part3_gr_lectures.pdf#page=62), metric signature (-,+,+,+), no explicit license observed; David Tong, Cambridge *Quantum Field Theory*, 2006–07 lectures, [§1 eq.1.13](https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html) and [§2 free-field frequency relation](https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S2.html), (+,−,−,−) convention; [2009 copyright and noncommercial/unaltered terms](https://www.damtp.cam.ac.uk/user/tong/qft/). Reference only, no text/figures/code imported, HTML sections search-indexed; accessed 2026-12-29.

In flat 1+1 subspace and ħ=c=1, mode φ=exp(i(px−Et)) with E,p,m in same normalized energy units. For (-,+) metric, operator (□−m²) gives residual E²−p²−m²; (+,−) operator (□+m²) gives its negative. Swapping signature without swapping mass-term sign gives a wrong-sign residual E²−p²+m², which could misleadingly pass for massless states. Test the same rational Lorentz transformation as Phase 5 on both on-shell and off-shell cases.

| E,p,m | correct residual | wrong-sign residual | transformed correct residual |
|---|---:|---:|---:|
| 5,3,4 | 0 | 32 | 0 |
| 4,4,0 | 0 | 0 | 0 |
| 3,0,3 | 0 | 18 | 0 |
| 6,3,4 (off-shell control) | 11 | 43 | 11 |

Thus a massless-only sanity case does not detect the wrong-sign mass term. The off-shell negative control does not become on-shell under the boost. All four exact cases and negative assertions passed in JavaScript V8. [Original script](../scripts/qgr009_free_scalar_mass_shell_check.js), [JSON](QGR-009_PHASE10_FREE_SCALAR_MASS_SHELL_CHECK_2026-12-29.json). Run with Node from repo root; not executed in Node this round. This is a classical free scalar mode baseline, not quantization of the metric, complete curved-spacetime field dynamics, measurement or doctrine equivalence. Next: independent source/sign check, canonical quantization in a declared context and distinct gravity candidate comparison.
