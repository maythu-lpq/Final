/**
 * problems.js — Textbook Study Problems (pages/problems.html).
 * "Predict the product" practice for end-of-chapter problems (window.STUDY_PROBLEMS).
 * Structures are drawn from SMILES with the vendored SmilesDrawer library (assets/vendor, MIT).
 * Pick an answer → right/wrong, then the intermediate, the reason, the wiki source and a link
 * to practise the arrows in the Arrow-Pushing Game.
 */
(function () {
  const SAVE = 'ochem_study_problems';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = () => { try { return JSON.parse(localStorage.getItem(SAVE) || '{}'); } catch (e) { return {}; } };
  const remember = (k, v) => { const s = store(); s[k] = v; try { localStorage.setItem(SAVE, JSON.stringify(s)); } catch (e) { /* ignore */ } };
  let drawer = null, set = null, idx = 0, root = null;

  // stable shuffle per part (same order every visit, but the answer is not always first)
  function order(part) {
    // mulberry32 seeded by the part id: a fixed but well-mixed order for each part
    let a = (set.id + part.p).split('').reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0, 2166136261);
    const rnd = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const o = [...Array(part.options.length).keys()];
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    return o;
  }

  function draw(el, smiles) {
    if (!drawer) { el.innerHTML = `<code>${esc(smiles)}</code>`; return; }
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    drawer.draw(smiles, 'svg', theme, svg => { el.innerHTML = ''; svg.removeAttribute('width'); svg.removeAttribute('height'); el.appendChild(svg); },
      () => { el.innerHTML = `<code>${esc(smiles)}</code>`; });
  }

  function render() {
    const part = set.parts[idx], key = set.id + part.p, done = store();
    const tabs = set.parts.map((p, i) => {
      const r = done[set.id + p.p];
      return `<button type="button" class="sp-tab${i === idx ? ' on' : ''}${r === true ? ' ok' : r === false ? ' bad' : ''}" data-i="${i}">(${esc(p.p)})</button>`;
    }).join('');
    const score = set.parts.filter(p => done[set.id + p.p] === true).length;
    const sets = window.STUDY_PROBLEMS.map(x => `<button type="button" class="sp-set${x === set ? ' on' : ''}" data-id="${esc(x.id)}">${esc(x.title)}</button>`).join('');
    const mode = set.mode || 'product';
    const right = mode === 'product' ? '<div class="sp-q">?</div>'
      : `<figure class="sp-mol"><div class="sp-draw" data-smiles="${esc(part.target)}"></div><figcaption>${esc(part.targetName || '')}${part.targetTag ? ` <span class="sp-tag">${esc(part.targetTag)}</span>` : ''}</figcaption></figure>`;
    const arrowTop = mode === 'reagent' ? '<b>? reagents ?</b>' : (part.reagents || [])[0] || '';
    const arrowBottom = mode === 'reagent' ? '' : (part.reagents || []).slice(1).join('<br>');
    const pick = mode === 'reagent' ? 'Choose the reagent(s):' : mode === 'mechanism' ? 'Which mechanism explains this?' : 'Choose the major product:';
    root.innerHTML = `
      <div class="sp-sets">${sets}</div>
      <div class="sp-head"><h3>${esc(set.title)} <small>(Wade, ${esc(set.chapter)})</small></h3><span class="sp-score">✅ ${score} / ${set.parts.length}</span></div>
      <p class="sp-task">${esc(set.task)}</p>
      <div class="sp-tabs">${tabs}</div>
      <div class="sp-rxn">
        <div class="sp-part">(${part.p})</div>
        <figure class="sp-mol sp-start"><div class="sp-draw" data-smiles="${esc(part.start)}"></div><figcaption>${esc(part.startName)}</figcaption></figure>
        <div class="sp-arrow"><span>${arrowTop}</span><i></i><span>${arrowBottom}</span></div>
        ${right}
      </div>
      <p class="sp-pick">${pick}</p>
      <div class="sp-options${mode === 'product' ? '' : ' sp-text'}">${order(part).map(k => {
        const [smi, name, tag] = part.options[k];
        if (mode !== 'product') return `<button type="button" class="sp-opt sp-opt-text" data-k="${k}"><span class="sp-letter">${'ABCD'[order(part).indexOf(k)]}</span><span>${smi}</span></button>`;
        return `<button type="button" class="sp-opt" data-k="${k}"><div class="sp-draw" data-smiles="${esc(smi)}"></div>
          ${tag ? `<span class="sp-tag">${esc(tag)}</span>` : ''}<span class="sp-name">${esc(name)}</span></button>`;
      }).join('')}</div>
      <div class="sp-result" hidden></div>
      <div class="sp-nav"><button type="button" class="sp-prev">◀ Previous</button><button type="button" class="sp-next">Next ▶</button></div>`;
    root.querySelectorAll('.sp-draw').forEach(el => draw(el, el.dataset.smiles));
    root.querySelector('.sp-sets').onclick = e => { const b = e.target.closest('.sp-set'); if (b) { set = window.STUDY_PROBLEMS.find(x => x.id === b.dataset.id); idx = 0; history.replaceState(null, '', '#' + set.id); render(); } };
    root.querySelector('.sp-tabs').onclick = e => { const b = e.target.closest('.sp-tab'); if (b) { idx = +b.dataset.i; render(); } };
    root.querySelector('.sp-prev').onclick = () => { idx = (idx - 1 + set.parts.length) % set.parts.length; render(); };
    root.querySelector('.sp-next').onclick = () => { idx = (idx + 1) % set.parts.length; render(); };
    root.querySelector('.sp-options').onclick = e => {
      const b = e.target.closest('.sp-opt'); if (!b || root.querySelector('.sp-options').classList.contains('answered')) return;
      const k = +b.dataset.k, right = k === part.answer;
      root.querySelector('.sp-options').classList.add('answered');
      root.querySelectorAll('.sp-opt').forEach(o => { if (+o.dataset.k === part.answer) o.classList.add('right'); });
      if (!right) b.classList.add('wrong');
      if (done[key] === undefined) remember(key, right);
      const res = root.querySelector('.sp-result');
      res.hidden = false; res.className = 'sp-result ' + (right ? 'ok' : 'bad');
      const page = part.source ? `${part.source}.html` : '';
      res.innerHTML = `<p class="sp-verdict">${right ? '✅ Correct!' : '❌ Not quite — the green one is the major product.'}</p>
        ${part.intermediate ? `<p><b>Key intermediate:</b> ${part.intermediate}</p>` : ''}
        <p><b>Why:</b> ${part.why}</p>
        <div class="sp-links">${part.source ? `<a class="source-tag" href="${esc(page)}">📖 wiki/${esc(part.source)}.md</a>` : `<span class="source-tag sp-nowiki">⚠️ Not in the wiki yet (Ch 9 · Alkynes)</span>`}
        ${part.practice ? `<a class="source-tag sp-practice" href="arrow-game.html#${esc(part.practice)}">🎯 Practise the arrows</a>` : ''}</div>`;
      const sc = store(); root.querySelector('.sp-score').textContent = `✅ ${set.parts.filter(p => sc[set.id + p.p] === true).length} / ${set.parts.length}`;
      root.querySelector(`.sp-tab[data-i="${idx}"]`).classList.add(right ? 'ok' : 'bad');
    };
  }

  function init() {
    root = document.getElementById('study-problems');
    if (!root || !window.STUDY_PROBLEMS) return;
    try { if (window.SmiDrawer) drawer = new window.SmiDrawer({ width: 260, height: 170, bondThickness: 1.4, fontSizeLarge: 9, fontSizeSmall: 6, padding: 12, compactDrawing: false }); } catch (e) { drawer = null; }
    const want = (location.hash || '').slice(1);
    set = window.STUDY_PROBLEMS.find(s => s.id === want.split('-').slice(0, 2).join('-')) || window.STUDY_PROBLEMS[0];
    window.addEventListener('hashchange', () => { const w = location.hash.slice(1); const n = window.STUDY_PROBLEMS.find(s => s.id === w); if (n && n !== set) { set = n; idx = 0; render(); } });
    const p = set.parts.findIndex(x => want === `${set.id}-${x.p}`); if (p >= 0) idx = p;
    render();
    // redraw structures in the right colours when the theme changes
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
