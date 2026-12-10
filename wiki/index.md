# Organic Chemistry Reaction Mechanisms — LLM Wiki Index

> This wiki is a structured knowledge base covering the four core substitution/elimination mechanisms (**SN1**, **SN2**, **E1**, **E2**, Wade Ch 5–7) and the **reactions of alkenes** (Wade Ch 8: electrophilic, syn and anti addition, oxidative cleavage, polymerization and metathesis). Each entry is written at a Clayden/McMurry/Wade textbook level and includes mechanism steps, stereochemistry, controlling factors, and cross-references. Use this index to navigate between mechanisms, compare them side-by-side, and decide which one applies to a given substrate/reagent combination.

---

## Quick Navigation

| Mechanism | Type | Link |
|-----------|------|------|
| SN1 | Unimolecular Nucleophilic Substitution | [SN1 — Unimolecular Nucleophilic Substitution](sn1.md) |
| SN2 | Bimolecular Nucleophilic Substitution | [SN2 — Bimolecular Nucleophilic Substitution](sn2.md) |
| E1 | Unimolecular Elimination | [E1 — Unimolecular Elimination](e1.md) |
| E2 | Bimolecular Elimination | [E2 — Bimolecular Elimination](e2.md) |
| Electrophilic Addition | Alkene Addition (Markovnikov / anti-Markovnikov) | [Electrophilic Addition — HX, Hydration, Oxymercuration](electrophilic-addition.md) |
| Syn Addition | Alkene Addition (same face) | [Syn Addition — Hydroboration, Hydrogenation, Carbenes, Syn Dihydroxylation](syn-addition.md) |
| Anti Addition | Alkene Addition (opposite faces) | [Anti Addition — Halogens, Halohydrins, Epoxides](anti-addition.md) |
| Oxidative Cleavage | Alkene Oxidation (C=C broken) | [Oxidative Cleavage — KMnO₄ and Ozonolysis](oxidative-cleavage.md) |
| Polymerization & Olefin Metathesis | Chain Growth / Alkylidene Exchange | [Polymerization & Olefin Metathesis](polymerization-metathesis.md) |
| Alkynes | Acetylides, Additions, Reductions, Hydration (Ch 9) | [Alkynes — Acidity, Acetylide Synthesis, Additions, Oxidation](alkynes.md) |
| Nomenclature | IUPAC Naming of Halides, Alkenes, Alkynes, Alcohols (Ch 6, 7, 9, 10) | [Nomenclature — Naming Alkyl Halides, Alkenes, Alkynes, Alcohols and Thiols](nomenclature.md) |
| Alcohols | Grignard Synthesis, Carbonyl Reduction, Thiols (Ch 10) | [Alcohols — Structure, Acidity, Grignard Synthesis, Carbonyl Reduction](alcohols.md) |

---

## Mechanism Summaries

### SN1 — Unimolecular Nucleophilic Substitution

SN1 is a two-step reaction: the leaving group first departs to form a planar carbocation intermediate, then the nucleophile attacks from either face. Because the rate depends only on the substrate concentration (`Rate = k[substrate]`), it is first-order and strongly favors tertiary substrates in polar protic solvents. The planar carbocation leads to **racemization** at the stereocenter.

### SN2 — Bimolecular Nucleophilic Substitution

SN2 is a single concerted step in which a strong nucleophile attacks the back face of the electrophilic carbon while the leaving group departs simultaneously. The rate is second-order (`Rate = k[substrate][nucleophile]`), and the reaction is fastest on methyl and primary substrates where steric hindrance is minimal. The backside attack geometry enforces **complete inversion of configuration** (Walden inversion) at the stereocenter.

### E1 — Unimolecular Elimination

E1 is a two-step elimination: ionization of the leaving group forms a carbocation intermediate (identical first step to SN1), followed by loss of a β-proton to a base, generating an alkene. The rate depends only on substrate concentration (`Rate = k[substrate]`), and the reaction favors tertiary substrates, weak bases, polar protic solvents, and high temperatures. Products follow **Zaitsev's rule** (more substituted alkene predominates).

### E2 — Bimolecular Elimination

E2 is a single concerted step in which a strong base abstracts a β-hydrogen while the leaving group departs simultaneously, forming an alkene directly. The rate is second-order (`Rate = k[substrate][base]`), and the reaction requires a strict **anti-periplanar geometry** between the β-H and the leaving group. It operates on all substrate classes with a strong base and high temperature; bulky bases can override Zaitsev selectivity to give the **Hofmann product**.

---

## Reactions of Alkenes (Chapter 8)

Alkenes are **nucleophiles**: the loosely held π electrons attack electrophiles, so **addition** is their typical reaction. The key questions for every alkene reaction are **orientation** (Markovnikov or anti-Markovnikov), **stereochemistry** (syn or anti), and **rearrangement** (only when a free carbocation forms).

### Electrophilic Addition — HX, Hydration, Oxymercuration

The π bond attacks an electrophile (H⁺, ⁺HgOAc or Br•). HX and acid hydration go through the **most stable carbocation**, giving **Markovnikov** products with possible rearrangements. HBr with peroxides adds by a radical chain (**anti-Markovnikov**). Oxymercuration–demercuration gives Markovnikov alcohols **without rearrangement**.

### Syn Addition — Hydroboration, Hydrogenation, Carbenes, Syn Dihydroxylation

Both new groups add to the **same face**. Hydroboration–oxidation gives **anti-Markovnikov** alcohols; H₂/Pt reduces alkenes to alkanes; carbenes (Simmons–Smith) make cyclopropanes; OsO₄ or cold dilute KMnO₄ give **cis**-diols. No rearrangements.

### Anti Addition — Halogens, Halohydrins, Epoxides

X₂ forms a three-membered **halonium ion**, which is opened by back-side attack → **anti** dihalides, or **halohydrins** in water (OH on the more substituted carbon). Peroxyacids make **epoxides** (syn); acid opening of the epoxide gives **trans**-diols.

### Oxidative Cleavage — KMnO₄ and Ozonolysis

Both bonds of C=C break and each alkene carbon becomes C=O. **Ozonolysis** (O₃, then (CH₃)₂S) gives ketones and aldehydes; **warm/acidic KMnO₄** gives ketones and carboxylic acids. Used to locate double bonds.

### Polymerization & Olefin Metathesis

Alkenes form **addition polymers** by cationic, radical, or anionic chain reactions (initiation → propagation → termination). **Olefin metathesis** (Schrock or Grubbs catalyst) swaps the =CHR groups between alkenes through a metallacyclobutane.

### Alkene Reaction Summary Table

| Reaction | Reagent | Orientation | Stereo | Rearr.? | Wiki |
|---|---|---|---|---|---|
| HX addition | HCl, HBr, HI | Markovnikov | N/A | Yes | [electrophilic-addition](electrophilic-addition.md) |
| HBr + peroxides | HBr, ROOR | anti-Markovnikov | N/A | No | [electrophilic-addition](electrophilic-addition.md) |
| Acid hydration | H₂O, H⁺ | Markovnikov | N/A | Yes | [electrophilic-addition](electrophilic-addition.md) |
| Oxymercuration–demercuration | Hg(OAc)₂, H₂O; NaBH₄ | Markovnikov | N/A | No | [electrophilic-addition](electrophilic-addition.md) |
| Hydroboration–oxidation | BH₃·THF; H₂O₂, ⁻OH | anti-Markovnikov | syn | No | [syn-addition](syn-addition.md) |
| Catalytic hydrogenation | H₂, Pt/Pd/Ni | N/A | syn | No | [syn-addition](syn-addition.md) |
| Simmons–Smith | CH₂I₂, Zn(Cu) | N/A | syn | No | [syn-addition](syn-addition.md) |
| Syn dihydroxylation | OsO₄/H₂O₂ or cold KMnO₄ | N/A | syn | No | [syn-addition](syn-addition.md) |
| Halogenation | Br₂ or Cl₂ | N/A | anti | No | [anti-addition](anti-addition.md) |
| Halohydrin | X₂, H₂O | Markovnikov (OH) | anti | No | [anti-addition](anti-addition.md) |
| Epoxidation | RCO₃H (mCPBA) | N/A | syn | No | [anti-addition](anti-addition.md) |
| Anti dihydroxylation | RCO₃H; H₃O⁺ | N/A | anti | No | [anti-addition](anti-addition.md) |
| Ozonolysis | O₃; (CH₃)₂S | — | — | No | [oxidative-cleavage](oxidative-cleavage.md) |
| KMnO₄ cleavage | warm/acidic KMnO₄ | — | — | No | [oxidative-cleavage](oxidative-cleavage.md) |
| Polymerization | H⁺, ROOR, or base | — | — | — | [polymerization-metathesis](polymerization-metathesis.md) |
| Olefin metathesis | Schrock / Grubbs | — | cis + trans | — | [polymerization-metathesis](polymerization-metathesis.md) |

---

## Alkynes and Alcohols (Chapters 9–10)

### Alkynes — Acidity, Acetylide Synthesis, Additions, Oxidation
Terminal alkynes (pKa ≈ 25) are deprotonated by NaNH₂ to acetylide ions, which make new C–C bonds with 1° halides (S<sub>N</sub>2) or C=O groups. Alkynes add H₂ (Lindlar → cis, Na/NH₃ → trans, Pt → alkane), X₂ and HX (once or twice), and water (HgSO₄ → ketone, Sia₂BH → aldehyde). KMnO₄ and O₃ oxidize or cleave the triple bond. → [alkynes.md](alkynes.md)

### Alcohols — Structure, Acidity, Grignard Synthesis, Carbonyl Reduction
Alcohols are classified 1°/2°/3°; acidity falls with substitution and rises with electron-withdrawing groups (phenol pKa 10). Grignard (R–MgX) and organolithium reagents add to formaldehyde (1°), aldehydes (2°), ketones (3°), esters (3°, two identical groups) and ethylene oxide (1°, +2 C). NaBH₄ reduces aldehydes/ketones; LiAlH₄ also reduces esters and acids. Thiols (R–SH) are more acidic and oxidize to disulfides. → [alcohols.md](alcohols.md)

### Alkyne & Alcohol Reaction Summary Table

| Reaction | Reagent(s) | Product | Stereo / Orientation | Wiki |
|---|---|---|---|---|
| Acetylide formation | NaNH₂ | R–C≡C⁻ | terminal only | [alkynes](alkynes.md) |
| Acetylide alkylation | R–C≡C⁻ + 1° R′X | internal alkyne | S<sub>N</sub>2 | [alkynes](alkynes.md) |
| Lindlar reduction | H₂, Pd/BaSO₄, quinoline | cis alkene | syn | [alkynes](alkynes.md) |
| Dissolving-metal reduction | Na, NH₃(l) | trans alkene | anti | [alkynes](alkynes.md) |
| Hg²⁺ hydration | H₂SO₄, HgSO₄, H₂O | ketone | Markovnikov | [alkynes](alkynes.md) |
| Hydroboration of alkyne | Sia₂BH; H₂O₂, ⁻OH | aldehyde | anti-Markovnikov | [alkynes](alkynes.md) |
| Grignard + aldehyde/ketone | R–MgX; H₃O⁺ | 2° / 3° alcohol | racemic if new stereocenter | [alcohols](alcohols.md) |
| Grignard + ester | 2 R–MgX; H₃O⁺ | 3° alcohol | two identical R | [alcohols](alcohols.md) |
| Grignard + ethylene oxide | R–MgX; H₃O⁺ | 1° alcohol (+2 C) | back-side attack | [alcohols](alcohols.md) |
| Hydride reduction | NaBH₄ or LiAlH₄ | 1° / 2° alcohol | racemic if new stereocenter | [alcohols](alcohols.md) |

---

## Comparison Table

| Property | SN1 | SN2 | E1 | E2 |
|----------|-----|-----|----|----|
| **Molecularity** | Unimolecular | Bimolecular | Unimolecular | Bimolecular |
| **Rate Law** | Rate = k[substrate] | Rate = k[substrate][Nu] | Rate = k[substrate] | Rate = k[substrate][base] |
| **Steps** | 2 (ionization → attack) | 1 (concerted) | 2 (ionization → deprotonation) | 1 (concerted) |
| **Carbocation Intermediate** | Yes | No | Yes | No |
| **Stereochemistry** | Racemization (± inversion) | Complete inversion (Walden) | Mixture / Zaitsev alkene | Anti-periplanar; E/Z determined by geometry |
| **Best Substrate** | 3° (benzylic/allylic 2° ok) | Methyl > 1° > 2° (not 3°) | 3° >> 2° | 3° > 2° > 1° |
| **Nucleophile/Base Needed** | Weak Nu (H₂O, ROH) | Strong, polarizable Nu (I⁻, CN⁻, RS⁻, RO⁻) | Weak base (H₂O, ROH) | Strong base (NaOH, NaOEt, NaOtBu, DBU) |
| **Best Solvent** | Polar protic (H₂O, ROH) | Polar aprotic (DMSO, DMF, acetone) | Polar protic (H₂O, ROH) | Polar aprotic or protic (high conc. base) |
| **Temperature** | Low–moderate | Low–moderate | High favors E1 over SN1 | High favors E2 over SN2 |

---

## Decision Guide

Use the following flowchart of questions to determine which mechanism applies. Work through the questions in order.

```
START
  │
  ▼
Q1. What is the substrate class?
  ├─ Methyl (CH₃-X) ──────────────────────────────► SN2 only
  │
  ├─ Primary (1°, RCH₂-X)
  │     │
  │     ▼
  │   Q2. Is the nucleophile/base strong?
  │     ├─ Strong Nu, polar aprotic solvent ────────► SN2
  │     ├─ Strong, bulky base + high temp ──────────► E2
  │     └─ Weak Nu, polar protic ─────────────────── SN2 (slow) or SN1 (rare)
  │
  ├─ Secondary (2°, R₂CH-X)
  │     │
  │     ▼
  │   Q2. Is the nucleophile/base strong?
  │     ├─ Strong Nu, polar aprotic ──────────────── SN2 (or E2 competes)
  │     ├─ Strong, bulky base + high temp ──────────► E2
  │     ├─ Weak Nu, polar protic, low temp ─────────► SN1
  │     └─ Weak base, polar protic, high temp ──────► E1
  │
  └─ Tertiary (3°, R₃C-X)
        │
        ▼
      Q2. Is the nucleophile/base strong?
        ├─ Strong, bulky base + high temp ──────────► E2
        ├─ Strong base, low/mod temp ────────────────► E2 (SN2 blocked by steric)
        ├─ Weak Nu, polar protic, low temp ─────────► SN1
        └─ Weak base, polar protic, high temp ───────► E1
```

### Quick Rules of Thumb

1. **Methyl or 1° + strong Nu + polar aprotic** → **SN2**
2. **3° + weak Nu + polar protic + low temp** → **SN1**
3. **3° + weak base + polar protic + high temp** → **E1**
4. **Any substrate + strong base + high temp** → **E2** (3° and 2° especially)
5. **Bulky base (tBuOK)** → **E2 Hofmann product** (less substituted alkene)
6. **SN2 is blocked at 3°** — if you see 3° + strong Nu, expect **E2** instead
7. **SN1 and E1 always compete** (same carbocation intermediate); temperature tips the balance

---

## Key Vocabulary

**Carbocation**
: A carbon atom bearing a formal positive charge with only three bonds and an empty p orbital. It is sp² hybridized and planar. Stability order: 3° > 2° > 1° > methyl. Resonance-stabilized (benzylic, allylic) carbocations are especially stable. Carbocations are the key intermediate in SN1 and E1 reactions.

**Leaving Group (LG)**
: An atom or group that departs with the bonding electron pair during substitution or elimination. Good leaving groups are stable as anions (weak conjugate bases of strong acids). Reactivity order: I⁻ > Br⁻ > Cl⁻ >> F⁻; also OTs⁻ (tosylate) and OTf⁻ (triflate) are excellent LGs. Poor leaving groups: OH⁻, OR⁻, NH₂⁻ (must be activated, e.g., OH protonated to OH₂⁺).

**Nucleophile (Nu)**
: An electron-rich species that donates an electron pair to an electrophile. Nucleophiles attack electrophilic carbon centers. Strong nucleophiles (I⁻, CN⁻, RS⁻, RO⁻) are essential for SN2. Nucleophilicity correlates with polarizability (larger atoms are better nucleophiles in protic solvents) and charge (anions > neutral species).

**Electrophile**
: An electron-poor species that accepts an electron pair from a nucleophile. In SN1/SN2/E1/E2 chemistry, the α-carbon bearing the leaving group is the electrophilic center. Carbocations are strong electrophiles.

**Walden Inversion**
: The complete inversion of stereochemical configuration at a tetrahedral carbon center that occurs during an SN2 reaction. The backside attack of the nucleophile inverts all three substituents like an umbrella flipping in the wind. An (R)-configured substrate becomes an (S)-configured product, and vice versa.

**Anti-Periplanar**
: A geometric arrangement in which two atoms or groups on adjacent carbons have a dihedral angle of exactly 180°, placing them in the same plane on opposite sides. In E2 elimination, the β-hydrogen and the leaving group must be anti-periplanar for the concerted mechanism to occur. In cyclohexane rings, this requires both groups to be in the diaxial conformation.

**Zaitsev's Rule**
: The empirical rule (formulated by Alexander Zaitsev) that predicts the major alkene product of an elimination reaction is the **more substituted** (more stable, more highly substituted double bond) alkene. Applies when a small, non-bulky base is used in E2 or in E1 reactions. Example: 2-bromobutane + KOH → 2-butene (major, Zaitsev) + 1-butene (minor).

**Hofmann Product**
: The **less substituted** alkene formed as the major product when a **bulky base** (e.g., potassium tert-butoxide, KOtBu) is used in an E2 elimination. Steric hindrance prevents the bulky base from accessing the more hindered β-hydrogen, so it abstracts the less hindered β-H to give the less substituted alkene. This is the opposite of Zaitsev selectivity.

**Polar Protic Solvent**
: A solvent that is both polar (has a significant dipole moment) and contains O–H or N–H bonds capable of hydrogen bonding. Examples: water (H₂O), methanol (MeOH), ethanol (EtOH), isopropanol (iPrOH), acetic acid (AcOH). Polar protic solvents stabilize ions through hydrogen bonding and solvation, favoring SN1 and E1 by stabilizing the carbocation intermediate and the departing anion. They **slow SN2** by solvating (caging) the nucleophile.

**Polar Aprotic Solvent**
: A polar solvent that lacks O–H or N–H bonds and therefore cannot donate hydrogen bonds. Examples: DMSO (dimethyl sulfoxide), DMF (dimethylformamide), acetone, acetonitrile (MeCN), HMPA. These solvents dissolve ionic reagents (allowing dissociation) but do not solvate anions strongly, leaving nucleophiles "naked" and highly reactive. Ideal for **SN2** reactions; also used in **E2**.

---

## See Also — Individual Mechanism Pages

- [SN1 — Unimolecular Nucleophilic Substitution](sn1.md)
- [SN2 — Bimolecular Nucleophilic Substitution](sn2.md)
- [E1 — Unimolecular Elimination](e1.md)
- [E2 — Bimolecular Elimination](e2.md)
- [Electrophilic Addition — HX, Hydration, Oxymercuration](electrophilic-addition.md)
- [Syn Addition — Hydroboration, Hydrogenation, Carbenes, Syn Dihydroxylation](syn-addition.md)
- [Anti Addition — Halogens, Halohydrins, Epoxides](anti-addition.md)
- [Oxidative Cleavage — KMnO₄ and Ozonolysis](oxidative-cleavage.md)
- [Polymerization & Olefin Metathesis](polymerization-metathesis.md)

---

*Chapter 8 entries are grounded in `raw/ch 8.pdf` (Wade, Ch 8). Wiki maintained as part of the Organic Chemistry LLM Wiki & Learning Hub project. All content is grounded in standard Clayden/McMurry/Wade-level organic chemistry pedagogy.*
