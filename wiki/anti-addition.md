# Anti Addition — Halogens, Halohydrins, Epoxides & Anti Dihydroxylation

> **Source file:** `wiki/anti-addition.md` | Part of the [Organic Chemistry Reaction Mechanism Wiki](index.md)
> **Raw source:** `raw/ch 8.pdf` (Wade, *Organic Chemistry*, Chapter 8, Sections 8-8, 8-9, 8-12, 8-13)

---

## Overview

In an **anti addition**, the two new groups add to **opposite faces** of the double bond. This happens when the first step makes a **three-membered ring** (a **halonium ion** or an **epoxide**) that blocks one face; the nucleophile then opens the ring by **back-side attack** (like [SN2](sn2.md)).

| Reaction | Reagent(s) | Product | Orientation | Stereo | Section |
|---|---|---|---|---|---|
| Halogenation | Cl₂ or Br₂ (sometimes I₂) in CH₂Cl₂ / CCl₄ | vicinal dihalide | N/A | **anti** | 8-8 |
| Halohydrin formation | X₂ + H₂O | halohydrin (X and OH) | **Markovnikov** (OH on more substituted C) | **anti** | 8-9 |
| Epoxidation | peroxyacid RCO₃H (e.g. mCPBA) | epoxide (oxirane) | N/A | **syn** (one step) | 8-12 |
| Anti dihydroxylation | (1) RCO₃H (2) H₃O⁺ | **trans**-1,2-diol | N/A | **anti** | 8-13 |

---

## Kinetics & Rate Law

Wade gives no numeric rate law. Kinetic points:

- **Step 1** (alkene attacks X₂ and forms the halonium ion) is the slow step.
- A halonium ion has **filled octets** on all atoms (unlike a carbocation), so it does **not rearrange**. But the strained three-membered ring with a positive charge on halogen is **strongly electrophilic**, so step 2 is fast.
- **Epoxidation** is a **one-step, concerted** reaction (the "butterfly" transition state).

---

## Step-by-Step Mechanism

### 1. Addition of Halogens (Section 8-8)

1. **Electrophilic attack:** the π electrons attack one Br of Br₂, expelling Br⁻ → **bromonium ion** (three-membered ring, Br⁺). Chloronium and iodonium ions form the same way.
2. **Back-side opening:** Br⁻ attacks one carbon from the **opposite face** of the ring → **vicinal dibromide** with the two Br atoms **anti**.

**Test for alkenes:** red-brown Br₂ in CCl₄ loses its color quickly with cyclohexene, but not with cyclohexane.

### 2. Halohydrin Formation (Section 8-9)

When X₂ is added in **water**, H₂O (present in large excess) opens the halonium ion instead of X⁻.

1. Alkene + X₂ → halonium ion.
2. **Water attacks the more substituted carbon** (it carries more δ+ charge; the bond to it is weaker), from the back side.
3. Loss of H⁺ → halohydrin.

**Orientation:** X⁺ acts like H⁺ → the **halogen goes to the less substituted carbon**, the **OH goes to the more substituted carbon** (Markovnikov). Stereo: **anti**.

### 3. Epoxidation (Section 8-12)

A **peroxyacid** (RCO₃H) has an extra O in an –O–O– linkage. In one concerted step, the weak O–O bond breaks and its outer O is transferred to the alkene → **epoxide** + carboxylic acid.
- Common reagent: **mCPBA** (meta-chloroperoxybenzoic acid).
- Both C–O bonds form on the same face → **syn**; alkene geometry is kept (cis alkene → cis epoxide).
- Formally an **oxidation** (a C–O bond is made).

### 4. Acid-Catalyzed Opening of Epoxides → Anti Dihydroxylation (Section 8-13)

1. H₃O⁺ protonates the epoxide oxygen.
2. Water attacks a ring carbon from the **back side** (opposite to the epoxide O).
3. Deprotonation → **trans-diol** (glycol).

Overall: alkene → (RCO₃H) → epoxide → (H₃O⁺) → **anti** diol. Compare with [syn dihydroxylation](syn-addition.md) (OsO₄ or KMnO₄) which gives the **cis**-diol.

---

## Stereochemistry

- **Halogenation and halohydrin formation: anti addition.** Cyclopentene + Br₂ → **trans**-1,2-dibromocyclopentane (racemic). Open-chain alkenes give stereospecific results (e.g. cis vs. trans but-2-ene give different stereoisomers of 2,3-dibromobutane).
- **Epoxidation: syn** (both C–O bonds on the same face).
- **Epoxide opening: back-side attack** → **anti** overall → **trans**-diol.
- When achiral reactants make chiral products, the product is **racemic** ("and enantiomer").

---

## Controlling Factors

### Substrate (Alkene Structure)
In unsymmetrical alkenes, the nucleophile (H₂O) attacks the **more substituted** ring carbon of the halonium ion. Geometry of the alkene decides which stereoisomer forms (stereospecific).

### Nucleophile / Electrophile
- Electrophile: X₂ (Br₂, Cl₂), or the O of a peroxyacid.
- Nucleophile that opens the ring: X⁻ (no water) → dihalide; **H₂O** (in excess) → halohydrin; H₂O + H⁺ on an epoxide → diol.

### Leaving Group
In step 1, **X⁻** is the leaving group from X₂ (the alkene "substitutes" on halogen). In epoxidation, the **carboxylic acid** (RCO₂H) is released.

### Solvent & Conditions
- **Inert solvent** (CH₂Cl₂, CCl₄) → dihalide.
- **Water as solvent** → halohydrin.
- At **very low Br₂ concentration** with light (e.g. **NBS**), allylic **substitution** can win over addition (see Section 6-6B).
- Epoxidation in **non-acidic** solvent keeps the epoxide; **aqueous acid** opens it to the diol.

---

## Related Mechanisms

- [SN2 — Bimolecular Nucleophilic Substitution](sn2.md) — ring opening is a back-side attack with inversion, just like SN2.
- [Electrophilic Addition — HX, Hydration, Oxymercuration](electrophilic-addition.md) — the mercurinium ion is opened the same way as a halonium ion.
- [Syn Addition — Hydroboration, Hydrogenation, Carbenes, Syn Dihydroxylation](syn-addition.md) — syn (cis) diols vs. anti (trans) diols.
- [Oxidative Cleavage — KMnO₄ and Ozonolysis](oxidative-cleavage.md) — stronger oxidation breaks the C=C bond completely.
