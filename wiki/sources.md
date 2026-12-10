# Reference Sources Log

> **Directory:** `wiki/sources.md`  
> **Rule Reference:** `AGENTS.md` Section 2 & Section 9  
> This file tracks every source material placed in `raw/`, summarizing its topic, key concepts, and which `wiki/*.md` entries it feeds.

---

## Current Sources in `raw/`

### 1. `raw/Organic Chemistry ch 5-7.pdf`
- **Source Type:** Textbook Reference (L.G. Wade, *Organic Chemistry*, Chapters 5–7)
- **Topic:** Stereochemistry, Nucleophilic Substitutions, and Eliminations
- **Key Concepts Covered:**
  - **Chapter 5 (Stereochemistry):** Chirality, enantiomers, diastereomers, $(R)/(S)$ stereocenters, optical activity, Walden inversion.
  - **Chapter 6 (Substitution Reactions):** $\text{S}_\text{N}2$ mechanism (concerted backside attack, 2nd-order kinetics, steric hindrance, polar aprotic solvents), $\text{S}_\text{N}1$ mechanism (two-step carbocation intermediate, 1st-order kinetics, racemization, carbocation stability, 1,2-hydride and 1,2-methyl shifts, polar protic solvent stabilization).
  - **Chapter 7 (Elimination Reactions):** $\text{E}1$ mechanism (carbocation intermediate, Zaitsev's rule, heat promotion), $\text{E}2$ mechanism (concerted, anti-periplanar $180^\circ$ geometry, Zaitsev vs. Hofmann selectivity with bulky bases like $\text{KO}t\text{Bu}$), competition frameworks ($\text{S}_\text{N}2$ vs. $\text{E}2$, $\text{S}_\text{N}1$ vs. $\text{E}1$).
- **Wiki Pages Fed:**
  - `wiki/sn1.md` (Full coverage: kinetics, mechanism, stereochemistry, factors)
  - `wiki/sn2.md` (Full coverage: kinetics, backside attack, stereochemistry, factors)
  - `wiki/e1.md` (Full coverage: kinetics, mechanism, Zaitsev rule, factors)
  - `wiki/e2.md` (Full coverage: kinetics, anti-periplanar geometry, Hofmann vs. Zaitsev)
  - `wiki/nomenclature.md` (6-2 Nomenclature of Alkyl Halides; 7-4, 7-5 Nomenclature of Alkenes, cis-trans and E-Z; 5-3 R/S)
  - `wiki/index.md` (Master comparison table, mechanism summaries, decision trees)

### 2. `raw/ch 8.pdf`
- **Source Type:** Textbook Reference (L.G. Wade, *Organic Chemistry*, Chapter 8 — Reactions of Alkenes)
- **Topic:** Electrophilic addition, orientation (Markovnikov / anti-Markovnikov), syn and anti addition, oxidation, polymerization, metathesis
- **Key Concepts Covered:** π bond as nucleophile (8-1, 8-2); HX addition and radical HBr (8-3); acid hydration (8-4); oxymercuration and alkoxymercuration (8-5, 8-6); hydroboration (8-7); halogens and halohydrins (8-8, 8-9); hydrogenation (8-10); carbenes (8-11); epoxidation and epoxide opening (8-12, 8-13); syn dihydroxylation (8-14); oxidative cleavage (8-15); polymerization (8-16); olefin metathesis (8-17).
- **Conflicts with existing wiki:** None. Uses the same carbocation stability order and 1,2-shifts as `sn1.md` / `e1.md`; acid hydration is the reverse of E1 dehydration.
- **Wiki Pages Fed:**
  - `wiki/electrophilic-addition.md` (8-1 to 8-6)
  - `wiki/syn-addition.md` (8-7, 8-10, 8-11, 8-14)
  - `wiki/anti-addition.md` (8-8, 8-9, 8-12, 8-13)
  - `wiki/oxidative-cleavage.md` (8-15)
  - `wiki/polymerization-metathesis.md` (8-16, 8-17)
  - `wiki/index.md` (Chapter 8 summaries and alkene reaction table)

### 3. `raw/ch 9.pdf`
- **Topic:** Wade, *Organic Chemistry*, Chapter 9 — Alkynes (structure, acidity, acetylide synthesis, eliminations, additions, hydration, oxidation).
- **Status:** Ingested (approved by the user on 2026-12-10).
- **Wiki Pages Fed:**
  - `wiki/alkynes.md` (9-5 to 9-10)
  - `wiki/nomenclature.md` (9-2 Nomenclature of Alkynes)
  - `wiki/index.md` (Chapters 9–10 summaries and table)

### 4. `raw/ch 10.pdf`
- **Topic:** Wade, *Organic Chemistry*, Chapter 10 — Structure and Synthesis of Alcohols (acidity, Grignard/organolithium reagents, cuprates, hydride reductions, thiols).
- **Status:** Ingested (approved by the user on 2026-12-10).
- **Wiki Pages Fed:**
  - `wiki/alcohols.md` (10-2 to 10-12)
  - `wiki/nomenclature.md` (10-3 Nomenclature of Alcohols and Phenols, 10-12 thiol names)
  - `wiki/index.md` (Chapters 9–10 summaries and table)

### 5. `raw/ch 11.pdf`
- **Status:** Present in `raw/` but **not yet ingested** (to be discussed with the user first, per Section 9).

---

## Source Count & Status

- **Current Distinct Files in `raw/`:** **5** (ch 5-7, ch 8, ch 9, ch 10, ch 11)
- **Ingested into wiki:** **4** (ch 5-7, ch 8, ch 9, ch 10)
- **Target Minimum Sources:** **5** — met by files in `raw/`

---

## Proposed Additional Sources to Reach ≥ 5 Sources

| # | Suggested File Name | Proposed Topic | Target Wiki Pages to Feed |
|---|---|---|---|
| 2 | `raw/decision-guide-sn1-sn2-e1-e2.pdf` (or `.md`) | Comprehensive 4-parameter reaction decision matrix (substrate, nucleophile/base, solvent, temperature) with competition edge-cases. | `wiki/index.md`, `wiki/sn2.md`, `wiki/e2.md`, `wiki/e1.md` |
| 3 | `raw/stereochemistry-mechanisms.pdf` | Detailed stereochemical outcomes in cyclic & acyclic systems (cyclohexane chairs, trans-diaxial E2, inversion vs. racemization). | `wiki/sn1.md`, `wiki/sn2.md`, `wiki/e2.md` |
| 4 | `raw/solvent-and-leaving-group-effects.pdf` | Quantitative solvent polarities, dielectric constants ($\varepsilon$), nucleophile desolvation energy, and leaving group $\text{p}K_a$ scales. | `wiki/sn1.md`, `wiki/sn2.md`, `wiki/e1.md`, `wiki/e2.md` |
| 5 | `raw/carbocation-rearrangements.pdf` | Carbocation rearrangements in substitution and elimination (1,2-hydride, 1,2-methyl, ring expansions, driving forces). | `wiki/sn1.md`, `wiki/e1.md` |

---

*Log maintained according to `AGENTS.md` Section 9. No wiki mechanism file will be modified until new raw sources are discussed and approved by the user.*
