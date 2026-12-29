# QGR Parallel Research Task Board

**Status:** OPEN / UNASSIGNED. This board assigns bounded work; it does not claim research completion.
**Program index:** [QGR README](README.md)  
**Handoff protocol:** [Research Handoff Guide](../../docs/RESEARCH_HANDOFF_GUIDE.md)  
**Repository split plan:** [Repository Boundaries and Split Plan](../../docs/REPOSITORY_BOUNDARIES_AND_SPLIT_PLAN.md)

## Work packages

| ID | Workstream | Assignment | Deliverable | Dependencies |
|---|---|---|---|---|
| QGR-001 | Literature and claim audit | Verify primary sources, versions, publication status and exact claims for foundational QG papers and AI-physics claims. | Annotated bibliography and claim/evidence matrix. | None |
| QGR-002 | Mathematical foundations | Map GR, differential geometry, quantum theory/QFT and precise incompatibility/consistency questions. | Definitions, notation, sourced derivations, assumptions, units and limit checks. | Independent start; align with QGR-001 |
| QGR-003 | Candidate-framework comparison | Compare established approaches using neutral, common criteria. | Matrix of formulation, GR/QFT limits, consistency, observables, open problems and evidence. | QGR-001/002 |
| QGR-004 | AI-assisted discovery audit | Evaluate symbolic regression, theorem assistance and AI-generated equations against known results. | Benchmark protocol, leakage/counterexample checks and reproducibility report. | QGR-001/002 |
| QGR-005 | Reproduction benchmark | Independently reproduce one well-specified published derivation/calculation. | Versioned notebook/code, pinned sources/environment, tests and discrepancy report. | QGR-001/002 |
| QGR-006 | Observational/experimental tests | Identify discriminating, falsifiable tests for candidate predictions. | Observable/prediction table, uncertainty, confounders, feasibility and falsifiers. | QGR-003 |
| QGR-007 | Black holes and quantum information | Audit or reproduce one bounded result in black-hole thermodynamics, entropy, information or semiclassical gravity. | Sourced derivation, assumptions, boundary conditions, limit checks and unresolved steps. | QGR-001/002 |
| QGR-008 | Abhidhamma, consciousness models, anattā and vacuum concepts **[IN_PROGRESS — Phase 7 advanced mathematics and scientific-method architecture added]** | Conduct an interdisciplinary, source-grounded comparison across Buddhist studies, philosophy of mind, cognitive science, AI and quantum-vacuum physics. Preserve domain boundaries; distinguish canonical meanings of anattā from the practice-oriented gloss “ไม่มีความสำคัญตน”; examine self-view, conceit and non-domination without asserting equivalence. Add formal ontologies, dynamical systems, Bayesian inference, causal inference, information theory, statistical design, computational verification and mathematical-physics requirements. | [Research brief](research_tracks/QGR-008_ABHIDHAMMA_CONSCIOUSNESS_VACUUM_ENERGY.md) · [Phase 1 evidence map](research_tracks/QGR-008_PHASE1_FOUNDATION_AND_EVIDENCE_MAP_2026-12-17.md) · [Anattā addendum](research_tracks/QGR-008_ANATTA_SELF_IMPORTANCE_AND_NON_DOMINATION.md) · [Phase 2 Pāli map](research_tracks/QGR-008_PHASE2_PALI_TERMS_ANATTA_MANA_AND_I_MAKING_2026-12-17.md) · [Phase 3 textual collation](research_tracks/QGR-008_PHASE3_PALI_EDITION_COLLATION_AND_LEXICON_2026-12-17.md) · [Phase 4 commentarial Abhidhamma](research_tracks/QGR-008_PHASE4_COMMENTARY_ABHIDHAMMA_AND_PSYCHOLOGY_2026-12-17.md) · [Phase 5 māna and non-domination](research_tracks/QGR-008_PHASE5_NINEFOLD_MANA_AND_NONDOMINATION_2026-12-17.md) · [Phase 6 awareness, jhāna and AI](research_tracks/QGR-008_PHASE6_NONFABRICATIVE_AWARENESS_JHANA_AND_AI_2026-12-17.md) · [Phase 7 advanced mathematics and scientific method](research_tracks/QGR-008_PHASE7_ADVANCED_MATHEMATICS_AND_SCIENTIFIC_METHOD_2026-12-17.md). Phase 7 is a methodology/work plan, not a new scientific result. | Independent literature review; coordinate with QGR-001/002 for physical terminology and claims |

## Contributor procedure

1. Read this board, the QGR index and the handoff guide.
2. Claim one task in a focused branch; include its ID in branch, commits and PR.
3. Check repository history and current literature before duplicating work.
4. Record primary sources with DOI/arXiv ID, version/date and publication status.
5. State definitions, assumptions, units, method, commands, dependencies and tests.
6. Separate results from interpretation; record negative results, uncertainty, limits and a falsifier.
7. Open a PR with reproducible artifacts. Do not self-promote unreviewed results to established findings.
8. After integration, update this board, QGR index, root README and WORKLOG.

## Evidence and status controls

Use the project's evidence taxonomy. A preprint is not automatically peer reviewed; an AI-generated equation is not a physical law; a simulation is not an experiment. No task is complete based only on a chat summary.

Allowed statuses: **OPEN**, **IN_PROGRESS**, **BLOCKED**, **IN_REVIEW**, **INTEGRATED**, **CLOSED_NOT_SUPPORTED**. Every status transition must cite a PR/commit or state the blocker.

No paid compute, external spending, credential changes, destructive actions or hazardous physical experiments are authorized by task assignment. Obtain explicit human authorization and professional safety review where applicable.

## Session handoff

Report task ID, branch/commit/PR, source versions, completed work, exact commands and test outcomes, evidence class, what was not done, blockers, and the next reproducible action.


### Phase 7 — advanced mathematics and scientific modeling [IN_PROGRESS]
Deliverable: [QGR-008 Phase 7](research_tracks/QGR-008_PHASE7_ADVANCED_MATHEMATICS_AND_SCIENTIFIC_MODELING_2026-12-17.md). Work packages QGR-008-MATH-01 through -07 cover typed Abhidhamma relations, graph models, Lean proof literacy, jhāna evidence audit, human/AI ablation, vacuum-energy accounting and an independent arithmetic-geometry literacy lane. First priorities: MATH-01 and MATH-06. Phase 7 explicitly distinguishes verified formal checking from expert acceptance and marks the later December theorem claims unverified where public artifacts contain proof placeholders.


## Parallel track added — QGR-009

| ID | Workstream | Assignment | Deliverable | Dependencies |
|---|---|---|---|---|
| QGR-009 | **Core quantum gravity research [IN_PROGRESS]** | Continuously investigate quantum gravity itself: GR/QFT foundations, mathematical consistency, candidate approaches, black-hole information, cosmology, observations and AI-assisted formal/reproducible mathematics. Run alongside QGR-008 and all other tracks. | [QGR-009 research plan](research_tracks/QGR-009_QUANTUM_GRAVITY_CORE_RESEARCH_2026-12-17.md); sourced derivations, candidate comparison matrix and reproducible calculations. | Coordinate with QGR-001 through QGR-007; independent work can proceed immediately. |

**Operating rule:** Every repository must continuously research the subject named by its own repository identity while also advancing explicitly requested subprojects. Update README, TASK_BOARD and WORKLOG for substantive commits. Integrate tracks only where a mathematical or empirical bridge is demonstrated.


## Parallel execution — 2026-12-17

| ID | Status | This session's deliverable | Next action |
|---|---|---|---|
| QGR-001 | IN_PROGRESS | Sources added to Phase 1/8 reports for claims and evidence tracking. | Build primary-source bibliography and publication-status matrix. |
| QGR-002 | IN_PROGRESS | QGR-009 Phase 1 records conventions, Einstein equation, Newtonian limit and EFT rationale. | Expand linearized tensor derivation line by line and independently check signs. |
| QGR-003 | IN_PROGRESS | First neutral comparison of EFT, string/holography, LQG, asymptotic safety, CDT, causal sets and GFT. | Add primary references, observable claims and maturity criteria per approach. |
| QGR-004 | OPEN | Formal-proof/AI methodology retained in QGR-008 Phase 7. | Create benchmark suite with known equations, held-out cases and counterexamples. |
| QGR-005 | IN_PROGRESS | Newtonian limit and Casimir ideal-formula targets defined. | Produce reproducible notebook and independent numeric/unit checks. |
| QGR-006 | IN_PROGRESS | Gravitational-wave and black-hole observational channels identified. | Select one discriminating parameterized test with nuisance/systematics. |
| QGR-007 | OPEN | Black-hole information/thermodynamics remains a distinct core lane. | Select a bounded entropy or information derivation for reproduction. |
| QGR-008 | IN_PROGRESS | [Phase 8](research_tracks/QGR-008_PHASE8_PATTHANA_MATRIX_AND_VACUUM_ENERGY_AUDIT_2026-12-17.md): 24 paccaya working matrix, typed graph constraints, vacuum/Casimir energy ledger. | Collate canonical passages and reproduce Casimir formula with realistic corrections. |
| QGR-009 | IN_PROGRESS | [Phase 1](research_tracks/QGR-009_PHASE1_NEWTONIAN_LIMIT_AND_EFT_2026-12-17.md): Newtonian limit, EFT foundations and neutral approach map. | Expand tensor derivation, EFT correction and candidate evidence matrix. |

**Operating rule:** Advance all active tracks in parallel during each research session. A task can remain open while bounded work is completed in other tracks. Do not label plans as results or preprints as consensus.

 
## Parallel research update — 2026-12-17
| Track | New work this session | Evidence/status | Next reproducible action |
|---|---|---|---|
| QGR-001 | Cross-checked Paṭṭhāna enumeration against U Nārada, PTS guide, Nyanatiloka and Abhidhammatthasaṅgaha; added Cambridge/Ward/Donoghue and Casimir reviews. | IN_PROGRESS; source audit, not specialist peer review. | Record bibliographic metadata, page/section loci and translation variants in a source ledger. |
| QGR-002 | Expanded linearized connection, Ricci tensor and trace-reversed Newtonian limit. | IN_PROGRESS; standard derivation, sign audit open. | Independently expand R_00 and reconcile convention packages across references. |
| QGR-003 | Refined candidate comparison criteria: dynamics, semiclassical limit, observables and empirical contact. | IN_PROGRESS; first-pass taxonomy only. | Compare two approaches criterion-by-criterion using primary review papers. |
| QGR-004 | Formal verification target narrowed to symbolic identities and known GR limits; no unsupported AI theorem claims. | OPEN / preparatory. | Build a benchmark with known identities, axioms, counterexamples and proof-placeholder checks. |
| QGR-005 | Casimir ideal estimate calculated for A=1 cm² and a=1 μm: E≈−4.33×10⁻¹⁴ J, F≈−1.30×10⁻⁷ N. | IN_PROGRESS; ideal model only. | Reproduce in a versioned notebook; add realistic optical response and uncertainty before physical interpretation. |
| QGR-006 | Observational channels retained: gravitational waves, black-hole imaging/spectroscopy, pulsar timing and Solar-System tests. | IN_PROGRESS; no new constraint fit yet. | Choose one parameterized deviation and fit/compare against published data with systematics. |
| QGR-007 | Black-hole information remains independent; no entropy result claimed this session. | OPEN. | Reproduce Bekenstein-Hawking entropy formula and one carefully bounded information argument. |
| QGR-008 | [Phase 9](research_tracks/QGR-008_PHASE9_PATTHANA_SOURCE_AUDIT_AND_CASIMIR_SCALE_2026-12-17.md): translation audit, canonical/manual separation, ideal Casimir scale check. | IN_PROGRESS; Pāli specialist and real-material physics review open. | Encode three sourced Paṭṭhāna examples; study realistic Lifshitz corrections. |
| QGR-009 | [Phase 2](research_tracks/QGR-009_PHASE2_LINEARIZED_EINSTEIN_AND_NEWTONIAN_LIMIT_2026-12-17.md): first-order tensor expansion and Newtonian limit. | IN_PROGRESS; sign-convention audit open. | Independent R_00 derivation and reproducible symbolic check. |

## QGR-001A progress — 2026-12-29
- [QGR-001A GWTC-3 version-sensitive evidence register](research_tracks/QGR-001A_GWTC3_VERSION_AUDIT_2026-12-29.md): source-verified v1/v2 vs corrected v3 graviton-mass bound (1.27 vs 2.42 × 10⁻²³ eV/c²), with versioned machine-readable claims, source licenses and next reproducible action. Evidence class: literature/metadata audit; posterior not reproduced. QGR-001 remains IN_PROGRESS; QGR-005/006 need verified posterior archive and method inputs.

## Scope and parallel-track handoff — 2026-12-29
- [Scope and parallel-track handoff audit — 2026-12-29](RESEARCH_SCOPE_AND_HANDOFF_2026-12-29.md) records both mandatory parallel tracks, the approximate crosswalk of the two Phase 7 identifier sets, and exact source anchors.
- QGR-008: retain Phase 9's textual/ideal-model evidence and open source collation; next three fully sourced Paṭṭhāna examples with separate canonical/manual vocabularies.
- QGR-009: retain Phase 2 analytical work; next independent sign/limiting-case check and symbolic/numeric reproduction, not a claim of validated quantum gravity.
- QGR-001–007: progress according to bounded dependencies; latest QGR-001A is literature/metadata audit only. Track every work package independently; avoid claiming a full parallel cycle from one supporting audit.
- Scope clarification only, review pending; no new scientific result or status promotion.
