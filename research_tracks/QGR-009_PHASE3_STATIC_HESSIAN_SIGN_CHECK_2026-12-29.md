# QGR-009 Phase 3: static Hessian sign and limit check (2026-12-29)

Status: original algebraic cross-check, not a new gravity theory or experiment. Independent human review remains pending. Phase 2 convention: signature (-,+,+,+), x⁰=ct, Rμν=∂ρΓρμν−∂νΓρμρ at linear order. Source comparator: Ulrich Sperhake, *Part II General Relativity Lecture Notes*, University of Cambridge, dated 10 December 2016, [G.2–G.3, PDF pp. 72–74](https://www.damtp.cam.ac.uk/user/us248/Lectures/Notes/shortgrII.pdf#page=74), accessed 2026-12-29. Uses static weak-field spatial perturbation with the matching Newtonian potential; normalize to explicit c below. No license stated on accessed PDF; reference only, no text/code/figures imported.

Let q=Φ/c², dimensionless, with local symmetric spatial Hessian Hᵢⱼ=∂ᵢ∂ⱼq (units L⁻²). All time derivatives vanish, and h₀ᵢ=0. Evaluate the linearized connection derivative directly by index summation with η diagonal: D_d Γ^r_mn=η^rr(∂d∂m h_nr+∂d∂n h_mr−∂d∂r h_mn)/2. Then compute Ricci and Einstein tensors by contractions. No assumed Poisson equation enters the test.

With h₀₀=-2q, hᵢⱼ=-2qδᵢⱼ: R₀₀=tr H, Rᵢⱼ=δᵢⱼ tr H, R=2 tr H, G₀₀=2 tr H, Gᵢⱼ=0. For static pressureless matter, leading T₀₀=ρc² and standard Einstein equation give ∇²Φ=4πGρ. The signs agree with Phase 2. Countercheck: if hᵢⱼ is omitted, R₀₀ still equals tr H but Rᵢⱼ=-Hᵢⱼ and G₀₀=0. Therefore matching R₀₀ alone is not a sufficient full-tensor check.

| normalized Hessian case | tr H | matched R₀₀ | matched G₀₀ | time-only G₀₀ |
|---|---:|---:|---:|---:|
| mixed, nonzero off-diagonal | 9 | 9 | 18 | 0 |
| harmonic, nonzero off-diagonal | 0 | 0 | 0 | 0 |
| zero | 0 | 0 | 0 | 0 |

[Reproduction script](../scripts/qgr009_static_hessian_check.js) is original Apache-2.0 code; [output](QGR-009_PHASE3_STATIC_HESSIAN_SIGN_CHECK_2026-12-29.json) contains all matrices. Executed script logic in JavaScript V8 on 2026-12-29: all three exact-integer assertions passed. Re-run with `node scripts/qgr009_static_hessian_check.js` from root; Node was not the execution environment in this round. Trace-zero does not imply the full Riemann tensor vanishes. No nonlinear, time-dependent, strong-field, empirical, or quantum-gravity claim follows. Next: independent tensor reviewer and separate linearized vacuum/curvature check before generalizing.
