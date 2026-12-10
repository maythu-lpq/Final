/**
 * mol3d.js — tiny 3D ball-and-stick animator (vanilla JS, no libraries).
 * Animates atoms between keyframes of a reaction and shows electron flow
 * (moving electron pairs) along the curved-arrow paths.
 * Scenes live in assets/mol3d-data.js (window.MOL3D_SCENES).
 * Usage: <div class="mol3d" data-scene="anti-addition"></div>
 */
(function () {
  const EL = {
    H:  { r: 0.27, c: '#F8FAFC', e: '#94A3B8' },
    C:  { r: 0.42, c: '#475569', e: '#1E293B' },
    O:  { r: 0.40, c: '#EF4444', e: '#991B1B' },
    Br: { r: 0.56, c: '#B45309', e: '#78350F' },
    B:  { r: 0.40, c: '#FDBA74', e: '#C2410C' },
    M:  { r: 0.66, c: '#0D9488', e: '#134E4A' },
    R:  { r: 0.48, c: '#8B5CF6', e: '#4C1D95' },
    S:  { r: 0.50, c: '#FACC15', e: '#A16207' },
    N:  { r: 0.40, c: '#3B82F6', e: '#1E3A8A' },
    Mg: { r: 0.60, c: '#22C55E', e: '#166534' },
    Me: { r: 0.50, c: '#94A3B8', e: '#334155' },
    Et: { r: 0.54, c: '#A78BFA', e: '#5B21B6' },
    Pr: { r: 0.54, c: '#34D399', e: '#065F46' }
  };
  const HOLD = 1700, MOVE = 1600;               // ms per keyframe hold / transition
  const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* Resolve one keyframe: heavy-atom positions + substituents given relative to a parent atom */
  function resolve(frame, prev) {
    const pos = {};
    Object.entries(frame.atoms || {}).forEach(([id, p]) => { pos[id] = p.slice(); });
    let guard = 0, pending = Object.entries(frame.subs || {});
    while (pending.length && guard++ < 10) {
      pending = pending.filter(([id, [par, dx, dy, dz]]) => {
        if (!pos[par]) return true;
        pos[id] = [pos[par][0] + dx, pos[par][1] + dy, pos[par][2] + dz];
        return false;
      });
    }
    // atoms not mentioned keep their previous position (hidden or unchanged)
    if (prev) Object.keys(prev).forEach(id => { if (!pos[id]) pos[id] = prev[id].slice(); });
    return pos;
  }

  function Viewer(el, scene) {
    this.el = el; this.scene = scene;
    this.frames = []; let prev = null;
    scene.frames.forEach(f => { prev = resolve(f, prev); this.frames.push(prev); });
    // back-fill positions for atoms that appear only in later frames
    for (let i = this.frames.length - 2; i >= 0; i--)
      Object.keys(this.frames[i + 1]).forEach(id => { if (!this.frames[i][id]) this.frames[i][id] = this.frames[i + 1][id].slice(); });
    // auto-center and auto-scale to fit every frame
    let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    this.frames.forEach(f => Object.values(f).forEach(p => p.forEach((v, j) => { lo[j] = Math.min(lo[j], v); hi[j] = Math.max(hi[j], v); })));
    this.center = lo.map((v, j) => (v + hi[j]) / 2);
    this.extent = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) + 2.2;
    this.step = 0; this.t = 0; this.phase = 'hold'; this.clock = 0;
    this.playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.angle = scene.angle ?? -0.5; this.tilt = scene.tilt ?? 0.32; this.spin = true;
    this.build(); this.resize();
    this.last = performance.now();
    const loop = now => { this.tick(now); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }

  Viewer.prototype.build = function () {
    const s = this.scene;
    this.el.innerHTML = `
      <div class="mol3d-stage">
        <canvas aria-label="3D animated model: ${s.title}"></canvas>
        <div class="mol3d-legend">${(s.legend || []).map(([e, n]) => `<span><i style="background:${EL[e].c};border-color:${EL[e].e}"></i>${n}</span>`).join('')}<span><i class="mol3d-e"></i>electron pair</span></div>
        <div class="mol3d-hint">drag to rotate</div>
      </div>
      <div class="mol3d-caption"><span class="mol3d-step"></span><span class="mol3d-text"></span></div>
      <div class="mol3d-controls">
        <button data-a="prev" title="Previous step">◀</button>
        <button data-a="play" class="mol3d-play"></button>
        <button data-a="next" title="Next step">▶</button>
        <button data-a="restart" title="Restart">↺</button>
        <button data-a="spin" class="mol3d-spin" title="Auto-rotate">⟳ Rotate</button>
        <div class="mol3d-dots">${s.frames.map((_, i) => `<b data-i="${i}"></b>`).join('')}</div>
      </div>`;
    this.canvas = this.el.querySelector('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.el.querySelector('.mol3d-controls').addEventListener('click', e => {
      const b = e.target.closest('button,b'); if (!b) return;
      if (b.dataset.i !== undefined) return this.go(+b.dataset.i);
      const a = b.dataset.a;
      if (a === 'play') this.playing = !this.playing;
      if (a === 'next') this.go(Math.min(this.step + 1, this.frames.length - 1));
      if (a === 'prev') this.go(Math.max(this.step - 1, 0));
      if (a === 'restart') { this.go(0); this.playing = true; }
      if (a === 'spin') this.spin = !this.spin;
      this.ui();
    });
    // drag to rotate
    let drag = null;
    this.canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, a: this.angle, t: this.tilt }; this.canvas.setPointerCapture(e.pointerId); });
    this.canvas.addEventListener('pointermove', e => {
      if (!drag) return;
      this.angle = drag.a + (e.clientX - drag.x) * 0.01;
      this.tilt = Math.max(-1.2, Math.min(1.2, drag.t + (e.clientY - drag.y) * 0.01));
    });
    const end = () => { drag = null; };
    this.canvas.addEventListener('pointerup', end); this.canvas.addEventListener('pointercancel', end);
    window.addEventListener('resize', () => this.resize());
    this.ui();
  };

  Viewer.prototype.go = function (i) { this.step = i; this.phase = 'hold'; this.clock = 0; this.t = 0; this.ui(); };

  Viewer.prototype.ui = function () {
    const f = this.scene.frames[this.step];
    this.el.querySelector('.mol3d-step').textContent = `Step ${this.step + 1}/${this.frames.length}`;
    this.el.querySelector('.mol3d-text').innerHTML = f.caption;
    this.el.querySelector('.mol3d-play').textContent = this.playing ? '❚❚ Pause' : '▶ Play';
    this.el.querySelector('.mol3d-spin').classList.toggle('on', this.spin);
    this.el.querySelectorAll('.mol3d-dots b').forEach((b, i) => b.classList.toggle('on', i === this.step));
  };

  Viewer.prototype.resize = function () {
    const w = this.canvas.clientWidth || 600, h = this.canvas.clientHeight || 340, d = window.devicePixelRatio || 1;
    this.canvas.width = w * d; this.canvas.height = h * d; this.ctx.setTransform(d, 0, 0, d, 0, 0);
    this.w = w; this.h = h;
  };

  Viewer.prototype.tick = function (now) {
    const dt = Math.min(now - this.last, 60); this.last = now;
    if (this.spin) this.angle += dt * 0.00035;
    if (this.playing) {
      this.clock += dt;
      if (this.phase === 'hold' && this.clock > HOLD) {
        this.clock = 0;
        if (this.step < this.frames.length - 1) this.phase = 'move';
        else { this.step = 0; this.ui(); }     // loop back to the start
      } else if (this.phase === 'move') {
        this.t = Math.min(this.clock / MOVE, 1);
        if (this.t >= 1) { this.step++; this.t = 0; this.clock = 0; this.phase = 'hold'; this.ui(); }
      }
    }
    this.draw();
  };

  Viewer.prototype.draw = function () {
    const ctx = this.ctx, s = this.scene, i = this.step;
    const moving = this.phase === 'move' && i < this.frames.length - 1;
    const k = moving ? ease(this.t) : 0;
    const A = this.frames[i], B = moving ? this.frames[i + 1] : A;
    const fA = s.frames[i], fB = moving ? s.frames[i + 1] : fA;
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue('--text').trim() || '#0F172A';

    // camera
    const ca = Math.cos(this.angle), sa = Math.sin(this.angle), ct = Math.cos(this.tilt), st = Math.sin(this.tilt);
    const scale = Math.min(this.w * 0.95, this.h) / this.extent, cx = this.w / 2, cy = this.h / 2;
    this.scale = scale;
    const c0 = this.center;
    const P = q => {
      const p = [q[0] - c0[0], q[1] - c0[1], q[2] - c0[2]];
      const x1 = p[0] * ca - p[1] * sa, y1 = p[0] * sa + p[1] * ca;   // spin about vertical (z) axis
      const z2 = p[2] * ct - y1 * st, y2 = p[2] * st + y1 * ct;       // tilt toward viewer
      const f = 9 / (9 + y2);                                          // perspective
      return { x: cx + x1 * scale * f, y: cy - z2 * scale * f, d: y2, f };
    };
    const pos = {}, scr = {};
    Object.keys(A).forEach(id => {
      const a = A[id], b = B[id] || a;
      pos[id] = [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
      scr[id] = P(pos[id]);
    });
    const vis = (f, id) => !(f.hide || []).includes(id);
    const alpha = id => lerp(vis(fA, id) ? 1 : 0, vis(fB, id) ? 1 : 0, k);

    ctx.clearRect(0, 0, this.w, this.h);
    const items = [];
    // bonds: union of both frames, cross-faded
    const key = b => [b[0], b[1]].sort().join('|');
    const bmap = {};
    (fA.bonds || []).forEach(b => { bmap[key(b)] = { a: b[0], b: b[1], A: b, B: null }; });
    (fB.bonds || []).forEach(b => { const kk = key(b); (bmap[kk] = bmap[kk] || { a: b[0], b: b[1], A: null, B: null }).B = b; });
    Object.values(bmap).forEach(o => {
      const ordA = o.A ? o.A[2] || 1 : 0, ordB = o.B ? o.B[2] || 1 : 0;
      const al = moving ? (o.A && o.B ? 1 : o.A ? 1 - k : k) : (o.A ? 1 : 0);
      if (al <= 0.01 || !scr[o.a] || !scr[o.b]) return;
      const order = moving && k > 0.5 ? (ordB || ordA) : (ordA || ordB);
      const dashed = ((moving && k > 0.5) ? (o.B || o.A) : (o.A || o.B))[3] === 'partial';
      items.push({ d: (scr[o.a].d + scr[o.b].d) / 2 + 0.05, draw: () => this.bond(scr[o.a], scr[o.b], order, dashed, al * Math.min(alpha(o.a), alpha(o.b))) });
    });
    Object.keys(scr).forEach(id => {
      const al = alpha(id); if (al <= 0.01) return;
      items.push({ d: scr[id].d, draw: () => this.atom(scr[id], s.el[id], al) });
    });
    items.sort((p, q) => q.d - p.d).forEach(it => it.draw());

    // charge / partial-charge labels
    const lab = {};
    Object.entries(fA.labels || {}).forEach(([id, t]) => { lab[id + t] = { id, t, a: 1 - (moving ? k : 0) }; });
    if (moving) Object.entries(fB.labels || {}).forEach(([id, t]) => { const kk = id + t; lab[kk] ? (lab[kk].a = 1) : (lab[kk] = { id, t, a: k }); });
    Object.values(lab).forEach(({ id, t, a }) => {
      const p = scr[id]; if (!p || a <= 0.02) return;
      const r = EL[s.el[id]].r * scale * p.f;
      ctx.globalAlpha = a; ctx.font = '700 15px Inter, system-ui, sans-serif'; ctx.textAlign = 'center';
      const color = t.includes('−') || t.includes('-') ? '#2563EB' : '#DC2626';
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(p.x + r * 0.95, p.y - r * 0.95, 10, 0, 7); ctx.fill();
      ctx.fillStyle = color; ctx.fillText(t, p.x + r * 0.95, p.y - r * 0.95 + 5);
      ctx.globalAlpha = 1;
    });

    // electron flow: an electron pair travels along each curved arrow during the transition
    if (moving) (fA.arrows || []).forEach(([from, to]) => {
      const src = from.includes('-') ? from.split('-') : [from];
      const p0 = src.map(id => pos[id]).reduce((m, p) => m.map((v, j) => v + p[j] / src.length), [0, 0, 0]);
      const dst = to.includes('-') ? to.split('-') : [to];
      if (dst.some(id => !pos[id])) return;
      const p2 = dst.map(id => pos[id]).reduce((m, p) => m.map((v, j) => v + p[j] / dst.length), [0, 0, 0]);
      const mid = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2 + 0.6, (p0[2] + p2[2]) / 2 + 0.6];
      const at = u => [0, 1, 2].map(j => (1 - u) * (1 - u) * p0[j] + 2 * (1 - u) * u * mid[j] + u * u * p2[j]);
      const u = Math.min(1, this.t * 1.25);
      ctx.strokeStyle = 'rgba(234,179,8,0.45)'; ctx.lineWidth = 2.5; ctx.setLineDash([4, 4]); ctx.beginPath();
      for (let q = 0; q <= 20; q++) { const sp = P(at(q / 20 * u)); q ? ctx.lineTo(sp.x, sp.y) : ctx.moveTo(sp.x, sp.y); }
      ctx.stroke(); ctx.setLineDash([]);
      const e = P(at(u));
      [-4, 4].forEach(off => {
        const g = ctx.createRadialGradient(e.x + off, e.y, 0, e.x + off, e.y, 9);
        g.addColorStop(0, 'rgba(253,224,71,1)'); g.addColorStop(1, 'rgba(253,224,71,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x + off, e.y, 9, 0, 7); ctx.fill();
        ctx.fillStyle = '#CA8A04'; ctx.beginPath(); ctx.arc(e.x + off, e.y, 2.6, 0, 7); ctx.fill();
      });
    });
    // atom tags (e.g. [M], R) drawn on top
    Object.entries(s.tags || {}).forEach(([id, t]) => {
      const p = scr[id]; if (!p || alpha(id) < 0.3) return;
      ctx.font = '700 12px Inter, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#FFFFFF';
      ctx.fillText(t, p.x, p.y + 4);
    });
    void ink;
  };

  Viewer.prototype.atom = function (p, el, al) {
    const ctx = this.ctx, e = EL[el], r = e.r * this.scale * p.f;
    const g = ctx.createRadialGradient(p.x - r * 0.35, p.y - r * 0.4, r * 0.1, p.x, p.y, r);
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.25, e.c); g.addColorStop(1, e.e);
    ctx.globalAlpha = al; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  };

  Viewer.prototype.bond = function (a, b, order, dashed, al) {
    const ctx = this.ctx, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const w = Math.max(3, this.scale * 0.13) * (a.f + b.f) / 2;
    ctx.globalAlpha = al; ctx.lineCap = 'round';
    const line = off => {
      ctx.beginPath(); ctx.moveTo(a.x + nx * off, a.y + ny * off); ctx.lineTo(b.x + nx * off, b.y + ny * off);
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = w; ctx.stroke();
      ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = w * 0.4; ctx.stroke();
    };
    if (dashed) ctx.setLineDash([5, 6]);
    if (order === 2) { line(-w * 0.75); line(w * 0.75); } else if (order === 3) { line(-w * 1.3); line(0); line(w * 1.3); } else line(0);
    ctx.setLineDash([]); ctx.globalAlpha = 1;
  };

  function init() {
    document.querySelectorAll('.mol3d[data-scene]').forEach(el => {
      const sc = (window.MOL3D_SCENES || {})[el.dataset.scene];
      if (sc && !el._mol3d) el._mol3d = new Viewer(el, sc);
    });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
