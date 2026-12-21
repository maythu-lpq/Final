/**
 * nomenclature.js — Nomenclature Practice (pages/nomenclature.html).
 * Items: window.NOMENCLATURE_ITEMS (assets/nomenclature-data.js, built and RDKit-checked by tools/nomenclature/build_data.py).
 * Three modes:
 *   name      — see the structure, choose the correct IUPAC name (wrong names = typical mistakes)
 *   structure — see the name, choose the correct structure (wrong structures = isomers)
 *   type      — see the structure, type the name (new or old number style and common names are accepted)
 * After each answer: right/wrong, the correct name, the common name and the naming rule (from wiki/nomenclature.md).
 */
(function () {
  const SAVE = 'ochem_nomenclature';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = () => { try { return JSON.parse(localStorage.getItem(SAVE) || '{}'); } catch (e) { return {}; } };
  const save = s => { try { localStorage.setItem(SAVE, JSON.stringify(s)); } catch (e) { /* ignore */ } };
  const MODES = [['name', '🏷️ Name it', 'Structure → choose the name'], ['structure', '🔍 Pick the structure', 'Name → choose the structure'], ['type', '⌨️ Type the name', 'Structure → type the name']];
  let drawer = null, root = null, items = [], list = [], idx = 0, mode = 'name', topic = 'all', level = 'all', answered = false;

  // stable, well-mixed option order per item + mode (answer is not always first)
  function shuffle(n, seed) {
    let a = seed.split('').reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0, 2166136261);
    const rnd = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const o = [...Array(n).keys()];
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    return o;
  }

  function draw(el, smiles) {
    if (!drawer) { el.innerHTML = `<code>${esc(smiles)}</code>`; return; }
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    drawer.draw(smiles, 'svg', theme, svg => { el.innerHTML = ''; svg.removeAttribute('width'); svg.removeAttribute('height'); el.appendChild(svg); },
      () => { el.innerHTML = `<code>${esc(smiles)}</code>`; });
  }

  // "But-2-ene", "but 2 ene", "2–butene" … → one comparable form
  const normName = s => String(s).toLowerCase().normalize('NFKC')
    .replace(/[‐‑‒–—−]/g, '-').replace(/[′’']/g, "'").replace(/\s+/g, '').replace(/[()]/g, '').replace(/,+/g, ',');
  const accepted = it => [it.name, ...(it.accept || []), ...(it.common ? [it.common] : [])].map(normName);

  function filtered() {
    const l = items.filter(i => (topic === 'all' || i.topic === topic) && (level === 'all' || (i.level || 'easy') === level));
    return l.length ? l : items.filter(i => topic === 'all' || i.topic === topic);
  }
  function scoreKey(it) { return `${mode}:${it.id}`; }

  function render() {
    list = filtered(); if (idx >= list.length) idx = 0;
    const it = list[idx], done = store();
    answered = false;
    const right = list.filter(x => done[scoreKey(x)] === true).length;
    const topics = [['all', 'All topics']].concat(Object.entries(window.NOMENCLATURE_TOPICS || {}));
    const LV = { easy: '🟢 Easy', medium: '🟡 Medium', hard: '🔴 Hard' };
    const levels = [['all', 'All levels']].concat(Object.keys(window.NOMENCLATURE_LEVELS || LV).map(k => [k, LV[k] || k]));
    const cnt = k => items.filter(i => (topic === 'all' || i.topic === topic) && (k === 'all' || (i.level || 'easy') === k)).length;
    let body = '';
    if (mode === 'structure') {
      const ord = shuffle(4, it.id + mode), smis = [it.smiles, ...it.wrongSmiles];
      body = `<p class="nm-ask">Which structure is <b class="notranslate">${esc(it.name)}</b>?</p>
        <div class="nm-grid">${ord.map((k, i) => `<button type="button" class="nm-opt nm-mol-opt" data-k="${k}"><span class="sp-letter">${'ABCD'[i]}</span><div class="nm-draw" data-smiles="${esc(smis[k])}"></div></button>`).join('')}</div>`;
    } else {
      body = `<div class="nm-mol"><div class="nm-draw nm-big" data-smiles="${esc(it.smiles)}"></div></div>`;
      if (mode === 'name') {
        const ord = shuffle(4, it.id + mode), names = [it.name, ...it.wrong];
        body += `<p class="nm-ask">Choose the correct IUPAC name:</p>
          <div class="nm-list">${ord.map((k, i) => `<button type="button" class="nm-opt" data-k="${k}"><span class="sp-letter">${'ABCD'[i]}</span><span class="notranslate">${esc(names[k])}</span></button>`).join('')}</div>`;
      } else {
        body += `<p class="nm-ask">Type the IUPAC name (e.g. <span class="notranslate">but-2-ene</span> or <span class="notranslate">2-butene</span>):</p>
          <form class="nm-type"><input type="text" class="nm-input notranslate" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="name…">
          <button type="submit" class="nm-check">Check</button><button type="button" class="nm-giveup">Show answer</button></form>`;
      }
    }
    root.innerHTML = `
      <div class="nm-modes">${MODES.map(([m, t, d]) => `<button type="button" class="nm-mode${m === mode ? ' on' : ''}" data-m="${m}" title="${esc(d)}">${t}</button>`).join('')}</div>
      <div class="sp-sets nm-topics">${topics.map(([k, t]) => `<button type="button" class="sp-set${k === topic ? ' on' : ''}" data-t="${k}">${esc(t)}</button>`).join('')}</div>
      <div class="sp-sets nm-levels">${levels.map(([k, t]) => `<button type="button" class="sp-set${k === level ? ' on' : ''}" data-l="${k}"${cnt(k) ? '' : ' disabled'}>${esc(t)} <small>(${cnt(k)})</small></button>`).join('')}</div>
      <div class="sp-head"><h3>${esc((window.NOMENCLATURE_TOPICS || {})[it.topic] || '')} <span class="nm-lv nm-lv-${it.level || 'easy'}">${esc(LV[it.level || 'easy'])}</span> <small>· <span class="nm-count">Question ${idx + 1} of ${list.length}</span></small></h3><span class="sp-score">✅ ${right} / ${list.length}</span></div>
      <div class="nm-card">${body}</div>
      <div class="sp-result" hidden></div>
      <div class="sp-nav"><button type="button" class="sp-prev">◀ Previous</button><button type="button" class="nm-random">🔀 Random</button><button type="button" class="sp-next">Next ▶</button></div>`;
    root.querySelectorAll('.nm-draw').forEach(el => draw(el, el.dataset.smiles));
    root.querySelector('.nm-modes').onclick = e => { const b = e.target.closest('.nm-mode'); if (b) { mode = b.dataset.m; render(); } };
    root.querySelector('.nm-topics').onclick = e => { const b = e.target.closest('.sp-set'); if (b) { topic = b.dataset.t; idx = 0; render(); } };
    root.querySelector('.nm-levels').onclick = e => { const b = e.target.closest('.sp-set'); if (b && !b.disabled) { level = b.dataset.l; idx = 0; render(); } };
    root.querySelector('.sp-prev').onclick = () => { idx = (idx - 1 + list.length) % list.length; render(); };
    root.querySelector('.sp-next').onclick = () => { idx = (idx + 1) % list.length; render(); };
    root.querySelector('.nm-random').onclick = () => { idx = Math.floor(Math.random() * list.length); render(); };
    const opts = root.querySelector('.nm-list, .nm-grid');
    if (opts) opts.onclick = e => { const b = e.target.closest('.nm-opt'); if (b && !answered) finish(it, +b.dataset.k === 0, b); };
    const form = root.querySelector('.nm-type');
    if (form) {
      const inp = form.querySelector('.nm-input'); setTimeout(() => inp.focus(), 50);
      form.onsubmit = e => { e.preventDefault(); if (answered || !inp.value.trim()) return; finish(it, accepted(it).includes(normName(inp.value)), null, inp.value); };
      form.querySelector('.nm-giveup').onclick = () => { if (!answered) finish(it, false, null, ''); };
    }
  }

  function finish(it, ok, btn, typed) {
    answered = true;
    const s = store(); if (s[scoreKey(it)] === undefined || ok) s[scoreKey(it)] = ok; save(s);
    root.querySelectorAll('.nm-opt').forEach(o => { if (+o.dataset.k === 0) o.classList.add('right'); });
    if (btn && !ok) btn.classList.add('wrong');
    const opts = root.querySelector('.nm-list, .nm-grid'); if (opts) opts.classList.add('answered');
    const inp = root.querySelector('.nm-input'); if (inp) { inp.disabled = true; inp.classList.add(ok ? 'ok' : 'bad'); }
    const others = (it.accept || []).filter(a => a !== it.common);
    const res = root.querySelector('.sp-result');
    res.hidden = false; res.className = 'sp-result ' + (ok ? 'ok' : 'bad');
    res.innerHTML = `<p class="sp-verdict">${ok ? '✅ Correct!' : typed ? '❌ Not quite.' : '❌ Not quite — the green one is correct.'}</p>
      <p><b>IUPAC name:</b> <span class="nm-answer notranslate">${esc(it.name)}</span>${it.common ? ` &nbsp;·&nbsp; <b>Common name:</b> <span class="notranslate">${esc(it.common)}</span>` : ''}</p>
      ${others.length ? `<p class="nm-also"><b>Also accepted:</b> <span class="notranslate">${others.map(esc).join(', ')}</span></p>` : ''}
      <p><b>Why:</b> ${it.why}</p>
      <div class="sp-links"><a class="source-tag" href="../wiki/nomenclature.md" target="_blank">📖 wiki/nomenclature.md</a></div>`;
    const sc = store(); root.querySelector('.sp-score').textContent = `✅ ${list.filter(x => sc[scoreKey(x)] === true).length} / ${list.length}`;
  }

  function init() {
    root = document.getElementById('nomenclature');
    if (!root || !window.NOMENCLATURE_ITEMS) return;
    items = window.NOMENCLATURE_ITEMS;
    try { if (window.SmiDrawer) drawer = new window.SmiDrawer({ width: 240, height: 160, bondThickness: 1.4, fontSizeLarge: 9, fontSizeSmall: 6, padding: 14, compactDrawing: false }); } catch (e) { drawer = null; }
    const h = (location.hash || '').slice(1);
    if (MODES.some(m => m[0] === h)) mode = h;
    document.addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowRight') root.querySelector('.sp-next')?.click();
      if (e.key === 'ArrowLeft') root.querySelector('.sp-prev')?.click();
    });
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
