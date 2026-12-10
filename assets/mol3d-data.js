/**
 * mol3d-data.js — keyframe scenes for the 3D animated models (Chapter 8).
 * Coordinates are approximate (Å-like units), z = up. Grounded in the
 * mechanisms described in wiki/*.md (Wade Ch 8). Illustrative, not computed geometries.
 *
 * Frame fields:
 *   atoms  {id:[x,y,z]}            absolute positions
 *   subs   {id:[parent,dx,dy,dz]}  positions relative to a parent atom
 *   bonds  [[a,b,order,'partial']]
 *   arrows [[fromAtomOrBond 'A-B', toAtom]]  electron pair moves during the next transition
 *   labels {id:'+'|'−'|'δ+'}       hide [ids]       caption (HTML)
 */
(function () {
  const H = (c, side) => [c, side * 0.55, 0.93, 0];          // helpers for planar sp2 H's
  const Hn = (c, side) => [c, side * 0.55, -0.93, 0];
  const down = (c, side, z = -0.35) => ({ a: [c, side * 0.5, 0.9, z], b: [c, side * 0.5, -0.9, z] });

  // ---------- propene skeleton (shared) ----------
  const propEl = { C1: 'C', C2: 'C', C3: 'C', H1a: 'H', H1b: 'H', H2: 'H', H3a: 'H', H3b: 'H', H3c: 'H' };
  const methylSubs = { H3a: ['C3', 0.95, 0.3, 0], H3b: ['C3', -0.4, 0.62, 0.85], H3c: ['C3', -0.4, 0.62, -0.85] };
  const propSp2 = { H1a: H('C1', -1), H1b: Hn('C1', -1), H2: ['C2', 0.55, -0.93, 0], ...methylSubs };
  const propBonds = (cc) => [['C1', 'C2', cc], ['C2', 'C3'], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2'], ['C3', 'H3a'], ['C3', 'H3b'], ['C3', 'H3c']];

  window.MOL3D_SCENES = {

    /* 1. HBr + propene (Markovnikov) */
    'electrophilic-addition': {
      title: 'HBr adds to propene', size: 8,
      el: { ...propEl, Hx: 'H', Br: 'Br' },
      legend: [['C', 'carbon'], ['H', 'hydrogen'], ['Br', 'bromine']],
      frames: [
        { caption: 'Propene + H–Br. The C=C π electrons (above and below the flat alkene) attack H; the H–Br bond electrons leave with Br.',
          atoms: { C1: [-0.67, 0, 0], C2: [0.67, 0, 0], C3: [1.45, 1.25, 0], Hx: [-0.67, 0, 2.3], Br: [-0.67, 0, 3.75] },
          subs: propSp2, bonds: [...propBonds(2), ['Hx', 'Br']],
          arrows: [['C1-C2', 'Hx'], ['Hx-Br', 'Br']] },
        { caption: 'H bonds to the CH<sub>2</sub> end. The <b>+</b> charge sits on the middle carbon: a <b>2° carbocation</b> (flat, sp<sup>2</sup>) — more stable than 1°. Br<sup>−</sup> is now free.',
          atoms: { Hx: [-0.95, 0, 1.03], Br: [0.85, -0.3, 3.1] },
          subs: { H1a: ['C1', -0.5, 0.9, -0.35], H1b: ['C1', -0.5, -0.9, -0.35] },
          bonds: [...propBonds(1), ['C1', 'Hx']], labels: { C2: '+', Br: '−' },
          arrows: [['Br', 'C2']] },
        { caption: 'Br<sup>−</sup> bonds to the carbocation → <b>2-bromopropane</b>. Markovnikov: H went to the carbon with more H atoms; Br to the more substituted carbon.',
          atoms: { Br: [0.95, -0.1, 1.92], C3: [1.4, 1.15, -0.45] },
          subs: { H2: ['C2', 0.5, -0.85, -0.4], ...methylSubs },
          bonds: [...propBonds(1), ['C1', 'Hx'], ['C2', 'Br']] }
      ]
    },

    /* 2. Hydroboration–oxidation (syn, anti-Markovnikov) */
    'syn-addition': {
      title: 'Hydroboration–oxidation of propene', size: 8.5,
      el: { ...propEl, B: 'B', Ht: 'H', Hb1: 'H', Hb2: 'H', O: 'O', Ho: 'H' },
      legend: [['C', 'carbon'], ['H', 'hydrogen'], ['B', 'boron'], ['O', 'oxygen']],
      frames: [
        { caption: 'BH<sub>3</sub> has only 6 electrons on B (empty p orbital), so it is an electrophile. It approaches the C=C with B over the less hindered CH<sub>2</sub> end.',
          atoms: { C1: [-0.67, 0, 0], C2: [0.67, 0, 0], C3: [1.45, 1.25, 0], B: [-0.67, 0, 2.5], Ht: [0.55, 0, 2.5], O: [-0.67, 0, 2.5], Ho: [-0.67, 0, 2.5] },
          subs: { ...propSp2, Hb1: ['B', -0.6, 0.95, 0.15], Hb2: ['B', -0.6, -0.95, 0.15] },
          bonds: [...propBonds(2), ['B', 'Ht'], ['B', 'Hb1'], ['B', 'Hb2']], hide: ['O', 'Ho'],
          arrows: [['C1-C2', 'B'], ['B-Ht', 'C2']] },
        { caption: '<b>Four-centered transition state</b>: C–B and C–H bonds form while B–H breaks — all on the <b>same face</b>, in one step. δ+ builds on the more substituted carbon.',
          atoms: { B: [-0.67, 0, 1.75], Ht: [0.67, 0, 1.55] },
          bonds: [...propBonds(1), ['C1', 'B', 1, 'partial'], ['C2', 'Ht', 1, 'partial'], ['B', 'Ht', 1, 'partial'], ['B', 'Hb1'], ['B', 'Hb2']],
          subs: { Hb1: ['B', -0.6, 0.95, 0.15], Hb2: ['B', -0.6, -0.95, 0.15] },
          labels: { C2: 'δ+' }, hide: ['O', 'Ho'] },
        { caption: 'Alkylborane: H and B added <b>syn</b> (same face). B is on C1, the less substituted carbon.',
          atoms: { B: [-0.95, 0, 1.5], Ht: [0.9, 0, 1.05], C3: [1.4, 1.15, -0.45], O: [-0.95, 0, 1.5], Ho: [-0.95, 0, 1.5] },
          subs: { H1a: ['C1', -0.5, 0.9, -0.35], H1b: ['C1', -0.5, -0.9, -0.35], H2: ['C2', 0.5, -0.85, -0.4], ...methylSubs, Hb1: ['B', -0.5, 0.95, 0.4], Hb2: ['B', -0.5, -0.95, 0.4] },
          bonds: [...propBonds(1), ['C1', 'B'], ['C2', 'Ht'], ['B', 'Hb1'], ['B', 'Hb2']], hide: ['O', 'Ho'] },
        { caption: 'H<sub>2</sub>O<sub>2</sub> / <sup>−</sup>OH replaces B with OH (retention) → <b>propan-1-ol</b>: anti-Markovnikov, syn addition of H and OH, no rearrangement.',
          atoms: { O: [-0.95, 0, 1.42], Ho: [-1.85, 0, 1.75], B: [-2.6, 0, 3.4] },
          subs: { Hb1: ['B', -0.5, 0.95, 0.4], Hb2: ['B', -0.5, -0.95, 0.4] },
          bonds: [...propBonds(1), ['C1', 'O'], ['O', 'Ho'], ['C2', 'Ht']], hide: ['B', 'Hb1', 'Hb2'] }
      ]
    },

    /* 3. Br2 + ethene via bromonium ion (anti) */
    'anti-addition': {
      title: 'Bromine adds to ethene', size: 8.5, dy: 0.2,
      el: { C1: 'C', C2: 'C', H1a: 'H', H1b: 'H', H2a: 'H', H2b: 'H', Br1: 'Br', Br2: 'Br' },
      legend: [['C', 'carbon'], ['H', 'hydrogen'], ['Br', 'bromine']],
      frames: [
        { caption: 'Ethene + Br<sub>2</sub>. The π electrons attack the nearer Br; the Br–Br bond electrons move to the far Br.',
          atoms: { C1: [-0.67, 0, 0], C2: [0.67, 0, 0], Br1: [0, 0, 2.2], Br2: [0, 0, 4.5] },
          subs: { H1a: H('C1', -1), H1b: Hn('C1', -1), H2a: H('C2', 1), H2b: Hn('C2', 1) },
          bonds: [['C1', 'C2', 2], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b'], ['Br1', 'Br2']],
          arrows: [['C1-C2', 'Br1'], ['Br1-Br2', 'Br2']] },
        { caption: '<b>Bromonium ion</b>: a 3-membered ring with Br<sup>+</sup> blocking the TOP face. The Br<sup>−</sup> ion is released to the side.',
          atoms: { Br1: [0, 0, 1.85], Br2: [2.9, 0, 1.4] },
          subs: { H1a: ['C1', -0.5, 0.9, -0.25], H1b: ['C1', -0.5, -0.9, -0.25], H2a: ['C2', 0.5, 0.9, -0.25], H2b: ['C2', 0.5, -0.9, -0.25] },
          bonds: [['C1', 'C2'], ['C1', 'Br1'], ['C2', 'Br1'], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b']],
          labels: { Br1: '+', Br2: '−' } },
        { caption: 'The top is blocked, so Br<sup>−</sup> must come from the <b>BOTTOM</b> face — a back-side attack, like S<sub>N</sub>2.',
          atoms: { Br2: [1.3, 0, -2.9] },
          bonds: [['C1', 'C2'], ['C1', 'Br1'], ['C2', 'Br1'], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b']],
          labels: { Br1: '+', Br2: '−' }, arrows: [['Br2', 'C2'], ['C2-Br1', 'Br1']] },
        { caption: 'The ring opens → 1,2-dibromoethane with the two Br atoms on <b>opposite faces</b>: <b>anti addition</b> (on a ring this gives the <i>trans</i> product).',
          atoms: { Br1: [-0.95, 0, 1.85], Br2: [0.95, 0, -1.85] },
          subs: { H1a: ['C1', -0.5, 0.9, -0.45], H1b: ['C1', -0.5, -0.9, -0.45], H2a: ['C2', 0.5, 0.9, 0.45], H2b: ['C2', 0.5, -0.9, 0.45] },
          bonds: [['C1', 'C2'], ['C1', 'Br1'], ['C2', 'Br2'], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b']] }
      ]
    },

    /* 4. Ozonolysis of ethene */
    'oxidative-cleavage': {
      title: 'Ozonolysis of ethene', size: 9.5,
      el: { C1: 'C', C2: 'C', H1a: 'H', H1b: 'H', H2a: 'H', H2b: 'H', Oa: 'O', Ob: 'O', Oc: 'O', S: 'S' },
      legend: [['C', 'carbon'], ['H', 'hydrogen'], ['O', 'oxygen'], ['S', 'S of (CH₃)₂S']],
      frames: [
        { caption: 'Ethene + ozone (O<sub>3</sub>). Ozone is high in energy; it adds across the whole C=C in one step (run cold, −78 °C).',
          atoms: { C1: [-0.67, 0, 0], C2: [0.67, 0, 0], Oa: [-0.65, 0, 2.3], Ob: [0, 0, 2.8], Oc: [0.65, 0, 2.3], S: [0, 0, 4.6] },
          subs: { H1a: H('C1', -1), H1b: Hn('C1', -1), H2a: H('C2', 1), H2b: Hn('C2', 1) },
          bonds: [['C1', 'C2', 2], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b'], ['Oa', 'Ob', 2], ['Ob', 'Oc']],
          labels: { Ob: '+', Oc: '−' }, hide: ['S'],
          arrows: [['C1-C2', 'Oa'], ['Oc', 'C2']] },
        { caption: '<b>Molozonide</b> (primary ozonide): a 5-membered ring with two weak O–O bonds. It is very unstable and rearranges at once.',
          atoms: { Oa: [-0.75, 0, 1.45], Ob: [0, 0, 1.95], Oc: [0.75, 0, 1.45] },
          subs: { H1a: ['C1', -0.5, 0.9, -0.35], H1b: ['C1', -0.5, -0.9, -0.35], H2a: ['C2', 0.5, 0.9, -0.35], H2b: ['C2', 0.5, -0.9, -0.35] },
          bonds: [['C1', 'C2'], ['C1', 'Oa'], ['Oa', 'Ob'], ['Ob', 'Oc'], ['Oc', 'C2'], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b']],
          hide: ['S'] },
        { caption: '<b>Ozonide</b>: the C–C bond is now broken. The two carbons are joined only through oxygen atoms.',
          atoms: { C1: [-1.14, 0, 0.23], C2: [1.14, 0, 0.23], Oa: [-0.71, 0, 1.57], Ob: [0.71, 0, 1.57], Oc: [0, 0, -0.6] },
          subs: { H1a: ['C1', -0.5, 0.85, -0.3], H1b: ['C1', -0.5, -0.85, -0.3], H2a: ['C2', 0.5, 0.85, -0.3], H2b: ['C2', 0.5, -0.85, -0.3] },
          bonds: [['C1', 'Oa'], ['Oa', 'Ob'], ['Ob', 'C2'], ['C2', 'Oc'], ['Oc', 'C1'], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b']],
          hide: ['S'], arrows: [['S', 'Ob']] },
        { caption: '(CH<sub>3</sub>)<sub>2</sub>S takes one O (→ DMSO) and the ozonide splits into two C=O molecules: 2 × formaldehyde (H<sub>2</sub>C=O). With KMnO<sub>4</sub> they would be oxidized further.',
          atoms: { C1: [-2.2, 0, 0.2], Oa: [-3.4, 0, 0.2], C2: [2.2, 0, 0.2], Oc: [3.4, 0, 0.2], Ob: [0, 0, 2.5], S: [0, 0, 3.9] },
          subs: { H1a: ['C1', 0.55, 0.93, 0], H1b: ['C1', 0.55, -0.93, 0], H2a: ['C2', -0.55, 0.93, 0], H2b: ['C2', -0.55, -0.93, 0] },
          bonds: [['C1', 'Oa', 2], ['C2', 'Oc', 2], ['S', 'Ob', 2], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b']] }
      ]
    },

    /* 5. Olefin metathesis */
    'polymerization-metathesis': {
      title: 'Olefin metathesis', size: 9.5,
      el: { M: 'M', Ca: 'C', Ha: 'H', R: 'R', C1: 'C', C2: 'C', H1a: 'H', H1b: 'H', H2a: 'H', H2b: 'H' },
      tags: { M: '[M]', R: 'R' },
      legend: [['M', 'metal (Ru / Mo)'], ['C', 'carbon'], ['H', 'hydrogen'], ['R', 'R group']],
      frames: [
        { caption: 'A metal alkylidene <b>[M]=CHR</b> (Grubbs or Schrock catalyst) meets ethylene (CH<sub>2</sub>=CH<sub>2</sub>).',
          atoms: { M: [-0.9, 0, 1.7], Ca: [0.9, 0, 1.7], C1: [-0.67, 0, -1.1], C2: [0.67, 0, -1.1] },
          subs: { Ha: ['Ca', 0.55, 0.93, 0], R: ['Ca', 0.75, -1.2, 0], H1a: H('C1', -1), H1b: Hn('C1', -1), H2a: H('C2', 1), H2b: Hn('C2', 1) },
          bonds: [['M', 'Ca', 2], ['Ca', 'Ha'], ['Ca', 'R'], ['C1', 'C2', 2], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b']],
          arrows: [['C1-C2', 'M'], ['M-Ca', 'Ca']] },
        { caption: 'The two double bonds join into a 4-membered <b>metallacyclobutane</b> ring (M and three carbons).',
          atoms: { M: [-0.95, 0, 0.8], Ca: [0.75, 0, 0.75], C1: [-0.75, 0, -0.75], C2: [0.75, 0, -0.75] },
          subs: { Ha: ['Ca', 0.45, 0.85, 0.4], R: ['Ca', 0.6, -1.1, 0.45], H1a: ['C1', -0.4, 0.9, -0.45], H1b: ['C1', -0.4, -0.9, -0.45], H2a: ['C2', 0.4, 0.9, -0.45], H2b: ['C2', 0.4, -0.9, -0.45] },
          bonds: [['M', 'Ca'], ['M', 'C1'], ['Ca', 'C2'], ['C1', 'C2'], ['Ca', 'Ha'], ['Ca', 'R'], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b']],
          arrows: [['M-Ca', 'M'], ['C1-C2', 'C2']] },
        { caption: 'The ring breaks <b>the other way</b>: new <b>[M]=CH<sub>2</sub></b> and new alkene <b>CH<sub>2</sub>=CHR</b>. The alkylidene groups have swapped partners.',
          atoms: { M: [-2.3, 0, 0.85], C1: [-2.3, 0, -0.55], Ca: [2.0, 0, 0.85], C2: [2.0, 0, -0.5] },
          subs: { H1a: ['C1', 0, 0.93, -0.55], H1b: ['C1', 0, -0.93, -0.55], H2a: ['C2', 0, 0.93, -0.55], H2b: ['C2', 0, -0.93, -0.55], Ha: ['Ca', 0, 0.93, 0.55], R: ['Ca', 0, -1.15, 0.65] },
          bonds: [['M', 'C1', 2], ['Ca', 'C2', 2], ['Ca', 'Ha'], ['Ca', 'R'], ['C1', 'H1a'], ['C1', 'H1b'], ['C2', 'H2a'], ['C2', 'H2b']] }
      ]
    },

    /* 6. Ch 9 — acetylide formation + SN2 alkylation (propyne → but-2-yne) */
    'alkynes': {
      title: 'Propyne → acetylide → but-2-yne', size: 10.5,
      el: { Cm: 'C', C1: 'C', C2: 'C', Ht: 'H', Hm1: 'H', Hm2: 'H', Hm3: 'H', N: 'N', Hn1: 'H', Hn2: 'H',
            Cx: 'C', Hx1: 'H', Hx2: 'H', Hx3: 'H', Br: 'Br' },
      legend: [['C', 'carbon'], ['H', 'hydrogen'], ['N', 'nitrogen (⁻NH₂)'], ['Br', 'bromine']],
      frames: [
        { caption: 'Propyne (CH<sub>3</sub>–C≡C–H) is <b>linear</b> at the sp carbons. The amide ion <b>⁻NH<sub>2</sub></b> takes the acidic H (pKa 25); the C–H electrons stay on carbon.',
          atoms: { Cm: [-2.66, 0, 0], C1: [-1.2, 0, 0], C2: [0, 0, 0], Ht: [1.06, 0, 0], N: [2.7, 0, 0],
                   Cx: [3.4, 0.2, 2.6], Br: [5.3, 0.2, 2.6] },
          subs: { Hm1: ['Cm', -0.36, 0.95, 0], Hm2: ['Cm', -0.36, -0.48, 0.82], Hm3: ['Cm', -0.36, -0.48, -0.82],
                  Hn1: ['N', 0.4, 0.93, 0], Hn2: ['N', 0.4, -0.47, 0.81],
                  Hx1: ['Cx', -0.36, 0.95, 0], Hx2: ['Cx', -0.36, -0.48, 0.82], Hx3: ['Cx', -0.36, -0.48, -0.82] },
          bonds: [['Cm', 'C1'], ['C1', 'C2', 3], ['C2', 'Ht'], ['Cm', 'Hm1'], ['Cm', 'Hm2'], ['Cm', 'Hm3'], ['N', 'Hn1'], ['N', 'Hn2'],
                  ['Cx', 'Br'], ['Cx', 'Hx1'], ['Cx', 'Hx2'], ['Cx', 'Hx3']],
          labels: { N: '−' }, hide: ['Cx', 'Hx1', 'Hx2', 'Hx3', 'Br'],
          arrows: [['N', 'Ht'], ['C2-Ht', 'C2']] },
        { caption: '<b>Acetylide ion</b>: the lone pair sits in an sp orbital (50% s), so it is fairly stable. NH<sub>3</sub> drifts away. CH<sub>3</sub>Br comes in on the axis; the acetylide attacks C from the <b>back side</b> (S<sub>N</sub>2) as Br leaves.',
          atoms: { Cm: [-2.66, 0, 0], C1: [-1.2, 0, 0], C2: [0, 0, 0], N: [2.6, -1.6, -2.4], Ht: [1.85, -1.1, -2.0],
                   Cx: [2.3, 0, 0], Br: [4.25, 0, 0] },
          subs: { Hm1: ['Cm', -0.36, 0.95, 0], Hm2: ['Cm', -0.36, -0.48, 0.82], Hm3: ['Cm', -0.36, -0.48, -0.82],
                  Hn1: ['N', 0.4, 0.93, 0], Hn2: ['N', 0.4, -0.47, 0.81],
                  Hx1: ['Cx', -0.36, 0.95, 0], Hx2: ['Cx', -0.36, -0.48, 0.82], Hx3: ['Cx', -0.36, -0.48, -0.82] },
          bonds: [['Cm', 'C1'], ['C1', 'C2', 3], ['Cm', 'Hm1'], ['Cm', 'Hm2'], ['Cm', 'Hm3'], ['N', 'Ht'], ['N', 'Hn1'], ['N', 'Hn2'],
                  ['Cx', 'Br'], ['Cx', 'Hx1'], ['Cx', 'Hx2'], ['Cx', 'Hx3']],
          labels: { C2: '−' },
          arrows: [['C2', 'Cx'], ['Cx-Br', 'Br']] },
        { caption: '<b>But-2-yne</b>: a new C–C bond. The CH<sub>3</sub> group flipped like an umbrella (inversion), and Br<sup>−</sup> left. Only methyl and 1° halides work — 2°/3° halides give E2.',
          atoms: { Cm: [-2.66, 0, 0], C1: [-1.2, 0, 0], C2: [0, 0, 0], N: [2.6, -1.8, -2.6], Ht: [1.85, -1.3, -2.2],
                   Cx: [1.46, 0, 0], Br: [4.6, 0.3, 0.6] },
          subs: { Hm1: ['Cm', -0.36, 0.95, 0], Hm2: ['Cm', -0.36, -0.48, 0.82], Hm3: ['Cm', -0.36, -0.48, -0.82],
                  Hn1: ['N', 0.4, 0.93, 0], Hn2: ['N', 0.4, -0.47, 0.81],
                  Hx1: ['Cx', 0.36, 0.95, 0], Hx2: ['Cx', 0.36, -0.48, 0.82], Hx3: ['Cx', 0.36, -0.48, -0.82] },
          bonds: [['Cm', 'C1'], ['C1', 'C2', 3], ['C2', 'Cx'], ['Cm', 'Hm1'], ['Cm', 'Hm2'], ['Cm', 'Hm3'], ['N', 'Ht'], ['N', 'Hn1'], ['N', 'Hn2'],
                  ['Cx', 'Hx1'], ['Cx', 'Hx2'], ['Cx', 'Hx3']],
          labels: { Br: '−' } }
      ]
    },

    /* 7. Ch 10 — Grignard + acetone → tert-butyl alcohol */
    'alcohols': {
      title: 'CH₃MgBr + acetone → tert-butyl alcohol', size: 10,
      el: { Cc: 'C', O: 'O', Ma: 'Me', Mb: 'Me', Cg: 'Me', Mg: 'Mg', Br: 'Br', Hp: 'H', Ow: 'O', Hw1: 'H', Hw2: 'H' },
      tags: { Ma: 'CH₃', Mb: 'CH₃', Cg: 'CH₃' },
      legend: [['C', 'carbonyl carbon'], ['Me', 'CH₃ group'], ['O', 'oxygen'], ['Mg', 'magnesium'], ['Br', 'bromine'], ['H', 'hydrogen']],
      frames: [
        { caption: 'Acetone is <b>flat</b> at the C=O (sp<sup>2</sup>); the carbonyl C is δ+. In CH<sub>3</sub>–MgBr the carbon is δ− (Mg is more electropositive), so it acts like a carbanion. It attacks the C=O carbon from one face of the flat carbonyl.',
          atoms: { Cc: [0, 0, 0], O: [0, 0, 1.22], Ma: [-0.9, -0.95, -0.75], Mb: [0.9, 0.95, -0.75], Cg: [1.85, -1.85, 0.2], Mg: [3.2, -3.2, 0.5], Br: [4.3, -4.3, 1.1],
                   Ow: [0.9, -0.2, 3.7], Hp: [0.4, 0, 2.9] },
          subs: { Hw1: ['Ow', -0.9, 0.2, 0.3], Hw2: ['Ow', 0.2, 0.9, 0.3] },
          bonds: [['Cc', 'O', 2], ['Cc', 'Ma'], ['Cc', 'Mb'], ['Cg', 'Mg'], ['Mg', 'Br'], ['Ow', 'Hp'], ['Ow', 'Hw1'], ['Ow', 'Hw2']],
          hide: ['Ow', 'Hp', 'Hw1', 'Hw2'],
          arrows: [['Cg-Mg', 'Cc'], ['Cc-O', 'O']] },
        { caption: '<b>Magnesium alkoxide</b>: the new C–C bond makes the carbon tetrahedral (sp<sup>3</sup>); O carries the − charge, held by <sup>+</sup>MgBr. Now acid work-up (H<sub>3</sub>O<sup>+</sup>) is added — a <b>separate step</b>.',
          atoms: { Cc: [0, 0, 0], O: [-0.35, 0.35, 1.3], Ma: [-1.25, -0.6, -0.6], Mb: [0.55, 1.3, -0.6], Cg: [1.08, -1.08, 0.1], Mg: [-1.6, 0.4, 2.7], Br: [-3.0, 0.2, 3.4],
                   Ow: [0.9, -0.2, 3.7], Hp: [0.4, 0, 2.9] },
          subs: { Hw1: ['Ow', -0.85, 0.3, 0.4], Hw2: ['Ow', 0.85, 0.3, 0.4] },
          bonds: [['Cc', 'O'], ['Cc', 'Ma'], ['Cc', 'Mb'], ['Cc', 'Cg'], ['O', 'Mg', 1, 'partial'], ['Mg', 'Br'], ['Ow', 'Hp'], ['Ow', 'Hw1'], ['Ow', 'Hw2']],
          labels: { O: '−', Mg: '+', Ow: '+' },
          arrows: [['O', 'Hp'], ['Hp-Ow', 'Ow']] },
        { caption: '<b>tert-Butyl alcohol</b> (2-methylpropan-2-ol), a 3° alcohol: three CH<sub>3</sub> groups on the carbinol carbon — two from acetone, one from the Grignard reagent.',
          atoms: { Cc: [0, 0, 0], O: [-0.35, 0.35, 1.3], Ma: [-1.25, -0.6, -0.6], Mb: [0.55, 1.3, -0.6], Cg: [1.08, -1.08, 0.1], Mg: [-2.5, 0.5, 2.4], Br: [-3.7, 0.4, 3.3],
                   Ow: [1.5, -0.4, 3.5], Hp: [0.15, 0.15, 2.15] },
          subs: { Hw1: ['Ow', -0.85, 0.3, 0.4], Hw2: ['Ow', 0.85, 0.3, 0.4] },
          bonds: [['Cc', 'O'], ['Cc', 'Ma'], ['Cc', 'Mb'], ['Cc', 'Cg'], ['O', 'Hp'], ['Ow', 'Hw1'], ['Ow', 'Hw2']],
          labels: { Mg: '+', Br: '−' } }
      ]
    },
  };
  void down;
})();

/* ---------- Chapters 6–7: SN2, SN1, E2, E1 ---------- */
(function () {
  const dn = [[1.42, 0, -0.5], [-0.71, 1.23, -0.5], [-0.71, -1.23, -0.5]];   // umbrella pointing down
  const flat = [[1.5, 0, 0], [-0.75, 1.3, 0], [-0.75, -1.3, 0]];             // planar sp2
  const pos3 = (ids, base, v) => Object.fromEntries(ids.map((id, i) => [id, [base, ...v[i]]]));
  const tags = { Me: 'CH₃', Et: 'Et', Pr: 'Pr', Me2: 'CH₃', Me3: 'CH₃' };

  Object.assign(window.MOL3D_SCENES, {

    /* SN2: Walden inversion */
    sn2: {
      title: 'SN2 back-side attack with inversion',
      el: { C: 'C', H: 'H', Me: 'Me', Et: 'Et', Br: 'Br', O: 'O', Ho: 'H' }, tags,
      legend: [['C', 'carbon'], ['H', 'hydrogen'], ['Br', 'bromine'], ['O', 'oxygen'], ['Me', 'CH₃'], ['Et', 'ethyl']],
      frames: [
        { caption: 'OH<sup>−</sup> (nucleophile) approaches from the side <b>opposite</b> to Br (the leaving group): back-side attack. The three groups form an "umbrella" pointing toward OH<sup>−</sup>.',
          atoms: { C: [0, 0, 0], Br: [1.95, 0, 0], O: [-3.3, 0, 0] },
          subs: { H: ['C', -0.36, 1.03, 0], Me: ['C', -0.5, -0.72, 1.25], Et: ['C', -0.5, -0.72, -1.25], Ho: ['O', -0.9, 0, 0.35] },
          bonds: [['C', 'Br'], ['C', 'H'], ['C', 'Me'], ['C', 'Et'], ['O', 'Ho']],
          labels: { O: '−' }, arrows: [['O', 'C'], ['C-Br', 'Br']] },
        { caption: '<b>Transition state</b> (one step, no intermediate): the O–C bond is forming while the C–Br bond is breaking. The three groups are flat — the umbrella is turning inside out.',
          atoms: { O: [-2.0, 0, 0], Br: [2.3, 0, 0] },
          subs: { H: ['C', 0, 1.08, 0], Me: ['C', 0, -0.75, 1.3], Et: ['C', 0, -0.75, -1.3], Ho: ['O', -0.9, 0, 0.35] },
          bonds: [['C', 'O', 1, 'partial'], ['C', 'Br', 1, 'partial'], ['C', 'H'], ['C', 'Me'], ['C', 'Et'], ['O', 'Ho']],
          labels: { O: 'δ−', Br: 'δ−' } },
        { caption: 'Product: the umbrella has flipped — <b>Walden inversion</b> (R → S). Br<sup>−</sup> leaves. Rate = k[substrate][Nu].',
          atoms: { O: [-1.43, 0, 0], Br: [3.9, 0, 0] },
          subs: { H: ['C', 0.36, 1.03, 0], Me: ['C', 0.5, -0.72, 1.25], Et: ['C', 0.5, -0.72, -1.25], Ho: ['O', -0.6, 0, 0.75] },
          bonds: [['C', 'O'], ['C', 'H'], ['C', 'Me'], ['C', 'Et'], ['O', 'Ho']],
          labels: { Br: '−' } }
      ]
    },

    /* SN1: ionization, planar carbocation, attack from both faces */
    sn1: {
      title: 'SN1 ionization and racemization',
      el: { C: 'C', Me: 'Me', Et: 'Et', Pr: 'Pr', Br: 'Br', O1: 'O', H1a: 'H', H1b: 'H', O2: 'O', H2a: 'H', H2b: 'H' }, tags,
      legend: [['C', 'carbon'], ['Br', 'bromine'], ['O', 'oxygen (H₂O)'], ['Me', 'CH₃'], ['Et', 'ethyl'], ['Pr', 'propyl']],
      frames: [
        { caption: 'A 3° alkyl bromide. <b>Step 1 (slow, rate-determining)</b>: the C–Br bond breaks by itself; both electrons go to Br.',
          atoms: { C: [0, 0, 0], Br: [0, 0, 1.95], O1: [0, 0, 3.2], O2: [0, 0, -3.2] },
          subs: { ...pos3(['Me', 'Et', 'Pr'], 'C', dn), H1a: ['O1', 0.75, 0, 0.55], H1b: ['O1', -0.75, 0, 0.55], H2a: ['O2', 0.75, 0, -0.55], H2b: ['O2', -0.75, 0, -0.55] },
          bonds: [['C', 'Br'], ['C', 'Me'], ['C', 'Et'], ['C', 'Pr']],
          hide: ['O1', 'H1a', 'H1b', 'O2', 'H2a', 'H2b'], arrows: [['C-Br', 'Br']] },
        { caption: '<b>Carbocation</b>: flat (sp<sup>2</sup>) with an empty p orbital above and below. Br<sup>−</sup> has left. Rate = k[substrate].',
          atoms: { Br: [2.6, 1.6, 2.6] },
          subs: pos3(['Me', 'Et', 'Pr'], 'C', flat),
          bonds: [['C', 'Me'], ['C', 'Et'], ['C', 'Pr']], labels: { C: '+', Br: '−' },
          hide: ['O1', 'H1a', 'H1b', 'O2', 'H2a', 'H2b'] },
        { caption: '<b>Step 2 (fast)</b>: water can attack the flat carbocation from the <b>top</b> or the <b>bottom</b> face with equal chance.',
          atoms: { O1: [0, 0, 2.6], O2: [0, 0, -2.6] },
          subs: { H1a: ['O1', 0.75, 0, 0.55], H1b: ['O1', -0.75, 0, 0.55], H2a: ['O2', 0.75, 0, -0.55], H2b: ['O2', -0.75, 0, -0.55] },
          bonds: [['C', 'Me'], ['C', 'Et'], ['C', 'Pr']], labels: { C: '+', Br: '−' },
          arrows: [['O1', 'C'], ['O2', 'C']] },
        { caption: 'Attack from the top gives this product; attack from the bottom gives its <b>mirror image</b>. 50 : 50 → <b>racemization</b> (after loss of H<sup>+</sup>, an alcohol).',
          atoms: { O1: [0, 0, 1.45], O2: [0, 0, -3.0] },
          subs: { ...pos3(['Me', 'Et', 'Pr'], 'C', dn), H1a: ['O1', 0.75, 0, 0.55], H1b: ['O1', -0.75, 0, 0.55], H2a: ['O2', 0.75, 0, -0.55], H2b: ['O2', -0.75, 0, -0.55] },
          bonds: [['C', 'O1'], ['O1', 'H1a'], ['O1', 'H1b'], ['C', 'Me'], ['C', 'Et'], ['C', 'Pr']],
          labels: { O1: '+', Br: '−' }, hide: ['O2', 'H2a', 'H2b'] }
      ]
    },

    /* E2: anti-periplanar, one step */
    e2: {
      title: 'E2 anti-periplanar elimination',
      el: { Ca: 'C', Cb: 'C', Hb: 'H', Hb2: 'H', Hb3: 'H', Ha1: 'H', Ha2: 'H', Br: 'Br', O: 'O', Ho: 'H' }, tags,
      legend: [['C', 'carbon'], ['H', 'hydrogen'], ['Br', 'bromine'], ['O', 'oxygen (base)']],
      frames: [
        { caption: 'The β-H (bottom) and Br (top) are <b>anti-periplanar</b>: 180° apart, in one plane. A strong base (OH<sup>−</sup>) comes for the β-H.',
          atoms: { Ca: [0.77, 0, 0], Cb: [-0.77, 0, 0], O: [-1.5, 0, -2.9] },
          subs: { Br: ['Ca', 0.45, 0, 1.9], Ha1: ['Ca', 0.4, 0.92, -0.45], Ha2: ['Ca', 0.4, -0.92, -0.45],
                  Hb: ['Cb', -0.4, 0, -1.0], Hb2: ['Cb', -0.4, 0.92, 0.45], Hb3: ['Cb', -0.4, -0.92, 0.45], Ho: ['O', -0.9, 0, -0.3] },
          bonds: [['Ca', 'Cb'], ['Ca', 'Br'], ['Ca', 'Ha1'], ['Ca', 'Ha2'], ['Cb', 'Hb'], ['Cb', 'Hb2'], ['Cb', 'Hb3'], ['O', 'Ho']],
          labels: { O: '−' }, arrows: [['O', 'Hb'], ['Cb-Hb', 'Ca-Cb'], ['Ca-Br', 'Br']] },
        { caption: '<b>One concerted step</b>: O–H forms, C–H breaks, the π bond forms and C–Br breaks — all at the same time (rate = k[substrate][base]).',
          atoms: { O: [-1.45, 0, -2.4] },
          subs: { Br: ['Ca', 0.3, 0, 2.3], Hb: ['Cb', -0.35, 0, -1.4], Ha1: ['Ca', 0.5, 0.92, -0.25], Ha2: ['Ca', 0.5, -0.92, -0.25], Hb2: ['Cb', -0.5, 0.92, 0.25], Hb3: ['Cb', -0.5, -0.92, 0.25], Ho: ['O', -0.9, 0, -0.3] },
          bonds: [['Ca', 'Cb', 1], ['Ca', 'Br', 1, 'partial'], ['Cb', 'Hb', 1, 'partial'], ['O', 'Hb', 1, 'partial'], ['Ca', 'Ha1'], ['Ca', 'Ha2'], ['Cb', 'Hb2'], ['Cb', 'Hb3'], ['O', 'Ho']],
          labels: { O: 'δ−', Br: 'δ−' } },
        { caption: 'Products: a flat <b>alkene</b> (C=C), water and Br<sup>−</sup>. No carbocation, so no rearrangement.',
          atoms: { Ca: [0.67, 0, 0], Cb: [-0.67, 0, 0], O: [-1.7, 0, -2.6] },
          subs: { Br: ['Ca', 0.9, 0, 3.0], Hb: ['O', 0.55, 0, 0.75], Ha1: ['Ca', 0.55, 0.93, 0], Ha2: ['Ca', 0.55, -0.93, 0], Hb2: ['Cb', -0.55, 0.93, 0], Hb3: ['Cb', -0.55, -0.93, 0], Ho: ['O', -0.9, 0, -0.3] },
          bonds: [['Ca', 'Cb', 2], ['Ca', 'Ha1'], ['Ca', 'Ha2'], ['Cb', 'Hb2'], ['Cb', 'Hb3'], ['O', 'Hb'], ['O', 'Ho']],
          labels: { Br: '−' } }
      ]
    },

    /* E1: carbocation, then loss of beta-H */
    e1: {
      title: 'E1 elimination through a carbocation',
      el: { C: 'C', C1: 'C', Hb: 'H', H1b: 'H', H1c: 'H', Me2: 'Me', Me3: 'Me', Br: 'Br', O: 'O', Ho1: 'H', Ho2: 'H' }, tags,
      legend: [['C', 'carbon'], ['H', 'hydrogen'], ['Br', 'bromine'], ['O', 'oxygen (H₂O)'], ['Me', 'CH₃']],
      frames: [
        { caption: '<b>Step 1 (slow)</b>: the C–Br bond breaks by itself (same first step as S<sub>N</sub>1). Rate = k[substrate].',
          atoms: { C: [0, 0, 0], Br: [0, 0, 1.95], O: [3.0, 0, 2.7] },
          subs: { C1: ['C', 1.42, 0, -0.5], Me2: ['C', -0.71, 1.23, -0.5], Me3: ['C', -0.71, -1.23, -0.5],
                  Hb: ['C1', 0.35, 0, 1.0], H1b: ['C1', 0.35, 0.9, -0.5], H1c: ['C1', 0.35, -0.9, -0.5], Ho1: ['O', 0.75, 0, 0.55], Ho2: ['O', -0.45, 0, 0.75] },
          bonds: [['C', 'Br'], ['C', 'C1'], ['C', 'Me2'], ['C', 'Me3'], ['C1', 'Hb'], ['C1', 'H1b'], ['C1', 'H1c']],
          hide: ['O', 'Ho1', 'Ho2'], arrows: [['C-Br', 'Br']] },
        { caption: '<b>Carbocation</b> (flat, empty p orbital). A C–H bond on the next carbon (β-H) lines up with the empty p orbital.',
          atoms: { Br: [-2.4, 1.8, 2.4] },
          subs: { C1: ['C', 1.5, 0, 0], Me2: ['C', -0.75, 1.3, 0], Me3: ['C', -0.75, -1.3, 0], Hb: ['C1', 0.35, 0, 1.0], H1b: ['C1', 0.35, 0.9, -0.5], H1c: ['C1', 0.35, -0.9, -0.5] },
          bonds: [['C', 'C1'], ['C', 'Me2'], ['C', 'Me3'], ['C1', 'Hb'], ['C1', 'H1b'], ['C1', 'H1c']],
          labels: { C: '+', Br: '−' }, hide: ['O', 'Ho1', 'Ho2'] },
        { caption: '<b>Step 2 (fast)</b>: a weak base (H<sub>2</sub>O) removes the β-H. The C–H electrons move in to make the C=C π bond.',
          atoms: { O: [2.3, 0, 2.3] },
          subs: { Ho1: ['O', 0.75, 0, 0.55], Ho2: ['O', -0.45, 0, 0.75] },
          bonds: [['C', 'C1'], ['C', 'Me2'], ['C', 'Me3'], ['C1', 'Hb'], ['C1', 'H1b'], ['C1', 'H1c']],
          labels: { C: '+', Br: '−' }, arrows: [['O', 'Hb'], ['C1-Hb', 'C-C1']] },
        { caption: 'Product: an <b>alkene</b> (2-methylpropene) + H<sub>3</sub>O<sup>+</sup>. With a choice of β-H, the more substituted alkene wins (<b>Zaitsev</b>). Heat favors E1 over S<sub>N</sub>1.',
          atoms: { O: [2.6, 0, 2.6] },
          subs: { C1: ['C', 1.34, 0, 0], Hb: ['O', -0.6, 0, -0.75], H1b: ['C1', 0.55, 0.93, 0], H1c: ['C1', 0.55, -0.93, 0], Ho1: ['O', 0.75, 0, 0.55], Ho2: ['O', -0.45, 0, 0.75] },
          bonds: [['C', 'C1', 2], ['C', 'Me2'], ['C', 'Me3'], ['C1', 'H1b'], ['C1', 'H1c'], ['O', 'Hb'], ['O', 'Ho1'], ['O', 'Ho2']],
          labels: { O: '+', Br: '−' } }
      ]
    }
  });
})();
