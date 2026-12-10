"""Builds assets/nomenclature-data.js and checks every structure with RDKit.
Item: id, topic, smiles, name (answer, new IUPAC style), accept (other correct spellings for typing),
common (common name, optional), wrong (3 wrong names = typical mistakes), wrongSmiles (3 wrong structures for
'pick the structure' mode), why (how to name it), ez (expected 'E'/'Z' for stereo alkenes)."""
import json, sys
from rdkit import Chem
from rdkit.Chem import rdCIPLabeler

T = {'halide': 'Alkyl halides (Ch 6)', 'alkene': 'Alkenes (Ch 7)', 'alkyne': 'Alkynes (Ch 9)', 'alcohol': 'Alcohols, diols, phenols, thiols (Ch 10)'}
I = []
def q(topic, smiles, name, wrong, wrongSmiles, why, accept=(), common=None, ez=None):
    I.append(dict(id=f"{topic[:2]}{len(I)+1}", topic=topic, smiles=smiles, name=name, accept=list(accept), common=common,
                  wrong=list(wrong), wrongSmiles=list(wrongSmiles), why=why, ez=ez))

# ---------- Alkyl halides ----------
q('halide','CCCCCl','1-chlorobutane',['4-chlorobutane','2-chlorobutane','1-chloropropane'],['CCC(C)Cl','CC(C)CCl','CCCCCCl'],
  'Four-carbon chain = butane. Number from the end nearest Cl → Cl on C1.',accept=['n-butyl chloride'],common='n-butyl chloride')
q('halide','CC(C)Br','2-bromopropane',['1-bromopropane','1-bromo-1-methylethane','2-bromopropene'],['CCCBr','C=C(C)Br','CC(C)CBr'],
  'Longest chain = 3 C (propane). Br is on the middle carbon → C2.',common='isopropyl bromide')
q('halide','CC(C)(C)Br','2-bromo-2-methylpropane',['2-methyl-2-bromopropane','1-bromo-1,1-dimethylethane','2-bromobutane'],['CC(C)CBr','CCC(C)Br','CCCCBr'],
  'Longest chain = 3 C. Br and CH<sub>3</sub> are both on C2. Prefixes go in alphabetical order: <b>b</b>romo before <b>m</b>ethyl.',common='tert-butyl bromide')
q('halide','CC(C)CBr','1-bromo-2-methylpropane',['3-bromo-2-methylpropane','2-methyl-1-bromopropane','1-bromobutane'],['CC(C)(C)Br','CCCCBr','CCC(C)Br'],
  'Longest chain = 3 C. Number from the Br end: Br on C1, CH<sub>3</sub> on C2 (lower numbers than 3,2).',common='isobutyl bromide')
q('halide','CC(C)CC(Cl)CC','4-chloro-2-methylhexane',['3-chloro-5-methylhexane','2-methyl-4-chlorohexane','4-chloro-2-methylheptane'],['CCC(Cl)CC(C)CC','CC(C)C(Cl)CCC','CCCC(C)CCCl'],
  'Longest chain = 6 C (hexane). From the left the substituents get 2,4; from the right 3,5. First point of difference: 2 &lt; 3, so number from the left. Then list alphabetically: chloro before methyl.')
q('halide','CC(C)C(Br)CC','3-bromo-2-methylpentane',['3-bromo-4-methylpentane','2-methyl-3-bromopentane','3-bromo-2-methylbutane'],['CC(C)(Br)CCC','CC(Br)C(C)CC','CC(C)CC(C)Br'],
  'Five-carbon chain. Left numbering gives {2,3}, right gives {3,4} → number from the left. Alphabetical: bromo, then methyl.')
q('halide','ClCCCl','1,2-dichloroethane',['1,1-dichloroethane','dichloroethane','1,2-dichloroethene'],['CC(Cl)Cl','ClC=CCl','ClCCCCl'],
  'Two Cl on <b>neighbouring</b> carbons (a <b>vicinal</b> dihalide). Use di- and give each Cl a number: 1,2-.')
q('halide','CC(C)(Cl)Cl','2,2-dichloropropane',['1,1-dichloropropane','2-dichloropropane','1,2-dichloropropane'],['CCC(Cl)Cl','CC(Cl)CCl','ClCCCCl'],
  'Both Cl on the <b>same</b> carbon (a <b>geminal</b> dihalide), the middle carbon of propane → 2,2-. Every Cl needs its own number.')
q('halide','ClCCl','dichloromethane',['chloromethane','1,1-dichloromethane','trichloromethane'],['CCl','ClC(Cl)Cl','ClCCCl'],
  'CH<sub>2</sub>Cl<sub>2</sub>: one carbon (methane) with two Cl. No numbers are needed for methane.',accept=['methylene chloride'],common='methylene chloride')
q('halide','ClC(Cl)Cl','trichloromethane',['tetrachloromethane','1,1,1-trichloromethane','dichloromethane'],['ClC(Cl)(Cl)Cl','ClCCl','ClCC(Cl)Cl'],
  'CHCl<sub>3</sub> — a <b>haloform</b>. One carbon, three Cl.',accept=['chloroform'],common='chloroform')
q('halide','BrC1CCCCC1','bromocyclohexane',['1-bromocyclohexane','bromocyclopentane','1-bromohexane'],['BrC1CCCC1','BrCCCCCC','BrC1=CCCCC1'],
  'A ring with only <b>one</b> substituent needs no number.',common='cyclohexyl bromide')
q('halide','CCC(C)I','2-iodobutane',['3-iodobutane','1-methyl-1-iodopropane','2-iodopropane'],['CCCCI','CC(C)CI','CC(C)(C)I'],
  'Four-carbon chain; number from the end nearer I → C2.',common='sec-butyl iodide')

# ---------- Alkenes ----------
q('alkene','C=CCC','but-1-ene',['but-3-ene','but-2-ene','butene'],['CC=CC','C=C(C)C','C=CCCC'],
  'Chain = 4 C → butene. Number from the end nearest the C=C; the double bond starts at C1.',accept=['1-butene'])
q('alkene',r'C/C=C\C','cis-but-2-ene',['trans-but-2-ene','cis-but-1-ene','but-2-ene'],[r'C/C=C/C','C=CCC','C=C(C)C'],
  'C=C between C2 and C3. Both CH<sub>3</sub> groups are on the <b>same side</b> → cis (also called Z).',accept=['(Z)-but-2-ene','z-but-2-ene','cis-2-butene','(z)-2-butene'],ez='Z')
q('alkene',r'C/C=C/C','trans-but-2-ene',['cis-but-2-ene','(Z)-but-2-ene','trans-but-1-ene'],[r'C/C=C\C','C=CCC','CC(C)=C'],
  'Both CH<sub>3</sub> groups are on <b>opposite sides</b> → trans (also called E).',accept=['(E)-but-2-ene','e-but-2-ene','trans-2-butene','(e)-2-butene'],ez='E')
q('alkene','C=C(C)CC','2-methylbut-1-ene',['2-ethylprop-1-ene','3-methylbut-3-ene','2-methylbut-2-ene'],['CC=C(C)C','C=CC(C)C','C=CCCC'],
  'The longest chain that <b>contains the C=C</b> has 4 C. Number from the C=C end: C=C at 1, CH<sub>3</sub> at 2.',accept=['2-methyl-1-butene'])
q('alkene','CC=C(C)C','2-methylbut-2-ene',['3-methylbut-2-ene','2-methylbut-1-ene','2,2-dimethylpropene'],['C=C(C)CC','C=CC(C)C','CC=CCC'],
  'Both ends give the C=C number 2; then the CH<sub>3</sub> gets the lower number (2, not 3). One alkene carbon has two CH<sub>3</sub>, so there is no cis/trans.',accept=['2-methyl-2-butene'])
q('alkene','C1=CCCCC1','cyclohexene',['hexene','cyclohexa-1,3-diene','cyclohexane'],['C=CCCCC','C1=CC=CCC1','C1CCCCC1'],
  'Six-membered ring with one C=C. In a ring the double bond is C1–C2, so no number is needed.')
q('alkene','CC1=CCCC1','1-methylcyclopentene',['2-methylcyclopentene','5-methylcyclopentene','methylcyclopentane'],['CC1CC=CC1','CC1C=CCC1','CC1CCCC1'],
  'The C=C must be C1–C2. Start numbering at the carbon that carries CH<sub>3</sub> so it gets 1 (not 2 or 5).')
q('alkene','CC1CCCC=C1','3-methylcyclohexene',['6-methylcyclohexene','1-methylcyclohexene','4-methylcyclohexene'],['CC1=CCCCC1','CC1CC=CCC1','CC1CCCCC1'],
  'The C=C is C1–C2. Number through the double bond toward the CH<sub>3</sub> so it gets 3 (the other way gives 6).')
q('alkene','C=CC=C','buta-1,3-diene',['but-1,3-diene','buta-1,2-diene','but-1-ene'],['C=C=CC','C=CCC','C=CC=CC'],
  'Four carbons with <b>two</b> C=C → "buta-…-diene" (an "a" is added before -diene). Double bonds at 1 and 3.',accept=['1,3-butadiene'])
q('alkene',r'C/C=C(\C)CC','(E)-3-methylpent-2-ene',['(Z)-3-methylpent-2-ene','(E)-3-methylpent-3-ene','(E)-3-ethylbut-2-ene'],[r'C/C=C(/C)CC','C=C(C)C(C)C','CC=CCCC'],
  'C2 carries CH<sub>3</sub> &gt; H; C3 carries CH<sub>2</sub>CH<sub>3</sub> &gt; CH<sub>3</sub> (CIP). The two higher-priority groups are on <b>opposite sides</b> → E.',ez='E')
q('alkene',r'C/C=C(/C)CC','(Z)-3-methylpent-2-ene',['(E)-3-methylpent-2-ene','cis-3-methylpent-2-ene','(Z)-3-ethylbut-2-ene'],[r'C/C=C(\C)CC','CCC(C)=CCC','C=C(CC)CC'],
  'Higher priority on C2: CH<sub>3</sub>; on C3: ethyl. They are on the <b>same side</b> → Z. (cis/trans is unclear here — use E/Z.)',ez='Z')
q('alkene','C=CCBr','3-bromoprop-1-ene',['1-bromoprop-2-ene','3-bromopropene-1','1-bromopropane'],['BrC=CC','C=C(C)Br','BrCCC'],
  'The C=C has priority over a halogen in numbering: C=C at 1, Br at 3.',accept=['allyl bromide','3-bromopropene'],common='allyl bromide')
q('alkene','C=CCl','chloroethene',['1-chloroethane','chloroethyne','2-chloroethene'],['CCCl','C#CCl','ClC=CCl'],
  'Two-carbon alkene = ethene with one Cl. No numbers needed.',accept=['vinyl chloride'],common='vinyl chloride')

# ---------- Alkynes ----------
q('alkyne','C#C','ethyne',['ethene','ethane','propyne'],['C=C','CC','CC#C'],
  'Two carbons with a triple bond: eth- + -yne.',accept=['acetylene'],common='acetylene')
q('alkyne','CC#C','propyne',['prop-2-yne','propene','but-1-yne'],['C=CC','CC#CC','C#CCC'],
  'Three carbons; the triple bond can only start at C1, so no number is needed.',accept=['methylacetylene','prop-1-yne'],common='methylacetylene')
q('alkyne','CCC#C','but-1-yne',['but-3-yne','but-2-yne','butyne'],['CC#CC','C=CCC','C#CC(C)C'],
  'Number from the end nearest the triple bond → C1. A terminal alkyne.',accept=['1-butyne','ethylacetylene'],common='ethylacetylene')
q('alkyne','CC#CC','but-2-yne',['but-1-yne','but-3-yne','2-butene'],['CCC#C','CC=CC','CC#CCC'],
  'Triple bond between C2 and C3 — an internal alkyne.',accept=['2-butyne','dimethylacetylene'],common='dimethylacetylene')
q('alkyne','CC(C)C#C','3-methylbut-1-yne',['2-methylbut-3-yne','3-methylbut-2-yne','2-methylbut-1-yne'],['CC#CC(C)C','CCC(C)C#C','C#CCC(C)C'],
  'Chain containing the C≡C = 4 C. Number from the triple-bond end: C≡C at 1, CH<sub>3</sub> at 3.',accept=['3-methyl-1-butyne','isopropylacetylene'],common='isopropylacetylene')
q('alkyne','CC#CC(C)C','4-methylpent-2-yne',['2-methylpent-3-yne','4-methylpent-3-yne','2-methylhex-3-yne'],['CC(C)C#CCC','CC#CCCC','CC(C)CC#C'],
  'Number from the end nearer the triple bond: C≡C gets 2 (from the other end it would be 3). CH<sub>3</sub> is then on C4.',accept=['4-methyl-2-pentyne'])
q('alkyne','CC#CCCCl','5-chloropent-2-yne',['1-chloropent-3-yne','5-chloropent-3-yne','1-chloropent-2-yne'],['ClCC#CCC','CC#CC(C)Cl','ClCCCC#C'],
  'The <b>triple bond</b> (suffix -yne) gets the lowest number, not the halogen: C≡C at 2, so Cl is at 5.',accept=['5-chloro-2-pentyne'])
q('alkyne','C=CC#C','but-1-en-3-yne',['but-3-en-1-yne','but-1-yn-3-ene','buta-1,3-diyne'],['C#CC#C','C=CC=C','CC=CC#C'],
  'Both ends give the multiple bonds 1 and 3. On a tie the <b>double bond gets the lower number</b>; "-en" comes before "-yne".',accept=['1-buten-3-yne','vinylacetylene'],common='vinylacetylene')
q('alkyne','C=CCC#C','pent-1-en-4-yne',['pent-4-en-1-yne','pent-1-yn-4-ene','penta-1,4-diene'],['C=CC=CC','C#CCCC#C','CC=CC#C'],
  'Multiple bonds at {1,4} from either end — a tie, so the C=C takes 1.',accept=['1-penten-4-yne'])
q('alkyne','CC(O)C#C','but-3-yn-2-ol',['but-1-yn-3-ol','3-hydroxybut-1-yne','but-3-yn-1-ol'],['OCCC#C','CC(O)C=C','CC(=O)C#C'],
  'The OH has priority: the name ends in -ol and the OH gets the lower number (2); the C≡C is then at 3.',accept=['3-butyn-2-ol'])
q('alkyne','C#CC1CCCCC1','ethynylcyclohexane',['cyclohexylpropyne','vinylcyclohexane','1-ethynylcyclohexene'],['C=CC1CCCCC1','C#CC1=CCCCC1','CC#CC1CCCCC1'],
  'The ring is the parent; the –C≡CH group is an <b>ethynyl</b> substituent. One substituent on a ring needs no number.',accept=['cyclohexylacetylene','cyclohexylethyne'],common='cyclohexylacetylene')

# ---------- Alcohols, diols, phenols, thiols ----------
q('alcohol','CCO','ethanol',['methanol','ethan-2-ol','ethane'],['CO','CCCO','COC'],
  'Two carbons + OH: ethane → ethan<b>ol</b>.',accept=['ethyl alcohol'],common='ethyl alcohol')
q('alcohol','CC(C)O','propan-2-ol',['propan-1-ol','1-methylethanol','prop-2-ol'],['CCCO','CC(C)=O','COC(C)C'],
  'Three carbons; OH on the middle carbon → C2. A secondary (2°) alcohol.',accept=['2-propanol','isopropyl alcohol'],common='isopropyl alcohol')
q('alcohol','CC(C)(C)O','2-methylpropan-2-ol',['2,2-dimethylethanol','1,1-dimethylethanol','2-methylpropan-1-ol'],['CC(C)CO','CCC(C)O','CCCCO'],
  'Longest chain with the C–OH = 3 C; OH and CH<sub>3</sub> both on C2. A tertiary (3°) alcohol.',accept=['tert-butyl alcohol','2-methyl-2-propanol'],common='tert-butyl alcohol')
q('alcohol','CC(C)CCO','3-methylbutan-1-ol',['2-methylbutan-4-ol','3-methylbutan-4-ol','2-methylbutan-1-ol'],['CCC(C)CO','CC(C)C(C)O','CC(C)(O)CC'],
  'Number from the OH end: OH on C1, CH<sub>3</sub> on C3.',accept=['3-methyl-1-butanol','isopentyl alcohol'],common='isopentyl alcohol')
q('alcohol','CC(O)CC(C)C','4-methylpentan-2-ol',['2-methylpentan-4-ol','4-methylpentan-2-one','2-methylhexan-4-ol'],['CC(C)CC(C)=O','CCC(O)C(C)C','CC(O)CCC(C)C'],
  'The OH must get the lower number: 2 (not 4). Then CH<sub>3</sub> is on C4.',accept=['4-methyl-2-pentanol'])
q('alcohol','OC1CCCCC1','cyclohexanol',['cyclohexan-2-ol','hexan-1-ol','cyclohexanone'],['OCCCCCC','O=C1CCCCC1','OC1CCCC1'],
  'In a cyclic alcohol the OH carbon is C1 — no number needed.',accept=['cyclohexan-1-ol','cyclohexyl alcohol'],common='cyclohexyl alcohol')
q('alcohol','CC1CCCC(O)C1','3-methylcyclohexanol',['5-methylcyclohexanol','1-methylcyclohexan-3-ol','3-methylcyclohexanone'],['CC1(O)CCCCC1','CC1CCC(O)CC1','CC1CCCC(=O)C1'],
  'OH carbon = C1. Go around the ring the way that gives CH<sub>3</sub> the lower number: 3 (not 5).',accept=['3-methylcyclohexan-1-ol'])
q('alcohol','C=CCO','prop-2-en-1-ol',['prop-1-en-3-ol','propen-3-ol','prop-2-en-1-al'],['CC=CO','C=CC=O','CCCO'],
  'The OH (suffix -ol) outranks the C=C, so number from the OH end: OH on C1, C=C at 2.',accept=['allyl alcohol','2-propen-1-ol'],common='allyl alcohol')
q('alcohol','OC1C=CCCC1','cyclohex-2-en-1-ol',['cyclohex-1-en-3-ol','cyclohex-3-en-1-ol','cyclohexenol'],['OC1CC=CCC1','OC1=CCCCC1','O=C1C=CCCC1'],
  'OH carbon = C1 (OH outranks the C=C). The C=C then starts at C2.',accept=['2-cyclohexen-1-ol'])
q('alcohol','OCCO','ethane-1,2-diol',['ethane-1,1-diol','ethylene diol','ethan-1,2-ol'],['CC(O)O','OCCCO','CC(O)CO'],
  'Two OH → "-diol"; keep the "e" of ethane before a consonant: ethane-1,2-diol.',accept=['ethylene glycol','1,2-ethanediol'],common='ethylene glycol')
q('alcohol','CC(O)CO','propane-1,2-diol',['propane-2,3-diol','propan-1,2-ol','propane-1,3-diol'],['OCCCO','CC(O)(O)C','OCC(O)CO'],
  'Number to give the OH groups the lowest numbers: 1,2 (not 2,3).',accept=['propylene glycol','1,2-propanediol'],common='propylene glycol')
q('alcohol','Oc1ccccc1','phenol',['benzyl alcohol','cyclohexanol','hydroxybenzene-1'],['OCc1ccccc1','OC1CCCCC1','Cc1ccccc1'],
  'OH directly on a benzene ring = <b>phenol</b> (parent name).')
q('alcohol','Cc1ccc(O)cc1','4-methylphenol',['1-methyl-4-phenol','2-methylphenol','3-methylphenol'],['Cc1ccccc1O','Cc1cccc(O)c1','OCc1ccccc1'],
  'The OH carbon is C1; CH<sub>3</sub> is across the ring at C4 (para).',accept=['p-cresol','para-cresol','p-methylphenol'],common='p-cresol')
q('alcohol','Oc1ccccc1Cl','2-chlorophenol',['6-chlorophenol','1-chloro-2-phenol','4-chlorophenol'],['Oc1ccc(Cl)cc1','Oc1cccc(Cl)c1','OCc1ccccc1Cl'],
  'OH carbon = C1; Cl next to it = C2 (ortho).',accept=['o-chlorophenol','ortho-chlorophenol'])
q('alcohol','CCS','ethanethiol',['ethanthiol','ethanol','methanethiol'],['CCO','CS','CCSC'],
  'Thiols keep the full alkane name + "thiol": ethane + thiol.',accept=['ethyl mercaptan'],common='ethyl mercaptan')
q('alcohol','CC(C)CS','2-methylpropane-1-thiol',['2-methylpropan-1-thiol','1-methylpropane-2-thiol','2-methylpropane-1-ol'],['CC(C)(C)S','CCC(C)S','CC(C)CO'],
  'Number from the SH end: SH at 1, CH<sub>3</sub> at 2. Keep the "e" of propane: propane-1-thiol.',accept=['isobutyl mercaptan'],common='isobutyl mercaptan')

# ---------- checks ----------
bad = 0
for it in I:
    m = Chem.MolFromSmiles(it['smiles']); can = Chem.MolToSmiles(m)
    ws = [Chem.MolFromSmiles(s) for s in it['wrongSmiles']]
    if any(w is None for w in ws): print('BAD SMILES', it['id']); bad += 1; continue
    cans = {can} | {Chem.MolToSmiles(w) for w in ws}
    if len(cans) != 4: print('DUPLICATE structure', it['id'], it['name']); bad += 1
    if it['name'] in it['wrong'] or len(set(it['wrong'])) != 3: print('BAD wrong names', it['id']); bad += 1
    if it['ez']:
        rdCIPLabeler.AssignCIPLabels(m)
        labs = [b.GetProp('_CIPCode') for b in m.GetBonds() if b.HasProp('_CIPCode')]
        if labs != [it['ez']]: print('E/Z mismatch', it['id'], it['name'], labs); bad += 1
print(len(I), 'items;', bad, 'problems')
if bad: sys.exit(1)
out = 'window.NOMENCLATURE_TOPICS = ' + json.dumps(T, ensure_ascii=False) + ';\n'
out += '/* Built by tools/nomenclature/build_data.py (RDKit-checked). Names follow Wade\'s new IUPAC style (but-2-ene, butan-2-ol). */\n'
out += 'window.NOMENCLATURE_ITEMS = ' + json.dumps([{k: v for k, v in it.items() if v not in (None, [])} for it in I], ensure_ascii=False, indent=1) + ';\n'
open('assets/nomenclature-data.js', 'w').write(out)
