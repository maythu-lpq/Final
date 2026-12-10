# Alcohols — Structure, Acidity, Grignard Synthesis, Carbonyl Reduction

> **Source file:** `wiki/alcohols.md` | Part of the [Organic Chemistry Reaction Mechanism Wiki](index.md)
> **Raw source:** `raw/ch 10.pdf` (Wade, *Organic Chemistry*, Chapter 10, Sections 10-2 to 10-12)

---

## Overview

An **alcohol** has a hydroxy group (–OH) on an sp³ carbon. Alcohols are classified by the carbon that holds the OH:

| Class | Carbon bearing OH is bonded to | Example |
|---|---|---|
| **Methanol** | no other carbon | CH₃OH |
| **Primary (1°)** | one carbon | ethanol, CH₃CH₂OH |
| **Secondary (2°)** | two carbons | propan-2-ol, (CH₃)₂CHOH |
| **Tertiary (3°)** | three carbons | tert-butyl alcohol, (CH₃)₃COH |

A **phenol** has the OH on a benzene ring; an **enol** has it on a C=C (enols tautomerize, see [Alkynes](alkynes.md)).

Chapter 10 focuses on **making alcohols by forming C–C bonds** (Grignard and organolithium reagents adding to C=O) and by **reducing carbonyl groups** (NaBH₄, LiAlH₄, H₂).

| Reaction | Reagent(s) | Product | Section |
|---|---|---|---|
| Form Grignard reagent | R–X + Mg, dry ether | R–MgX | 10-8A |
| Form organolithium | R–X + 2 Li | R–Li + LiX | 10-8B |
| R–MgX + formaldehyde, then H₃O⁺ | H₂C=O | **1° alcohol** (+1 C) | 10-9A |
| R–MgX + aldehyde, then H₃O⁺ | R′CHO | **2° alcohol** | 10-9B |
| R–MgX + ketone, then H₃O⁺ | R′₂C=O | **3° alcohol** | 10-9C |
| 2 R–MgX + acid chloride or ester, then H₃O⁺ | R′COCl / R′COOR″ | **3° alcohol** with two identical R groups | 10-9D |
| R–MgX + ethylene oxide, then H₃O⁺ | epoxide | **1° alcohol** (+2 C) | 10-9E |
| Coupling | R₂CuLi + R′–X | R–R′ | 10-9F |
| Protonation (side reaction) | R–MgX + H₂O (or D₂O) | R–H (or R–D) | 10-10A |
| Hydride reduction | NaBH₄ (alcohol/water) | Aldehyde → 1°, ketone → 2° alcohol | 10-11A |
| Strong hydride reduction | (1) LiAlH₄, ether (2) H₃O⁺ | Also esters and acids → **1° alcohols** | 10-11B |
| Catalytic hydrogenation | H₂, Raney Ni | Alcohol (C=C also reduced) | 10-11C |

---

## Kinetics & Rate Law

Wade gives no numeric rate laws in Chapter 10. Key kinetic points:

- **Grignard and hydride additions** to C=O are **nucleophilic additions**: the nucleophile attacks the carbonyl carbon in one step, giving an **alkoxide** intermediate. A separate **work-up** step (water or dilute acid) protonates it.
- Acid chlorides and esters react **twice**: the ketone formed after the first addition is **more reactive** than the ester, so it cannot be stopped at the ketone.
- **Protonation** of Grignard/organolithium reagents by water or alcohols is **very fast and irreversible** (alkane pKa ≈ 50 vs water 15.7) — this is why the solvent must be dry.
- **LiAlH₄** is much **more reactive** than NaBH₄ (Al is less electronegative than B, so the H carries more negative charge).

---

## Step-by-Step Mechanism

### 1. Physical Properties (Section 10-4)

- **Hydrogen bonding** (O–H···O) gives alcohols much **higher boiling points** than ethers or alkanes of similar mass.
- The OH group is **hydrophilic**; the alkyl group is **hydrophobic**. Small alcohols (methanol, ethanol, propanols, tert-butyl alcohol) **mix with water**; solubility drops as the carbon chain gets longer.
- More **branching** → more compact → slightly lower boiling point but often higher water solubility.

### 2. Acidity of Alcohols and Phenols (Section 10-6)

Alcohols are weak acids: R–OH + B⁻ → R–O⁻ (**alkoxide ion**) + B–H.

| Compound | pKa |
|---|---|
| Methanol | 15.5 |
| Water | 15.7 |
| Ethanol | 15.9 |
| Isopropyl alcohol | 16.5 |
| tert-Butyl alcohol | 18.0 |
| 2-Chloroethanol | 14.3 |
| 2,2,2-Trichloroethanol | 12.2 |
| **Phenol** | **10.0** |
| Acetic acid | 4.74 |

- **More alkyl substitution → less acidic** (bulky alkoxides are poorly **solvated**).
- **Electron-withdrawing halogens → more acidic** (they stabilize the alkoxide); the effect is larger when more halogens are present and closer to the O.
- **Phenols** are about 10⁸ times more acidic than alcohols because the **phenoxide** negative charge is **delocalized by resonance** into the ring. Phenols react with **NaOH**; ordinary alcohols do not.
- **Making alkoxides:** alcohol + **Na or K metal** → alkoxide + ½ H₂ (K reacts faster; for hindered 3° alcohols use K). **NaH** also works.

### 3. Grignard and Organolithium Reagents (Section 10-8)

In a **C–metal bond**, the metal is more electropositive, so the carbon is **δ−**: it acts like a **carbanion** — a strong **nucleophile** and a strong **base**. (This is the reverse of an alkyl halide, where carbon is δ+.)

- **Grignard reagent:** R–X + Mg → **R–MgX**, in **dry ether** (diethyl ether or THF), which solvates and stabilizes the reagent. Works for 1°, 2°, 3°, vinyl and aryl halides. Reactivity: **I > Br > Cl**; fluorides generally do not react.
- **Organolithium:** R–X + 2 Li → **R–Li** + LiX. Ether is not required (alkane solvents work).

### 4. Grignard Addition to Aldehydes and Ketones (Sections 10-9A to 10-9C)

1. The nucleophilic **R⁻** of R–MgX attacks the **electrophilic carbonyl carbon**; the π electrons move onto oxygen → **magnesium alkoxide**.
2. **Work-up** with dilute acid (H₃O⁺) protonates the alkoxide → **alcohol**.

| Carbonyl | Alcohol formed | Groups on the carbinol carbon |
|---|---|---|
| Formaldehyde, H₂C=O | **Primary** | R + 2 H |
| Other aldehyde, R′CHO | **Secondary** | R + R′ + H |
| Ketone, R′R″C=O | **Tertiary** | R + R′ + R″ |

**Planning a synthesis (retrosynthesis):** look at the carbinol carbon (C–OH) of the target. One of its alkyl groups came from the Grignard; the rest (and the O) came from the carbonyl compound. A tertiary alcohol can often be made **three** different ways.

### 5. Grignard Addition to Acid Chlorides and Esters (Section 10-9D)

1. R–MgX adds to the C=O → tetrahedral intermediate.
2. The intermediate **kicks out** Cl⁻ or ⁻OR″ → a **ketone**.
3. The ketone (more reactive) reacts with a **second** R–MgX → alkoxide.
4. Work-up → **tertiary alcohol** with **two identical R groups** from the Grignard.

(A formate ester, HCOOR, gives a **secondary** alcohol with two identical groups.)

### 6. Ring-Opening of Ethylene Oxide (Section 10-9E)

Ordinary ethers do not react with Grignard reagents, but the **strained three-membered epoxide** does. R–MgX attacks a ring carbon (S<sub>N</sub>2-like), opening the ring; work-up gives **R–CH₂CH₂–OH**, a **primary alcohol with two extra carbons**. The OH ends up on the **second** carbon from the new C–C bond.

### 7. Lithium Dialkylcuprates (Section 10-9F)

**R₂CuLi** (Gilman reagent, from 2 R–Li + CuI) **couples** with alkyl, vinyl or aryl halides: R₂CuLi + R′–X → **R–R′**. This joins two carbon groups — something Grignard reagents do poorly (coupling is only a side reaction for them).

### 8. Side Reactions of Organometallic Reagents (Section 10-10)

- **Acidic protons destroy the reagent:** O–H (water, alcohols, carboxylic acids), N–H, S–H, and even **terminal alkyne** C–H protonate R–MgX → **R–H**. So reagents and solvents must be **dry**, and the molecule itself cannot contain these groups.
- **Useful version:** R–MgX + **D₂O** → R–D (deuterium labelling); overall this **reduces** R–X to R–H.
- **Electrophilic multiple bonds** (C=O, C≡N, N=O, S=O) elsewhere in the molecule or solvent will also react, so they must not be present.

### 9. Reduction of the Carbonyl Group — NaBH₄ vs LiAlH₄ (Section 10-11)

A **hydride ion (H⁻)** from a complex hydride attacks the carbonyl carbon → alkoxide; protonation → alcohol. **No carbon atoms are added** — this is a **reduction**.

| Reagent | Aldehyde | Ketone | Ester / acid | Notes |
|---|---|---|---|---|
| **NaBH₄** (in MeOH, EtOH or basic water) | 1° alcohol | 2° alcohol | **No reaction** | Mild, selective, safe |
| **LiAlH₄** (in dry ether), then H₃O⁺ | 1° alcohol | 2° alcohol | **1° alcohol** | Strong; reacts **explosively with water** |
| **H₂, Raney Ni** | 1° alcohol | 2° alcohol | — | Also reduces **C=C** (not selective) |

- **NaBH₄** is the choice when the molecule also has an ester or acid you want to keep.
- **LiAlH₄** reduces esters (to two alcohols) and carboxylic acids to **primary alcohols**.
- To reduce **only** the C=O and keep a C=C, use NaBH₄ (not H₂/Ni).

### 10. Thiols (Section 10-12)

**Thiols** (mercaptans, R–SH) are the sulfur analogues of alcohols, named with the suffix **-thiol** (e.g. ethanethiol); as a substituent, –SH is "**mercapto**".
- Strong, unpleasant **odor**; weaker hydrogen bonding → **lower boiling points** than the matching alcohols.
- **More acidic** than alcohols (ethanethiol pKa ≈ 10.5); NaOH converts them to **thiolate** ions (RS⁻), which are good nucleophiles.
- **Synthesis:** S<sub>N</sub>2 of an unhindered alkyl halide with **excess NaSH** (excess stops a second alkylation to a sulfide R–S–R).
- Mild **oxidation** (e.g. Br₂) joins two thiols into a **disulfide** (R–S–S–R); reduction (e.g. Zn/HCl) reverses it. Disulfide bridges hold protein shapes together.

---

## Stereochemistry

- The carbonyl carbon is **planar (sp²)**, so a Grignard or hydride can attack **either face** with equal chance.
- If the new carbinol carbon becomes a **stereocenter** (from an achiral starting material), the product is a **racemic mixture**.
- Grignard ring-opening of an epoxide is **back-side (S<sub>N</sub>2-like)** attack.
- Cuprate coupling and Grignard formation do not set stereocenters in the Ch 10 examples.

---

## Controlling Factors

### Substrate (Carbonyl Compound / Halide)
- **Which carbonyl?** Formaldehyde → 1°, aldehyde → 2°, ketone → 3°, ester/acid chloride → 3° with two identical groups, ethylene oxide → 1° (+2 C).
- **Which reducing agent?** NaBH₄ for aldehydes/ketones only; LiAlH₄ also for esters and acids.
- The halide used to make R–MgX can be 1°, 2°, 3°, vinyl or aryl (I > Br > Cl; not F).

### Nucleophile / Electrophile (Reagent)
- **R–MgX, R–Li:** carbon nucleophiles **and** very strong bases (conjugate acids pKa ≈ 50).
- **R₂CuLi:** for **coupling** with halides.
- **NaBH₄ / LiAlH₄:** hydride (H⁻) nucleophiles.
- Compare acetylide ions (pKa 25), which add to C=O the same way ([Alkynes](alkynes.md)).

### Leaving Group
- In **acid chlorides and esters**, Cl⁻ or ⁻OR leaves after the first addition (that is why two equivalents add).
- In **ethylene oxide**, the ring oxygen is the leaving group (released by ring strain).
- In **cuprate coupling**, X⁻ leaves from R′–X.
- In simple aldehyde/ketone additions, there is no leaving group — not applicable.

### Solvent & Conditions
- Grignard and organolithium reactions: **dry ether or THF**, no water, alcohols, N–H, S–H or other acidic protons; **H₃O⁺ work-up** afterwards.
- **NaBH₄:** methanol, ethanol or basic water.
- **LiAlH₄:** dry ether, then careful aqueous work-up.

---

## Common Mistakes

1. Adding water/acid **at the same time** as the Grignard (it destroys the reagent) — work-up is a **separate second step**.
2. Using a Grignard made from a halide that also has an **OH, NH, SH, COOH or C=O** group.
3. Forgetting that **esters add two** Grignard groups.
4. Using **NaBH₄** to reduce an ester or acid (it won't; use LiAlH₄).
5. Using **H₂/Ni** when a C=C must be kept.
6. Thinking ordinary alcohols react with NaOH — only **phenols** (pKa 10) do.

---

## Related Mechanisms

- [Alkynes](alkynes.md) — acetylide ions add to C=O the same way
- [Electrophilic Addition](electrophilic-addition.md) — alcohols from alkenes (acid hydration, oxymercuration)
- [Syn Addition](syn-addition.md) — hydroboration–oxidation (anti-Markovnikov alcohols) and syn dihydroxylation
- [Anti Addition](anti-addition.md) — epoxides and anti-diols
- [SN2](sn2.md) — thiolate and epoxide ring-opening nucleophiles
- [E1](e1.md), [SN1](sn1.md) — what alcohols do next (dehydration, substitution; Ch 11)
