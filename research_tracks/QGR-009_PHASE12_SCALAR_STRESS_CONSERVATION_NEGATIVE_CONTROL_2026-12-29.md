# QGR-009 Phase 12: scalar stress-tensor conservation, on/off-shell controls (2026-12-29 15:40 ICT packet B)

Independent physics calculation following [linearized Bianchi identity](QGR-009_PHASE11_LINEARIZED_BIANCHI_NEGATIVE_CONTROL_2026-12-29.md) and [mass-shell](QGR-009_PHASE10_FREE_SCALAR_MASS_SHELL_CHECK_2026-12-29.md). Conditional scope and negative control method parallel [QGR-008 mixed count test](QGR-008_PHASE19_MIXED_CONDITION_INTERSECTION_CHECK_2026-12-29.md); no doctrine used as physics derivation.

Physical sources: Harvey Reall, Cambridge *Part III General Relativity*, 12 Oct 2022, [§6.1 eq.6.6, §9.3 eqs.9.39–9.40](https://www.damtp.cam.ac.uk/user/hsr1000/part3_gr_lectures.pdf), general covariance and matter conservation on shell; David Tong, Cambridge *General Relativity*, [§4 Einstein Equations scalar field stress-energy derivation](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html), exact web edition date unverified, search-indexed section; both accessed 2026-12-29, license not separately verified, reference only, not copied.

In flat background signature (-,+,+,+), natural units, minimally coupled real scalar φ with potential m²φ²/2. Canonical symmetric stress tensor T_ab = ∂_a φ∂_b φ − η_ab[(∂φ)²+m²φ²]/2. Apply product differentiation to T then contract first index: ∂^a T_ab = (□φ−m²φ)∂_bφ. This is an identity for arbitrary differentiable field, with zero divergence following when field equation holds.

Use local field value φ=2, normalized gradient u=(1,2,−1,3), symmetric Hessians as specified in JSON. Three exact test jets:
| Case | KG residual | Stress divergence |
|---|---:|---|
| Massive (m=3) on-shell local jet | 0 | (0,0,0,0) |
| Massive off-shell control (one spatial diagonal Hessian +1) | 1 | (1,2,−1,3) |
| Massless on-shell local jet | 0 | (0,0,0,0) |

[Original script](../scripts/qgr009_scalar_stress_conservation_check.js), [full input/output](QGR-009_PHASE12_SCALAR_STRESS_CONSERVATION_NEGATIVE_CONTROL_2026-12-29.json). Directly differentiates each tensor component, contracts and separately computes EOM residual product. All three passed exact checks in JavaScript V8. Arbitrary finite local jets represent derivatives at one point; on-shell there does not establish global equation solution. In natural mass dimensions [φ]=1, [∂]=1, [T]=4, [div T]=5; normalized numeric units, not measured physical system. This distinguishes unconditional geometric Bianchi identity from matter conservation that depends on dynamics. No application to propulsion, new quantum gravity or doctrinal causation. Independent tensor reviewer and curved/nonminimal scalar extension remain open.
