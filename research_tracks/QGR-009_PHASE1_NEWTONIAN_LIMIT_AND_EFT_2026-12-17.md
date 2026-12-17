# QGR-009 Phase 1 — GR Baseline, Newtonian Limit, and EFT Power Counting
**Date:** 2026-12-17  
**Status:** Initial derivation completed at textbook level; independent expert review still required.  
**Evidence class:** ESTABLISHED_MATHEMATICAL_FRAMEWORK / THEORETICAL_PHYSICS.

## 1. Conventions
Use metric signature (-,+,+,+), coordinates x^0=ct, and Einstein equation
\[
G_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}.
\]
Choose the curvature convention so the weak-field, slow-motion limit yields the standard attractive Poisson equation \(\nabla^2\Phi=4\pi G\rho\). Always state the Riemann-tensor sign convention when comparing formulas from different sources.

## 2. Weak-field Newtonian limit
Assume a weak, static gravitational field and nonrelativistic matter:
\[
g_{00}\simeq -(1+2\Phi/c^2),\qquad |\Phi|/c^2\ll1,\qquad T_{00}\simeq \rho c^2.
\]
In the standard linearized, quasi-static limit, the 00 component reduces to
\[
G_{00}\simeq \frac{2}{c^2}\nabla^2\Phi
\]
with the stated convention and negligible cosmological-constant contribution on local scales. Substitution gives
\[
\frac{2}{c^2}\nabla^2\Phi\simeq\frac{8\pi G}{c^4}(\rho c^2)
\quad\Rightarrow\quad
\boxed{\nabla^2\Phi=4\pi G\rho}.
\]
This is the Newtonian Poisson equation. For a point mass with asymptotically flat boundary condition, \(\Phi=-GM/r\); the nonrelativistic geodesic equation gives \(d^2\mathbf{x}/dt^2=-\nabla\Phi\), reproducing Newtonian acceleration.

### Checks and limits
- Dimensions: \([\Phi]=\mathrm{m^2s^{-2}}\), \([\nabla^2\Phi]=\mathrm{s^{-2}}\), and \([G\rho]=\mathrm{s^{-2}}\).
- Domain: weak field, slow motion, quasi-static source; not a strong-field or quantum-gravity calculation.
- The cosmological constant is omitted in this local limit only when its contribution is negligible relative to the source/scale considered.
- A full derivation should expand Christoffel symbols and the Ricci tensor to first order in metric perturbations; the compact reduction above records the controlled result, not every tensor-algebra line.

## 3. Why perturbative quantum GR is an effective field theory
Write the metric as a background plus a canonically normalized fluctuation:
\[
g_{\mu\nu}=\bar g_{\mu\nu}+\kappa h_{\mu\nu},\qquad
\kappa^2=32\pi G
\]
(in units \(\hbar=c=1\)). Since \([G]=\mathrm{mass}^{-2}\), the coupling has negative mass dimension. Loop corrections therefore require higher-derivative local operators, schematically
\[
S_{\rm EFT}=\int d^4x\sqrt{-g}\left[
\frac{2}{\kappa^2}R+c_1R^2+c_2R_{\mu\nu}R^{\mu\nu}
+c_3R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma}+\cdots
\right].
\]
The infinite tower is organized as a low-energy derivative expansion. At energies well below the Planck scale, successive terms are suppressed by powers of the characteristic energy divided by the cutoff/Planck scale (with coefficients determined by matching and renormalization). Thus perturbative non-renormalizability means the Einstein-Hilbert action alone is not closed under renormalization at arbitrarily high energies; it does **not** mean low-energy quantum gravity EFT is useless or non-predictive order by order.

## 4. Candidate-framework comparison — first-pass map
| Approach | Basic idea / variables | Current strength | Key unresolved test |
|---|---|---|---|
| Gravity EFT / semiclassical gravity | Metric EFT; quantum matter on classical geometry in semiclassical regime | Controlled low-energy expansion and calculable corrections | UV completion; quantum regime of dynamical geometry |
| String theory / holography | Extended quantum objects; dual quantum theories in suitable settings | Powerful consistency tools and controlled dual examples | Unique connection to our universe; cosmology and testable signatures |
| Loop quantum gravity / spin foams | Background-independent quantization of geometric variables | Precise kinematics and geometric operators | Dynamics, continuum/semiclassical limit, recovery of low-energy observables |
| Asymptotic safety | UV fixed point of gravitational renormalization-group flow | Active nonperturbative program and sophisticated truncations | Robustness beyond truncations, Lorentzian dynamics and discriminating observables |
| Causal dynamical triangulations | Sum over causal discrete geometries | Numerical nonperturbative framework | Continuum limit, matter coupling and unique predictions |
| Causal sets | Discrete partially ordered causal structure | Clear causal-order foundation | Dynamics, continuum correspondence and phenomenology |
| Group field theory | Quantum fields over group/manifold data; condensate/cosmology links | Connects spin-foam and many-body methods | Controlled continuum limit and observational contact |

This is a taxonomy, not a ranking. “Strength” is restricted to the named mathematical or computational achievements; it does not imply empirical confirmation of a complete theory.

## 5. Observational interface
Gravitational-wave observations test GR in the nonlinear, dynamical strong-field regime. They constrain deviations in waveform generation and propagation, but ordinary gravitational-wave tests are not direct Planck-energy experiments. Black-hole imaging, X-ray spectroscopy, pulsar timing and Solar-System tests probe complementary regimes and systematics. A candidate quantum-gravity model must predict a discriminating observable and quantify nuisance parameters before claiming testability.

## 6. Reproducible next calculations
1. Expand \(g_{00}\), \(\Gamma^i_{00}\) and the geodesic equation explicitly to first order.
2. Derive the linearized Einstein tensor and Poisson limit in a symbolic notebook.
3. Reproduce one published EFT correction and verify dimensions and regime.
4. Extend the candidate matrix with primary references, version/date, equations, assumptions and independent reproduction status.
5. Select one black-hole or cosmological observable and calculate how one named model differs from GR.

## 7. Sources
- Yunes, Siemens & Yagi, “Gravitational-wave tests of general relativity with ground-based detectors and pulsar-timing arrays,” Living Reviews in Relativity (2025): https://link.springer.com/article/10.1007/s41114-024-00054-9
- Genzel, Eisenhauer & Gillessen, “Experimental studies of black holes: status and future prospects,” Astronomy and Astrophysics Review (2024): https://link.springer.com/article/10.1007/s00159-024-00154-z
- Eichhorn, “Asymptotically safe quantum gravity and its phenomenology — a review” (2026 preprint): https://arxiv.org/abs/2606.21522
- Ferrero, “Asymptotic Safety and Canonical Quantum Gravity” (2025): https://arxiv.org/abs/2507.14296
- Particle Data Group, “Experimental Tests of Gravitational Theory” (2024 review): https://pdg.lbl.gov/2024/reviews/rpp2024-rev-gravity-tests.pdf

## 8. Conclusion
The Newtonian limit is a consistency condition for any viable low-energy theory of gravity. EFT explains how quantum corrections can be predictive below a cutoff even when the Einstein-Hilbert action is perturbatively non-renormalizable. No candidate UV completion is declared experimentally established in this phase.
