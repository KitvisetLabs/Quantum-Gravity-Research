# QGR-008 Phase 14: remaining relation examples and corpus coverage (2026-12-29 15:20 ICT)

Builds on [Phase 13](QGR-008_PHASE13_TEMPORAL_REPETITION_AND_RESULT_RELATIONS_2026-12-29.md). Eleven examples across the remaining nine named types. The bounded corpus now includes all 24 named conditions, 33 specific examples, without claiming all textual occurrences, critical-edition collation or expert validation.

Source for all rows: traditional anonymous Paṭṭhāna, [1.1.1 enumeration and 1.1.2 Paccayaniddesa (1,3,9,15–20)](https://mail.dhammatalks.net/suttacentral/sc2016/sc/pi/patthana1.1.html), Chaṭṭha Saṅgāyana VRI edition with Dhamma Society corrections; Blake Walshe and Bhikkhu Sujato preparation, sc2016 2016-08-13, accessed 2026-12-29. Ancient Pāli public domain [rights](https://suttacentral.net/licensing?lang=en). English descriptions below are original working annotations, not translations reproduced.

| Type | Source → target | Restricted interpretation |
|---|---|---|
| 1 hetu | roots → associated phenomena and material arising from them | root relation |
| 3 adhipati | predominant effort → associated phenomena and material arising from them | predominance; no scalar strength assigned |
| 9 upanissaya | earlier wholesome phenomena → some later unwholesome phenomena | scoped textual example, not endorsement |
| 15 āhāra | edible food → body | material nutriment example |
| 15 āhāra | immaterial nutriments → associated phenomena and material arising from them | doctrinal nutriment, not calorie values |
| 16 indriya | eye faculty → eye-consciousness and associated phenomena | faculty distinct from visual object |
| 17 jhāna | jhāna factors → associated phenomena and material arising from them | doctrinal absorption factors |
| 18 magga | path factors → associated phenomena and material arising from them | doctrinal path factors |
| 19 sampayutta | four immaterial aggregates within group | mutual association |
| 20 vippayutta | material → immaterial phenomena | dissociation direction A |
| 20 vippayutta | immaterial → material phenomena | dissociation direction B |

Counterexamples to flattened interpretations: #15 has both material-food and immaterial-nutriment cases, so a generic map to calories would erase one; #9 includes a scoped cross-valence case, whereas Phase 13 #12 repetition examples preserve same-category valence in those rows. Type #20 has explicit directions both ways, so the gloss “dissociation” is not simply absence of a relationship. These are working readings, not physical causal claims.

[Machine-readable examples](QGR-008_PHASE14_REMAINING_RELATION_EXAMPLES_2026-12-29.json), [coverage manifest](QGR-008_CANONICAL_24_CONDITION_COVERAGE_2026-12-29.json). Read all four existing source JSONs at prior research head b91818af28cf9ee7a7f654c8486a1307b20a07de, combine with this phase and validate unique label per condition, exactly 24 conditions and 33 examples. Seven structural checks passed in actual JavaScript V8; manifest records files, counts and conditions. Reproduce by parsing the records, using integer condition field (or numeric suffix of legacy Phase 10 P-type ID), group by ID, check all integers 1–24 and distinct per-ID label; no source inferred for missing rows. Specialist review of every annotation, cross-edition scholarly collation and independent tests remain needed. Evidence classes TEXTUAL_DOCTRINAL and MATHEMATICAL_REPRESENTATION only.
