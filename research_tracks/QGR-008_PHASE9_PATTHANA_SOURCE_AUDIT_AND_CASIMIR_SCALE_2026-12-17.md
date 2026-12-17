# QGR-008 Phase 9 — Source-Critical Paṭṭhāna Matrix and Casimir Scale Check
**Date:** 2026-12-17 | **Status:** Translation audit and idealized numerical check completed; specialist review remains open.
**Evidence class:** TEXTUAL_DOCTRINAL / MATHEMATICAL_CHECK / PHYSICAL_THEORY.

## 1. Translation audit: anantara and samanantara
The Phase 8 table used “proximity/contiguity” for anantara/samanantara. This must not be treated as settled English terminology. U Nārada's Conditional Relations and the PTS study guide discuss these closely related terms; Nyanatiloka renders them “priority” and “contiguity.” Translation labels/order vary across sources. Therefore:
- Preserve Pāli labels as stable identifiers.
- Store each translator's English rendering separately with edition/page metadata.
- Do not use the English gloss alone as the relation's formal definition.
- Do not collapse the two edge types without textual justification.

Sources:
- U Nārada, Conditional Relations: https://ancient-buddhist-texts.net/Reference/PTS/U-Narada-Conditional-Relations-01.pdf
- PTS, Guide to Conditional Relations: https://palitextsociety.org/wp-content/uploads/2024/01/GuideConRelationslII.pdf
- Nyanatiloka, Buddhist Dictionary, paccaya: https://www.bps.lk/olib/bp/bp601s_Nyanatiloka_Buddhist-Dictonary.pdf
- Abhidhammatthasaṅgaha, conditional relations chapter: https://epitaka.org/en/book/Abhidh-s/pa%E1%B9%ADṭhānanayo-708

## 2. The 24 paccaya are not a generic causal graph
U Nārada describes Paṭṭhāna as analyzing the 22 triplets and 100 couplets of the Dhammasaṅgaṇī with reference to 24 conditions. The Abhidhammatthasaṅgaha later summarizes that all 24 conditions are included within four: object (ārammaṇa), decisive support (upanissaya), kamma, and presence (atthi). This is a later manual's summary, not a replacement for the canonical enumeration.

The data model must retain separate fields for:
- source layer: canonical Paṭṭhāna / commentary / manual;
- Pāli identifier;
- translator, edition and page for each English gloss;
- definition context and exact conditioned/conditioning states;
- temporal scope and relation subtype where specified;
- source citation and interpretation status.

The PTS guide notes that a full understanding requires analysis of states, time, manifold division and conditioned states. A 24-row glossary is only an index, not a complete Paṭṭhāna model.

## 3. Ideal Casimir scale calculation
For ideal, perfectly conducting parallel plates at zero temperature:
\[
E=-\frac{\pi^2\hbar c A}{720a^3},\qquad
F=-\frac{\pi^2\hbar c A}{240a^4}.
\]
Illustrative values: \(A=1\,\mathrm{cm^2}=10^{-4}\,\mathrm{m^2}\), \(a=1\,\mu\mathrm m=10^{-6}\,\mathrm m\). Using SI values of \(\hbar\) and c:
\[
E\approx-4.33\times10^{-14}\,\mathrm J,\qquad
F\approx-1.30\times10^{-7}\,\mathrm N.
\]
The negative signs indicate attractive interaction energy/force in this convention. This is an idealized scale, not a device prediction. Real-material calculations require optical response/dielectric functions, finite conductivity, temperature, geometry, roughness and separation calibration. Experimental uncertainties and background forces must also be included.

Bringing plates closer can release mechanical work; restoring the initial gap requires work, in addition to actuator, control and dissipation costs. The static formula does not establish a net-energy source.

Sources:
- Klimchitskaya, Mohideen & Mostepanenko, Rev. Mod. Phys. 81, 1827 (2009): https://doi.org/10.1103/RevModPhys.81.1827
- Brevik & Shapiro, J. Phys. Commun. 6, 015005 (2022): https://doi.org/10.1088/2399-6528/ac499f
- Jaffe, Phys. Rev. D 72, 021301 (2005): https://doi.org/10.1103/PhysRevD.72.021301

## 4. Revised work plan
1. Store translator-specific gloss records rather than a single English gloss.
2. Record the Abhidhammatthasaṅgaha fourfold summary separately from the canonical 24.
3. Encode three fully sourced worked Paṭṭhāna examples before scaling the graph.
4. Select Casimir materials and gap range only after obtaining optical data and a validated Lifshitz implementation.
5. Keep philosophical emptiness, Paṭṭhāna conditionality, QFT vacuum and extractable energy conceptually distinct unless a rigorous mapping is demonstrated.

## 5. Conclusion
This phase versions the textual translations and bounds the ideal Casimir scale numerically. Neither the graph nor the numerical estimate establishes a new physical mechanism or an energy source.
