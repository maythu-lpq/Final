window.NOMENCLATURE_TOPICS = {"halide": "Alkyl halides (Ch 6)", "alkene": "Alkenes (Ch 7)", "alkyne": "Alkynes (Ch 9)", "alcohol": "Alcohols, diols, phenols, thiols (Ch 10)", "mixed": "Mixed groups + stereo (exam level)"};
window.NOMENCLATURE_LEVELS = {"easy": "Easy", "medium": "Medium", "hard": "Hard"};
/* Built by tools/nomenclature/build_data.py (RDKit-checked). Names follow Wade's new IUPAC style (but-2-ene, butan-2-ol). */
window.NOMENCLATURE_ITEMS = [
 {
  "id": "ha1",
  "topic": "halide",
  "level": "easy",
  "smiles": "CCCCCl",
  "name": "1-chlorobutane",
  "accept": [
   "n-butyl chloride"
  ],
  "common": "n-butyl chloride",
  "wrong": [
   "4-chlorobutane",
   "2-chlorobutane",
   "1-chloropropane"
  ],
  "wrongSmiles": [
   "CCC(C)Cl",
   "CC(C)CCl",
   "CCCCCCl"
  ],
  "why": "Four-carbon chain = butane. Number from the end nearest Cl → Cl on C1."
 },
 {
  "id": "ha2",
  "topic": "halide",
  "level": "easy",
  "smiles": "CC(C)Br",
  "name": "2-bromopropane",
  "common": "isopropyl bromide",
  "wrong": [
   "1-bromopropane",
   "1-bromo-1-methylethane",
   "2-bromopropene"
  ],
  "wrongSmiles": [
   "CCCBr",
   "C=C(C)Br",
   "CC(C)CBr"
  ],
  "why": "Longest chain = 3 C (propane). Br is on the middle carbon → C2."
 },
 {
  "id": "ha3",
  "topic": "halide",
  "level": "easy",
  "smiles": "CC(C)(C)Br",
  "name": "2-bromo-2-methylpropane",
  "common": "tert-butyl bromide",
  "wrong": [
   "2-methyl-2-bromopropane",
   "1-bromo-1,1-dimethylethane",
   "2-bromobutane"
  ],
  "wrongSmiles": [
   "CC(C)CBr",
   "CCC(C)Br",
   "CCCCBr"
  ],
  "why": "Longest chain = 3 C. Br and CH<sub>3</sub> are both on C2. Prefixes go in alphabetical order: <b>b</b>romo before <b>m</b>ethyl."
 },
 {
  "id": "ha4",
  "topic": "halide",
  "level": "easy",
  "smiles": "CC(C)CBr",
  "name": "1-bromo-2-methylpropane",
  "common": "isobutyl bromide",
  "wrong": [
   "3-bromo-2-methylpropane",
   "2-methyl-1-bromopropane",
   "1-bromobutane"
  ],
  "wrongSmiles": [
   "CC(C)(C)Br",
   "CCCCBr",
   "CCC(C)Br"
  ],
  "why": "Longest chain = 3 C. Number from the Br end: Br on C1, CH<sub>3</sub> on C2 (lower numbers than 3,2)."
 },
 {
  "id": "ha5",
  "topic": "halide",
  "level": "easy",
  "smiles": "CC(C)CC(Cl)CC",
  "name": "4-chloro-2-methylhexane",
  "wrong": [
   "3-chloro-5-methylhexane",
   "2-methyl-4-chlorohexane",
   "4-chloro-2-methylheptane"
  ],
  "wrongSmiles": [
   "CCC(Cl)CC(C)CC",
   "CC(C)C(Cl)CCC",
   "CCCC(C)CCCl"
  ],
  "why": "Longest chain = 6 C (hexane). From the left the substituents get 2,4; from the right 3,5. First point of difference: 2 &lt; 3, so number from the left. Then list alphabetically: chloro before methyl."
 },
 {
  "id": "ha6",
  "topic": "halide",
  "level": "easy",
  "smiles": "CC(C)C(Br)CC",
  "name": "3-bromo-2-methylpentane",
  "wrong": [
   "3-bromo-4-methylpentane",
   "2-methyl-3-bromopentane",
   "3-bromo-2-methylbutane"
  ],
  "wrongSmiles": [
   "CC(C)(Br)CCC",
   "CC(Br)C(C)CC",
   "CC(C)CC(C)Br"
  ],
  "why": "Five-carbon chain. Left numbering gives {2,3}, right gives {3,4} → number from the left. Alphabetical: bromo, then methyl."
 },
 {
  "id": "ha7",
  "topic": "halide",
  "level": "easy",
  "smiles": "ClCCCl",
  "name": "1,2-dichloroethane",
  "wrong": [
   "1,1-dichloroethane",
   "dichloroethane",
   "1,2-dichloroethene"
  ],
  "wrongSmiles": [
   "CC(Cl)Cl",
   "ClC=CCl",
   "ClCCCCl"
  ],
  "why": "Two Cl on <b>neighbouring</b> carbons (a <b>vicinal</b> dihalide). Use di- and give each Cl a number: 1,2-."
 },
 {
  "id": "ha8",
  "topic": "halide",
  "level": "easy",
  "smiles": "CC(C)(Cl)Cl",
  "name": "2,2-dichloropropane",
  "wrong": [
   "1,1-dichloropropane",
   "2-dichloropropane",
   "1,2-dichloropropane"
  ],
  "wrongSmiles": [
   "CCC(Cl)Cl",
   "CC(Cl)CCl",
   "ClCCCCl"
  ],
  "why": "Both Cl on the <b>same</b> carbon (a <b>geminal</b> dihalide), the middle carbon of propane → 2,2-. Every Cl needs its own number."
 },
 {
  "id": "ha9",
  "topic": "halide",
  "level": "easy",
  "smiles": "ClCCl",
  "name": "dichloromethane",
  "accept": [
   "methylene chloride"
  ],
  "common": "methylene chloride",
  "wrong": [
   "chloromethane",
   "1,1-dichloromethane",
   "trichloromethane"
  ],
  "wrongSmiles": [
   "CCl",
   "ClC(Cl)Cl",
   "ClCCCl"
  ],
  "why": "CH<sub>2</sub>Cl<sub>2</sub>: one carbon (methane) with two Cl. No numbers are needed for methane."
 },
 {
  "id": "ha10",
  "topic": "halide",
  "level": "easy",
  "smiles": "ClC(Cl)Cl",
  "name": "trichloromethane",
  "accept": [
   "chloroform"
  ],
  "common": "chloroform",
  "wrong": [
   "tetrachloromethane",
   "1,1,1-trichloromethane",
   "dichloromethane"
  ],
  "wrongSmiles": [
   "ClC(Cl)(Cl)Cl",
   "ClCCl",
   "ClCC(Cl)Cl"
  ],
  "why": "CHCl<sub>3</sub> — a <b>haloform</b>. One carbon, three Cl."
 },
 {
  "id": "ha11",
  "topic": "halide",
  "level": "easy",
  "smiles": "BrC1CCCCC1",
  "name": "bromocyclohexane",
  "common": "cyclohexyl bromide",
  "wrong": [
   "1-bromocyclohexane",
   "bromocyclopentane",
   "1-bromohexane"
  ],
  "wrongSmiles": [
   "BrC1CCCC1",
   "BrCCCCCC",
   "BrC1=CCCCC1"
  ],
  "why": "A ring with only <b>one</b> substituent needs no number."
 },
 {
  "id": "ha12",
  "topic": "halide",
  "level": "easy",
  "smiles": "CCC(C)I",
  "name": "2-iodobutane",
  "common": "sec-butyl iodide",
  "wrong": [
   "3-iodobutane",
   "1-methyl-1-iodopropane",
   "2-iodopropane"
  ],
  "wrongSmiles": [
   "CCCCI",
   "CC(C)CI",
   "CC(C)(C)I"
  ],
  "why": "Four-carbon chain; number from the end nearer I → C2."
 },
 {
  "id": "al13",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C=CCC",
  "name": "but-1-ene",
  "accept": [
   "1-butene"
  ],
  "wrong": [
   "but-3-ene",
   "but-2-ene",
   "butene"
  ],
  "wrongSmiles": [
   "CC=CC",
   "C=C(C)C",
   "C=CCCC"
  ],
  "why": "Chain = 4 C → butene. Number from the end nearest the C=C; the double bond starts at C1."
 },
 {
  "id": "al14",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C/C=C\\C",
  "name": "cis-but-2-ene",
  "accept": [
   "(Z)-but-2-ene",
   "z-but-2-ene",
   "cis-2-butene",
   "(z)-2-butene"
  ],
  "wrong": [
   "trans-but-2-ene",
   "cis-but-1-ene",
   "but-2-ene"
  ],
  "wrongSmiles": [
   "C/C=C/C",
   "C=CCC",
   "C=C(C)C"
  ],
  "why": "C=C between C2 and C3. Both CH<sub>3</sub> groups are on the <b>same side</b> → cis (also called Z).",
  "ez": "Z"
 },
 {
  "id": "al15",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C/C=C/C",
  "name": "trans-but-2-ene",
  "accept": [
   "(E)-but-2-ene",
   "e-but-2-ene",
   "trans-2-butene",
   "(e)-2-butene"
  ],
  "wrong": [
   "cis-but-2-ene",
   "(Z)-but-2-ene",
   "trans-but-1-ene"
  ],
  "wrongSmiles": [
   "C/C=C\\C",
   "C=CCC",
   "CC(C)=C"
  ],
  "why": "Both CH<sub>3</sub> groups are on <b>opposite sides</b> → trans (also called E).",
  "ez": "E"
 },
 {
  "id": "al16",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C=C(C)CC",
  "name": "2-methylbut-1-ene",
  "accept": [
   "2-methyl-1-butene"
  ],
  "wrong": [
   "2-ethylprop-1-ene",
   "3-methylbut-3-ene",
   "2-methylbut-2-ene"
  ],
  "wrongSmiles": [
   "CC=C(C)C",
   "C=CC(C)C",
   "C=CCCC"
  ],
  "why": "The longest chain that <b>contains the C=C</b> has 4 C. Number from the C=C end: C=C at 1, CH<sub>3</sub> at 2."
 },
 {
  "id": "al17",
  "topic": "alkene",
  "level": "easy",
  "smiles": "CC=C(C)C",
  "name": "2-methylbut-2-ene",
  "accept": [
   "2-methyl-2-butene"
  ],
  "wrong": [
   "3-methylbut-2-ene",
   "2-methylbut-1-ene",
   "2,2-dimethylpropene"
  ],
  "wrongSmiles": [
   "C=C(C)CC",
   "C=CC(C)C",
   "CC=CCC"
  ],
  "why": "Both ends give the C=C number 2; then the CH<sub>3</sub> gets the lower number (2, not 3). One alkene carbon has two CH<sub>3</sub>, so there is no cis/trans."
 },
 {
  "id": "al18",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C1=CCCCC1",
  "name": "cyclohexene",
  "wrong": [
   "hexene",
   "cyclohexa-1,3-diene",
   "cyclohexane"
  ],
  "wrongSmiles": [
   "C=CCCCC",
   "C1=CC=CCC1",
   "C1CCCCC1"
  ],
  "why": "Six-membered ring with one C=C. In a ring the double bond is C1–C2, so no number is needed."
 },
 {
  "id": "al19",
  "topic": "alkene",
  "level": "easy",
  "smiles": "CC1=CCCC1",
  "name": "1-methylcyclopentene",
  "wrong": [
   "2-methylcyclopentene",
   "5-methylcyclopentene",
   "methylcyclopentane"
  ],
  "wrongSmiles": [
   "CC1CC=CC1",
   "CC1C=CCC1",
   "CC1CCCC1"
  ],
  "why": "The C=C must be C1–C2. Start numbering at the carbon that carries CH<sub>3</sub> so it gets 1 (not 2 or 5)."
 },
 {
  "id": "al20",
  "topic": "alkene",
  "level": "easy",
  "smiles": "CC1CCCC=C1",
  "name": "3-methylcyclohexene",
  "wrong": [
   "6-methylcyclohexene",
   "1-methylcyclohexene",
   "4-methylcyclohexene"
  ],
  "wrongSmiles": [
   "CC1=CCCCC1",
   "CC1CC=CCC1",
   "CC1CCCCC1"
  ],
  "why": "The C=C is C1–C2. Number through the double bond toward the CH<sub>3</sub> so it gets 3 (the other way gives 6)."
 },
 {
  "id": "al21",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C=CC=C",
  "name": "buta-1,3-diene",
  "accept": [
   "1,3-butadiene"
  ],
  "wrong": [
   "but-1,3-diene",
   "buta-1,2-diene",
   "but-1-ene"
  ],
  "wrongSmiles": [
   "C=C=CC",
   "C=CCC",
   "C=CC=CC"
  ],
  "why": "Four carbons with <b>two</b> C=C → \"buta-…-diene\" (an \"a\" is added before -diene). Double bonds at 1 and 3."
 },
 {
  "id": "al22",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C/C=C(\\C)CC",
  "name": "(E)-3-methylpent-2-ene",
  "wrong": [
   "(Z)-3-methylpent-2-ene",
   "(E)-3-methylpent-3-ene",
   "(E)-3-ethylbut-2-ene"
  ],
  "wrongSmiles": [
   "C/C=C(/C)CC",
   "C=C(C)C(C)C",
   "CC=CCCC"
  ],
  "why": "C2 carries CH<sub>3</sub> &gt; H; C3 carries CH<sub>2</sub>CH<sub>3</sub> &gt; CH<sub>3</sub> (CIP). The two higher-priority groups are on <b>opposite sides</b> → E.",
  "ez": "E"
 },
 {
  "id": "al23",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C/C=C(/C)CC",
  "name": "(Z)-3-methylpent-2-ene",
  "wrong": [
   "(E)-3-methylpent-2-ene",
   "cis-3-methylpent-2-ene",
   "(Z)-3-ethylbut-2-ene"
  ],
  "wrongSmiles": [
   "C/C=C(\\C)CC",
   "CCC(C)=CCC",
   "C=C(CC)CC"
  ],
  "why": "Higher priority on C2: CH<sub>3</sub>; on C3: ethyl. They are on the <b>same side</b> → Z. (cis/trans is unclear here — use E/Z.)",
  "ez": "Z"
 },
 {
  "id": "al24",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C=CCBr",
  "name": "3-bromoprop-1-ene",
  "accept": [
   "allyl bromide",
   "3-bromopropene"
  ],
  "common": "allyl bromide",
  "wrong": [
   "1-bromoprop-2-ene",
   "3-bromopropene-1",
   "1-bromopropane"
  ],
  "wrongSmiles": [
   "BrC=CC",
   "C=C(C)Br",
   "BrCCC"
  ],
  "why": "The C=C has priority over a halogen in numbering: C=C at 1, Br at 3."
 },
 {
  "id": "al25",
  "topic": "alkene",
  "level": "easy",
  "smiles": "C=CCl",
  "name": "chloroethene",
  "accept": [
   "vinyl chloride"
  ],
  "common": "vinyl chloride",
  "wrong": [
   "1-chloroethane",
   "chloroethyne",
   "2-chloroethene"
  ],
  "wrongSmiles": [
   "CCCl",
   "C#CCl",
   "ClC=CCl"
  ],
  "why": "Two-carbon alkene = ethene with one Cl. No numbers needed."
 },
 {
  "id": "al26",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "C#C",
  "name": "ethyne",
  "accept": [
   "acetylene"
  ],
  "common": "acetylene",
  "wrong": [
   "ethene",
   "ethane",
   "propyne"
  ],
  "wrongSmiles": [
   "C=C",
   "CC",
   "CC#C"
  ],
  "why": "Two carbons with a triple bond: eth- + -yne."
 },
 {
  "id": "al27",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "CC#C",
  "name": "propyne",
  "accept": [
   "methylacetylene",
   "prop-1-yne"
  ],
  "common": "methylacetylene",
  "wrong": [
   "prop-2-yne",
   "propene",
   "but-1-yne"
  ],
  "wrongSmiles": [
   "C=CC",
   "CC#CC",
   "C#CCC"
  ],
  "why": "Three carbons; the triple bond can only start at C1, so no number is needed."
 },
 {
  "id": "al28",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "CCC#C",
  "name": "but-1-yne",
  "accept": [
   "1-butyne",
   "ethylacetylene"
  ],
  "common": "ethylacetylene",
  "wrong": [
   "but-3-yne",
   "but-2-yne",
   "butyne"
  ],
  "wrongSmiles": [
   "CC#CC",
   "C=CCC",
   "C#CC(C)C"
  ],
  "why": "Number from the end nearest the triple bond → C1. A terminal alkyne."
 },
 {
  "id": "al29",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "CC#CC",
  "name": "but-2-yne",
  "accept": [
   "2-butyne",
   "dimethylacetylene"
  ],
  "common": "dimethylacetylene",
  "wrong": [
   "but-1-yne",
   "but-3-yne",
   "2-butene"
  ],
  "wrongSmiles": [
   "CCC#C",
   "CC=CC",
   "CC#CCC"
  ],
  "why": "Triple bond between C2 and C3 — an internal alkyne."
 },
 {
  "id": "al30",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "CC(C)C#C",
  "name": "3-methylbut-1-yne",
  "accept": [
   "3-methyl-1-butyne",
   "isopropylacetylene"
  ],
  "common": "isopropylacetylene",
  "wrong": [
   "2-methylbut-3-yne",
   "3-methylbut-2-yne",
   "2-methylbut-1-yne"
  ],
  "wrongSmiles": [
   "CC#CC(C)C",
   "CCC(C)C#C",
   "C#CCC(C)C"
  ],
  "why": "Chain containing the C≡C = 4 C. Number from the triple-bond end: C≡C at 1, CH<sub>3</sub> at 3."
 },
 {
  "id": "al31",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "CC#CC(C)C",
  "name": "4-methylpent-2-yne",
  "accept": [
   "4-methyl-2-pentyne"
  ],
  "wrong": [
   "2-methylpent-3-yne",
   "4-methylpent-3-yne",
   "2-methylhex-3-yne"
  ],
  "wrongSmiles": [
   "CC(C)C#CCC",
   "CC#CCCC",
   "CC(C)CC#C"
  ],
  "why": "Number from the end nearer the triple bond: C≡C gets 2 (from the other end it would be 3). CH<sub>3</sub> is then on C4."
 },
 {
  "id": "al32",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "CC#CCCCl",
  "name": "5-chloropent-2-yne",
  "accept": [
   "5-chloro-2-pentyne"
  ],
  "wrong": [
   "1-chloropent-3-yne",
   "5-chloropent-3-yne",
   "1-chloropent-2-yne"
  ],
  "wrongSmiles": [
   "ClCC#CCC",
   "CC#CC(C)Cl",
   "ClCCCC#C"
  ],
  "why": "The <b>triple bond</b> (suffix -yne) gets the lowest number, not the halogen: C≡C at 2, so Cl is at 5."
 },
 {
  "id": "al33",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "C=CC#C",
  "name": "but-1-en-3-yne",
  "accept": [
   "1-buten-3-yne",
   "vinylacetylene"
  ],
  "common": "vinylacetylene",
  "wrong": [
   "but-3-en-1-yne",
   "but-1-yn-3-ene",
   "buta-1,3-diyne"
  ],
  "wrongSmiles": [
   "C#CC#C",
   "C=CC=C",
   "CC=CC#C"
  ],
  "why": "Both ends give the multiple bonds 1 and 3. On a tie the <b>double bond gets the lower number</b>; \"-en\" comes before \"-yne\"."
 },
 {
  "id": "al34",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "C=CCC#C",
  "name": "pent-1-en-4-yne",
  "accept": [
   "1-penten-4-yne"
  ],
  "wrong": [
   "pent-4-en-1-yne",
   "pent-1-yn-4-ene",
   "penta-1,4-diene"
  ],
  "wrongSmiles": [
   "C=CC=CC",
   "C#CCCC#C",
   "CC=CC#C"
  ],
  "why": "Multiple bonds at {1,4} from either end — a tie, so the C=C takes 1."
 },
 {
  "id": "al35",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "CC(O)C#C",
  "name": "but-3-yn-2-ol",
  "accept": [
   "3-butyn-2-ol"
  ],
  "wrong": [
   "but-1-yn-3-ol",
   "3-hydroxybut-1-yne",
   "but-3-yn-1-ol"
  ],
  "wrongSmiles": [
   "OCCC#C",
   "CC(O)C=C",
   "CC(=O)C#C"
  ],
  "why": "The OH has priority: the name ends in -ol and the OH gets the lower number (2); the C≡C is then at 3."
 },
 {
  "id": "al36",
  "topic": "alkyne",
  "level": "easy",
  "smiles": "C#CC1CCCCC1",
  "name": "ethynylcyclohexane",
  "accept": [
   "cyclohexylacetylene",
   "cyclohexylethyne"
  ],
  "common": "cyclohexylacetylene",
  "wrong": [
   "cyclohexylpropyne",
   "vinylcyclohexane",
   "1-ethynylcyclohexene"
  ],
  "wrongSmiles": [
   "C=CC1CCCCC1",
   "C#CC1=CCCCC1",
   "CC#CC1CCCCC1"
  ],
  "why": "The ring is the parent; the –C≡CH group is an <b>ethynyl</b> substituent. One substituent on a ring needs no number."
 },
 {
  "id": "al37",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "CCO",
  "name": "ethanol",
  "accept": [
   "ethyl alcohol"
  ],
  "common": "ethyl alcohol",
  "wrong": [
   "methanol",
   "ethan-2-ol",
   "ethane"
  ],
  "wrongSmiles": [
   "CO",
   "CCCO",
   "COC"
  ],
  "why": "Two carbons + OH: ethane → ethan<b>ol</b>."
 },
 {
  "id": "al38",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "CC(C)O",
  "name": "propan-2-ol",
  "accept": [
   "2-propanol",
   "isopropyl alcohol"
  ],
  "common": "isopropyl alcohol",
  "wrong": [
   "propan-1-ol",
   "1-methylethanol",
   "prop-2-ol"
  ],
  "wrongSmiles": [
   "CCCO",
   "CC(C)=O",
   "COC(C)C"
  ],
  "why": "Three carbons; OH on the middle carbon → C2. A secondary (2°) alcohol."
 },
 {
  "id": "al39",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "CC(C)(C)O",
  "name": "2-methylpropan-2-ol",
  "accept": [
   "tert-butyl alcohol",
   "2-methyl-2-propanol"
  ],
  "common": "tert-butyl alcohol",
  "wrong": [
   "2,2-dimethylethanol",
   "1,1-dimethylethanol",
   "2-methylpropan-1-ol"
  ],
  "wrongSmiles": [
   "CC(C)CO",
   "CCC(C)O",
   "CCCCO"
  ],
  "why": "Longest chain with the C–OH = 3 C; OH and CH<sub>3</sub> both on C2. A tertiary (3°) alcohol."
 },
 {
  "id": "al40",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "CC(C)CCO",
  "name": "3-methylbutan-1-ol",
  "accept": [
   "3-methyl-1-butanol",
   "isopentyl alcohol"
  ],
  "common": "isopentyl alcohol",
  "wrong": [
   "2-methylbutan-4-ol",
   "3-methylbutan-4-ol",
   "2-methylbutan-1-ol"
  ],
  "wrongSmiles": [
   "CCC(C)CO",
   "CC(C)C(C)O",
   "CC(C)(O)CC"
  ],
  "why": "Number from the OH end: OH on C1, CH<sub>3</sub> on C3."
 },
 {
  "id": "al41",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "CC(O)CC(C)C",
  "name": "4-methylpentan-2-ol",
  "accept": [
   "4-methyl-2-pentanol"
  ],
  "wrong": [
   "2-methylpentan-4-ol",
   "4-methylpentan-2-one",
   "2-methylhexan-4-ol"
  ],
  "wrongSmiles": [
   "CC(C)CC(C)=O",
   "CCC(O)C(C)C",
   "CC(O)CCC(C)C"
  ],
  "why": "The OH must get the lower number: 2 (not 4). Then CH<sub>3</sub> is on C4."
 },
 {
  "id": "al42",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "OC1CCCCC1",
  "name": "cyclohexanol",
  "accept": [
   "cyclohexan-1-ol",
   "cyclohexyl alcohol"
  ],
  "common": "cyclohexyl alcohol",
  "wrong": [
   "cyclohexan-2-ol",
   "hexan-1-ol",
   "cyclohexanone"
  ],
  "wrongSmiles": [
   "OCCCCCC",
   "O=C1CCCCC1",
   "OC1CCCC1"
  ],
  "why": "In a cyclic alcohol the OH carbon is C1 — no number needed."
 },
 {
  "id": "al43",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "CC1CCCC(O)C1",
  "name": "3-methylcyclohexanol",
  "accept": [
   "3-methylcyclohexan-1-ol"
  ],
  "wrong": [
   "5-methylcyclohexanol",
   "1-methylcyclohexan-3-ol",
   "3-methylcyclohexanone"
  ],
  "wrongSmiles": [
   "CC1(O)CCCCC1",
   "CC1CCC(O)CC1",
   "CC1CCCC(=O)C1"
  ],
  "why": "OH carbon = C1. Go around the ring the way that gives CH<sub>3</sub> the lower number: 3 (not 5)."
 },
 {
  "id": "al44",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "C=CCO",
  "name": "prop-2-en-1-ol",
  "accept": [
   "allyl alcohol",
   "2-propen-1-ol"
  ],
  "common": "allyl alcohol",
  "wrong": [
   "prop-1-en-3-ol",
   "propen-3-ol",
   "prop-2-en-1-al"
  ],
  "wrongSmiles": [
   "CC=CO",
   "C=CC=O",
   "CCCO"
  ],
  "why": "The OH (suffix -ol) outranks the C=C, so number from the OH end: OH on C1, C=C at 2."
 },
 {
  "id": "al45",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "OC1C=CCCC1",
  "name": "cyclohex-2-en-1-ol",
  "accept": [
   "2-cyclohexen-1-ol"
  ],
  "wrong": [
   "cyclohex-1-en-3-ol",
   "cyclohex-3-en-1-ol",
   "cyclohexenol"
  ],
  "wrongSmiles": [
   "OC1CC=CCC1",
   "OC1=CCCCC1",
   "O=C1C=CCCC1"
  ],
  "why": "OH carbon = C1 (OH outranks the C=C). The C=C then starts at C2."
 },
 {
  "id": "al46",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "OCCO",
  "name": "ethane-1,2-diol",
  "accept": [
   "ethylene glycol",
   "1,2-ethanediol"
  ],
  "common": "ethylene glycol",
  "wrong": [
   "ethane-1,1-diol",
   "ethylene diol",
   "ethan-1,2-ol"
  ],
  "wrongSmiles": [
   "CC(O)O",
   "OCCCO",
   "CC(O)CO"
  ],
  "why": "Two OH → \"-diol\"; keep the \"e\" of ethane before a consonant: ethane-1,2-diol."
 },
 {
  "id": "al47",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "CC(O)CO",
  "name": "propane-1,2-diol",
  "accept": [
   "propylene glycol",
   "1,2-propanediol"
  ],
  "common": "propylene glycol",
  "wrong": [
   "propane-2,3-diol",
   "propan-1,2-ol",
   "propane-1,3-diol"
  ],
  "wrongSmiles": [
   "OCCCO",
   "CC(O)(O)C",
   "OCC(O)CO"
  ],
  "why": "Number to give the OH groups the lowest numbers: 1,2 (not 2,3)."
 },
 {
  "id": "al48",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "Oc1ccccc1",
  "name": "phenol",
  "wrong": [
   "benzyl alcohol",
   "cyclohexanol",
   "hydroxybenzene-1"
  ],
  "wrongSmiles": [
   "OCc1ccccc1",
   "OC1CCCCC1",
   "Cc1ccccc1"
  ],
  "why": "OH directly on a benzene ring = <b>phenol</b> (parent name)."
 },
 {
  "id": "al49",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "Cc1ccc(O)cc1",
  "name": "4-methylphenol",
  "accept": [
   "p-cresol",
   "para-cresol",
   "p-methylphenol"
  ],
  "common": "p-cresol",
  "wrong": [
   "1-methyl-4-phenol",
   "2-methylphenol",
   "3-methylphenol"
  ],
  "wrongSmiles": [
   "Cc1ccccc1O",
   "Cc1cccc(O)c1",
   "OCc1ccccc1"
  ],
  "why": "The OH carbon is C1; CH<sub>3</sub> is across the ring at C4 (para)."
 },
 {
  "id": "al50",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "Oc1ccccc1Cl",
  "name": "2-chlorophenol",
  "accept": [
   "o-chlorophenol",
   "ortho-chlorophenol"
  ],
  "wrong": [
   "6-chlorophenol",
   "1-chloro-2-phenol",
   "4-chlorophenol"
  ],
  "wrongSmiles": [
   "Oc1ccc(Cl)cc1",
   "Oc1cccc(Cl)c1",
   "OCc1ccccc1Cl"
  ],
  "why": "OH carbon = C1; Cl next to it = C2 (ortho)."
 },
 {
  "id": "al51",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "CCS",
  "name": "ethanethiol",
  "accept": [
   "ethyl mercaptan"
  ],
  "common": "ethyl mercaptan",
  "wrong": [
   "ethanthiol",
   "ethanol",
   "methanethiol"
  ],
  "wrongSmiles": [
   "CCO",
   "CS",
   "CCSC"
  ],
  "why": "Thiols keep the full alkane name + \"thiol\": ethane + thiol."
 },
 {
  "id": "al52",
  "topic": "alcohol",
  "level": "easy",
  "smiles": "CC(C)CS",
  "name": "2-methylpropane-1-thiol",
  "accept": [
   "isobutyl mercaptan"
  ],
  "common": "isobutyl mercaptan",
  "wrong": [
   "2-methylpropan-1-thiol",
   "1-methylpropane-2-thiol",
   "2-methylpropane-1-ol"
  ],
  "wrongSmiles": [
   "CC(C)(C)S",
   "CCC(C)S",
   "CC(C)CO"
  ],
  "why": "Number from the SH end: SH at 1, CH<sub>3</sub> at 2. Keep the \"e\" of propane: propane-1-thiol."
 },
 {
  "id": "ha53",
  "topic": "halide",
  "level": "medium",
  "smiles": "CC(C)C(Cl)C(C)Br",
  "name": "2-bromo-3-chloro-4-methylpentane",
  "wrong": [
   "4-bromo-3-chloro-2-methylpentane",
   "3-chloro-2-bromo-4-methylpentane",
   "2-bromo-3-chloro-4-methylhexane"
  ],
  "wrongSmiles": [
   "CC(C)C(Br)C(C)Cl",
   "CC(Br)C(C)C(C)Cl",
   "CCC(C)C(Cl)C(C)Br"
  ],
  "why": "Both directions give the set {2,3,4} — a tie. Then the group that comes <b>first in the alphabet</b> (bromo) gets the lower number: Br at 2."
 },
 {
  "id": "ha54",
  "topic": "halide",
  "level": "medium",
  "smiles": "BrCC(C)C(CC)CC",
  "name": "1-bromo-3-ethyl-2-methylpentane",
  "wrong": [
   "1-bromo-2-methyl-3-ethylpentane",
   "5-bromo-3-ethyl-4-methylpentane",
   "3-(bromomethyl)-4-methylhexane"
  ],
  "wrongSmiles": [
   "BrCCC(C)C(C)C",
   "CC(Br)C(C)C(C)CC",
   "BrCC(CC)C(C)CC"
  ],
  "why": "Two 5-C chains are possible; choose the one with <b>more substituents</b> (Br, methyl, ethyl). Number from the Br end {1,2,3}. Write prefixes alphabetically: bromo, ethyl, methyl."
 },
 {
  "id": "al55",
  "topic": "alkene",
  "level": "medium",
  "smiles": "ClC/C=C/C",
  "name": "(E)-1-chlorobut-2-ene",
  "accept": [
   "trans-1-chlorobut-2-ene",
   "(e)-1-chloro-2-butene",
   "trans-1-chloro-2-butene"
  ],
  "wrong": [
   "(Z)-1-chlorobut-2-ene",
   "(E)-4-chlorobut-2-ene",
   "(E)-1-chlorobut-1-ene"
  ],
  "wrongSmiles": [
   "ClC/C=C\\C",
   "C=CC(C)Cl",
   "ClCCCC"
  ],
  "why": "The C=C gets the lowest number (2 from either end), then Cl gets 1. CH<sub>2</sub>Cl and CH<sub>3</sub> are on opposite sides → E (trans).",
  "ez": "E"
 },
 {
  "id": "al56",
  "topic": "alkene",
  "level": "medium",
  "smiles": "CC/C(Cl)=C(\\C)CC",
  "name": "(Z)-3-chloro-4-methylhex-3-ene",
  "wrong": [
   "(E)-3-chloro-4-methylhex-3-ene",
   "(Z)-4-chloro-3-methylhex-3-ene",
   "cis-3-chloro-4-methylhex-3-ene"
  ],
  "wrongSmiles": [
   "CC/C(Cl)=C(/C)CC",
   "CCC(Cl)=CC(C)C",
   "CC=C(Cl)C(C)CC"
  ],
  "why": "C=C is at 3 from both ends; substituents {3,4} both ways → alphabetical: chloro gets 3. C3: Cl &gt; ethyl; C4: ethyl &gt; methyl. Cl and the C4 ethyl are on the same side → Z. With four different groups cis/trans does not work — use E/Z.",
  "ez": "Z"
 },
 {
  "id": "al57",
  "topic": "alkene",
  "level": "medium",
  "smiles": "CC1=CC(Br)CCC1",
  "name": "3-bromo-1-methylcyclohex-1-ene",
  "accept": [
   "3-bromo-1-methylcyclohexene"
  ],
  "wrong": [
   "3-bromo-2-methylcyclohexene",
   "6-bromo-1-methylcyclohexene",
   "1-methyl-3-bromocyclohexene"
  ],
  "wrongSmiles": [
   "CC1=CCCC(Br)C1",
   "CC1CC(Br)CC=C1",
   "BrC1=CC(C)CCC1"
  ],
  "why": "The C=C must be C1–C2. Starting at the CH<sub>3</sub> carbon gives {1,3}; the other way gives {2,6}. Alphabetical: bromo before methyl."
 },
 {
  "id": "al58",
  "topic": "alkene",
  "level": "medium",
  "smiles": "BrC/C=C/CCl",
  "name": "(E)-1-bromo-4-chlorobut-2-ene",
  "accept": [
   "trans-1-bromo-4-chlorobut-2-ene"
  ],
  "wrong": [
   "(E)-4-bromo-1-chlorobut-2-ene",
   "(Z)-1-bromo-4-chlorobut-2-ene",
   "(E)-1-chloro-4-bromobut-2-ene"
  ],
  "wrongSmiles": [
   "BrC/C=C\\CCl",
   "BrCC=C(Cl)C",
   "ClC/C=C/CCl"
  ],
  "why": "C=C at 2 either way; halogens at {1,4} either way → tie broken alphabetically: <b>b</b>romo gets 1. The two CH<sub>2</sub>X groups are trans → E.",
  "ez": "E"
 },
 {
  "id": "al59",
  "topic": "alkyne",
  "level": "medium",
  "smiles": "CC#CC(C)(C)Cl",
  "name": "4-chloro-4-methylpent-2-yne",
  "accept": [
   "4-chloro-4-methyl-2-pentyne"
  ],
  "wrong": [
   "2-chloro-2-methylpent-3-yne",
   "4-chloro-4-methylpent-3-yne",
   "4-chloro-4-methylhex-2-yne"
  ],
  "wrongSmiles": [
   "CC(C)(Cl)CC#C",
   "CC#CC(C)CCl",
   "ClC(C)(C)C#CC(C)C"
  ],
  "why": "The triple bond decides the numbering: from the left it is at 2 (from the right 3). Cl and CH<sub>3</sub> are then both on C4."
 },
 {
  "id": "al60",
  "topic": "alkyne",
  "level": "medium",
  "smiles": "C#CC(C)C=C",
  "name": "3-methylpent-1-en-4-yne",
  "accept": [
   "3-methyl-1-penten-4-yne"
  ],
  "wrong": [
   "3-methylpent-4-en-1-yne",
   "3-methylpent-1-yn-4-ene",
   "3-ethenylbut-1-yne"
  ],
  "wrongSmiles": [
   "C=CC(C)CC#C",
   "C#CC(C)(C)C=C",
   "CC(C=C)C=C"
  ],
  "why": "Multiple bonds are at {1,4} from both ends — a tie, so the <b>double bond</b> gets 1. Write \"-en\" before \"-yne\"."
 },
 {
  "id": "al61",
  "topic": "alcohol",
  "level": "medium",
  "smiles": "CC(O)C(C)(C)Cl",
  "name": "3-chloro-3-methylbutan-2-ol",
  "accept": [
   "3-chloro-3-methyl-2-butanol"
  ],
  "wrong": [
   "2-chloro-2-methylbutan-3-ol",
   "3-chloro-2-methylbutan-2-ol",
   "3-chloro-3-methylbutan-2-one"
  ],
  "wrongSmiles": [
   "CC(Cl)C(C)(C)O",
   "CC(C)(Cl)CCO",
   "CC(=O)C(C)(C)Cl"
  ],
  "why": "The OH (suffix -ol) gets the lowest number, 2. Cl and CH<sub>3</sub> are both on C3; alphabetical order chloro, methyl."
 },
 {
  "id": "al62",
  "topic": "alcohol",
  "level": "medium",
  "smiles": "OC1CCC(Br)CC1",
  "name": "4-bromocyclohexan-1-ol",
  "accept": [
   "4-bromocyclohexanol"
  ],
  "wrong": [
   "1-bromocyclohexan-4-ol",
   "4-bromocyclohexanone",
   "3-bromocyclohexan-1-ol"
  ],
  "wrongSmiles": [
   "OC1CCCC(Br)C1",
   "O=C1CCC(Br)CC1",
   "OC1(Br)CCCCC1"
  ],
  "why": "The OH carbon is C1 in a cyclic alcohol; Br is across the ring at C4. (No cis/trans given, so no prefix.)"
 },
 {
  "id": "al63",
  "topic": "alcohol",
  "level": "medium",
  "smiles": "CC(O)CC(C)(C)O",
  "name": "2-methylpentane-2,4-diol",
  "accept": [
   "2-methyl-2,4-pentanediol"
  ],
  "wrong": [
   "4-methylpentane-2,4-diol",
   "2-methylpentan-2,4-ol",
   "2-methylhexane-2,4-diol"
  ],
  "wrongSmiles": [
   "CC(O)C(C)(C)CO",
   "CC(C)(O)CCO",
   "OCC(O)CC(C)C"
  ],
  "why": "Both OH get {2,4} from either end; then the methyl decides: 2 is lower than 4. Two OH → \"-diol\" and keep the \"e\" of pentane."
 },
 {
  "id": "al64",
  "topic": "alcohol",
  "level": "medium",
  "smiles": "CC(S)CC(C)C",
  "name": "4-methylpentane-2-thiol",
  "wrong": [
   "2-methylpentane-4-thiol",
   "4-methylpentan-2-ol",
   "4-methylpentan-2-thiol"
  ],
  "wrongSmiles": [
   "CC(C)CC(C)O",
   "CCC(S)C(C)C",
   "CC(C)(S)CCC"
  ],
  "why": "The SH (suffix -thiol) gets the lowest number, 2. Keep the full alkane name: pentane-2-thiol."
 },
 {
  "id": "al65",
  "topic": "alcohol",
  "level": "medium",
  "smiles": "Oc1ccc(Br)cc1Cl",
  "name": "4-bromo-2-chlorophenol",
  "wrong": [
   "4-bromo-6-chlorophenol",
   "2-chloro-4-bromophenol",
   "1-bromo-3-chloro-4-hydroxybenzene"
  ],
  "wrongSmiles": [
   "Oc1ccc(Cl)cc1Br",
   "Oc1cc(Br)ccc1Cl",
   "Oc1cccc(Br)c1Cl"
  ],
  "why": "OH carbon = C1. Going towards Cl gives {2,4}; the other way gives {4,6}. Alphabetical order: bromo, chloro."
 },
 {
  "id": "al66",
  "topic": "alcohol",
  "level": "medium",
  "smiles": "C=CC(C)(O)CC",
  "name": "3-methylpent-1-en-3-ol",
  "accept": [
   "3-methyl-1-penten-3-ol"
  ],
  "wrong": [
   "3-methylpent-4-en-3-ol",
   "3-ethylbut-1-en-3-ol",
   "3-methylpent-1-en-3-one"
  ],
  "wrongSmiles": [
   "CC=C(C)C(C)O",
   "C=CC(C)C(C)O",
   "C=CCC(C)(C)O"
  ],
  "why": "OH is at 3 from either end (tie). Next rule: the C=C gets the lower number → 1."
 },
 {
  "id": "mi67",
  "topic": "mixed",
  "level": "hard",
  "smiles": "C[C@@H](O)CC",
  "name": "(R)-butan-2-ol",
  "accept": [
   "(r)-2-butanol",
   "(2r)-butan-2-ol"
  ],
  "wrong": [
   "(S)-butan-2-ol",
   "(R)-butan-3-ol",
   "(R)-2-butanone"
  ],
  "wrongSmiles": [
   "C[C@H](O)CC",
   "CCCCO",
   "CC(C)CO"
  ],
  "why": "Priorities on C2: OH &gt; CH<sub>2</sub>CH<sub>3</sub> &gt; CH<sub>3</sub> &gt; H. With H at the back the path 1→2→3 is clockwise → R."
 },
 {
  "id": "mi68",
  "topic": "mixed",
  "level": "hard",
  "smiles": "C[C@H](Cl)CC",
  "name": "(S)-2-chlorobutane",
  "accept": [
   "(2s)-2-chlorobutane"
  ],
  "wrong": [
   "(R)-2-chlorobutane",
   "(S)-3-chlorobutane",
   "(S)-1-chloro-1-methylpropane"
  ],
  "wrongSmiles": [
   "C[C@@H](Cl)CC",
   "ClCCCC",
   "CC(C)(C)Cl"
  ],
  "why": "Priorities: Cl &gt; ethyl &gt; methyl &gt; H. Counter-clockwise with H at the back → S."
 },
 {
  "id": "mi69",
  "topic": "mixed",
  "level": "hard",
  "smiles": "C[C@@H](Cl)C#C",
  "name": "(R)-3-chlorobut-1-yne",
  "accept": [
   "(3r)-3-chlorobut-1-yne",
   "(r)-3-chloro-1-butyne"
  ],
  "wrong": [
   "(S)-3-chlorobut-1-yne",
   "(R)-2-chlorobut-3-yne",
   "(R)-3-chlorobut-1-ene"
  ],
  "wrongSmiles": [
   "C[C@H](Cl)C#C",
   "CC(Cl)=C=C",
   "ClCCC#C"
  ],
  "why": "Number from the C≡C end: Cl on C3. CIP: Cl &gt; C≡CH (counted as C,C,C) &gt; CH<sub>3</sub> &gt; H → R."
 },
 {
  "id": "mi70",
  "topic": "mixed",
  "level": "hard",
  "smiles": "C[C@H](Br)/C=C/C",
  "name": "(2E,4S)-4-bromopent-2-ene",
  "accept": [
   "(e,s)-4-bromopent-2-ene",
   "(4s,2e)-4-bromopent-2-ene"
  ],
  "wrong": [
   "(2E,4R)-4-bromopent-2-ene",
   "(2Z,4S)-4-bromopent-2-ene",
   "(3E,2S)-2-bromopent-3-ene"
  ],
  "wrongSmiles": [
   "C[C@@H](Br)/C=C/C",
   "C[C@H](Br)/C=C\\C",
   "CC(Br)CC=C"
  ],
  "why": "The C=C gets the lower number (2), so Br is on C4. C=C: the two CH groups carry CH<sub>3</sub> and CHBr on opposite sides → E. C4: Br &gt; CH=CH &gt; CH<sub>3</sub> &gt; H → S. Write both descriptors in front with their locants."
 },
 {
  "id": "mi71",
  "topic": "mixed",
  "level": "hard",
  "smiles": "C=C[C@H](O)C#C",
  "name": "(S)-pent-1-en-4-yn-3-ol",
  "accept": [
   "(3s)-pent-1-en-4-yn-3-ol",
   "(s)-1-penten-4-yn-3-ol"
  ],
  "wrong": [
   "(R)-pent-1-en-4-yn-3-ol",
   "(S)-pent-4-en-1-yn-3-ol",
   "(S)-pent-1-yn-4-en-3-ol"
  ],
  "wrongSmiles": [
   "C=C[C@@H](O)C#C",
   "C=CC(O)CC#C",
   "CC(O)C#CC=C"
  ],
  "why": "OH is at 3 from both ends; then multiple bonds {1,4} tie → the C=C gets 1. CIP on C3: OH &gt; C≡CH (C,C,C) &gt; CH=CH<sub>2</sub> (C,C,H) &gt; H → S."
 },
 {
  "id": "mi72",
  "topic": "mixed",
  "level": "hard",
  "smiles": "C=CC[C@@H](C)O",
  "name": "(R)-pent-4-en-2-ol",
  "accept": [
   "(2r)-pent-4-en-2-ol",
   "(r)-4-penten-2-ol"
  ],
  "wrong": [
   "(S)-pent-4-en-2-ol",
   "(R)-pent-1-en-4-ol",
   "(R)-pent-4-en-2-one"
  ],
  "wrongSmiles": [
   "C=CC[C@H](C)O",
   "C=CCC(C)(C)O",
   "CC=CC(C)O"
  ],
  "why": "The OH outranks the C=C: number from the OH end → OH 2, C=C 4. CIP on C2: OH &gt; CH<sub>2</sub>CH=CH<sub>2</sub> &gt; CH<sub>3</sub> &gt; H → R."
 },
 {
  "id": "mi73",
  "topic": "mixed",
  "level": "hard",
  "smiles": "CC/C=C/C(C)O",
  "name": "(E)-hex-3-en-2-ol",
  "accept": [
   "(3e)-hex-3-en-2-ol",
   "trans-hex-3-en-2-ol",
   "(e)-3-hexen-2-ol"
  ],
  "wrong": [
   "(E)-hex-3-en-5-ol",
   "(Z)-hex-3-en-2-ol",
   "(E)-hex-4-en-2-ol"
  ],
  "wrongSmiles": [
   "CC/C=C\\C(C)O",
   "CC/C=C/CCO",
   "C/C=C/CC(C)O"
  ],
  "why": "Number from the OH end (OH outranks C=C): OH 2, C=C 3. The ethyl and the CH(OH) group are on opposite sides → E.",
  "ez": "E"
 },
 {
  "id": "mi74",
  "topic": "mixed",
  "level": "hard",
  "smiles": "C[C@@H](O)[C@H](C)O",
  "name": "(2R,3S)-butane-2,3-diol",
  "accept": [
   "meso-butane-2,3-diol",
   "(2s,3r)-butane-2,3-diol",
   "meso-2,3-butanediol"
  ],
  "wrong": [
   "(2R,3R)-butane-2,3-diol",
   "(2S,3S)-butane-2,3-diol",
   "(2R,3S)-butan-2,3-ol"
  ],
  "wrongSmiles": [
   "C[C@@H](O)[C@@H](C)O",
   "C[C@H](O)[C@H](C)O",
   "CC(O)CCO"
  ],
  "why": "C2 is R and C3 is S. The molecule has a mirror plane, so (2R,3S) is the <b>meso</b> form — optically inactive even with two stereocentres."
 },
 {
  "id": "mi75",
  "topic": "mixed",
  "level": "hard",
  "smiles": "OC/C=C\\CO",
  "name": "(Z)-but-2-ene-1,4-diol",
  "accept": [
   "cis-but-2-ene-1,4-diol",
   "(z)-2-butene-1,4-diol"
  ],
  "wrong": [
   "(E)-but-2-ene-1,4-diol",
   "(Z)-but-2-ene-1,4-ol",
   "(Z)-butane-1,4-diol"
  ],
  "wrongSmiles": [
   "OC/C=C/CO",
   "OCCCCO",
   "OCC=C(C)O"
  ],
  "why": "Main chain has both OH: OH at 1 and 4, C=C at 2. Keep \"e\" of butene before \"-diol\". The CH<sub>2</sub>OH groups are on the same side → Z (cis).",
  "ez": "Z"
 },
 {
  "id": "mi76",
  "topic": "mixed",
  "level": "hard",
  "smiles": "CC/C=C(/Br)C[C@H](C)O",
  "name": "(2S,4E)-4-bromohept-4-en-2-ol",
  "wrong": [
   "(2S,4Z)-4-bromohept-4-en-2-ol",
   "(2R,4E)-4-bromohept-4-en-2-ol",
   "(4E,6S)-4-bromohept-3-en-6-ol"
  ],
  "wrongSmiles": [
   "CC/C=C(\\Br)C[C@H](C)O",
   "CC/C=C(/Br)C[C@@H](C)O",
   "CCCC(Br)CC(C)O"
  ],
  "why": "OH gets the lowest number → 2; then C=C at 4 and Br at 4. E/Z at C4=C5: on C4 Br &gt; CH<sub>2</sub>; on C5 ethyl &gt; H; Br and ethyl opposite → E. C2: OH &gt; CH<sub>2</sub> &gt; CH<sub>3</sub> &gt; H → S."
 },
 {
  "id": "mi77",
  "topic": "mixed",
  "level": "hard",
  "smiles": "CC#CC(O)(C)C=C",
  "name": "3-methylhex-1-en-4-yn-3-ol",
  "accept": [
   "3-methyl-1-hexen-4-yn-3-ol"
  ],
  "wrong": [
   "3-methylhex-5-en-2-yn-4-ol",
   "4-methylhex-5-en-2-yn-4-ol",
   "3-methylhex-4-en-1-yn-3-ol"
  ],
  "wrongSmiles": [
   "CC#CC(C)(O)CC=C",
   "C=CC(C)(O)CC#C",
   "CC=CC(C)(O)C#C"
  ],
  "why": "The chain must hold the C–OH, the C=C and the C≡C (6 C). OH at 3 from the vinyl end (4 from the other) → number from the vinyl end: C=C 1, C≡C 4."
 },
 {
  "id": "mi78",
  "topic": "mixed",
  "level": "hard",
  "smiles": "CC(C)(C)C#CC(C)O",
  "name": "5,5-dimethylhex-3-yn-2-ol",
  "accept": [
   "5,5-dimethyl-3-hexyn-2-ol"
  ],
  "wrong": [
   "2,2-dimethylhex-3-yn-5-ol",
   "5,5-dimethylhex-3-yn-2-one",
   "2,2-dimethylhex-4-yn-3-ol"
  ],
  "wrongSmiles": [
   "CC(C)(C)C#CCCO",
   "CC(C)(C)CC#CCO",
   "CC(C)C#CC(C)(C)O"
  ],
  "why": "Number from the OH end: OH 2, C≡C 3, both CH<sub>3</sub> on C5."
 },
 {
  "id": "mi79",
  "topic": "mixed",
  "level": "hard",
  "smiles": "ClCC#CC(C)Br",
  "name": "4-bromo-1-chloropent-2-yne",
  "accept": [
   "4-bromo-1-chloro-2-pentyne"
  ],
  "wrong": [
   "2-bromo-5-chloropent-3-yne",
   "1-chloro-4-bromopent-2-yne",
   "4-bromo-1-chloropent-2-ene"
  ],
  "wrongSmiles": [
   "BrCC#CC(C)Cl",
   "ClCC#CCCBr",
   "ClC/C=C/C(C)Br"
  ],
  "why": "The C≡C decides the direction: from the CH<sub>2</sub>Cl end it is at 2 (from the other end 3). Then Cl 1, Br 4; alphabetical: bromo first in the name."
 },
 {
  "id": "mi80",
  "topic": "mixed",
  "level": "hard",
  "smiles": "C=Cc1ccc(O)cc1",
  "name": "4-ethenylphenol",
  "accept": [
   "4-vinylphenol",
   "p-vinylphenol"
  ],
  "common": "4-vinylphenol",
  "wrong": [
   "1-ethenyl-4-hydroxybenzene",
   "4-vinylbenzyl alcohol",
   "2-ethenylphenol"
  ],
  "wrongSmiles": [
   "C=Cc1ccccc1O",
   "OCc1ccc(C=C)cc1",
   "CCc1ccc(O)cc1"
  ],
  "why": "Phenol is the parent (OH carbon = C1). The –CH=CH<sub>2</sub> substituent is ethenyl (common name vinyl) at C4 (para)."
 },
 {
  "id": "mi81",
  "topic": "mixed",
  "level": "hard",
  "smiles": "OC1CC=CC1",
  "name": "cyclopent-3-en-1-ol",
  "accept": [
   "3-cyclopenten-1-ol"
  ],
  "wrong": [
   "cyclopent-1-en-4-ol",
   "cyclopent-2-en-1-ol",
   "cyclopent-3-enone"
  ],
  "wrongSmiles": [
   "OC1C=CCC1",
   "OC1=CCCC1",
   "O=C1CC=CC1"
  ],
  "why": "The OH carbon is C1 (OH outranks the C=C). Either direction puts the C=C at 3–4."
 },
 {
  "id": "mi82",
  "topic": "mixed",
  "level": "hard",
  "smiles": "O[C@@H](C1CCCCC1)C",
  "name": "(R)-1-cyclohexylethan-1-ol",
  "accept": [
   "(r)-1-cyclohexylethanol"
  ],
  "wrong": [
   "(S)-1-cyclohexylethan-1-ol",
   "(R)-2-cyclohexylethan-1-ol",
   "(R)-1-cyclohexylethanone"
  ],
  "wrongSmiles": [
   "O[C@H](C1CCCCC1)C",
   "OCCC1CCCCC1",
   "CC(=O)C1CCCCC1"
  ],
  "why": "The parent is the chain that carries the OH (ethanol); the ring is a cyclohexyl substituent on C1. CIP: OH &gt; cyclohexyl &gt; CH<sub>3</sub> &gt; H → R."
 },
 {
  "id": "mi83",
  "topic": "mixed",
  "level": "hard",
  "smiles": "C[C@H]1CCCC[C@@H]1O",
  "name": "trans-2-methylcyclohexan-1-ol",
  "accept": [
   "trans-2-methylcyclohexanol"
  ],
  "wrong": [
   "cis-2-methylcyclohexan-1-ol",
   "trans-6-methylcyclohexan-1-ol",
   "trans-1-methylcyclohexan-2-ol"
  ],
  "wrongSmiles": [
   "C[C@@H]1CCCC[C@@H]1O",
   "CC1(O)CCCCC1",
   "C[C@H]1CCC[C@@H](O)C1"
  ],
  "why": "OH carbon = C1, CH<sub>3</sub> on C2 (lower than 6). CH<sub>3</sub> and OH are on <b>opposite faces</b> of the ring → trans."
 },
 {
  "id": "mi84",
  "topic": "mixed",
  "level": "hard",
  "smiles": "O[C@@H]1CCCC[C@H]1O",
  "name": "trans-cyclohexane-1,2-diol",
  "accept": [
   "trans-1,2-cyclohexanediol"
  ],
  "wrong": [
   "cis-cyclohexane-1,2-diol",
   "trans-cyclohexane-1,3-diol",
   "trans-cyclohexan-1,2-ol"
  ],
  "wrongSmiles": [
   "O[C@@H]1CCCC[C@@H]1O",
   "O[C@@H]1CCC[C@H](O)C1",
   "OC1CCCCC1"
  ],
  "why": "Two OH on neighbouring ring carbons (1,2) on opposite faces → trans. (OsO<sub>4</sub> gives the cis diol; epoxide opening gives the trans diol.)"
 },
 {
  "id": "mi85",
  "topic": "mixed",
  "level": "hard",
  "smiles": "O[C@@H]1CC[C@H](C)CC1",
  "name": "cis-4-methylcyclohexan-1-ol",
  "accept": [
   "cis-4-methylcyclohexanol"
  ],
  "wrong": [
   "trans-4-methylcyclohexan-1-ol",
   "cis-1-methylcyclohexan-4-ol",
   "cis-4-methylcyclohexanone"
  ],
  "wrongSmiles": [
   "O[C@@H]1CC[C@@H](C)CC1",
   "CC1(O)CCCCC1",
   "O=C1CCC(C)CC1"
  ],
  "why": "OH carbon = C1, CH<sub>3</sub> at C4. Both groups on the same face → cis. These carbons are not stereocentres (no R/S), but cis/trans still matters."
 },
 {
  "id": "mi86",
  "topic": "mixed",
  "level": "hard",
  "smiles": "Br[C@@H]1CCC[C@H](Cl)C1",
  "name": "cis-1-bromo-3-chlorocyclohexane",
  "wrong": [
   "trans-1-bromo-3-chlorocyclohexane",
   "cis-1-chloro-3-bromocyclohexane",
   "cis-3-bromo-1-chlorocyclohexane"
  ],
  "wrongSmiles": [
   "Br[C@@H]1CCC[C@@H](Cl)C1",
   "Br[C@@H]1CCCC[C@H]1Cl",
   "BrC1CCC(Cl)CC1"
  ],
  "why": "Both directions give {1,3}; the tie goes to the first in the alphabet → bromo on C1. Br and Cl on the same face → cis."
 }
];
