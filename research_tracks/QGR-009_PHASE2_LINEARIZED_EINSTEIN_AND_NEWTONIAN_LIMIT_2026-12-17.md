# QGR-009 Phase 2 — Linearized Einstein Equations and the Newtonian Limit
**Date:** 2026-12-17 | **Status:** First-order derivation completed; sign-convention review remains open.
**Evidence class:** ESTABLISHED_MATHEMATICAL_FRAMEWORK.

## 1. Conventions
Take signature (-,+,+,+), coordinates x^0=ct, and weak perturbation around Minkowski space:
\[
g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu},\quad |h_{\mu\nu}|\ll1,\quad
g^{\mu\nu}=\eta^{\mu\nu}-h^{\mu\nu}+O(h^2).
\]
Indices on h are raised/lowered with \(\eta_{\mu\nu}\) at this order. Define \(h=\eta^{\mu\nu}h_{\mu\nu}\). Use the curvature convention that yields attractive Newtonian gravity with the Einstein equation stated in Phase 1. Textbooks with the opposite Riemann sign must flip curvature signs consistently.

## 2. First-order connection and Ricci tensor
\[
\Gamma^{\rho}{}_{\mu\nu}
=\frac12\eta^{\rho\sigma}
(\partial_\mu h_{\nu\sigma}+\partial_\nu h_{\mu\sigma}
-\partial_\sigma h_{\mu\nu})+O(h^2).
\]
At first order, products of Christoffel symbols are \(O(h^2)\) and are dropped. The Ricci tensor is
\[
R^{(1)}_{\mu\nu}
=\partial_\rho\Gamma^\rho{}_{\mu\nu}
-\partial_\nu\Gamma^\rho{}_{\mu\rho}
\]
(up to the declared convention), giving
\[
R^{(1)}_{\mu\nu}
=\frac12\left(
\partial_\rho\partial_\mu h^\rho{}_\nu+
\partial_\rho\partial_\nu h^\rho{}_\mu-
\Box h_{\mu\nu}-\partial_\mu\partial_\nu h
\right).
\]
The scalar curvature is
\[
R^{(1)}=\partial_\mu\partial_\nu h^{\mu\nu}-\Box h,\qquad
G^{(1)}_{\mu\nu}=R^{(1)}_{\mu\nu}-\frac12\eta_{\mu\nu}R^{(1)}.
\]
In harmonic/de Donder gauge,
\[
\partial^\mu\bar h_{\mu\nu}=0,\qquad
\bar h_{\mu\nu}=h_{\mu\nu}-\frac12\eta_{\mu\nu}h,
\]
the linearized equations take a wave-operator form. Gauge fixing simplifies equations; it does not remove physical gauge-invariant content.

## 3. Newtonian limit via trace-reversed field equations
For a stationary weak field and nonrelativistic matter:
\[
g_{00}\simeq -(1+2\Phi/c^2),\quad T_{00}\simeq\rho c^2,\quad p\ll\rho c^2.
\]
The slow-particle geodesic equation gives
\[
\frac{d^2x^i}{dt^2}\simeq-c^2\Gamma^i{}_{00}
\simeq-\partial_i\Phi,
\]
because \(\Gamma^i{}_{00}\simeq\partial_i\Phi/c^2\) for a static field. When the cosmological constant is negligible on the scale considered, the trace-reversed Einstein equation is
\[
R_{\mu\nu}=\frac{8\pi G}{c^4}
\left(T_{\mu\nu}-\frac12g_{\mu\nu}T\right).
\]
For dust with signature (-,+,+,+), \(T\simeq-\rho c^2\), so the 00 source is approximately \(\rho c^2/2\). The stationary linearized geometry gives
\[
R_{00}\simeq \frac{1}{c^2}\nabla^2\Phi
\]
with the convention fixed above. Therefore
\[
\frac{1}{c^2}\nabla^2\Phi
=\frac{8\pi G}{c^4}\left(\frac12\rho c^2\right)
\quad\Longrightarrow\quad
\boxed{\nabla^2\Phi=4\pi G\rho}.
\]
This recovers Newtonian Poisson gravity. Using the trace-reversed equation avoids confusing the 00 components of R and G.

## 4. Dimensional and limiting checks
- \([\Phi]=L^2T^{-2}\), \([\nabla^2\Phi]=T^{-2}\), and \([G\rho]=T^{-2}\).
- Outside a point mass, \(\nabla^2\Phi=0\); asymptotic flatness gives \(\Phi=-GM/r\).
- Acceleration is \(-\nabla\Phi\), directed toward the mass.
- Assumptions: weak field, slow motion, quasi-static source, negligible pressure and locally negligible cosmological constant.
- A full sign audit must compare metric signature, Riemann definition, Ricci contraction and Einstein equation as one convention package.

## 5. EFT refinement
Donoghue's EFT treatment separates low-energy quantum effects from unknown high-energy physics. Quantum GR can yield controlled order-by-order low-energy predictions even though the Einstein-Hilbert action alone is not a perturbatively renormalizable fundamental UV theory. Next reproduce one explicit long-distance quantum correction and identify nonanalytic terms insensitive to unknown local counterterms.

## 6. Sources
- Cambridge Part II Relativity lecture notes, weak-field limit and Poisson recovery: https://people.ast.cam.ac.uk/~adc1000/Teaching/Relativity/LectureNotes/topic8.pdf
- Ward, General Relativity, linearized Christoffel/Ricci/Einstein tensors: https://www.spheaven.org/Mathcad%20Models/Relativity%20%26%20Tensors/Ward-General-Relativity-1984.pdf
- Donoghue, General Relativity as an Effective Field Theory: https://arxiv.org/abs/gr-qc/9405057

## 7. Remaining checks
1. Independently expand R_00 from the connection.
2. Compare sign conventions against two standard references.
3. Symbolically check the static scalar perturbation and the spatial metric perturbation required by the gauge.
4. Reproduce Donoghue's leading correction with assumptions and units.
