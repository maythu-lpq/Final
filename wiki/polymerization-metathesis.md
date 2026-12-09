# Polymerization & Olefin Metathesis

> **Source file:** `wiki/polymerization-metathesis.md` | Part of the [Organic Chemistry Reaction Mechanism Wiki](index.md)
> **Raw source:** `raw/ch 8.pdf` (Wade, *Organic Chemistry*, Chapter 8, Sections 8-16 and 8-17)

---

## Overview

**Polymerization:** a **polymer** is a large molecule made of many small repeating units (**monomers**). Alkenes form **addition polymers** (chain-growth polymers): a reactive intermediate adds to one alkene, which creates a new reactive intermediate, which adds to the next alkene, and so on. Example from the chapter opener: highly cross-linked **polyethylene** in artificial knee joints.

**Olefin metathesis:** a metal catalyst **swaps the alkylidene groups** (=CHR) between two alkenes. In effect, C=C bonds are cut and re-joined with new partners.

| Process | Initiator / Catalyst | Reactive intermediate | Section |
|---|---|---|---|
| Cationic polymerization | strong acid (e.g. BF₃ + H₂O, H₂SO₄) | **carbocation** | 8-16A |
| Free-radical polymerization | radical initiator (e.g. peroxides) | **radical** | 8-16B |
| Anionic polymerization | strong base / carbanion | **carbanion** | 8-16C |
| Olefin metathesis | **Schrock** (Mo) or **Grubbs** (Ru) catalyst | metal alkylidene / metallacyclobutane | 8-17 |

---

## Kinetics & Rate Law

Wade gives no numeric rate law. Both polymerizations are **chain reactions** with three phases:
- **Initiation** — the initiator makes the first reactive species.
- **Propagation** — the chain adds monomers one at a time (repeated many times).
- **Termination** — two chain ends combine, or the chain loses H⁺ / is otherwise stopped.

Metathesis is an **equilibrium**: the alkylidene groups trade back and forth until equilibrium is reached. Good yields need a **driving force**, such as releasing a **gas** (ethylene) or releasing **ring strain**.

---

## Step-by-Step Mechanism

### 1. Cationic Polymerization (Section 8-16A)

1. **Initiation:** acid protonates the alkene → most stable carbocation (Markovnikov).
2. **Propagation:** the carbocation is attacked by the π bond of another monomer → a longer carbocation. Repeat.
3. **Termination:** loss of H⁺ (forms an alkene end), or capture by a nucleophile.

Works best with monomers that give **stable carbocations** (e.g. isobutylene). This is repeated [electrophilic addition](electrophilic-addition.md).

### 2. Free-Radical Polymerization (Section 8-16B)

1. **Initiation:** a peroxide breaks into radicals; the radical adds to the alkene → most stable carbon radical.
2. **Propagation:** the radical adds to the next monomer, again and again.
3. **Termination:** two radicals combine (or disproportionate).

Used for polyethylene, polystyrene, poly(vinyl chloride), etc. Same logic as radical HBr addition.

### 3. Anionic Polymerization (Section 8-16C)

A strong nucleophile/base adds to an alkene that has an **electron-withdrawing group** (e.g. C=O, C≡N), forming a stabilized **carbanion**, which adds to the next monomer. (Example: superglue, methyl α-cyanoacrylate.)

### 4. Olefin Metathesis (Section 8-17)

Catalysts: **Schrock catalyst** (molybdenum alkylidene) and **Grubbs catalyst** (ruthenium alkylidene; tolerates many functional groups). Nobel Prize 2005 (Chauvin, Grubbs, Schrock).

1. The metal alkylidene [M]=CHR adds to the alkene → four-membered **metallacyclobutane**.
2. The ring breaks the **other way** → a new alkene + a new metal alkylidene.
3. Repeat until equilibrium.

Example: 2 propylene ⇌ but-2-ene (cis + trans) + ethylene (gas escapes, driving the reaction).

---

## Stereochemistry

- **Polymerization:** each new stereocenter along the chain can form in either configuration; Chapter 8 does not focus on polymer stereochemistry.
- **Metathesis:** usually gives a **mixture of cis and trans** alkenes.

---

## Controlling Factors

### Substrate (Monomer)
- **Cationic:** electron-rich alkenes that make stable carbocations.
- **Radical:** most vinyl monomers (ethylene, styrene, vinyl chloride).
- **Anionic:** alkenes with **electron-withdrawing groups** that stabilize a carbanion.

### Nucleophile / Electrophile (Initiator)
Acid (H⁺) → cation; peroxide → radical; strong base/nucleophile → anion; Schrock/Grubbs catalyst → metathesis.

### Leaving Group
Not applicable (no group leaves; in metathesis a small alkene such as ethylene is released).

### Solvent & Conditions
- Polymer **chain length** depends on the balance of propagation vs. termination.
- Metathesis: remove the gaseous by-product (ethylene) to push the equilibrium forward.

---

## Related Mechanisms

- [Electrophilic Addition — HX, Hydration, Oxymercuration](electrophilic-addition.md) — cationic polymerization uses the same carbocation step; radical polymerization is like radical HBr addition.
- [SN1 — Unimolecular Nucleophilic Substitution](sn1.md) — same carbocation stability order.
- [Syn Addition — Hydroboration, Hydrogenation, Carbenes, Syn Dihydroxylation](syn-addition.md) — another metal-surface/metal-catalyzed process (hydrogenation).
