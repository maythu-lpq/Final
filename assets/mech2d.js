/**
 * mech2d.js — animated 2D skeletal (zigzag / bond-line) mechanisms. Vanilla JS + SVG.
 * For each step: (1) the atom that gives electrons glows yellow and the atom being
 * attacked gets a red ring, (2) the curved arrows draw themselves one by one,
 * (3) atoms move to their new places while old bonds fade and new bonds appear.
 * Scenes: assets/mech2d-data.js (window.MECH2D_SCENES). Usage: <div class="mech2d" data-scene="sn2"></div>
 */
(function () {
  const W = 640, H = 270;
  const T_ARROWS = 1500, T_HOLD = 900, T_MOVE = 1400, T_END = 2600;
  const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SUB = s => esc(s).replace(/([A-Za-z\)])(\d+)/g, (m, a, d) => `${a}<tspan baseline-shift="sub" font-size="70%">${d}</tspan>`);
  const COLOR = t => /^(H?O|OH|H2O|HO)/.test(t) ? '#DC2626' : /^(Br|Cl|I)/.test(t) ? '#B45309' : /^(B|BH)/.test(t) ? '#C2410C' :
    /^(\[M\]|Os|Mn|Hg)/.test(t) ? '#0D9488' : 'var(--text)';
  let uid = 0;

  function Mech(el, scene) {
    this.el = el; this.s = scene; this.id = 'm2d' + (++uid);
    this.step = 0; this.phase = 'arrows'; this.clock = 0;
    this.playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.build();
    this.last = performance.now();
    const loop = now => { this.tick(now); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  Mech.prototype.build = function () {
    const n = this.s.frames.length;
    this.el.innerHTML = `
      <div class="m2d-stage"><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(this.s.title)}">
        <defs>
          <marker id="${this.id}-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#DC2626"/></marker>
          <filter id="${this.id}-g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
        </defs><g class="m2d-layer"></g></svg>
        <div class="m2d-key"><span><i class="k-src"></i>electrons come from here</span><span><i class="k-tgt"></i>atom being attacked</span><span><i class="k-arr"></i>electron flow</span></div>
      </div>
      <div class="mol3d-caption"><span class="mol3d-step"></span><span class="mol3d-text"></span></div>
      <div class="mol3d-controls">
        <button data-a="prev" title="Previous step">◀</button>
        <button data-a="play" class="mol3d-play"></button>
        <button data-a="next" title="Next step">▶</button>
        <button data-a="restart" title="Restart">↺</button>
        <div class="mol3d-dots">${Array.from({ length: n }, (_, i) => `<b data-i="${i}"></b>`).join('')}</div>
      </div>`;
    this.layer = this.el.querySelector('.m2d-layer');
    this.el.querySelector('.mol3d-controls').addEventListener('click', e => {
      const b = e.target.closest('button,b'); if (!b) return;
      if (b.dataset.i !== undefined) return this.go(+b.dataset.i);
      const a = b.dataset.a;
      if (a === 'play') this.playing = !this.playing;
      if (a === 'next') this.go(Math.min(this.step + 1, n - 1));
      if (a === 'prev') this.go(Math.max(this.step - 1, 0));
      if (a === 'restart') { this.go(0); this.playing = true; }
      this.ui();
    });
    this.ui();
  };

  Mech.prototype.go = function (i) { this.step = i; this.phase = 'arrows'; this.clock = 0; this.ui(); };
  Mech.prototype.ui = function () {
    const f = this.s.frames[this.step];
    this.el.querySelector('.mol3d-step').textContent = `Step ${this.step + 1}/${this.s.frames.length}`;
    this.el.querySelector('.mol3d-text').innerHTML = f.caption;
    this.el.querySelector('.mol3d-play').textContent = this.playing ? '❚❚ Pause' : '▶ Play';
    this.el.querySelectorAll('.mol3d-dots b').forEach((b, i) => b.classList.toggle('on', i === this.step));
  };

  Mech.prototype.tick = function (now) {
    const dt = Math.min(now - this.last, 60); this.last = now;
    const last = this.step === this.s.frames.length - 1;
    const hasArrows = (this.s.frames[this.step].arrows || []).length > 0;
    if (this.playing) {
      this.clock += dt;
      if (this.phase === 'arrows' && (this.clock > T_ARROWS || !hasArrows)) { this.phase = 'hold'; this.clock = 0; }
      else if (this.phase === 'hold' && this.clock > (last ? T_END : T_HOLD)) {
        this.clock = 0;
        if (last) { this.step = 0; this.phase = 'arrows'; this.ui(); } else this.phase = 'move';
      } else if (this.phase === 'move' && this.clock > T_MOVE) { this.step++; this.phase = 'arrows'; this.clock = 0; this.ui(); }
    } else if (this.phase === 'move') { this.phase = 'hold'; }
    this.draw();
  };

  Mech.prototype.draw = function () {
    const F = this.s.frames, A = F[this.step], moving = this.phase === 'move' && this.step < F.length - 1;
    const B = moving ? F[this.step + 1] : A, k = moving ? ease(Math.min(this.clock / T_MOVE, 1)) : 0;
    const arrowP = this.phase === 'arrows' ? Math.min(this.clock / T_ARROWS, 1) : 1;
    const arrowAlpha = moving ? 1 - Math.min(1, k * 2.5) : 1;

    // atoms: interpolate positions, fade in/out
    const atoms = {};
    new Set([...Object.keys(A.atoms), ...Object.keys(B.atoms)]).forEach(id => {
      const a = A.atoms[id], b = B.atoms[id];
      const pa = a || b, pb = b || a;
      atoms[id] = { x: lerp(pa.x, pb.x, k), y: lerp(pa.y, pb.y, k), t: (k > 0.5 ? pb : pa).t ?? '',
        c: k > 0.5 ? (b ? b.c : null) : (a ? a.c : null), lp: (k > 0.5 ? pb : pa).lp || 0,
        al: a && b ? 1 : a ? 1 - k : k };
    });
    const R = a => (a.t ? 10 + Math.max(0, a.t.replace(/\d/g, '').length - 1) * 4 : 2);
    let svg = '';

    // highlights (only while arrows are shown)
    if (arrowAlpha > 0.05) (A.arrows || []).forEach(([from, to], i) => {
      const start = Math.min(1, Math.max(0, (arrowP * (A.arrows.length + 0.5) - i)));
      if (start <= 0) return;
      const src = this.point(from, atoms), tgt = this.point(to, atoms);
      if (src) svg += `<circle cx="${src.x}" cy="${src.y}" r="16" fill="#FDE047" opacity="${0.75 * arrowAlpha}" filter="url(#${this.id}-g)"/>`;
      if (tgt && atoms[to]) svg += `<circle cx="${tgt.x}" cy="${tgt.y}" r="${R(atoms[to]) + 8}" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3" opacity="${arrowAlpha}"><animate attributeName="r" values="${R(atoms[to]) + 7};${R(atoms[to]) + 11};${R(atoms[to]) + 7}" dur="1s" repeatCount="indefinite"/></circle>`;
    });

    // bonds: union of both frames, cross-faded
    const key = b => [b[0], b[1]].sort().join('|');
    const map = {};
    (A.bonds || []).forEach(b => { map[key(b)] = { A: b, B: null }; });
    (B.bonds || []).forEach(b => { (map[key(b)] = map[key(b)] || { A: null, B: null }).B = b; });
    Object.values(map).forEach(({ A: ba, B: bb }) => {
      const b = (k > 0.5 ? bb : ba) || ba || bb;
      const al = moving ? (ba && bb ? 1 : ba ? 1 - k : k) : (ba ? 1 : 0);
      const p = atoms[b[0]], q = atoms[b[1]];
      if (!p || !q || al < 0.02) return;
      svg += this.bond(p, q, b[2] || 1, b[3] || '', al * Math.min(p.al, q.al), R);
    });

    // neighbour directions (for lone-pair placement)
    const nbr = {};
    Object.values(map).forEach(({ A: ba, B: bb }) => {
      const b = (k > 0.5 ? bb : ba) || ba || bb, p = atoms[b[0]], q = atoms[b[1]];
      if (!p || !q || !(k > 0.5 ? bb : ba)) return;
      const L = Math.hypot(q.x - p.x, q.y - p.y) || 1;
      (nbr[b[0]] = nbr[b[0]] || []).push([(q.x - p.x) / L, (q.y - p.y) / L]);
      (nbr[b[1]] = nbr[b[1]] || []).push([(p.x - q.x) / L, (p.y - q.y) / L]);
    });
    // atoms
    Object.entries(atoms).forEach(([id, a]) => {
      if (a.al < 0.02) return;
      const op = `opacity="${a.al}"`;
      if (a.t) svg += `<text x="${a.x}" y="${a.y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="${COLOR(a.t)}" class="m2d-lbl" ${op}>${SUB(a.t)}</text>`;
      if (a.c) {
        const neg = /−|-/.test(a.c), col = neg ? '#2563EB' : '#DC2626', cx = a.x + R(a) + 5, cy = a.y - 13;
        svg += `<g ${op}><circle cx="${cx}" cy="${cy}" r="8" fill="var(--surface)" stroke="${col}" stroke-width="1.3"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="${a.c.length > 1 ? 9 : 12}" font-weight="700" fill="${col}">${esc(a.c.replace('-', '−'))}</text></g>`;
      }
      // put lone pairs on the sides that point away from this atom's bonds
      const dirs = nbr[id] || [];
      const spots = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([ox, oy]) => ({ ox, oy,
        score: dirs.length ? Math.min(...dirs.map(([dx, dy]) => Math.acos(Math.max(-1, Math.min(1, ox * dx + oy * dy))))) : 0 }))
        .sort((p, q) => q.score - p.score);
      spots.slice(0, a.lp).forEach(({ ox, oy }) => {
        const cx = a.x + ox * (R(a) + 4), cy = a.y + 1 + oy * (R(a) + 2), px = oy ? 3 : 0, py = ox ? 3 : 0;
        svg += `<g ${op}><circle cx="${cx - px}" cy="${cy - py}" r="1.9" fill="#CA8A04"/><circle cx="${cx + px}" cy="${cy + py}" r="1.9" fill="#CA8A04"/></g>`;
      });
    });

    // texts (reagent labels, ‡, +)
    const texts = k > 0.5 ? (B.texts || []) : (A.texts || []);
    texts.forEach(t => { svg += `<text x="${t.x}" y="${t.y}" text-anchor="middle" font-size="${t.size || 14}" font-weight="600" fill="${t.color || '#64748B'}">${SUB(t.t)}</text>`; });

    // curved arrows, drawn one after another
    if (arrowAlpha > 0.02) (A.arrows || []).forEach(([from, to, bend], i) => {
      const prog = Math.min(1, Math.max(0, arrowP * (A.arrows.length + 0.5) - i));
      if (prog <= 0) return;
      const d = this.arrowPath(from, to, bend, atoms, R);
      if (!d) return;
      svg += `<path d="${d}" fill="none" stroke="#DC2626" stroke-width="2.4" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - prog}" opacity="${arrowAlpha}" ${prog > 0.97 ? `marker-end="url(#${this.id}-a)"` : ''}/>`;
    });
    this.layer.innerHTML = svg;
  };

  Mech.prototype.point = function (ref, atoms) {
    if (atoms[ref]) return atoms[ref];
    const [p, q] = String(ref).split('-');
    return atoms[p] && atoms[q] ? { x: (atoms[p].x + atoms[q].x) / 2, y: (atoms[p].y + atoms[q].y) / 2 } : null;
  };

  Mech.prototype.arrowPath = function (from, to, bend, atoms, R) {
    const p = this.point(from, atoms), q = this.point(to, atoms); if (!p || !q) return '';
    const sg = bend === -1 ? -1 : 1;
    const [fa, fb] = String(from).split('-');
    if (atoms[fa] && atoms[fb] && (to === fa || to === fb)) {         // bond breaks toward one of its own atoms
      const t = atoms[to], o = atoms[to === fa ? fb : fa], bx = t.x - o.x, by = t.y - o.y, bl = Math.hypot(bx, by) || 1;
      const nx = -by / bl * sg, ny = bx / bl * sg;
      return `M ${p.x + nx * 5} ${p.y + ny * 5} Q ${p.x + nx * 40 + bx / bl * 8} ${p.y + ny * 40 + by / bl * 8} ${t.x + nx * (R(t) + 7) + bx / bl * 3} ${t.y + ny * (R(t) + 7) + by / bl * 3}`;
    }
    const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const s0 = atoms[from] ? R(atoms[from]) + 5 : 5, e0 = atoms[to] ? R(atoms[to]) + 7 : 6;
    const sx = p.x + ux * s0, sy = p.y + uy * s0, ex = q.x - ux * e0, ey = q.y - uy * e0;
    const b = sg * Math.max(26, L * 0.32);
    return `M ${sx} ${sy} Q ${(sx + ex) / 2 - uy * b} ${(sy + ey) / 2 + ux * b} ${ex} ${ey}`;
  };

  Mech.prototype.bond = function (a, b, order, style, al, R) {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const x1 = a.x + ux * R(a), y1 = a.y + uy * R(a), x2 = b.x - ux * R(b), y2 = b.y - uy * R(b);
    const g = s => `<g opacity="${al}">${s}</g>`;
    if (style === 'wedge') return g(`<polygon points="${x1},${y1} ${x2 + nx * 5},${y2 + ny * 5} ${x2 - nx * 5},${y2 - ny * 5}" fill="var(--text)"/>`);
    if (style === 'dash') {
      let s = ''; for (let i = 1; i <= 6; i++) { const f = i / 6, w = 5 * f, mx = x1 + (x2 - x1) * f, my = y1 + (y2 - y1) * f;
        s += `<line x1="${mx + nx * w}" y1="${my + ny * w}" x2="${mx - nx * w}" y2="${my - ny * w}" stroke="var(--text)" stroke-width="1.6"/>`; }
      return g(s);
    }
    const dash = style === 'partial' ? ' stroke-dasharray="5 5"' : '';
    let s = '';
    const offs = order === 2 ? [[0, 0], [1, 6]] : order === 3 ? [[-1, 5], [0, 0], [1, 5]] : [[0, 0]];
    offs.forEach(([side, o]) => {
      // second line of a double bond is drawn slightly shorter, on one side (textbook style)
      const sh = side ? 0.15 : 0, xa = x1 + (x2 - x1) * sh, ya = y1 + (y2 - y1) * sh, xb = x2 - (x2 - x1) * sh, yb = y2 - (y2 - y1) * sh;
      const off = side * o;
      s += `<line x1="${xa + nx * off}" y1="${ya + ny * off}" x2="${xb + nx * off}" y2="${yb + ny * off}" stroke="var(--text)" stroke-width="2.2" stroke-linecap="round"${dash}/>`;
    });
    return g(s);
  };

  function init() {
    document.querySelectorAll('.mech2d[data-scene]').forEach(el => {
      const sc = (window.MECH2D_SCENES || {})[el.dataset.scene];
      if (sc && !el._m2d) el._m2d = new Mech(el, sc);
    });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
