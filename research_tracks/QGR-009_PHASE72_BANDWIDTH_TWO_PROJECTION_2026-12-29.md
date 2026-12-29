# QGR009 Phase72 — bandwidth-two projection

For band b, any length-k path starting and ending below N can reach at most N−1+b floor(k/2), by distances from both endpoints. Padding b floor(k/2) suffices for whole projection of ordered band-b products; necessity is not generic. Test B=(a²+a†²)/2, b=2, N=2,3,5 and k=2–6. All 15 whole matrices agree at bound; 13 differ one-less. Two exceptions N=2, k=3 or 5: odd hops by ±2 cannot connect retained endpoints 0,1. This parity counterexample falsifies universal necessity. Mathematical finite-section control only, not empirical or vehicle design. Next mixed bandwidth/parity.

Source: David Tong, University of Cambridge, [Quantum Mechanics §2.2](https://www.damtp.cam.ac.uk/user/tong/qm/qmhtml/S2.html), [QFT §2.2](https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S2.html), accessed 2026-12-29, reference-only; no redistribution license established. Original abstract derivation.

[Structured result](QGR-009_PHASE72_BANDWIDTH_TWO_PROJECTION_2026-12-29.json), reproduce `node scripts/qgr009_phase72_bandwidth_two.mjs`; V8 verified, independent review pending.
