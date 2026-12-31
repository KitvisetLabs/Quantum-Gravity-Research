# Phase242 — exact parity formula for admissible integer weights

For odd d<15, K=floor(Wd/15)<W. Feasible integer H implies S=2H−W runs in [−K,K] with parity W. Count C=K+1 if K and W same parity, else K. Even d or d≥15 gives W+1. Independent brute force over d1–16,W1–64 (1024 exact controls). No physical result.

สรุปไทย: สูตรจำนวนค่าน้ำหนักที่ผ่านเกณฑ์ขึ้นกับความเป็นเลขคู่คี่ของ K กับ W โดยตรง ตรวจด้วยการนับครบทุกค่ากริดที่กำหนด.

Original [Phase241](https://github.com/KitvisetLabs/Quantum-Gravity-Research/blob/2a015ff3a2506c8806adb7d0aefdcb101db9d3de/research_tracks/QGR-009_PHASE241_ADMISSIBLE_WEIGHT_ASYMMETRIC_ERROR_2026-12-31.md). Next exact periodicity in W for fixed d.

[Result](./QGR-009_PHASE242_ADMISSIBLE_WEIGHT_PARITY_COUNT_2026-12-31.json), `node scripts/qgr009_phase242_parity_count.mjs`; V8 checked. Review pending.
