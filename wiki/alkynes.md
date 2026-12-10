# Alkynes — Acidity, Acetylide Synthesis, Additions, Oxidation

> **Source file:** `wiki/alkynes.md` | Part of the [Organic Chemistry Reaction Mechanism Wiki](index.md)
> **Raw source:** `raw/ch 9.pdf` (Wade, *Organic Chemistry*, Chapter 9, Sections 9-5 to 9-10)

---

## Overview

An **alkyne** has a carbon–carbon **triple bond** (C≡C). A **terminal alkyne** (R–C≡C–H) has a hydrogen on the triple bond; an **internal alkyne** (R–C≡C–R′) does not. That one hydrogen makes a big difference: terminal alkynes are **acidic** and can be turned into **acetylide ions**, which are excellent carbon nucleophiles.

Because a triple bond has **two π bonds**, most additions can happen **once** (→ alkene) or **twice** (→ alkane-level product). Many alkyne reactions look like the [alkene additions in Ch 8](electrophilic-addition.md), but with this "one or two equivalents" choice.

| Reaction | Reagent(s) | Product | Key point | Section |
|---|---|---|---|---|
| Deprotonation | NaNH₂ (or R–Li) | Acetylide ion R–C≡C⁻ | Terminal alkynes only | 9-6 |
| Alkylation of acetylide | R–C≡C⁻ + 1° R′–X | Longer alkyne R–C≡C–R′ | S<sub>N</sub>2; 2°/3° halides give E2 | 9-7A |
| Addition to C=O | R–C≡C⁻ + aldehyde/ketone, then H₃O⁺ | Propargylic alcohol | New C–C bond + OH | 9-7B |
| Double dehydrohalogenation | KOH (fused), 200 °C | Internal alkyne | Most stable alkyne | 9-8 |
| Double dehydrohalogenation | NaNH₂, 150 °C, then H₂O | Terminal alkyne | Trapped as acetylide | 9-8 |
| Complete hydrogenation | H₂ (2 equiv), Pt / Pd / Ni | Alkane | Adds twice | 9-9A |
| Lindlar hydrogenation | H₂, Pd/BaSO₄, quinoline | **cis** alkene | Syn; stops at alkene | 9-9B |
| Dissolving-metal reduction | Na (or Li), NH₃(l) | **trans** alkene | Anti | 9-9C |
| Halogen addition | X₂ (1 or 2 equiv) | Dihaloalkene (mostly trans) / tetrahalide | Anti for the first X₂ | 9-9D |
| HX addition | HX (1 or 2 equiv) | Vinyl halide / **geminal** dihalide | Markovnikov | 9-9E |
| HBr + peroxides | HBr, ROOR | 1-Bromoalkene | Anti-Markovnikov (radical) | 9-9E |
| Hg²⁺ hydration | H₂SO₄, HgSO₄, H₂O | **Ketone** (methyl ketone from terminal) | Markovnikov enol → keto | 9-9F |
| Hydroboration–oxidation | (1) Sia₂BH (2) H₂O₂, ⁻OH | **Aldehyde** (from terminal) | Anti-Markovnikov enol → aldehyde | 9-9F |
| Mild KMnO₄ | KMnO₄, cold, near neutral | α-Diketone | Terminal → keto-acid | 9-10A |
| Strong KMnO₄ / ozonolysis | KMnO₄, ⁻OH, warm; or O₃ then H₂O | Carboxylic acids (+ CO₂ from ≡C–H) | Triple bond is cut | 9-10 |

---

## Kinetics & Rate Law

Wade gives no numeric rate laws in Chapter 9. Key kinetic points:

- **Deprotonation** by NaNH₂ is a fast acid–base reaction; the equilibrium lies far to the acetylide side (pKa 25 vs 36).
- **Acetylide alkylation** is an **S<sub>N</sub>2** reaction: one concerted step, rate = k[acetylide][R–X] (see [SN2](sn2.md)).
- **Double dehydrohalogenation:** the first HX loss (→ vinyl halide) is **fast**; the second (vinyl halide → alkyne) is **slow** and needs very strong base and ≈ 150–200 °C.
- **Electrophilic additions** (HX, Hg²⁺ hydration) go through a **vinyl cation**, which is less stable than an alkyl cation, so alkynes often react more slowly than alkenes with electrophiles.
- **Keto–enol tautomerization** is fast under acid or base, so the enol is never isolated.

---

## Step-by-Step Mechanism

### 1. Electronic Structure (Section 9-5)

Each triple-bond carbon is **sp hybridized**: two sp orbitals point **180°** apart, so alkynes are **linear** around the triple bond. The triple bond is **one σ bond + two π bonds**; the two π bonds are at right angles and blend into a **cylinder** of electron density around the σ bond.

| | Ethane | Ethene | Ethyne (acetylene) |
|---|---|---|---|
| C–C bond length | 1.54 Å | 1.33 Å | **1.20 Å** |
| C–H bond length | 1.09 Å | 1.08 Å | **1.06 Å** |

The triple bond is short because there are three bonding pairs and because sp orbitals have **50% s character** (sp² 33%, sp³ 25%), so the electrons are held closer to the nucleus.

### 2. Acidity of Terminal Alkynes — Acetylide Ions (Section 9-6)

**Why are terminal alkynes acidic?** Removing the acetylenic H leaves the lone pair in an **sp orbital**. More s character means the lone pair is held closer to the nucleus and is **more stable**. So C–H acidity increases **sp³ < sp² < sp**, and an acetylenic H is about 10¹⁹ times more acidic than a vinyl (alkene) H.

| Acid | Conjugate base | Hybridization | pKa |
|---|---|---|---|
| CH₃–CH₃ | CH₃CH₂⁻ | sp³ | ≈ 50 |
| H₂C=CH₂ | H₂C=CH⁻ | sp² | ≈ 44 |
| NH₃ | ⁻NH₂ | — | ≈ 36 |
| H–C≡C–H | H–C≡C⁻ | sp | **≈ 25** |
| R–OH | R–O⁻ | — | ≈ 16–18 |

**Rule:** a base can remove a proton only if its conjugate acid is **weaker** (higher pKa).
- **NaNH₂** (amide, conjugate acid NH₃, pKa ≈ 36) **does** deprotonate a terminal alkyne → **acetylide ion** (alkynide ion).
- **NaOH** or **NaOR** (conjugate acids pKa 16–18) **do not**.
- **Internal alkynes** have no acetylenic H, so they do not react with NaNH₂.
- Water or alcohol added to an acetylide simply **protonates** it back to the alkyne.

### 3. Alkylation of Acetylide Ions (Section 9-7A)

The acetylide ion is a strong **nucleophile** and attacks an unhindered alkyl halide by **S<sub>N</sub>2**, making a new C–C bond:

R–C≡C⁻ Na⁺ + R′–CH₂–X → R–C≡C–CH₂R′ + NaX

- Works well with **methyl and primary** halides (or tosylates) that are not branched near the reacting carbon.
- The acetylide is also a **strong base**: with **secondary or tertiary** halides it causes **E2** elimination instead (see [E2](e2.md)).
- Acetylene can be alkylated **twice** (deprotonate, alkylate, deprotonate again, alkylate again) to make internal alkynes.

### 4. Addition of Acetylide Ions to Carbonyl Groups (Section 9-7B)

The acetylide attacks the electrophilic **C of C=O**, giving an alkoxide; **acid work-up** (H₃O⁺) protonates it to an alcohol.

| Carbonyl compound | Product after work-up |
|---|---|
| Formaldehyde (H₂C=O) | **Primary** alcohol |
| Other aldehyde (R–CHO) | **Secondary** alcohol |
| Ketone (R₂C=O) | **Tertiary** alcohol |

This is the same pattern as Grignard additions in [Ch 10](alcohols.md).

### 5. Double Dehydrohalogenation (Section 9-8)

A **vicinal** (X on neighbouring C) or **geminal** (two X on one C) dihalide loses **two HX**. The first elimination (→ vinyl halide) is fast; the second is slow and needs very strong base and heat.

- **Fused KOH, ≈ 200 °C** → the most stable, **internal** alkyne (the triple bond can migrate).
- **NaNH₂, ≈ 150 °C, then H₂O** → the **terminal** alkyne where possible: the amide ion deprotonates the terminal alkyne as it forms, trapping it as the acetylide salt; water then gives back the terminal alkyne.

A convenient route from an alkene: **alkene + Br₂ → vicinal dibromide → (KOH or NaNH₂) → alkyne**.

### 6. Catalytic Hydrogenation to Alkanes (Section 9-9A)

With **Pt, Pd or Ni** and excess H₂, two molecules of H₂ add: **alkyne → alkene → alkane**. The intermediate alkene cannot be isolated with these active catalysts.

### 7. Lindlar Reduction to cis Alkenes (Section 9-9B)

**Lindlar's catalyst** is Pd on BaSO₄ (or CaCO₃) **poisoned with quinoline**. It is active enough to reduce the alkyne but not the alkene, so the reaction **stops after one H₂**. Both H atoms come from the metal surface → **syn addition** → **cis (Z) alkene**. (Ni₂B, "P-2 catalyst", does the same job.)

### 8. Metal–Ammonia Reduction to trans Alkenes (Section 9-9C)

**Na (or Li) in liquid NH₃** (kept at about −33 °C or colder with dry ice) gives **solvated electrons** (deep blue solution). The net result is **anti addition** of two H → **trans (E) alkene**.

Mechanism (electron, proton, electron, proton):
1. An electron adds to the alkyne → **radical anion**.
2. NH₃ protonates it → **vinyl radical**. The groups take the less crowded **trans** arrangement.
3. A second electron adds → **vinyl anion** (keeps the trans shape).
4. NH₃ protonates it → **trans alkene**.

| Goal | Reagent | Stereochemistry |
|---|---|---|
| Alkyne → alkane | H₂ (excess), Pt/Pd/Ni | — |
| Alkyne → **cis** alkene | H₂, Lindlar | syn |
| Alkyne → **trans** alkene | Na, NH₃(l) | anti |

### 9. Addition of Halogens (Section 9-9D)

- **1 equiv X₂ (Cl₂, Br₂)** → dihaloalkene, usually a mixture with the **trans** isomer favored (anti addition, as with [alkenes](anti-addition.md)).
- **2 equiv X₂** → **tetrahalide** (two X on each former alkyne carbon).

### 10. Addition of Hydrogen Halides (Section 9-9E)

- **1 equiv HX** → **vinyl halide**, Markovnikov (H goes to the carbon that already has more H; for a terminal alkyne, X goes to the internal carbon).
- **2 equiv HX** → **geminal dihalide**: the second X adds to the **same carbon**, because the halogen already there stabilizes the carbocation by **resonance** (lone pair donation).
- **HBr + peroxides** (free-radical) → **anti-Markovnikov**: Br goes to the terminal carbon → 1-bromoalkene (E/Z mixture).

### 11. Hydration to Ketones and Aldehydes (Section 9-9F)

Water adds to give an **enol** (OH on a C=C). Enols are unstable and quickly **tautomerize** (keto–enol tautomerism: a proton moves and the π bond moves) to the **carbonyl** form.

**Mercuric-ion-catalyzed hydration** (H₂SO₄, HgSO₄, H₂O):
- **Markovnikov** → OH on the more substituted carbon → enol → **ketone**.
- A **terminal** alkyne gives a **methyl ketone** (R–CO–CH₃).
- An unsymmetrical internal alkyne gives a mixture of ketones.

**Hydroboration–oxidation** ((1) Sia₂BH or another bulky borane (2) H₂O₂, NaOH):
- **Disiamylborane** (Sia₂BH, "di-secondary-isoamylborane") is bulky, so it adds **only once** and puts B on the **less hindered** terminal carbon.
- **Anti-Markovnikov** → enol with OH on the terminal carbon → **aldehyde**.

| Terminal alkyne R–C≡C–H + | Enol | Final product |
|---|---|---|
| H₂SO₄, HgSO₄, H₂O | R–C(OH)=CH₂ | **R–CO–CH₃** (methyl ketone) |
| (1) Sia₂BH (2) H₂O₂, ⁻OH | R–CH=CH–OH | **R–CH₂–CHO** (aldehyde) |

**Tautomerization mechanism:**
- *Acid:* the C=C of the enol is protonated on carbon → resonance-stabilized cation (C=OH⁺) → loss of H⁺ from O → ketone.
- *Base:* OH proton removed → enolate ion → protonation on carbon → aldehyde/ketone.

### 12. Permanganate Oxidations (Section 9-10A)

- **Mild** (cold, dilute, near-neutral KMnO₄): an internal alkyne → **α-diketone** (1,2-dione). A terminal alkyne first gives a keto-aldehyde, which is oxidized further to a **keto-acid**.
- **Strong** (warm, basic KMnO₄, then acid): the triple bond is **cleaved** → two **carboxylic acids**. A terminal ≡C–H carbon ends up as **CO₂**.

### 13. Ozonolysis (Section 9-10B)

O₃ followed by water also **cleaves** the triple bond → **carboxylic acids** (≡C–H → formic acid / CO₂). Unlike alkene ozonolysis ([Ch 8](oxidative-cleavage.md)), the products are acids, not aldehydes/ketones. Identifying the acids tells you where the triple bond was.

---

## Stereochemistry

- **Lindlar (H₂, Pd/BaSO₄, quinoline):** syn addition → **cis (Z)** alkene.
- **Na or Li in NH₃(l):** anti addition → **trans (E)** alkene (the vinyl radical and vinyl anion take the less crowded trans shape).
- **X₂ (1 equiv):** mainly **anti** → trans dihaloalkene (mixture with some cis).
- **HBr + peroxides:** radical addition → **E/Z mixture** of 1-bromoalkenes.
- The alkyne carbons are linear (sp, 180°), so there are no stereocenters on the triple bond itself; stereochemistry appears only in the alkene or alcohol products.
- **Acetylide + C=O** creates a new stereocenter when the two carbonyl groups differ → **racemic** alcohol.

---

## Controlling Factors

### Substrate (Alkyne Structure)
- **Terminal vs internal:** only terminal alkynes are acidic (form acetylides), give **methyl ketones** with Hg²⁺ and **aldehydes** with Sia₂BH, and lose the ≡C–H carbon as **CO₂** on cleavage.
- Unsymmetrical internal alkynes give **mixtures** of ketones on hydration.
- For alkylation, the **alkyl halide** must be methyl or **1°** (S<sub>N</sub>2); **2°/3°** halides give **E2**.

### Nucleophile / Electrophile (Reagent)
- **Base for acetylides:** NaNH₂ (or R–Li) works; **NaOH and alkoxides do not** (pKa 16–18 < 25).
- **How many equivalents?** X₂ and HX add once or twice; H₂ adds twice unless the catalyst is **poisoned** (Lindlar).
- **cis or trans?** Lindlar → cis; Na/NH₃ → trans.
- **Ketone or aldehyde?** HgSO₄/H₂SO₄ (Markovnikov) → ketone; Sia₂BH then H₂O₂/⁻OH (anti-Markovnikov) → aldehyde.

### Leaving Group
- In **acetylide alkylation**, the halide (I⁻ > Br⁻ > Cl⁻) or tosylate leaves in the S<sub>N</sub>2 step.
- In **double dehydrohalogenation**, two X⁻ leave (two E2 steps).
- In the **additions**, there is no leaving group — not applicable.

### Solvent & Conditions
- Acetylides are made in **liquid NH₃** or ether solvents, kept **dry** (water protonates them).
- **Fused KOH, 200 °C** → internal alkyne; **NaNH₂, 150 °C, then H₂O** → terminal alkyne.
- **Na/NH₃** needs liquid ammonia (bp −33 °C, cooled with dry ice).
- **KMnO₄:** cold and near-neutral → diketone; warm and basic → cleavage to acids.

---

## Common Mistakes

1. Using **NaOH** or **NaOCH₃** to make an acetylide (they are too weak; pKa 16–18 vs 25).
2. Alkylating an acetylide with a **tertiary halide** — you get E2, not a longer alkyne.
3. Forgetting that 2 HX gives a **geminal** (not vicinal) dihalide.
4. Drawing the **enol** as the final hydration product — it tautomerizes to the ketone/aldehyde.
5. Mixing up **Hg²⁺ hydration (ketone)** and **Sia₂BH (aldehyde)** for terminal alkynes.
6. Expecting Pt/H₂ to stop at the alkene — only Lindlar does.

---

## Related Mechanisms

- [Electrophilic Addition](electrophilic-addition.md) — Markovnikov additions to alkenes
- [Syn Addition](syn-addition.md) — hydroboration and catalytic hydrogenation of alkenes
- [Anti Addition](anti-addition.md) — halogen addition through a bridged ion
- [Oxidative Cleavage](oxidative-cleavage.md) — ozonolysis and KMnO₄ cleavage of alkenes
- [Alcohols](alcohols.md) — acetylide and Grignard additions to carbonyl groups
- [SN2](sn2.md), [E2](e2.md) — why acetylides need primary halides
