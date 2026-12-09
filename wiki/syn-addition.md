# Syn Addition — Hydroboration, Hydrogenation, Carbenes, Syn Dihydroxylation

> **Source file:** `wiki/syn-addition.md` | Part of the [Organic Chemistry Reaction Mechanism Wiki](index.md)
> **Raw source:** `raw/ch 8.pdf` (Wade, *Organic Chemistry*, Chapter 8, Sections 8-7, 8-10, 8-11, 8-14)

---

## Overview

In a **syn addition**, both new groups add to the **same face** of the double bond. This happens when both groups are delivered at the same time from one reagent or one surface — through a **concerted, four-centered transition state**, a **metal surface**, or a **cyclic intermediate**. No free carbocation forms, so there are **no rearrangements**.

| Reaction | Reagent(s) | Product | Orientation | Section |
|---|---|---|---|---|
| Hydroboration–oxidation | (1) BH₃·THF (2) H₂O₂, ⁻OH | Alcohol | **Anti-Markovnikov** | 8-7 |
| Catalytic hydrogenation | H₂ + Pt, Pd, or Ni | Alkane | N/A | 8-10 |
| Simmons–Smith | CH₂I₂ + Zn(Cu) → ICH₂ZnI | Cyclopropane | N/A | 8-11A |
| Alpha elimination | CHX₃ + 50% NaOH (H₂O) → :CX₂ | Dihalocyclopropane | N/A | 8-11B |
| Syn dihydroxylation | OsO₄ + H₂O₂, or cold dilute KMnO₄ + ⁻OH | **cis**-1,2-Diol (glycol) | N/A | 8-14 |

---

## Kinetics & Rate Law

Wade does not give numeric rate laws for these reactions. Key kinetic points from Chapter 8:

- **Hydroboration** occurs in **one concerted step** (no intermediate). In the transition state, boron pulls π electrons and the other carbon gets a partial positive charge (δ+).
- **Hydrogenation** is **heterogeneous catalysis**: H₂ is adsorbed on the solid metal and the H–H bond is weakened. The catalyst lowers the activation energy; the reaction runs at room temperature and 1 atm H₂.
- **OsO₄** is used in **catalytic** amounts; H₂O₂ re-oxidizes the osmium so it can react again.

---

## Step-by-Step Mechanism

### 1. Hydroboration–Oxidation (Section 8-7)

**Hydroboration (step 1):** BH₃ has only six valence electrons, so it is a strong **electrophile**. In one concerted step, **B adds to the less substituted (less hindered) carbon** and **H adds to the more substituted carbon** through a four-centered transition state. Two reasons:
- **Electronic:** the δ+ charge in the transition state is more stable on the more substituted carbon.
- **Steric:** boron is bulkier and goes to the less hindered end.

**Stoichiometry:** BH₃ has three B–H bonds, so one BH₃ can add to **three** alkenes → trialkylborane (R₃B). BH₃ is used as the stable **BH₃·THF** complex.

**Oxidation (step 2):** H₂O₂ and NaOH replace the C–B bond with C–OH **with retention** of configuration. The orientation was already set in step 1.

**Net result:** H and OH add **anti-Markovnikov** and **syn**. This is the opposite orientation to [acid hydration and oxymercuration](electrophilic-addition.md).

### 2. Catalytic Hydrogenation (Section 8-10)

1. H₂ is adsorbed on the Pt / Pd / Ni surface; the H–H bond weakens.
2. One face of the alkene binds to the catalyst surface.
3. Two H atoms are inserted into the π bond from the surface.
4. The alkane is released from the catalyst.

Formally a **reduction**. Because both H atoms come from the surface, the addition is **syn** (1,2-dideuteriocyclohexene + H₂ → cis product).

### 3. Addition of Carbenes — Cyclopropanation (Section 8-11)

A **carbene** (R₂C:) has a neutral carbon with only two bonds and a lone pair — both electrophilic and nucleophilic. It adds to C=C in **one step** to make a **cyclopropane**.
- **Simmons–Smith:** CH₂I₂ + Zn(Cu) forms the **carbenoid** ICH₂ZnI, which transfers CH₂ to the alkene (ZnI₂ by-product).
- **Alpha elimination:** CHBr₃ (or CHCl₃) + 50% NaOH removes H⁺ and then X⁻ from the **same carbon** → dihalocarbene (:CBr₂) → dihalocyclopropane.
- The alkene's geometry is kept: **cis** alkene → **cis** cyclopropane.

### 4. Syn Dihydroxylation (Section 8-14)

- **OsO₄:** adds in a concerted step to form a **cyclic osmate ester**; hydrolysis (H₂O₂) gives the **cis-diol**. Catalytic OsO₄ + H₂O₂; high yields, but OsO₄ is toxic and expensive.
- **KMnO₄:** **cold, dilute, basic** permanganate forms a cyclic manganate ester → cis-diol. Cheap, but yields are lower; if it is warm or acidic, it over-oxidizes and **cleaves** the C=C bond (see [Oxidative Cleavage](oxidative-cleavage.md)).
- Purple KMnO₄ turns to brown MnO₂ — a simple test for alkenes.

---

## Stereochemistry

- **All reactions on this page are syn additions.**
- Cyclic alkene: both new groups end up **cis**. E.g. 1-methylcyclopentene + BH₃·THF, then H₂O₂/⁻OH → **trans-2-methylcyclopentanol** (H and OH are cis to each other; OH is trans to CH₃).
- **Syn dihydroxylation** of cyclohexene → **cis**-cyclohexane-1,2-diol. Compare with [anti dihydroxylation](anti-addition.md) which gives the **trans**-diol.
- If a new stereocenter forms from achiral starting materials, the product is **racemic** (attack on either face of the alkene).

---

## Controlling Factors

### Substrate (Alkene Structure)
- Hydroboration: boron goes to the **less substituted, less hindered** carbon.
- Hydrogenation: the catalyst binds the **less hindered face** of the alkene.
- Cis/trans geometry of the alkene is **kept** in cyclopropanation (stereospecific).

### Nucleophile / Electrophile (Reagent)
- BH₃ (electrophile, electron-deficient boron); H₂ on metal; carbene/carbenoid; OsO₄ or MnO₄⁻.
- Choose **OsO₄** for high yield; **cold dilute KMnO₄** for low cost (Section 8-14C).

### Leaving Group
Not applicable to the addition. (In alpha elimination, X⁻ leaves from the carbon to form the carbene.)

### Solvent & Conditions
- BH₃ is used as **BH₃·THF**; oxidation needs **basic H₂O₂**.
- Hydrogenation: alkene in alcohol, alkane, or acetic acid with solid catalyst, shaken under H₂.
- KMnO₄ must be **cold, dilute and basic**; warm/acidic conditions cause cleavage.

---

## Related Mechanisms

- [Electrophilic Addition — HX, Hydration, Oxymercuration](electrophilic-addition.md) — Markovnikov alcohols (compare hydroboration, anti-Markovnikov).
- [Anti Addition — Halogens, Halohydrins, Epoxides](anti-addition.md) — anti diols vs. syn diols.
- [Oxidative Cleavage — KMnO₄ and Ozonolysis](oxidative-cleavage.md) — what happens when permanganate is warm or acidic.
- [E2 — Bimolecular Elimination](e2.md) — E2 makes alkenes; hydrogenation turns them back into alkanes.
