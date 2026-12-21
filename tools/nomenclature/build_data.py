"""Builds assets/nomenclature-data.js and checks every structure with RDKit.
Item: id, topic, smiles, name (answer, new IUPAC style), accept (other correct spellings for typing),
common (common name, optional), wrong (3 wrong names = typical mistakes), wrongSmiles (3 wrong structures for
'pick the structure' mode), why (how to name it), ez (expected 'E'/'Z' for stereo alkenes)."""
import json, sys
from rdkit import Chem
from rdkit.Chem import rdCIPLabeler

T = {'halide': 'Alkyl halides (Ch 6)', 'alkene': 'Alkenes (Ch 7)', 'alkyne': 'Alkynes (Ch 9)', 'alcohol': 'Alcohols, diols, phenols, thiols (Ch 10)', 'mixed': 'Mixed groups + stereo (exam level)'}
LEVELS = {'easy': 'Easy', 'medium': 'Medium', 'hard': 'Hard'}
I = []
def q(topic, smiles, name, wrong, wrongSmiles, why, accept=(), common=None, ez=None, level='easy', rs=None, ct=None, ezs=None):
    I.append(dict(id=f"{topic[:2]}{len(I)+1}", topic=topic, level=level, smiles=smiles, name=name, accept=list(accept), common=common,
                  wrong=list(wrong), wrongSmiles=list(wrongSmiles), why=why, ez=ez, rs=rs, ct=ct, ezs=ezs))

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

# ================= MEDIUM =================
M='medium'; H='hard'
q('halide','CC(C)C(Cl)C(C)Br','2-bromo-3-chloro-4-methylpentane',['4-bromo-3-chloro-2-methylpentane','3-chloro-2-bromo-4-methylpentane','2-bromo-3-chloro-4-methylhexane'],['CC(C)C(Br)C(C)Cl','CC(Br)C(C)C(C)Cl','CCC(C)C(Cl)C(C)Br'],
  'Both directions give the set {2,3,4} — a tie. Then the group that comes <b>first in the alphabet</b> (bromo) gets the lower number: Br at 2.',level=M)
q('halide','BrCC(C)C(CC)CC','1-bromo-3-ethyl-2-methylpentane',['1-bromo-2-methyl-3-ethylpentane','5-bromo-3-ethyl-4-methylpentane','3-(bromomethyl)-4-methylhexane'],['BrCCC(C)C(C)C','CC(Br)C(C)C(C)CC','BrCC(CC)C(C)CC'],
  'Two 5-C chains are possible; choose the one with <b>more substituents</b> (Br, methyl, ethyl). Number from the Br end {1,2,3}. Write prefixes alphabetically: bromo, ethyl, methyl.',level=M)
q('alkene','ClC/C=C/C','(E)-1-chlorobut-2-ene',['(Z)-1-chlorobut-2-ene','(E)-4-chlorobut-2-ene','(E)-1-chlorobut-1-ene'],[r'ClC/C=C\C','C=CC(C)Cl','ClCCCC'],
  'The C=C gets the lowest number (2 from either end), then Cl gets 1. CH<sub>2</sub>Cl and CH<sub>3</sub> are on opposite sides → E (trans).',accept=['trans-1-chlorobut-2-ene','(e)-1-chloro-2-butene','trans-1-chloro-2-butene'],ez='E',level=M)
q('alkene',r'CC/C(Cl)=C(\C)CC','(Z)-3-chloro-4-methylhex-3-ene',['(E)-3-chloro-4-methylhex-3-ene','(Z)-4-chloro-3-methylhex-3-ene','cis-3-chloro-4-methylhex-3-ene'],[r'CC/C(Cl)=C(/C)CC','CCC(Cl)=CC(C)C','CC=C(Cl)C(C)CC'],
  'C=C is at 3 from both ends; substituents {3,4} both ways → alphabetical: chloro gets 3. C3: Cl &gt; ethyl; C4: ethyl &gt; methyl. Cl and the C4 ethyl are on the same side → Z. With four different groups cis/trans does not work — use E/Z.',ez='Z',level=M)
q('alkene','CC1=CC(Br)CCC1','3-bromo-1-methylcyclohex-1-ene',['3-bromo-2-methylcyclohexene','6-bromo-1-methylcyclohexene','1-methyl-3-bromocyclohexene'],['CC1=CCCC(Br)C1','CC1CC(Br)CC=C1','BrC1=CC(C)CCC1'],
  'The C=C must be C1–C2. Starting at the CH<sub>3</sub> carbon gives {1,3}; the other way gives {2,6}. Alphabetical: bromo before methyl.',accept=['3-bromo-1-methylcyclohexene'],level=M)
q('alkene','BrC/C=C/CCl','(E)-1-bromo-4-chlorobut-2-ene',['(E)-4-bromo-1-chlorobut-2-ene','(Z)-1-bromo-4-chlorobut-2-ene','(E)-1-chloro-4-bromobut-2-ene'],[r'BrC/C=C\CCl','BrCC=C(Cl)C','ClC/C=C/CCl'],
  'C=C at 2 either way; halogens at {1,4} either way → tie broken alphabetically: <b>b</b>romo gets 1. The two CH<sub>2</sub>X groups are trans → E.',accept=['trans-1-bromo-4-chlorobut-2-ene'],ez='E',level=M)
q('alkyne','CC#CC(C)(C)Cl','4-chloro-4-methylpent-2-yne',['2-chloro-2-methylpent-3-yne','4-chloro-4-methylpent-3-yne','4-chloro-4-methylhex-2-yne'],['CC(C)(Cl)CC#C','CC#CC(C)CCl','ClC(C)(C)C#CC(C)C'],
  'The triple bond decides the numbering: from the left it is at 2 (from the right 3). Cl and CH<sub>3</sub> are then both on C4.',accept=['4-chloro-4-methyl-2-pentyne'],level=M)
q('alkyne','C#CC(C)C=C','3-methylpent-1-en-4-yne',['3-methylpent-4-en-1-yne','3-methylpent-1-yn-4-ene','3-ethenylbut-1-yne'],['C=CC(C)CC#C','C#CC(C)(C)C=C','CC(C=C)C=C'],
  'Multiple bonds are at {1,4} from both ends — a tie, so the <b>double bond</b> gets 1. Write "-en" before "-yne".',accept=['3-methyl-1-penten-4-yne'],level=M)
q('alcohol','CC(O)C(C)(C)Cl','3-chloro-3-methylbutan-2-ol',['2-chloro-2-methylbutan-3-ol','3-chloro-2-methylbutan-2-ol','3-chloro-3-methylbutan-2-one'],['CC(Cl)C(C)(C)O','CC(C)(Cl)CCO','CC(=O)C(C)(C)Cl'],
  'The OH (suffix -ol) gets the lowest number, 2. Cl and CH<sub>3</sub> are both on C3; alphabetical order chloro, methyl.',accept=['3-chloro-3-methyl-2-butanol'],level=M)
q('alcohol','OC1CCC(Br)CC1','4-bromocyclohexan-1-ol',['1-bromocyclohexan-4-ol','4-bromocyclohexanone','3-bromocyclohexan-1-ol'],['OC1CCCC(Br)C1','O=C1CCC(Br)CC1','OC1(Br)CCCCC1'],
  'The OH carbon is C1 in a cyclic alcohol; Br is across the ring at C4. (No cis/trans given, so no prefix.)',accept=['4-bromocyclohexanol'],level=M)
q('alcohol','CC(O)CC(C)(C)O','2-methylpentane-2,4-diol',['4-methylpentane-2,4-diol','2-methylpentan-2,4-ol','2-methylhexane-2,4-diol'],['CC(O)C(C)(C)CO','CC(C)(O)CCO','OCC(O)CC(C)C'],
  'Both OH get {2,4} from either end; then the methyl decides: 2 is lower than 4. Two OH → "-diol" and keep the "e" of pentane.',accept=['2-methyl-2,4-pentanediol'],level=M)
q('alcohol','CC(S)CC(C)C','4-methylpentane-2-thiol',['2-methylpentane-4-thiol','4-methylpentan-2-ol','4-methylpentan-2-thiol'],['CC(C)CC(C)O','CCC(S)C(C)C','CC(C)(S)CCC'],
  'The SH (suffix -thiol) gets the lowest number, 2. Keep the full alkane name: pentane-2-thiol.',level=M)
q('alcohol','Oc1ccc(Br)cc1Cl','4-bromo-2-chlorophenol',['4-bromo-6-chlorophenol','2-chloro-4-bromophenol','1-bromo-3-chloro-4-hydroxybenzene'],['Oc1ccc(Cl)cc1Br','Oc1cc(Br)ccc1Cl','Oc1cccc(Br)c1Cl'],
  'OH carbon = C1. Going towards Cl gives {2,4}; the other way gives {4,6}. Alphabetical order: bromo, chloro.',level=M)
q('alcohol','C=CC(C)(O)CC','3-methylpent-1-en-3-ol',['3-methylpent-4-en-3-ol','3-ethylbut-1-en-3-ol','3-methylpent-1-en-3-one'],['CC=C(C)C(C)O','C=CC(C)C(C)O','C=CCC(C)(C)O'],
  'OH is at 3 from either end (tie). Next rule: the C=C gets the lower number → 1.',accept=['3-methyl-1-penten-3-ol'],level=M)

# ================= HARD (mixed groups + stereo) =================
q('mixed','C[C@@H](O)CC','(R)-butan-2-ol',['(S)-butan-2-ol','(R)-butan-3-ol','(R)-2-butanone'],['C[C@H](O)CC','CCCCO','CC(C)CO'],
  'Priorities on C2: OH &gt; CH<sub>2</sub>CH<sub>3</sub> &gt; CH<sub>3</sub> &gt; H. With H at the back the path 1→2→3 is clockwise → R.',accept=['(r)-2-butanol','(2r)-butan-2-ol'],level=H,rs=[(1,'R')])
q('mixed','C[C@H](Cl)CC','(S)-2-chlorobutane',['(R)-2-chlorobutane','(S)-3-chlorobutane','(S)-1-chloro-1-methylpropane'],['C[C@@H](Cl)CC','ClCCCC','CC(C)(C)Cl'],
  'Priorities: Cl &gt; ethyl &gt; methyl &gt; H. Counter-clockwise with H at the back → S.',accept=['(2s)-2-chlorobutane'],level=H,rs=[(1,'S')])
q('mixed','C[C@@H](Cl)C#C','(R)-3-chlorobut-1-yne',['(S)-3-chlorobut-1-yne','(R)-2-chlorobut-3-yne','(R)-3-chlorobut-1-ene'],['C[C@H](Cl)C#C','CC(Cl)=C=C','ClCCC#C'],
  'Number from the C≡C end: Cl on C3. CIP: Cl &gt; C≡CH (counted as C,C,C) &gt; CH<sub>3</sub> &gt; H → R.',accept=['(3r)-3-chlorobut-1-yne','(r)-3-chloro-1-butyne'],level=H,rs=[(1,'R')])
q('mixed','C[C@H](Br)/C=C/C','(2E,4S)-4-bromopent-2-ene',['(2E,4R)-4-bromopent-2-ene','(2Z,4S)-4-bromopent-2-ene','(3E,2S)-2-bromopent-3-ene'],[r'C[C@@H](Br)/C=C/C',r'C[C@H](Br)/C=C\C','CC(Br)CC=C'],
  'The C=C gets the lower number (2), so Br is on C4. C=C: the two CH groups carry CH<sub>3</sub> and CHBr on opposite sides → E. C4: Br &gt; CH=CH &gt; CH<sub>3</sub> &gt; H → S. Write both descriptors in front with their locants.',accept=['(e,s)-4-bromopent-2-ene','(4s,2e)-4-bromopent-2-ene'],level=H,rs=[(1,'S')],ezs=['E'])
q('mixed','C=C[C@H](O)C#C','(S)-pent-1-en-4-yn-3-ol',['(R)-pent-1-en-4-yn-3-ol','(S)-pent-4-en-1-yn-3-ol','(S)-pent-1-yn-4-en-3-ol'],['C=C[C@@H](O)C#C','C=CC(O)CC#C','CC(O)C#CC=C'],
  'OH is at 3 from both ends; then multiple bonds {1,4} tie → the C=C gets 1. CIP on C3: OH &gt; C≡CH (C,C,C) &gt; CH=CH<sub>2</sub> (C,C,H) &gt; H → S.',accept=['(3s)-pent-1-en-4-yn-3-ol','(s)-1-penten-4-yn-3-ol'],level=H,rs=[(2,'S')])
q('mixed','C=CC[C@@H](C)O','(R)-pent-4-en-2-ol',['(S)-pent-4-en-2-ol','(R)-pent-1-en-4-ol','(R)-pent-4-en-2-one'],['C=CC[C@H](C)O','C=CCC(C)(C)O','CC=CC(C)O'],
  'The OH outranks the C=C: number from the OH end → OH 2, C=C 4. CIP on C2: OH &gt; CH<sub>2</sub>CH=CH<sub>2</sub> &gt; CH<sub>3</sub> &gt; H → R.',accept=['(2r)-pent-4-en-2-ol','(r)-4-penten-2-ol'],level=H,rs=[(3,'R')])
q('mixed','CC/C=C/C(C)O','(E)-hex-3-en-2-ol',['(E)-hex-3-en-5-ol','(Z)-hex-3-en-2-ol','(E)-hex-4-en-2-ol'],[r'CC/C=C\C(C)O','CC/C=C/CCO','C/C=C/CC(C)O'],
  'Number from the OH end (OH outranks C=C): OH 2, C=C 3. The ethyl and the CH(OH) group are on opposite sides → E.',accept=['(3e)-hex-3-en-2-ol','trans-hex-3-en-2-ol','(e)-3-hexen-2-ol'],ez='E',level=H)
q('mixed','C[C@@H](O)[C@H](C)O','(2R,3S)-butane-2,3-diol',['(2R,3R)-butane-2,3-diol','(2S,3S)-butane-2,3-diol','(2R,3S)-butan-2,3-ol'],['C[C@@H](O)[C@@H](C)O','C[C@H](O)[C@H](C)O','CC(O)CCO'],
  'C2 is R and C3 is S. The molecule has a mirror plane, so (2R,3S) is the <b>meso</b> form — optically inactive even with two stereocentres.',accept=['meso-butane-2,3-diol','(2s,3r)-butane-2,3-diol','meso-2,3-butanediol'],level=H,rs=[(1,'R'),(3,'S')])
q('mixed',r'OC/C=C\CO','(Z)-but-2-ene-1,4-diol',['(E)-but-2-ene-1,4-diol','(Z)-but-2-ene-1,4-ol','(Z)-butane-1,4-diol'],[r'OC/C=C/CO','OCCCCO','OCC=C(C)O'],
  'Main chain has both OH: OH at 1 and 4, C=C at 2. Keep "e" of butene before "-diol". The CH<sub>2</sub>OH groups are on the same side → Z (cis).',accept=['cis-but-2-ene-1,4-diol','(z)-2-butene-1,4-diol'],ez='Z',level=H)
q('mixed',r'CC/C=C(/Br)C[C@H](C)O','(2S,4E)-4-bromohept-4-en-2-ol',['(2S,4Z)-4-bromohept-4-en-2-ol','(2R,4E)-4-bromohept-4-en-2-ol','(4E,6S)-4-bromohept-3-en-6-ol'],[r'CC/C=C(\Br)C[C@H](C)O',r'CC/C=C(/Br)C[C@@H](C)O','CCCC(Br)CC(C)O'],
  'OH gets the lowest number → 2; then C=C at 4 and Br at 4. E/Z at C4=C5: on C4 Br &gt; CH<sub>2</sub>; on C5 ethyl &gt; H; Br and ethyl opposite → E. C2: OH &gt; CH<sub>2</sub> &gt; CH<sub>3</sub> &gt; H → S.',level=H,rs=[(6,'S')],ezs=['E'])
q('mixed','CC#CC(O)(C)C=C','3-methylhex-1-en-4-yn-3-ol',['3-methylhex-5-en-2-yn-4-ol','4-methylhex-5-en-2-yn-4-ol','3-methylhex-4-en-1-yn-3-ol'],['CC#CC(C)(O)CC=C','C=CC(C)(O)CC#C','CC=CC(C)(O)C#C'],
  'The chain must hold the C–OH, the C=C and the C≡C (6 C). OH at 3 from the vinyl end (4 from the other) → number from the vinyl end: C=C 1, C≡C 4.',accept=['3-methyl-1-hexen-4-yn-3-ol'],level=H)
q('mixed','CC(C)(C)C#CC(C)O','5,5-dimethylhex-3-yn-2-ol',['2,2-dimethylhex-3-yn-5-ol','5,5-dimethylhex-3-yn-2-one','2,2-dimethylhex-4-yn-3-ol'],['CC(C)(C)C#CCCO','CC(C)(C)CC#CCO','CC(C)C#CC(C)(C)O'],
  'Number from the OH end: OH 2, C≡C 3, both CH<sub>3</sub> on C5.',accept=['5,5-dimethyl-3-hexyn-2-ol'],level=H)
q('mixed','ClCC#CC(C)Br','4-bromo-1-chloropent-2-yne',['2-bromo-5-chloropent-3-yne','1-chloro-4-bromopent-2-yne','4-bromo-1-chloropent-2-ene'],['BrCC#CC(C)Cl','ClCC#CCCBr','ClC/C=C/C(C)Br'],
  'The C≡C decides the direction: from the CH<sub>2</sub>Cl end it is at 2 (from the other end 3). Then Cl 1, Br 4; alphabetical: bromo first in the name.',accept=['4-bromo-1-chloro-2-pentyne'],level=H)
q('mixed','C=Cc1ccc(O)cc1','4-ethenylphenol',['1-ethenyl-4-hydroxybenzene','4-vinylbenzyl alcohol','2-ethenylphenol'],['C=Cc1ccccc1O','OCc1ccc(C=C)cc1','CCc1ccc(O)cc1'],
  'Phenol is the parent (OH carbon = C1). The –CH=CH<sub>2</sub> substituent is ethenyl (common name vinyl) at C4 (para).',accept=['4-vinylphenol','p-vinylphenol'],common='4-vinylphenol',level=H)
q('mixed','OC1CC=CC1','cyclopent-3-en-1-ol',['cyclopent-1-en-4-ol','cyclopent-2-en-1-ol','cyclopent-3-enone'],['OC1C=CCC1','OC1=CCCC1','O=C1CC=CC1'],
  'The OH carbon is C1 (OH outranks the C=C). Either direction puts the C=C at 3–4.',accept=['3-cyclopenten-1-ol'],level=H)
q('mixed','O[C@@H](C1CCCCC1)C','(R)-1-cyclohexylethan-1-ol',['(S)-1-cyclohexylethan-1-ol','(R)-2-cyclohexylethan-1-ol','(R)-1-cyclohexylethanone'],['O[C@H](C1CCCCC1)C','OCCC1CCCCC1','CC(=O)C1CCCCC1'],
  'The parent is the chain that carries the OH (ethanol); the ring is a cyclohexyl substituent on C1. CIP: OH &gt; cyclohexyl &gt; CH<sub>3</sub> &gt; H → R.',accept=['(r)-1-cyclohexylethanol'],level=H,rs=[(1,'R')])
q('mixed','C[C@H]1CCCC[C@@H]1O','trans-2-methylcyclohexan-1-ol',['cis-2-methylcyclohexan-1-ol','trans-6-methylcyclohexan-1-ol','trans-1-methylcyclohexan-2-ol'],['C[C@@H]1CCCC[C@@H]1O','CC1(O)CCCCC1','C[C@H]1CCC[C@@H](O)C1'],
  'OH carbon = C1, CH<sub>3</sub> on C2 (lower than 6). CH<sub>3</sub> and OH are on <b>opposite faces</b> of the ring → trans.',accept=['trans-2-methylcyclohexanol'],level=H,ct=((1,0),(6,7),'trans'))
q('mixed','O[C@@H]1CCCC[C@H]1O','trans-cyclohexane-1,2-diol',['cis-cyclohexane-1,2-diol','trans-cyclohexane-1,3-diol','trans-cyclohexan-1,2-ol'],['O[C@@H]1CCCC[C@@H]1O','O[C@@H]1CCC[C@H](O)C1','OC1CCCCC1'],
  'Two OH on neighbouring ring carbons (1,2) on opposite faces → trans. (OsO<sub>4</sub> gives the cis diol; epoxide opening gives the trans diol.)',accept=['trans-1,2-cyclohexanediol'],level=H,ct=((1,0),(6,7),'trans'))
q('mixed','O[C@@H]1CC[C@H](C)CC1','cis-4-methylcyclohexan-1-ol',['trans-4-methylcyclohexan-1-ol','cis-1-methylcyclohexan-4-ol','cis-4-methylcyclohexanone'],['O[C@@H]1CC[C@@H](C)CC1','CC1(O)CCCCC1','O=C1CCC(C)CC1'],
  'OH carbon = C1, CH<sub>3</sub> at C4. Both groups on the same face → cis. These carbons are not stereocentres (no R/S), but cis/trans still matters.',accept=['cis-4-methylcyclohexanol'],level=H,ct=((1,0),(4,5),'cis'))
q('mixed','Br[C@@H]1CCC[C@H](Cl)C1','cis-1-bromo-3-chlorocyclohexane',['trans-1-bromo-3-chlorocyclohexane','cis-1-chloro-3-bromocyclohexane','cis-3-bromo-1-chlorocyclohexane'],['Br[C@@H]1CCC[C@@H](Cl)C1','Br[C@@H]1CCCC[C@H]1Cl','BrC1CCC(Cl)CC1'],
  'Both directions give {1,3}; the tie goes to the first in the alphabet → bromo on C1. Br and Cl on the same face → cis.',level=H,ct=((1,0),(5,6),'cis'))

# ---------- checks ----------
import numpy as np
from rdkit.Chem import AllChem
def face(smi, pairs):
    """cis/trans of two ring substituents from a 3D model: compare each substituent with the H on the same ring carbon."""
    m = Chem.AddHs(Chem.MolFromSmiles(smi)); AllChem.EmbedMolecule(m, randomSeed=1); AllChem.MMFFOptimizeMolecule(m)
    P = m.GetConformer().GetPositions(); ring = list([r for r in m.GetRingInfo().AtomRings() if len(r) >= 5][0])
    c = P[ring].mean(0); n = np.linalg.svd(P[ring] - c)[2][2]; sg = []
    for ra, sub in pairs:
        h = [nb.GetIdx() for nb in m.GetAtomWithIdx(ra).GetNeighbors() if nb.GetSymbol() == 'H'][0]
        sg.append(np.sign(np.dot(P[sub] - P[h], n)))
    return 'cis' if sg[0] == sg[1] else 'trans'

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
    rdCIPLabeler.AssignCIPLabels(m)
    if it['ezs'] is not None:
        labs = [b.GetProp('_CIPCode') for b in m.GetBonds() if b.HasProp('_CIPCode')]
        if labs != it['ezs']: print('E/Z mismatch', it['id'], it['name'], labs); bad += 1
    if it['rs'] is not None:
        labs = [(a.GetIdx(), a.GetProp('_CIPCode')) for a in m.GetAtoms() if a.HasProp('_CIPCode')]
        if labs != [tuple(x) for x in it['rs']]: print('R/S mismatch', it['id'], it['name'], labs); bad += 1
    if it['ct'] is not None and face(it['smiles'], it['ct'][:2]) != it['ct'][2]: print('cis/trans mismatch', it['id'], it['name']); bad += 1
    for w, wn in zip(ws, it['wrongSmiles']):
        if Chem.MolToSmiles(w) == can: print('wrong structure equals answer', it['id'])
print(len(I), 'items;', bad, 'problems')
if bad: sys.exit(1)
out = 'window.NOMENCLATURE_TOPICS = ' + json.dumps(T, ensure_ascii=False) + ';\nwindow.NOMENCLATURE_LEVELS = ' + json.dumps(LEVELS) + ';\n'
out += '/* Built by tools/nomenclature/build_data.py (RDKit-checked). Names follow Wade\'s new IUPAC style (but-2-ene, butan-2-ol). */\n'
out += 'window.NOMENCLATURE_ITEMS = ' + json.dumps([{k: v for k, v in it.items() if v not in (None, []) and k not in ('rs', 'ct', 'ezs')} for it in I], ensure_ascii=False, indent=1) + ';\n'
open('assets/nomenclature-data.js', 'w').write(out)
