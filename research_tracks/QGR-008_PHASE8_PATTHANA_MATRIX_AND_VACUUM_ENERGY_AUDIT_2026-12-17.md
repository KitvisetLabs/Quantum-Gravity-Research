# QGR-008 Phase 8 — Paṭṭhāna Relation Matrix and Vacuum-Energy Accounting
**Date:** 2026-12-17  
**Status:** Initial structured matrix and physics audit completed; textual specialist and physics review remain open.  
**Evidence classes:** TEXTUAL_DOCTRINAL / MATHEMATICAL_REPRESENTATION / PHYSICAL_THEORY / EMPIRICAL.

## 1. Paṭṭhāna: 24 paccaya as a typed relation vocabulary
The canonical enumeration in the Paṭṭhāna is a list of 24 conditions. They should be represented as named relation types, not flattened into a single generic “cause” arrow. Different conditions encode different relations; some are temporally prior, some co-arising, some object-based, and some concern presence/absence or support.

| # | Pāli | Working English gloss | Modeling caution |
|---:|---|---|---|
| 1 | hetu | root condition | Not simply a sufficient cause |
| 2 | ārammaṇa | object condition | Object relation, not necessarily a physical push |
| 3 | adhipati | predominance condition | Context-specific dominance relation |
| 4 | anantara | proximity/contiguity condition | Sequential relation |
| 5 | samanantara | contiguity/immediacy condition | Closely related to #4; retain textual distinction |
| 6 | sahajāta | co-nascence condition | Co-arising relation, not ordinary temporal causation |
| 7 | aññamañña | reciprocity condition | Mutual conditioning |
| 8 | nissaya | dependence/support condition | Support relation |
| 9 | upanissaya | decisive-support condition | Strong support; do not equate with efficient cause |
| 10 | purejāta | pre-nascence condition | Prior arising relative to conditioned state |
| 11 | pacchājāta | post-nascence condition | Later arising relation |
| 12 | āsevana | repetition condition | Repetition/precedent strengthening in the doctrinal scheme |
| 13 | kamma | kamma condition | Ethical/volitional doctrinal relation; not Newtonian force |
| 14 | vipāka | result condition | Resultant relation within the doctrinal system |
| 15 | āhāra | nutriment condition | Includes doctrinal forms of nutriment; not only calories |
| 16 | indriya | faculty condition | Faculty/potency relation |
| 17 | jhāna | jhāna condition | Factors of absorption; not identical with a meditation label |
| 18 | magga | path condition | Path-factor relation |
| 19 | sampayutta | association condition | Conjoined mental phenomena; not generic correlation |
| 20 | vippayutta | dissociation condition | Non-association relation |
| 21 | atthi | presence condition | Presence as condition |
| 22 | natthi | absence condition | Absence as condition |
| 23 | vigata | disappearance condition | Disappearance as condition |
| 24 | avigata | non-disappearance condition | Continued presence/non-disappearance |

This English table is a working lexicon, not a critical edition. Translation choices vary (e.g. proximity/contiguity); exact scope must be checked against Pāli passages and U Nārada's translation/commentary. The relation vocabulary is useful for a typed graph, but the graph is an interpretive representation—not proof that the canonical categories are modern causal mechanisms.

## 2. Minimal typed graph schema
Define distinct node classes:
- MentalEvent (e.g. citta/cetasika as described by the chosen textual tradition)
- MaterialPhenomenon (rūpa)
- ConceptualObject (paññatti, where relevant)
- UnconditionedCategory (nibbāna, according to the tradition's classification)
- TextualClaim (a sourced statement in a specified edition/commentary)

Define relation edges as (source, paccaya_type, target, temporal_scope, source_reference, interpretation_status). Do not infer an edge merely because two nodes co-occur. A graph edge requires a textual passage and a declared doctrinal scope. Keep canonical Abhidhamma, commentarial explanation and later manual summaries as separate provenance layers.

### Minimal validation rules
1. A sahajāta edge must encode co-arising, not earlier-than.
2. anantara/samanantara must not be collapsed without textual justification.
3. ārammaṇa identifies an object-condition relation, not a physical force.
4. kamma and vipāka remain doctrinal relation labels, not units or physical energy.
5. sampayutta is not equivalent to statistical correlation.
6. Absence/presence relations are not ordinary material causal arrows.
7. Every edge carries a source and edition/translation identifier.

## 3. Physics audit: vacuum state, Casimir effect and extractable energy
### 3.1 Distinctions
- **Philosophical nothingness:** a metaphysical notion; not a state variable in quantum field theory.
- **QFT vacuum:** a state of specified quantum fields and a Hamiltonian/background, often the lowest-energy state under stated conditions.
- **Zero-point contribution:** formal ground-state contributions that require careful treatment, regularization and renormalization.
- **Vacuum fluctuations/correlations:** properties of quantum observables in a state; not a freely accessible energy reservoir.
- **Casimir interaction:** measurable force/energy difference associated with boundary conditions and interacting fields/materials. Its interpretation and calculation can be formulated in more than one way; it is not proof of unlimited net energy extraction.

For ideal parallel perfectly conducting plates at zero temperature, the standard idealized result is
\[
\frac{E}{A}=-\frac{\pi^2\hbar c}{720a^3},\qquad
\frac{F}{A}=-\frac{\pi^2\hbar c}{240a^4},
\]
where a is plate separation. This is an ideal boundary-condition result; real materials, finite conductivity, temperature, geometry and surface effects modify it.

The force can do work as plates move closer, but a complete cycle must include the work required to restore the initial configuration and all apparatus/material losses. No cyclic net-energy gain follows from the static Casimir formula. The result is not a mechanism for generating energy from philosophical nothingness.

### 3.2 Why Casimir is not a simple proof of extractable zero-point energy
Jaffe's analysis shows Casimir forces can be computed as relativistic quantum forces between charges and currents without requiring a literal interpretation as direct access to absolute zero-point energy. Other field-theoretic treatments express the result as a difference of vacuum energies under different boundary conditions. The experimentally relevant quantity is the force/energy difference; the ontology of divergent absolute vacuum energy is more subtle.

A proposed extraction mechanism must state the full cycle, field state, boundary conditions, energy source, work input, heat/radiation output, back-reaction and uncertainty. It must close the energy balance in joules and reproduce independently.

## 4. Cross-domain boundary
The Paṭṭhāna's paccaya vocabulary and QFT's field-theoretic vacuum are different explanatory systems. Similar words such as “condition,” “energy,” “emptiness” or “arising” do not establish mathematical identity. A bridge is accepted only if one defines a mapping, proves a nontrivial result under that mapping, derives a distinct measurable prediction and obtains independent confirmation.

## 5. Research priorities
1. Collate the 24 paccaya passages from a named Pāli edition and at least one recognized translation; record variants and commentary separately.
2. Build a small typed graph from a limited set of explicitly cited Paṭṭhāna examples; unit-test the validation rules.
3. Review all 24 condition types with a Pāli/Abhidhamma specialist before claiming the matrix is definitive.
4. Reproduce the ideal Casimir formula from a primary derivation and compare at least one realistic-material correction.
5. Create a cyclic-work ledger for any proposed vacuum-energy device; reject claims that omit restoration work or system boundaries.
6. Continue the jhāna evidence audit using preregistered outcomes and distinguish the 7T ACAM-J preprint from a replicated consensus result.

## 6. Sources
- OpenTipitaka, Paṭṭhāna, enumeration of 24 conditions: https://www.opentipitaka.org/texts/abh03m7_mul?ui=en
- Pāli Text Society, Conditional Relations (translation of Tikapaṭṭhāna and 24 paccayas): https://palitextsociety.org/product/conditional-relations/
- Karunadasa, Theravāda Abhidhamma: Its Inquiry into the Nature of Conditioned Reality: https://www.bps.lk/olib/bp/bp439s_Karunadasa_Theravada-Abhidharma.pdf
- Jaffe, “Casimir Effect and the Quantum Vacuum,” Physical Review D 72, 021301 (2005): https://doi.org/10.1103/PhysRevD.72.021301
- “Quantum vacuum effects in nonrelativistic quantum field theory,” Physical Review D 108, L121702 (2023): https://doi.org/10.1103/PhysRevD.108.L121702
- Yang et al., “The neuroscience of highly stable, positive, and refined states of consciousness during jhana-type advanced concentration absorption meditation,” 7T fMRI preprint (2025): https://pubmed.ncbi.nlm.nih.gov/41292740/

## 7. Conclusion
The first useful mathematical step is to preserve the Paṭṭhāna's 24 relation types in a provenance-aware graph rather than treating them as generic causal arrows. The first useful physical step is to distinguish measurable vacuum-related effects from claims of net energy extraction. Neither line currently establishes a physical identity between Buddhist emptiness, consciousness and quantum vacuum.
