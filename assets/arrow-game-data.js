/**
 * arrow-game-data.js — extra practice problems for the Arrow-Pushing Game
 * (same format as mech2d-data.js). Problem types follow Wade Ch 8 ("propose a mechanism"),
 * written fresh for this site. Grounded in wiki/electrophilic-addition.md and wiki/anti-addition.md.
 */
window.ARROW_EXTRA = {

  'hcl-markovnikov': { title: 'HCl + 2-methylpropene', level: 'Ch 8', source: 'electrophilic-addition', frames: [
    { caption: 'The π bond attacks H; the H–Cl electrons go to Cl. H adds to the CH<sub>2</sub> end so the <b>3° carbocation</b> forms.',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 140, t: '' }, Ma: { x: 260, y: 170, t: '' }, Mb: { x: 205, y: 80, t: '' },
               H: { x: 340, y: 120, t: 'H' }, Cl: { x: 405, y: 120, t: 'Cl', lp: 3 } },
      bonds: [['C1', 'C2', 2], ['C2', 'Ma'], ['C2', 'Mb'], ['H', 'Cl']],
      arrows: [['C1-C2', 'H', -1], ['H-Cl', 'Cl', 1]] },
    { caption: 'Cl<sup>−</sup> uses a lone pair to bond to the 3° carbocation.',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 140, t: '', c: '+' }, Ma: { x: 260, y: 170, t: '' }, Mb: { x: 205, y: 80, t: '' },
               H: { x: 138, y: 228, t: 'H' }, Cl: { x: 340, y: 70, t: 'Cl', c: '−', lp: 4 } },
      bonds: [['C1', 'C2'], ['C2', 'Ma'], ['C2', 'Mb'], ['C1', 'H']],
      arrows: [['Cl', 'C2', -1]] },
    { caption: '<b>tert-Butyl chloride</b> — Markovnikov product (Cl on the more substituted carbon).',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 140, t: '' }, Ma: { x: 260, y: 170, t: '' }, Mb: { x: 205, y: 80, t: '' },
               H: { x: 138, y: 228, t: 'H' }, Cl: { x: 215, y: 205, t: 'Cl', lp: 3 } },
      bonds: [['C1', 'C2'], ['C2', 'Ma'], ['C2', 'Mb'], ['C1', 'H'], ['C2', 'Cl']] }
  ] },

  'hydride-shift': { title: 'HBr + 3-methylbut-1-ene (rearrangement!)', level: 'Challenge', source: 'electrophilic-addition', frames: [
    { caption: 'Protonation: the π bond attacks H of H–Br; H goes to the end CH<sub>2</sub> carbon.',
      atoms: { C1: { x: 110, y: 170, t: '' }, C2: { x: 165, y: 140, t: '' }, C3: { x: 220, y: 170, t: '' }, C4: { x: 275, y: 140, t: '' }, C5: { x: 220, y: 230, t: '' },
               H3: { x: 268, y: 205, t: 'H' }, H: { x: 390, y: 95, t: 'H' }, Br: { x: 455, y: 95, t: 'Br', lp: 3 } },
      bonds: [['C1', 'C2', 2], ['C2', 'C3'], ['C3', 'C4'], ['C3', 'C5'], ['C3', 'H3'], ['H', 'Br']],
      arrows: [['C1-C2', 'H', -1], ['H-Br', 'Br', 1]] },
    { caption: 'A 2° carbocation formed — but the neighbour carbon can give a <b>3° carbocation</b>. The C–H bond electrons (with the H) shift over: a <b>1,2-hydride shift</b>.',
      atoms: { C1: { x: 110, y: 170, t: '' }, C2: { x: 165, y: 140, t: '', c: '+' }, C3: { x: 220, y: 170, t: '' }, C4: { x: 275, y: 140, t: '' }, C5: { x: 220, y: 230, t: '' },
               H3: { x: 268, y: 205, t: 'H' }, H: { x: 98, y: 228, t: 'H' }, Br: { x: 450, y: 60, t: 'Br', c: '−', lp: 4 } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C3', 'C4'], ['C3', 'C5'], ['C3', 'H3'], ['C1', 'H']],
      arrows: [['C3-H3', 'C2', 1]] },
    { caption: 'Now the more stable <b>3° carbocation</b>. Br<sup>−</sup> attacks it.',
      atoms: { C1: { x: 110, y: 170, t: '' }, C2: { x: 165, y: 140, t: '' }, C3: { x: 220, y: 170, t: '', c: '+' }, C4: { x: 275, y: 140, t: '' }, C5: { x: 220, y: 230, t: '' },
               H3: { x: 165, y: 82, t: 'H' }, H: { x: 98, y: 228, t: 'H' }, Br: { x: 400, y: 200, t: 'Br', c: '−', lp: 4 } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C3', 'C4'], ['C3', 'C5'], ['C2', 'H3'], ['C1', 'H']],
      arrows: [['Br', 'C3', 1]] },
    { caption: '<b>2-Bromo-2-methylbutane</b> — the rearranged product. Carbocations rearrange when a 1,2-shift gives a more stable cation.',
      atoms: { C1: { x: 110, y: 170, t: '' }, C2: { x: 165, y: 140, t: '' }, C3: { x: 220, y: 170, t: '' }, C4: { x: 275, y: 140, t: '' }, C5: { x: 220, y: 230, t: '' },
               H3: { x: 165, y: 82, t: 'H' }, H: { x: 98, y: 228, t: 'H' }, Br: { x: 270, y: 210, t: 'Br', lp: 3 } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C3', 'C4'], ['C3', 'C5'], ['C2', 'H3'], ['C1', 'H'], ['C3', 'Br']] }
  ] },

  'halohydrin': { title: 'Br2 + H2O + propene (halohydrin)', level: 'Ch 8', source: 'anti-addition', frames: [
    { caption: 'The π bond attacks the near Br; the Br–Br electrons go to the far Br.',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 140, t: '' }, C3: { x: 260, y: 170, t: '' }, Br1: { x: 178, y: 82, t: 'Br', lp: 2 }, Br2: { x: 250, y: 42, t: 'Br', lp: 3 } },
      bonds: [['C1', 'C2', 2], ['C2', 'C3'], ['Br1', 'Br2']],
      arrows: [['C1-C2', 'Br1', -1], ['Br1-Br2', 'Br2', 1]] },
    { caption: 'Bromonium ion. Water (lots of it) attacks the <b>more substituted</b> carbon, from the back side.',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 140, t: '' }, C3: { x: 260, y: 170, t: '' }, Br1: { x: 178, y: 88, t: 'Br', c: '+', lp: 2 }, Br2: { x: 440, y: 60, t: 'Br', c: '−', lp: 4 },
               O: { x: 300, y: 228, t: 'O', lp: 2 }, Ha: { x: 335, y: 205, t: 'H' }, Hb: { x: 335, y: 250, t: 'H' } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['Br1', 'C1'], ['Br1', 'C2'], ['O', 'Ha'], ['O', 'Hb']],
      arrows: [['O', 'C2', 1]] },
    { caption: 'The O<sup>+</sup> has an extra H. A second water removes it.',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 140, t: '' }, C3: { x: 260, y: 170, t: '' }, Br1: { x: 150, y: 108, t: 'Br', lp: 3 }, Br2: { x: 440, y: 60, t: 'Br', c: '−', lp: 4 },
               O: { x: 215, y: 205, t: 'O', c: '+', lp: 1 }, Ha: { x: 190, y: 250, t: 'H' }, Hb: { x: 262, y: 228, t: 'H' }, W: { x: 380, y: 240, t: 'H2O', lp: 1 } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C1', 'Br1'], ['C2', 'O'], ['O', 'Ha'], ['O', 'Hb']],
      arrows: [['W', 'Hb', -1], ['Hb-O', 'O', 1]] },
    { caption: '<b>Bromohydrin</b>: Br on the less substituted carbon, OH on the more substituted carbon (Markovnikov), added <b>anti</b>.',
      atoms: { C1: { x: 150, y: 170, t: '' }, C2: { x: 205, y: 140, t: '' }, C3: { x: 260, y: 170, t: '' }, Br1: { x: 150, y: 108, t: 'Br', lp: 3 }, Br2: { x: 440, y: 60, t: 'Br', c: '−', lp: 4 },
               O: { x: 215, y: 205, t: 'OH', lp: 2 }, W: { x: 390, y: 240, t: 'H3O', c: '+' } },
      bonds: [['C1', 'C2'], ['C2', 'C3'], ['C1', 'Br1'], ['C2', 'O']] }
  ] }
};
