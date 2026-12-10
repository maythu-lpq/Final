/**
 * arrow-game.js — Arrow-Pushing Practice Game (pages/arrow-game.html)
 * The student draws the curved electron-flow arrows of each mechanism step:
 * press on where the electrons ARE (a lone pair atom or a bond) and drag to the
 * atom / bond that RECEIVES them (or tap the start, then tap the end).
 * Problems: window.MECH2D_SCENES (the nine mechanism pages) + window.ARROW_EXTRA.
 */
(function () {
  const W = 640, H = 270;
  const ORDER = [
    ['Ch 6–7 · Substitution & Elimination', ['sn2', 'sn1', 'e2', 'e1']],
    ['Ch 8 · Reactions of Alkenes', ['electrophilic-addition', 'hcl-markovnikov', 'syn-addition', 'anti-addition', 'halohydrin', 'oxidative-cleavage', 'polymerization-metathesis']],
    ['Ch 9–10 · Alkynes & Alcohols', ['alkynes', 'alcohols']],
    ['📘 Textbook Problems (Wade Ch 8)', ['wade-8-2b', 'wade-8-5', 'wade-8-7a', 'wade-sp8-5', 'wade-8-33', 'wade-8-38a', 'wade-8-56b']],
    ['Challenge', ['hydride-shift']]
  ];
  const NAMES = { sn2: 'S<sub>N</sub>2', sn1: 'S<sub>N</sub>1', e2: 'E2', e1: 'E1', 'electrophilic-addition': 'HBr + propene', 'syn-addition': 'Hydroboration',
    'anti-addition': 'Br<sub>2</sub> + cyclopentene', 'oxidative-cleavage': 'Ozonolysis', 'polymerization-metathesis': 'Olefin metathesis', alkynes: 'Acetylide alkylation', alcohols: 'Grignard + acetone',
    'hcl-markovnikov': 'HCl + 2-methylpropene', halohydrin: 'Halohydrin (Br<sub>2</sub>, H<sub>2</sub>O)', 'hydride-shift': 'HBr + 3-methylbut-1-ene (hydride shift)',
    'wade-8-2b': 'Problem 8-2(b)', 'wade-8-5': 'Problem 8-5', 'wade-8-7a': 'Problem 8-7(a)', 'wade-sp8-5': 'Solved Problem 8-5', 'wade-8-33': 'Problem 8-33', 'wade-8-38a': 'Problem 8-38(a)', 'wade-8-56b': 'Problem 8-56(b)' };
  const SAVE = 'ochem_arrow_game';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SUB = s => esc(s).replace(/([A-Za-z\)])(\d+)/g, (m, a, d) => `${a}<tspan baseline-shift="sub" font-size="70%">${d}</tspan>`);
  const COLOR = t => /^(H?O|OH|H2O|HO)/.test(t) ? '#DC2626' : /^(Br|Cl|I)/.test(t) ? '#B45309' : /^(B|BH)/.test(t) ? '#C2410C' : /^\[M\]/.test(t) ? '#0D9488' : 'var(--text)';
  const R = a => (a.t ? 10 + Math.max(0, a.t.replace(/\d/g, '').length - 1) * 4 : 2);
  const norm = ref => String(ref).includes('-') ? String(ref).split('-').sort().join('-') : String(ref);

  let P = {}, root, svg, g = {};
  const store = () => { try { return JSON.parse(localStorage.getItem(SAVE) || '{}'); } catch (e) { return {}; } };
  const save = (id, score, max) => { const s = store(); if (!s[id] || s[id].score < score) s[id] = { score, max }; try { localStorage.setItem(SAVE, JSON.stringify(s)); } catch (e) { /* ignore */ } };

  /* ---------------- drawing ---------------- */
  function bondSVG(a, b, order, style) {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const x1 = a.x + ux * R(a), y1 = a.y + uy * R(a), x2 = b.x - ux * R(b), y2 = b.y - uy * R(b);
    if (style === 'wedge') return `<polygon points="${x1},${y1} ${x2 + nx * 5},${y2 + ny * 5} ${x2 - nx * 5},${y2 - ny * 5}" fill="var(--text)"/>`;
    if (style === 'dash') { let s = ''; for (let i = 1; i <= 6; i++) { const f = i / 6, w = 5 * f, mx = x1 + (x2 - x1) * f, my = y1 + (y2 - y1) * f; s += `<line x1="${mx + nx * w}" y1="${my + ny * w}" x2="${mx - nx * w}" y2="${my - ny * w}" stroke="var(--text)" stroke-width="1.6"/>`; } return s; }
    const dash = style === 'partial' ? ' stroke-dasharray="5 5"' : '';
    const offs = order === 2 ? [[0, 0], [1, 6]] : order === 3 ? [[-1, 5], [0, 0], [1, 5]] : [[0, 0]];
    return offs.map(([side, o]) => {
      const sh = side ? 0.15 : 0, xa = x1 + (x2 - x1) * sh, ya = y1 + (y2 - y1) * sh, xb = x2 - (x2 - x1) * sh, yb = y2 - (y2 - y1) * sh, off = side * o;
      return `<line x1="${xa + nx * off}" y1="${ya + ny * off}" x2="${xb + nx * off}" y2="${yb + ny * off}" stroke="var(--text)" stroke-width="2.2" stroke-linecap="round"${dash}/>`;
    }).join('');
  }
  function point(ref, atoms) {
    if (atoms[ref]) return atoms[ref];
    const [p, q] = String(ref).split('-');
    return atoms[p] && atoms[q] ? { x: (atoms[p].x + atoms[q].x) / 2, y: (atoms[p].y + atoms[q].y) / 2 } : null;
  }
  function arrowPath(from, to, bend, atoms, end) {
    const p = point(from, atoms), q = end || point(to, atoms); if (!p || !q) return '';
    const sg = bend === -1 ? -1 : 1;
    const [fa, fb] = String(from).split('-');
    if (!end && atoms[fa] && atoms[fb] && (to === fa || to === fb)) {
      const t = atoms[to], o = atoms[to === fa ? fb : fa], bx = t.x - o.x, by = t.y - o.y, bl = Math.hypot(bx, by) || 1, nx = -by / bl * sg, ny = bx / bl * sg;
      return `M ${p.x + nx * 5} ${p.y + ny * 5} Q ${p.x + nx * 40 + bx / bl * 8} ${p.y + ny * 40 + by / bl * 8} ${t.x + nx * (R(t) + 7) + bx / bl * 3} ${t.y + ny * (R(t) + 7) + by / bl * 3}`;
    }
    const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const s0 = atoms[from] ? R(atoms[from]) + 5 : 5, e0 = end ? 0 : atoms[to] ? R(atoms[to]) + 7 : 6;
    const sx = p.x + ux * s0, sy = p.y + uy * s0, ex = q.x - ux * e0, ey = q.y - uy * e0, b = sg * Math.max(24, L * 0.3);
    return `M ${sx} ${sy} Q ${(sx + ex) / 2 - uy * b} ${(sy + ey) / 2 + ux * b} ${ex} ${ey}`;
  }

  function frame() { return P.scene.frames[P.step]; }
  function targets(f) {
    const t = [];
    Object.entries(f.atoms).forEach(([id, a]) => t.push({ ref: id, x: a.x, y: a.y, r: Math.max(15, R(a) + 7), atom: true }));
    (f.bonds || []).forEach(b => { const p = f.atoms[b[0]], q = f.atoms[b[1]]; t.push({ ref: norm(b[0] + '-' + b[1]), raw: b[0] + '-' + b[1], x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, r: 12, bond: true }); });
    return t;
  }

  function draw() {
    const f = frame(), atoms = f.atoms;
    let s = '';
    // hint glows
    if (g.hint) {
      const a = f.arrows[g.hint.i], src = point(a[0], atoms), tgt = point(a[1], atoms);
      if (src) s += `<circle cx="${src.x}" cy="${src.y}" r="17" fill="#FDE047" opacity="0.8" filter="url(#ag-blur)"/>`;
      if (g.hint.level > 1 && tgt) s += `<circle cx="${tgt.x}" cy="${tgt.y}" r="${(atoms[a[1]] ? R(atoms[a[1]]) : 4) + 10}" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>`;
    }
    // selected start
    if (g.from) { const p = point(g.from.raw || g.from.ref, atoms); if (p) s += `<circle cx="${p.x}" cy="${p.y}" r="16" fill="#FDE047" opacity="0.85" filter="url(#ag-blur)"/>`; }
    // neighbour directions for lone pairs
    const nbr = {};
    (f.bonds || []).forEach(b => { const p = atoms[b[0]], q = atoms[b[1]], L = Math.hypot(q.x - p.x, q.y - p.y) || 1;
      (nbr[b[0]] = nbr[b[0]] || []).push([(q.x - p.x) / L, (q.y - p.y) / L]); (nbr[b[1]] = nbr[b[1]] || []).push([(p.x - q.x) / L, (p.y - q.y) / L]); });
    (f.bonds || []).forEach(b => { s += bondSVG(atoms[b[0]], atoms[b[1]], b[2] || 1, b[3] || ''); });
    Object.entries(atoms).forEach(([id, a]) => {
      if (a.t) s += `<text x="${a.x}" y="${a.y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="${COLOR(a.t)}" class="m2d-lbl">${SUB(a.t)}</text>`;
      if (a.c) { const neg = /−|-/.test(a.c), col = neg ? '#2563EB' : '#DC2626', cx = a.x + R(a) + 5, cy = a.y - 13;
        s += `<circle cx="${cx}" cy="${cy}" r="8" fill="var(--surface)" stroke="${col}" stroke-width="1.3"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="${a.c.length > 1 ? 9 : 12}" font-weight="700" fill="${col}">${esc(a.c)}</text>`; }
      const dirs = nbr[id] || [];
      [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([ox, oy]) => ({ ox, oy, sc: dirs.length ? Math.min(...dirs.map(([dx, dy]) => Math.acos(Math.max(-1, Math.min(1, ox * dx + oy * dy))))) : 0 }))
        .sort((p, q) => q.sc - p.sc).slice(0, a.lp || 0).forEach(({ ox, oy }) => {
          const cx = a.x + ox * (R(a) + 4), cy = a.y + 1 + oy * (R(a) + 2), px = oy ? 3 : 0, py = ox ? 3 : 0;
          s += `<circle cx="${cx - px}" cy="${cy - py}" r="1.9" fill="#CA8A04"/><circle cx="${cx + px}" cy="${cy + py}" r="1.9" fill="#CA8A04"/>`; });
    });
    (f.texts || []).filter(t => t.t !== '‡').forEach(t => { s += `<text x="${t.x}" y="${t.y}" text-anchor="middle" font-size="${t.size || 14}" font-weight="600" fill="${t.color || '#64748B'}">${SUB(t.t)}</text>`; });
    // solved arrows (green), wrong flash (red dashed), live arrow
    g.solved.forEach(i => { const a = f.arrows[i]; s += `<path d="${arrowPath(a[0], a[1], a[2], atoms)}" fill="none" stroke="#16A34A" stroke-width="2.6" marker-end="url(#ag-ok)"/>`; });
    if (g.wrong) s += `<path d="${g.wrong}" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#ag-bad)" class="ag-shake"/>`;
    if (g.live) s += `<path d="${g.live}" fill="none" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ag-live)"/>`;
    // hit targets (bond midpoints get a faint dot so students know bonds are clickable)
    targets(f).forEach(t => { s += `<circle class="ag-hit${t.bond ? ' ag-bond' : ''}${g.hover === t.ref ? ' on' : ''}" cx="${t.x}" cy="${t.y}" r="${t.r}" data-ref="${t.ref}"/>`; });
    g.layer.innerHTML = s;
  }

  /* ---------------- game flow ---------------- */
  function load(id) {
    const scene = (window.ARROW_EXTRA || {})[id] || (window.MECH2D_SCENES || {})[id];
    P = { id, scene, step: 0, score: 0, max: scene.frames.reduce((n, f) => n + (f.arrows || []).length * 10, 0) };
    newStep();
    root.querySelectorAll('.ag-prob').forEach(b => b.classList.toggle('on', b.dataset.id === id));
  }
  function newStep() {
    const f = frame();
    g = { layer: g.layer, solved: [], tries: {}, hint: null, from: null, live: null, wrong: null, hover: null, done: !(f.arrows || []).length };
    $('.ag-title').innerHTML = NAMES[P.id] || esc(P.scene.title);
    const n = (f.arrows || []).length, last = P.step === P.scene.frames.length - 1;
    $('.ag-step').textContent = `Step ${P.step + 1} / ${P.scene.frames.length}`;
    $('.ag-score').textContent = `${P.score} pts`;
    if (g.done && last) finish();
    else if (g.done) {                                       // a "look" step with no arrows to draw
      $('.ag-task').innerHTML = '👀 Nothing to draw in this step — read what happened, then continue.';
      $('.ag-feedback').className = 'ag-feedback ok'; $('.ag-feedback').innerHTML = f.caption;
      $('.ag-next').hidden = false; $('.ag-next').textContent = 'Next step ▶'; $('.ag-hint').disabled = true; $('.ag-show').disabled = true;
    } else {
      $('.ag-task').innerHTML = (P.scene.ask ? `<div class="ag-ask">📘 <b>${P.scene.title}</b> (Wade, Ch 8): ${P.scene.ask}</div>` : '') +
        `✏️ Draw <b>${n}</b> curved arrow${n > 1 ? 's' : ''} for this step. Start where the electrons are (lone pair or bond), end where they go.`;
      $('.ag-feedback').className = 'ag-feedback'; $('.ag-feedback').innerHTML = '';
      $('.ag-next').hidden = true; $('.ag-hint').disabled = false; $('.ag-show').disabled = false;
    }
    draw();
  }
  function stepSolved(shown) {
    const f = frame();
    $('.ag-feedback').className = 'ag-feedback ok';
    $('.ag-feedback').innerHTML = `${shown ? '👀 Here are the arrows.' : '✅ <b>Correct!</b>'} ${f.caption}`;
    $('.ag-next').hidden = false; $('.ag-hint').disabled = true; $('.ag-show').disabled = true;
    $('.ag-next').textContent = P.step + 1 < P.scene.frames.length - 1 || (P.scene.frames[P.step + 1].arrows || []).length ? 'Next step ▶' : 'See the product ▶';
    g.done = true; draw();
  }
  function finish() {
    const f = frame(), pct = P.max ? P.score / P.max : 1;
    const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1;
    save(P.id, P.score, P.max); list();
    $('.ag-task').innerHTML = `🏁 <b>Finished!</b> ${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)} &nbsp; ${P.score} / ${P.max} points`;
    $('.ag-feedback').className = 'ag-feedback ok'; $('.ag-feedback').innerHTML = `Product: ${f.caption}`;
    $('.ag-next').hidden = false; $('.ag-next').textContent = 'Next problem ▶'; $('.ag-hint').disabled = true; $('.ag-show').disabled = true;
    g.finished = true;
  }
  function next() {
    if (g.finished) { const all = ORDER.flatMap(o => o[1]).filter(have); load(all[(all.indexOf(P.id) + 1) % all.length]); return; }
    P.step++; newStep();
  }

  function check(from, to) {
    const f = frame(), A = f.arrows;
    const fN = norm(from.raw || from.ref), tN = norm(to.raw || to.ref);
    const matchTo = (ans, t) => norm(ans) === t || (String(ans).includes('-') && !t.includes('-') && String(ans).split('-').includes(t)
      && !String(A.find(a => norm(a[1]) === norm(ans))?.[0] || '').split('-').includes(t));
    const i = A.findIndex((a, k) => !g.solved.includes(k) && norm(a[0]) === fN && matchTo(a[1], tN));
    const fb = $('.ag-feedback');
    if (i >= 0) {
      g.solved.push(i);
      P.score += g.tries[i] ? 5 : 10;
      if (g.hint && g.hint.i === i) { P.score = Math.max(0, P.score - 3); g.hint = null; }
      $('.ag-score').textContent = `${P.score} pts`;
      if (g.solved.length === A.length) stepSolved(false);
      else { fb.className = 'ag-feedback ok'; fb.innerHTML = `✅ Nice! ${A.length - g.solved.length} more arrow${A.length - g.solved.length > 1 ? 's' : ''} in this step.`; }
      return;
    }
    // wrong: give a useful hint
    const sameStart = A.findIndex((a, k) => !g.solved.includes(k) && norm(a[0]) === fN);
    const reversed = A.findIndex((a, k) => !g.solved.includes(k) && norm(a[1]) === fN && norm(a[0]) === tN);
    let msg;
    if (reversed >= 0) msg = '↩️ <b>Backwards!</b> Arrows start at the electrons and point to where they go.';
    else if (sameStart >= 0) { g.tries[sameStart] = (g.tries[sameStart] || 0) + 1; msg = '👍 <b>Good start</b> — those electrons do move. But where do they go? Look for an electron-poor atom (+, δ+, or one that loses a bond).'; }
    else {
      const a = f.atoms[from.ref];
      if (from.atom && !(a && (a.lp || a.c === '−'))) msg = '⚡ Arrows must start at <b>electrons</b>: a lone pair (yellow dots) or a bond — not at an empty atom.';
      else msg = '🤔 Those electrons don\'t move in this step. Which atom is electron-rich (lone pair, π bond, negative charge)?';
      A.forEach((x, k) => { if (!g.solved.includes(k)) g.tries[k] = (g.tries[k] || 0) + 1; });
    }
    fb.className = 'ag-feedback bad'; fb.innerHTML = msg;
    g.wrong = arrowPath(from.raw || from.ref, to.raw || to.ref, 1, f.atoms);
    draw(); setTimeout(() => { g.wrong = null; draw(); }, 900);
  }

  /* ---------------- pointer handling ---------------- */
  function svgPoint(e) { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }
  function hitAt(p) {
    let best = null, bd = 1e9;
    targets(frame()).forEach(t => { const d = Math.hypot(t.x - p.x, t.y - p.y) - t.r; if (d < 6 && d < bd) { bd = d; best = t; } });
    return best;
  }
  function bindPointer() {
    let down = null;
    svg.addEventListener('pointerdown', e => {
      if (g.done) return;
      const t = hitAt(svgPoint(e)); if (!t) return;
      e.preventDefault(); svg.setPointerCapture(e.pointerId);
      if (g.from && g.from.ref !== t.ref) { const f = g.from; g.from = null; g.live = null; check(f, t); return; }   // tap-tap mode
      down = { t, x: e.clientX, y: e.clientY, moved: false }; g.from = t; draw();
    });
    svg.addEventListener('pointermove', e => {
      const p = svgPoint(e), t = hitAt(p);
      if (g.hover !== (t && t.ref)) { g.hover = t && t.ref; if (!down) draw(); }
      if (!down) return;
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) down.moved = true;
      if (down.moved) { const f = frame(); g.live = arrowPath(down.t.raw || down.t.ref, null, 1, f.atoms, { x: p.x, y: p.y }); draw(); }
    });
    svg.addEventListener('pointerup', e => {
      if (!down) return;
      const t = hitAt(svgPoint(e)), start = down.t, moved = down.moved; down = null; g.live = null;
      if (moved && t && t.ref !== start.ref) { g.from = null; check(start, t); }
      else if (moved) { g.from = null; draw(); }
      else draw();                                            // a tap: keep the start selected and wait for the second tap
    });
  }

  /* ---------------- UI ---------------- */
  const $ = s => root.querySelector(s);
  const have = id => !!(((window.ARROW_EXTRA || {})[id]) || ((window.MECH2D_SCENES || {})[id]));
  function list() {
    const done = store();
    $('.ag-list').innerHTML = ORDER.map(([title, ids]) => `<div class="ag-group"><h4>${title}</h4>${ids.filter(have).map(id => {
      const d = done[id], st = d ? (d.score / (d.max || 1) >= 0.9 ? '⭐⭐⭐' : d.score / (d.max || 1) >= 0.6 ? '⭐⭐' : '⭐') : '';
      return `<button type="button" class="ag-prob${P.id === id ? ' on' : ''}" data-id="${id}"><span>${NAMES[id] || id}</span><small>${st}</small></button>`;
    }).join('')}</div>`).join('');
  }
  function build(el) {
    root = el;
    el.innerHTML = `
      <div class="ag-wrap">
        <aside class="ag-list" aria-label="Problems"></aside>
        <div class="ag-main">
          <div class="ag-top"><h3 class="ag-title"></h3><span class="ag-step"></span><span class="ag-score"></span></div>
          <div class="ag-task"></div>
          <div class="ag-board"><svg viewBox="0 0 ${W} ${H}" width="100%" aria-label="drawing board">
            <defs>
              <marker id="ag-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#16A34A"/></marker>
              <marker id="ag-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#DC2626"/></marker>
              <marker id="ag-live" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2563EB"/></marker>
              <filter id="ag-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
            </defs><g class="ag-layer"></g></svg></div>
          <div class="ag-feedback"></div>
          <div class="ag-controls">
            <button type="button" class="ag-hint">💡 Hint</button>
            <button type="button" class="ag-show">👀 Show answer</button>
            <button type="button" class="ag-restart">↺ Restart problem</button>
            <button type="button" class="ag-next" hidden>Next step ▶</button>
          </div>
          <p class="ag-help">How to play: <b>press</b> on a lone pair atom or the <b>middle of a bond</b>, <b>drag</b>, and let go on the atom (or bond) that receives the electrons. On a phone you can also <b>tap the start, then tap the end</b>. +10 first try · +5 after a mistake · −3 per hint.</p>
        </div>
      </div>`;
    svg = el.querySelector('svg'); g.layer = el.querySelector('.ag-layer');
    $('.ag-list').addEventListener('click', e => { const b = e.target.closest('.ag-prob'); if (b) load(b.dataset.id); });
    $('.ag-hint').onclick = () => {
      const f = frame(), i = f.arrows.findIndex((a, k) => !g.solved.includes(k)); if (i < 0) return;
      g.hint = g.hint && g.hint.i === i ? { i, level: 2 } : { i, level: 1 };
      $('.ag-feedback').className = 'ag-feedback'; $('.ag-feedback').innerHTML = g.hint.level === 1 ? '💡 The glowing spot is where the next arrow <b>starts</b>. (Press Hint again to see where it ends.)' : '💡 The red ring is where it <b>ends</b>.';
      draw();
    };
    $('.ag-show').onclick = () => { const f = frame(); g.solved = f.arrows.map((_, k) => k); g.hint = null; stepSolved(true); };
    $('.ag-restart').onclick = () => load(P.id);
    $('.ag-next').onclick = next;
    bindPointer();
    const first = (location.hash || '').slice(1);
    P.id = have(first) ? first : 'electrophilic-addition';
    list(); load(P.id);
  }
  function init() { const el = document.getElementById('arrow-game'); if (el && window.MECH2D_SCENES) build(el); }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
