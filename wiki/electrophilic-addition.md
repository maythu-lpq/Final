# Electrophilic Addition to Alkenes — HX, Hydration, Oxymercuration

> **Source file:** `wiki/electrophilic-addition.md` | Part of the [Organic Chemistry Reaction Mechanism Wiki](index.md)
> **Raw source:** `raw/ch 8.pdf` (Wade, *Organic Chemistry*, Chapter 8, Sections 8-1 to 8-6)

---

## Overview

The C=C double bond has a **σ bond** and a weaker **π bond**. The π electrons sit above and below the plane of the molecule, far from the nuclei, so they are loosely held. The alkene therefore acts as a **nucleophile** (electron source) and attacks **electrophiles** (electron-poor species such as H⁺). Breaking the weak π bond and forming two new σ bonds is usually exothermic, so **addition** is the most common reaction of alkenes.

**General pattern (electrophilic addition):**

```
Step 1:  C=C  +  E⁺   →  E–C–C⁺          (π bond attacks the electrophile; carbocation forms)
Step 2:  E–C–C⁺  +  Nu⁻  →  E–C–C–Nu      (nucleophile captures the carbocation)
```

| Reaction | Reagent(s) | Orientation | Stereochemistry | Rearrangement? | Section |
|---|---|---|---|---|---|
| Hydrohalogenation | HCl, HBr, HI | **Markovnikov** | N/A (mixed) | Yes | 8-3A |
| Radical HBr addition | HBr + peroxides (ROOR) | **Anti-Markovnikov** | N/A (mixed) | No | 8-3B |
| Acid-catalyzed hydration | H₂O, H⁺ (dilute H₂SO₄) | Markovnikov | N/A (mixed) | Yes | 8-4 |
| Oxymercuration–demercuration | (1) Hg(OAc)₂, H₂O (2) NaBH₄ | Markovnikov | N/A (anti on the mercurinium step) | **No** | 8-5 |
| Alkoxymercuration–demercuration | (1) Hg(OAc)₂, ROH (2) NaBH₄ | Markovnikov (gives ether) | N/A | No | 8-6 |

---

## Kinetics & Rate Law

Wade's Chapter 8 does not give a numeric rate law for these additions. What it does give is the **rate-determining step**:

- **HX addition and acid hydration:** Step 1 (protonation of the π bond to form the carbocation) is the slow, endothermic step. Step 2 (nucleophile attacks the carbocation) is fast.
- Because the slow step makes a **carbocation**, the reaction goes fastest through the **most stable carbocation** (3° > 2° > 1°), exactly as in [SN1](sn1.md) and [E1](e1.md). This is the reason for Markovnikov orientation (Hammond postulate: the transition state looks like the carbocation).
- **Radical HBr addition** is a **free-radical chain reaction** (initiation → propagation → termination). Only a trace of peroxide is needed because each radical starts a long chain.

**Energy profile (HX addition):** two transition states with a **carbocation intermediate** in the valley between them; the first transition state (protonation) is the highest point.

---

## Step-by-Step Mechanism

### 1. Addition of HX (Markovnikov, Section 8-3A)

1. **Protonation:** the π bond attacks H of H–X. H adds to the **less substituted** carbon, giving the **more substituted carbocation**. X⁻ leaves.
2. **Capture:** X⁻ attacks the carbocation and forms the C–X bond.

> **Markovnikov's rule (original):** in addition of HX, H adds to the carbon that already has **more hydrogens**.
> **Markovnikov's rule (extended):** in electrophilic addition, the electrophile adds so as to form the **most stable intermediate**.

Example: 2-methylbut-2-ene + HBr → **2-bromo-2-methylbutane** (via the 3° carbocation).

Because a carbocation forms, **rearrangements** (1,2-hydride or 1,2-methyl shifts) can happen if they give a more stable cation.

### 2. Radical Addition of HBr with Peroxides (Anti-Markovnikov, Section 8-3B)

Discovered by Kharasch and Mayo (1933): HBr from old bottles containing peroxides gave the **opposite** orientation.

- **Initiation:** the weak O–O bond of ROOR breaks → 2 RO•. RO• + H–Br → ROH + **Br•**.
- **Propagation step 1:** Br• adds to the **less substituted** carbon → the more stable (more substituted) **alkyl radical**.
- **Propagation step 2:** the alkyl radical takes H• from HBr → product + new Br• (chain continues).
- Result: **Br ends up on the less substituted carbon** (anti-Markovnikov).
- Works **only with HBr** — not HCl or HI (their propagation steps are too endothermic).

Both rules have the same logic: the reaction goes through the **most stable intermediate**. In ionic addition H⁺ adds first; in radical addition Br• adds first — so the orientation flips.

### 3. Acid-Catalyzed Hydration (Section 8-4)

1. π bond is protonated by H₃O⁺ → most stable carbocation.
2. Water attacks the carbocation → protonated alcohol.
3. Water removes H⁺ → alcohol + H₃O⁺ (acid regenerated, so it is a catalyst).

- Hydration is the **reverse of acid-catalyzed dehydration** ([E1](e1.md)). Excess water pushes the equilibrium toward the alcohol; removing water and heating push it toward the alkene (**principle of microscopic reversibility**).
- Markovnikov orientation; rearrangements possible.

### 4. Oxymercuration–Demercuration (Section 8-5)

1. Hg(OAc)₂ gives ⁺HgOAc, which adds to the π bond forming a **mercurinium ion** (three-membered ring; no free carbocation).
2. **Water attacks the more substituted carbon** (it carries more δ+ charge) from the **back side** → organomercurial alcohol.
3. **Demercuration:** NaBH₄ replaces HgOAc with H.

- Markovnikov product, **no rearrangements**, milder than acid hydration.
- Note: mercury compounds are very toxic.

### 5. Alkoxymercuration–Demercuration (Section 8-6)

Same as oxymercuration, but an **alcohol (ROH)** is the solvent/nucleophile instead of water → **ether** with Markovnikov orientation (OR on the more substituted carbon).

---

## Stereochemistry

- **HX addition, acid hydration:** the carbocation is **planar (sp²)**, so the nucleophile can attack either face. If a new stereocenter forms from achiral starting materials, a **racemic mixture** results. Wade lists stereochemistry as **N/A**.
- **Radical HBr:** the alkyl radical is nearly planar → mixture of stereoisomers (N/A).
- **Oxymercuration:** the nucleophile opens the mercurinium ion from the back side (anti), but demercuration with NaBH₄ scrambles that carbon, so overall stereochemistry is N/A.

---

## Controlling Factors

### Substrate (Alkene Structure)
More substituted alkenes give more stable carbocations and react through them. The carbon that ends up with the electrophile is the **less substituted** one (ionic) — the **more substituted** carbon gets the nucleophile. Structures that allow a 1,2-shift to a more stable cation will rearrange (HX, H₃O⁺ only).

### Nucleophile / Electrophile
- Electrophile: H⁺ (HX, H₃O⁺), ⁺HgOAc, or Br• (radical).
- Nucleophile: X⁻, H₂O, ROH. The nucleophile always ends up on the carbon that carried the positive charge.

### Leaving Group
Not applicable — nothing leaves the alkene. (In the reverse reaction, E1 dehydration, H₂O is the leaving group.)

### Solvent & Conditions
- **Peroxides (ROOR) or light** switch HBr to the radical, anti-Markovnikov pathway.
- **Dilute aqueous acid / excess water** favors hydration; **concentrated acid + heat** favors the reverse dehydration.
- Use **oxymercuration** when you need Markovnikov alcohol **without rearrangement**.

---

## Related Mechanisms

- [SN1 — Unimolecular Nucleophilic Substitution](sn1.md) — the same carbocation stability order (3° > 2° > 1°) and the same 1,2-shifts.
- [E1 — Unimolecular Elimination](e1.md) — acid hydration is the reverse of E1 dehydration.
- [Syn Addition — Hydroboration, Hydrogenation, Carbenes, Syn Dihydroxylation](syn-addition.md) — hydroboration gives the **anti-Markovnikov** alcohol.
- [Anti Addition — Halogens, Halohydrins, Epoxides](anti-addition.md) — halonium ions are opened like the mercurinium ion.
- [Polymerization & Olefin Metathesis](polymerization-metathesis.md) — cationic polymerization is repeated electrophilic addition.
