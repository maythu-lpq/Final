/**
 * mech2d-data.js — 2D zigzag (bond-line) animated mechanisms.
 * Box 640 x 270, y grows downward. A carbon with t:"" is a bare zigzag corner.
 * atoms {id:{x,y,t,c (charge),lp (lone pairs)}}   bonds [[a,b,order,'wedge'|'dash'|'partial']]
 * arrows [[from (atom or 'a-b' bond), to, bend ±1]] — drawn one by one; source glows, target gets a ring.
 * Grounded in wiki/*.md (Wade Ch 6–8).
 */
window.MECH2D_SCENES = {

  sn2: { title: 'SN2 mechanism (zigzag)', frames: [
    { caption: '<b>HO<sup>−</sup> attacks the carbon from the back side</b> (opposite Br). At the same moment, the C–Br electrons start moving onto Br.',
      atoms: { O: { x: 90, y: 135, t: 'HO', c: '−', lp: 2 }, C: { x: 300, y: 135, t: '' }, Br: { x: 400, y: 135, t: 'Br', lp: 3 },
               Me: { x: 255, y: 90, t: '' }, H: { x: 262, y: 182, t: 'H' }, E1: { x: 282, y: 192, t: '' }, E2: { x: 250, y: 232, t: '' } },
      bonds: [['C', 'Me'], ['C', 'H', 1, 'wedge'], ['C', 'E1', 1, 'dash'], ['E1', 'E2'], ['C', 'Br']],
      arrows: [['O', 'C', -1], ['C-Br', 'Br', 1]] },
    { caption: '<b>Transition state ‡</b>: O···C is forming and C···Br is breaking at the same time (one step). The three groups are flat.',
      atoms: { O: { x: 195, y: 135, t: 'HO', c: 'δ−', lp: 2 }, C: { x: 300, y: 135, t: '' }, Br: { x: 405, y: 135, t: 'Br', c: 'δ−', lp: 3 },
               Me: { x: 300, y: 78, t: '' }, H: { x: 282, y: 188, t: 'H' }, E1: { x: 318, y: 192, t: '' }, E2: { x: 300, y: 236, t: '' } },
      bonds: [['O', 'C', 1, 'partial'], ['C', 'Br', 1, 'partial'], ['C', 'Me'], ['C', 'H', 1, 'wedge'], ['C', 'E1', 1, 'dash'], ['E1', 'E2']],
      texts: [{ x: 470, y: 70, t: '‡', size: 26, color: '#DC2626' }] },
    { caption: 'Product: the groups flipped like an umbrella — <b>inversion of configuration</b>. Br leaves as Br<sup>−</sup>.',
      atoms: { O: { x: 235, y: 135, t: 'HO', lp: 2 }, C: { x: 300, y: 135, t: '' }, Br: { x: 480, y: 135, t: 'Br', c: '−', lp: 4 },
               Me: { x: 345, y: 90, t: '' }, H: { x: 338, y: 182, t: 'H' }, E1: { x: 318, y: 192, t: '' }, E2: { x: 350, y: 232, t: '' } },
      bonds: [['O', 'C'], ['C', 'Me'], ['C', 'H', 1, 'wedge'], ['C', 'E1', 1, 'dash'], ['E1', 'E2']] }
  ] },

  sn1: { title: 'SN1 mechanism (zigzag)', frames: [
    { caption: '<b>Step 1 (slow)</b>: the C–Br bond breaks by itself. Both bond electrons go to Br.',
      atoms: { C: { x: 250, y: 150, t: '' }, Br: { x: 250, y: 88, t: 'Br', lp: 3 }, m1: { x: 200, y: 175, t: '' }, m2: { x: 300, y: 175, t: '' }, m3: { x: 250, y: 208, t: '' } },
      bonds: [['C', 'Br'], ['C', 'm1'], ['C', 'm2'], ['C', 'm3']],
      arrows: [['C-Br', 'Br', 1]] },
    { caption: 'A flat <b>3° carbocation</b> (C<sup>+</sup>) and Br<sup>−</sup>. Water is a weak nucleophile — it comes in next.',
      atoms: { C: { x: 250, y: 150, t: '', c: '+' }, Br: { x: 380, y: 60, t: 'Br', c: '−', lp: 4 }, m1: { x: 202, y: 178, t: '' }, m2: { x: 298, y: 178, t: '' }, m3: { x: 250, y: 95, t: '' },
               O: { x: 420, y: 160, t: 'O', lp: 2 }, Ha: { x: 452, y: 138, t: 'H' }, Hb: { x: 452, y: 184, t: 'H' } },
      bonds: [['C', 'm1'], ['C', 'm2'], ['C', 'm3'], ['O', 'Ha'], ['O', 'Hb']] },
    { caption: '<b>Step 2 (fast)</b>: a lone pair on the water O attacks C<sup>+</sup>. (It can attack the top or bottom face → racemization.)',
      atoms: { C: { x: 250, y: 150, t: '', c: '+' }, Br: { x: 380, y: 60, t: 'Br', c: '−', lp: 4 }, m1: { x: 202, y: 178, t: '' }, m2: { x: 298, y: 178, t: '' }, m3: { x: 250, y: 95, t: '' },
               O: { x: 370, y: 150, t: 'O', lp: 2 }, Ha: { x: 402, y: 128, t: 'H' }, Hb: { x: 402, y: 174, t: 'H' } },
      bonds: [['C', 'm1'], ['C', 'm2'], ['C', 'm3'], ['O', 'Ha'], ['O', 'Hb']],
      arrows: [['O', 'C', -1]] },
    { caption: 'A protonated alcohol (O<sup>+</sup>). A second water takes one H from it.',
      atoms: { C: { x: 250, y: 150, t: '' }, Br: { x: 380, y: 60, t: 'Br', c: '−', lp: 4 }, m1: { x: 202, y: 178, t: '' }, m2: { x: 250, y: 205, t: '' }, m3: { x: 250, y: 95, t: '' },
               O: { x: 312, y: 150, t: 'O', c: '+', lp: 1 }, Ha: { x: 345, y: 125, t: 'H' }, Hb: { x: 345, y: 176, t: 'H' }, W: { x: 440, y: 215, t: 'H2O', lp: 1 } },
      bonds: [['C', 'm1'], ['C', 'm2'], ['C', 'm3'], ['C', 'O'], ['O', 'Ha'], ['O', 'Hb']],
      arrows: [['W', 'Hb', 1], ['Hb-O', 'O', 1]] },
    { caption: 'Product: <b>tert-butyl alcohol</b> + H<sub>3</sub>O<sup>+</sup>. Rate = k[substrate] (water was not in the slow step).',
      atoms: { C: { x: 250, y: 150, t: '' }, Br: { x: 380, y: 60, t: 'Br', c: '−', lp: 4 }, m1: { x: 202, y: 178, t: '' }, m2: { x: 250, y: 205, t: '' }, m3: { x: 250, y: 95, t: '' },
               O: { x: 312, y: 150, t: 'OH', lp: 2 }, W: { x: 450, y: 215, t: 'H3O', c: '+' } },
      bonds: [['C', 'm1'], ['C', 'm2'], ['C', 'm3'], ['C', 'O']] }
  ] },

  e1: { title: 'E1 mechanism (zigzag)', frames: [
    { caption: '<b>Step 1 (slow)</b>: C–Br breaks by itself (same first step as S<sub>N</sub>1).',
      atoms: { C: { x: 240, y: 150, t: '' }, Br: { x: 240, y: 88, t: 'Br', lp: 3 }, m1: { x: 190, y: 175, t: '' }, m2: { x: 240, y: 208, t: '' }, Cb: { x: 290, y: 175, t: '' }, Hb: { x: 312, y: 225, t: 'H' } },
      bonds: [['C', 'Br'], ['C', 'm1'], ['C', 'm2'], ['C', 'Cb'], ['Cb', 'Hb']],
      arrows: [['C-Br', 'Br', 1]] },
    { caption: 'Flat <b>carbocation</b>. The neighbouring (β) carbon has an H that a weak base can remove.',
      atoms: { C: { x: 240, y: 150, t: '', c: '+' }, Br: { x: 380, y: 60, t: 'Br', c: '−', lp: 4 }, m1: { x: 192, y: 178, t: '' }, m2: { x: 240, y: 95, t: '' }, Cb: { x: 288, y: 178, t: '' }, Hb: { x: 300, y: 232, t: 'H' },
               W: { x: 440, y: 232, t: 'H2O', lp: 1 } },
      bonds: [['C', 'm1'], ['C', 'm2'], ['C', 'Cb'], ['Cb', 'Hb']] },
    { caption: '<b>Step 2 (fast)</b>: water pulls off the β-H; the C–H electrons swing in to make the C=C π bond.',
      atoms: { C: { x: 240, y: 150, t: '', c: '+' }, Br: { x: 380, y: 60, t: 'Br', c: '−', lp: 4 }, m1: { x: 192, y: 178, t: '' }, m2: { x: 240, y: 95, t: '' }, Cb: { x: 288, y: 178, t: '' }, Hb: { x: 300, y: 232, t: 'H' },
               W: { x: 380, y: 235, t: 'H2O', lp: 1 } },
      bonds: [['C', 'm1'], ['C', 'm2'], ['C', 'Cb'], ['Cb', 'Hb']],
      arrows: [['W', 'Hb', 1], ['Cb-Hb', 'C-Cb', -1]] },
    { caption: 'Product: <b>2-methylpropene</b> (alkene) + H<sub>3</sub>O<sup>+</sup>. With a choice of β-H, the more substituted alkene forms (Zaitsev).',
      atoms: { C: { x: 240, y: 150, t: '' }, Br: { x: 380, y: 60, t: 'Br', c: '−', lp: 4 }, m1: { x: 192, y: 178, t: '' }, m2: { x: 240, y: 95, t: '' }, Cb: { x: 288, y: 178, t: '' },
               W: { x: 400, y: 235, t: 'H3O', c: '+' } },
      bonds: [['C', 'm1'], ['C', 'm2'], ['C', 'Cb', 2]] }
  ] },

  e2: { title: 'E2 mechanism (zigzag)', frames: [
    { caption: 'Br (up) and the β-H (down) are <b>anti-periplanar</b> (180°). The strong base HO<sup>−</sup> grabs that H — three arrows, <b>one step</b>.',
      atoms: { C1: { x: 170, y: 150, t: '' }, C2: { x: 225, y: 118, t: '' }, C3: { x: 280, y: 150, t: '' }, Br: { x: 225, y: 55, t: 'Br', lp: 3 }, H: { x: 280, y: 212, t: 'H' },
               O: { x: 380, y: 230, t: 'HO', c: '−', lp: 2 } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C2', 'Br'], ['C3', 'H']],
      arrows: [['O', 'H', 1], ['C3-H', 'C2-C3', -1], ['C2-Br', 'Br', 1]],
      texts: [{ x: 110, y: 60, t: '180° (anti)', size: 13, color: '#0D9488' }] },
    { caption: 'Product: <b>propene</b> + H<sub>2</sub>O + Br<sup>−</sup>. Rate = k[substrate][base]. No carbocation, so no rearrangement.',
      atoms: { C1: { x: 170, y: 150, t: '' }, C2: { x: 225, y: 118, t: '' }, C3: { x: 280, y: 150, t: '' }, Br: { x: 300, y: 45, t: 'Br', c: '−', lp: 4 },
               O: { x: 390, y: 230, t: 'H2O', lp: 2 } },
      bonds: [['C1', 'C2'], ['C2', 'C3', 2]] }
  ] },

  'electrophilic-addition': { title: 'HBr adds to propene (zigzag)', frames: [
    { caption: 'The <b>C=C π electrons attack H</b> of H–Br. H goes to the CH<sub>2</sub> end; the H–Br electrons leave with Br.',
      atoms: { C1: { x: 130, y: 160, t: '' }, C2: { x: 185, y: 128, t: '' }, C3: { x: 240, y: 160, t: '' }, H: { x: 330, y: 110, t: 'H' }, Br: { x: 395, y: 110, t: 'Br', lp: 3 } },
      bonds: [['C1', 'C2', 2], ['C2', 'C3'], ['H', 'Br']],
      arrows: [['C1-C2', 'H', -1], ['H-Br', 'Br', 1]] },
    { caption: '2° <b>carbocation</b> on the middle carbon (more stable than 1°). Now <b>Br<sup>−</sup> attacks C<sup>+</sup></b>.',
      atoms: { C1: { x: 130, y: 160, t: '' }, C2: { x: 185, y: 128, t: '', c: '+' }, C3: { x: 240, y: 160, t: '' }, H: { x: 118, y: 220, t: 'H' }, Br: { x: 300, y: 70, t: 'Br', c: '−', lp: 4 } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C1', 'H']],
      arrows: [['Br', 'C2', -1]] },
    { caption: '<b>2-Bromopropane</b>. Markovnikov: H on the carbon with more H atoms, Br on the more substituted carbon.',
      atoms: { C1: { x: 130, y: 160, t: '' }, C2: { x: 185, y: 128, t: '' }, C3: { x: 240, y: 160, t: '' }, H: { x: 118, y: 220, t: 'H' }, Br: { x: 185, y: 66, t: 'Br', lp: 3 } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C1', 'H'], ['C2', 'Br']] }
  ] },

  'syn-addition': { title: 'Hydroboration–oxidation (zigzag)', frames: [
    { caption: 'BH<sub>3</sub> is electron-poor. The <b>π bond attacks B</b>, and at the same time the <b>B–H electrons move to the other carbon</b>.',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 138, t: '' }, C3: { x: 260, y: 170, t: '' }, B: { x: 150, y: 70, t: 'BH2' }, Ht: { x: 205, y: 70, t: 'H' } },
      bonds: [['C1', 'C2', 2], ['C2', 'C3'], ['B', 'Ht']],
      arrows: [['C1-C2', 'B', 1], ['B-Ht', 'C2', 1]] },
    { caption: '<b>Four-centered transition state ‡</b>: C–B and C–H form together, on the <b>same face</b>. δ+ sits on the more substituted carbon.',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 138, t: '', c: 'δ+' }, C3: { x: 260, y: 170, t: '' }, B: { x: 150, y: 105, t: 'BH2' }, Ht: { x: 205, y: 85, t: 'H' } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['B', 'Ht', 1, 'partial'], ['C1', 'B', 1, 'partial'], ['C2', 'Ht', 1, 'partial']],
      texts: [{ x: 300, y: 80, t: '‡', size: 26, color: '#DC2626' }] },
    { caption: 'Alkylborane: B on the <b>less substituted</b> carbon, H on the other — both added from the same side (<b>syn</b>).',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 138, t: '' }, C3: { x: 260, y: 170, t: '' }, B: { x: 150, y: 108, t: 'BH2' }, Ht: { x: 205, y: 80, t: 'H' } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C1', 'B'], ['C2', 'Ht']],
      texts: [{ x: 420, y: 140, t: 'then H2O2, −OH', size: 14 }] },
    { caption: 'Oxidation swaps B for OH (same position) → <b>propan-1-ol</b>: <b>anti-Markovnikov</b>, syn, no rearrangement.',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 138, t: '' }, C3: { x: 260, y: 170, t: '' }, OH: { x: 150, y: 108, t: 'OH', lp: 2 }, Ht: { x: 205, y: 80, t: 'H' } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C1', 'OH'], ['C2', 'Ht']] }
  ] },

  'anti-addition': { title: 'Br2 adds to cyclopentene (zigzag)', frames: [
    { caption: 'The <b>π bond attacks the nearer Br</b> of Br<sub>2</sub>; the Br–Br electrons move to the far Br.',
      atoms: { C1: { x: 171, y: 140, t: '' }, C2: { x: 229, y: 140, t: '' }, C3: { x: 248, y: 195, t: '' }, C4: { x: 200, y: 230, t: '' }, C5: { x: 152, y: 195, t: '' },
               Br1: { x: 200, y: 72, t: 'Br', lp: 2 }, Br2: { x: 290, y: 38, t: 'Br', lp: 3 } },
      bonds: [['C1', 'C2', 2], ['C2', 'C3'], ['C3', 'C4'], ['C4', 'C5'], ['C5', 'C1'], ['Br1', 'Br2']],
      arrows: [['C1-C2', 'Br1', -1], ['Br1-Br2', 'Br2', 1]] },
    { caption: '<b>Bromonium ion</b>: Br<sup>+</sup> bridges both carbons and blocks the top face. <b>Br<sup>−</sup> attacks from the bottom</b>.',
      atoms: { C1: { x: 171, y: 140, t: '' }, C2: { x: 229, y: 140, t: '' }, C3: { x: 248, y: 195, t: '' }, C4: { x: 200, y: 230, t: '' }, C5: { x: 152, y: 195, t: '' },
               Br1: { x: 200, y: 80, t: 'Br', c: '+', lp: 2 }, Br2: { x: 340, y: 225, t: 'Br', c: '−', lp: 4 } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C3', 'C4'], ['C4', 'C5'], ['C5', 'C1'], ['Br1', 'C1'], ['Br1', 'C2']],
      arrows: [['Br2', 'C2', -1]],
      texts: [{ x: 420, y: 100, t: 'top face blocked', size: 13, color: '#0D9488' }] },
    { caption: 'Ring opened: one Br up (wedge), one Br down (dash) → <b>trans</b>-1,2-dibromocyclopentane (<b>anti addition</b>).',
      atoms: { C1: { x: 171, y: 140, t: '' }, C2: { x: 229, y: 140, t: '' }, C3: { x: 248, y: 195, t: '' }, C4: { x: 200, y: 230, t: '' }, C5: { x: 152, y: 195, t: '' },
               Br1: { x: 135, y: 85, t: 'Br', lp: 3 }, Br2: { x: 275, y: 90, t: 'Br', lp: 3 } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C3', 'C4'], ['C4', 'C5'], ['C5', 'C1'], ['C1', 'Br1', 1, 'wedge'], ['C2', 'Br2', 1, 'dash']],
      texts: [{ x: 420, y: 120, t: 'trans', size: 18, color: '#0D9488' }] }
  ] },

  'oxidative-cleavage': { title: 'Ozonolysis (zigzag)', frames: [
    { caption: 'Ozone adds across the whole C=C in one step: the <b>π bond attacks one end O</b>, and the <b>O<sup>−</sup> at the other end attacks the other carbon</b>.',
      atoms: { Ma: { x: 150, y: 122, t: '' }, Mb: { x: 150, y: 178, t: '' }, C2: { x: 200, y: 150, t: '' }, C3: { x: 256, y: 150, t: '' }, C4: { x: 300, y: 178, t: '' },
               Oa: { x: 200, y: 75, t: 'O', lp: 2 }, Ob: { x: 228, y: 40, t: 'O', c: '+', lp: 1 }, Oc: { x: 256, y: 75, t: 'O', c: '−', lp: 3 } },
      bonds: [['Ma', 'C2'], ['Mb', 'C2'], ['C2', 'C3', 2], ['C3', 'C4'], ['Oa', 'Ob', 2], ['Ob', 'Oc']],
      arrows: [['C2-C3', 'Oa', -1], ['Oc', 'C3', 1]] },
    { caption: '<b>Molozonide</b>: a 5-membered ring with two weak O–O bonds. It quickly rearranges.',
      atoms: { Ma: { x: 150, y: 122, t: '' }, Mb: { x: 150, y: 178, t: '' }, C2: { x: 200, y: 150, t: '' }, C3: { x: 256, y: 150, t: '' }, C4: { x: 300, y: 178, t: '' },
               Oa: { x: 196, y: 92, t: 'O', lp: 2 }, Ob: { x: 228, y: 58, t: 'O', lp: 2 }, Oc: { x: 260, y: 92, t: 'O', lp: 2 } },
      bonds: [['Ma', 'C2'], ['Mb', 'C2'], ['C2', 'C3'], ['C3', 'C4'], ['C2', 'Oa'], ['Oa', 'Ob'], ['Ob', 'Oc'], ['Oc', 'C3']] },
    { caption: '<b>Ozonide</b>: the C–C bond is broken; the two carbons are joined only through O atoms. Then (CH<sub>3</sub>)<sub>2</sub>S is added.',
      atoms: { Ma: { x: 132, y: 122, t: '' }, Mb: { x: 132, y: 178, t: '' }, C2: { x: 180, y: 150, t: '' }, C3: { x: 276, y: 150, t: '' }, C4: { x: 320, y: 178, t: '' },
               Oa: { x: 196, y: 92, t: 'O', lp: 2 }, Ob: { x: 260, y: 92, t: 'O', lp: 2 }, Oc: { x: 228, y: 192, t: 'O', lp: 2 } },
      bonds: [['Ma', 'C2'], ['Mb', 'C2'], ['C2', 'Oa'], ['Oa', 'Ob'], ['Ob', 'C3'], ['C3', 'C4'], ['C3', 'Oc'], ['Oc', 'C2']],
      texts: [{ x: 440, y: 92, t: '+ (CH3)2S', size: 15 }] },
    { caption: 'Two C=O molecules: <b>acetone</b> (from the C with two CH<sub>3</sub>) and <b>acetaldehyde</b> (from the C with one H). DMSO is the by-product.',
      atoms: { Ma: { x: 80, y: 122, t: '' }, Mb: { x: 80, y: 178, t: '' }, C2: { x: 128, y: 150, t: '' }, Oa: { x: 128, y: 88, t: 'O', lp: 2 },
               C3: { x: 400, y: 150, t: '' }, Oc: { x: 400, y: 88, t: 'O', lp: 2 }, C4: { x: 448, y: 178, t: '' } },
      bonds: [['Ma', 'C2'], ['Mb', 'C2'], ['C2', 'Oa', 2], ['C3', 'Oc', 2], ['C3', 'C4']],
      texts: [{ x: 110, y: 235, t: 'acetone', size: 13 }, { x: 420, y: 235, t: 'acetaldehyde', size: 13 }, { x: 265, y: 150, t: '+', size: 22 }, { x: 560, y: 150, t: '+ DMSO', size: 13 }] }
  ] },

  'polymerization-metathesis': { title: 'Olefin metathesis (zigzag)', frames: [
    { caption: 'The metal alkylidene <b>[M]=CHR</b> meets ethylene. The <b>C=C π electrons attack the metal</b>; the M=C π electrons move to carbon.',
      atoms: { M: { x: 230, y: 80, t: '[M]' }, Ca: { x: 310, y: 80, t: '' }, R: { x: 355, y: 52, t: 'R' }, C1: { x: 230, y: 190, t: '' }, C2: { x: 310, y: 190, t: '' } },
      bonds: [['M', 'Ca', 2], ['Ca', 'R'], ['C1', 'C2', 2]],
      arrows: [['C1-C2', 'M', 1], ['M-Ca', 'Ca', -1]] },
    { caption: '<b>Metallacyclobutane</b>: a 4-membered ring (M + three carbons). Next it breaks <b>the other way</b>.',
      atoms: { M: { x: 230, y: 80, t: '[M]' }, Ca: { x: 310, y: 80, t: '' }, R: { x: 355, y: 52, t: 'R' }, C1: { x: 230, y: 175, t: '' }, C2: { x: 310, y: 175, t: '' } },
      bonds: [['M', 'Ca'], ['Ca', 'R'], ['C1', 'C2'], ['M', 'C1'], ['Ca', 'C2']],
      arrows: [['M-Ca', 'M', 1], ['C1-C2', 'C2', -1]] },
    { caption: 'New <b>[M]=CH<sub>2</sub></b> and new alkene <b>CH<sub>2</sub>=CHR</b> — the =CH groups swapped partners. Releasing ethylene gas drives it forward.',
      atoms: { M: { x: 170, y: 80, t: '[M]' }, C1: { x: 170, y: 175, t: '' }, Ca: { x: 380, y: 80, t: '' }, R: { x: 425, y: 52, t: 'R' }, C2: { x: 380, y: 175, t: '' } },
      bonds: [['M', 'C1', 2], ['Ca', 'C2', 2], ['Ca', 'R']] }
  ] }
};

/* ---------- Ch 9 & Ch 10 (wiki/alkynes.md, wiki/alcohols.md) ---------- */
Object.assign(window.MECH2D_SCENES, {
  alkynes: { title: 'Acetylide alkylation: propyne → pent-2-yne (zigzag)', frames: [
    { caption: 'Propyne is linear at the triple bond. <b>⁻NH<sub>2</sub> attacks the acidic H</b> (pKa 25); the <b>C–H bond electrons stay on carbon</b>.',
      atoms: { Me: { x: 90, y: 135, t: '' }, C1: { x: 150, y: 135, t: '' }, C2: { x: 215, y: 135, t: '' }, H: { x: 270, y: 135, t: 'H' },
               N: { x: 380, y: 135, t: 'NH2', c: '−', lp: 2 } },
      bonds: [['Me', 'C1'], ['C1', 'C2', 3], ['C2', 'H']],
      arrows: [['N', 'H', -1], ['C2-H', 'C2', 1]] },
    { caption: '<b>Acetylide ion</b> (lone pair on the sp carbon) + NH<sub>3</sub>. Ethyl bromide is added: the <b>acetylide attacks the CH<sub>2</sub> carbon from the back side</b> and <b>Br leaves</b> (S<sub>N</sub>2).',
      atoms: { Me: { x: 90, y: 135, t: '' }, C1: { x: 150, y: 135, t: '' }, C2: { x: 215, y: 135, t: '', c: '−', lp: 1 },
               Ca: { x: 320, y: 135, t: '' }, Cb: { x: 350, y: 92, t: '' }, Br: { x: 420, y: 135, t: 'Br', lp: 3 },
               H: { x: 520, y: 225, t: 'H' }, N: { x: 575, y: 225, t: 'NH2' } },
      bonds: [['Me', 'C1'], ['C1', 'C2', 3], ['Ca', 'Cb'], ['Ca', 'Br'], ['H', 'N']],
      arrows: [['C2', 'Ca', -1], ['Ca-Br', 'Br', 1]] },
    { caption: '<b>Pent-2-yne</b>: a new C–C bond. Br<sup>−</sup> has left. (A 2° or 3° halide would be attacked at H instead → E2.)',
      atoms: { Me: { x: 90, y: 135, t: '' }, C1: { x: 150, y: 135, t: '' }, C2: { x: 215, y: 135, t: '' },
               Ca: { x: 275, y: 135, t: '' }, Cb: { x: 305, y: 180, t: '' }, Br: { x: 440, y: 135, t: 'Br', c: '−', lp: 4 },
               H: { x: 520, y: 225, t: 'H' }, N: { x: 575, y: 225, t: 'NH2' } },
      bonds: [['Me', 'C1'], ['C1', 'C2', 3], ['C2', 'Ca'], ['Ca', 'Cb'], ['H', 'N']],
      texts: [{ x: 200, y: 235, t: 'pent-2-yne', size: 13 }] }
  ] },

  alcohols: { title: 'Grignard + acetone → tert-butyl alcohol (zigzag)', frames: [
    { caption: 'The <b>C–Mg bond electrons attack the carbonyl carbon</b> (δ+); at the same time the <b>C=O π electrons move onto O</b>.',
      atoms: { Cc: { x: 220, y: 150, t: '' }, O: { x: 220, y: 88, t: 'O', lp: 2 }, Ma: { x: 168, y: 180, t: '' }, Mb: { x: 272, y: 180, t: '' },
               Cg: { x: 390, y: 170, t: 'H3C' }, Mg: { x: 470, y: 170, t: 'MgBr' } },
      bonds: [['Cc', 'O', 2], ['Cc', 'Ma'], ['Cc', 'Mb'], ['Cg', 'Mg']],
      arrows: [['Cg-Mg', 'Cc', 1], ['Cc-O', 'O', -1]] },
    { caption: '<b>Magnesium alkoxide</b> (O<sup>−</sup> <sup>+</sup>MgBr). Work-up with H<sub>3</sub>O<sup>+</sup> (a separate step): the <b>O<sup>−</sup> lone pair takes H</b>, and the H–O bond electrons go to water.',
      atoms: { Cc: { x: 220, y: 150, t: '' }, O: { x: 220, y: 88, t: 'O', c: '−', lp: 3 }, Ma: { x: 168, y: 180, t: '' }, Mb: { x: 272, y: 180, t: '' },
               Cg: { x: 220, y: 212, t: '' }, Mg: { x: 480, y: 220, t: 'MgBr', c: '+' },
               Hp: { x: 330, y: 70, t: 'H' }, Ow: { x: 400, y: 70, t: 'OH2', c: '+', lp: 1 } },
      bonds: [['Cc', 'O'], ['Cc', 'Ma'], ['Cc', 'Mb'], ['Cc', 'Cg'], ['Hp', 'Ow']],
      arrows: [['O', 'Hp', 1], ['Hp-Ow', 'Ow', 1]] },
    { caption: '<b>tert-Butyl alcohol</b> (2-methylpropan-2-ol), a 3° alcohol. Two CH<sub>3</sub> came from acetone, one from the Grignard reagent.',
      atoms: { Cc: { x: 220, y: 150, t: '' }, O: { x: 220, y: 88, t: 'OH', lp: 2 }, Ma: { x: 168, y: 180, t: '' }, Mb: { x: 272, y: 180, t: '' },
               Cg: { x: 220, y: 212, t: '' }, Mg: { x: 480, y: 220, t: 'MgBr', c: '+' }, Ow: { x: 420, y: 70, t: 'H2O', lp: 2 } },
      bonds: [['Cc', 'O'], ['Cc', 'Ma'], ['Cc', 'Mb'], ['Cc', 'Cg']],
      texts: [{ x: 220, y: 255, t: 'tert-butyl alcohol', size: 13 }] }
  ] }
});
