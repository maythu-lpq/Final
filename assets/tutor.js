/**
 * assets/tutor.js — Mode B: AI Tutor for photo questions (AGENTS.md Section 8)
 *
 * - The student attaches a photo of a textbook problem (or ticks "Ask AI Tutor").
 * - The photo + the whole wiki/ knowledge base are sent to a vision LLM.
 * - The LLM replies in JSON; this file renders it like a teacher:
 *   numbered steps, each with plain-English text and a curved-arrow (electron-flow)
 *   diagram that draws itself, then the final answer, an exam tip and wiki citations.
 *
 * API keys are NEVER stored in this repository. Either:
 *   (1) set CHAT_CONFIG.proxyUrl in assets/config.js (the proxy keeps the key), or
 *   (2) the student pastes their own key in "AI Tutor settings"; it is saved only
 *       in this browser (localStorage) and sent only to the chosen provider.
 */
(function () {
  const STORE = 'ochem_tutor_settings';
  const DEFAULTS = { provider: 'gemini', model: 'gemini-3.8-flash', key: '', lang: 'English' };
  const MODELS = { gemini: 'gemini-3.8-flash', claude: 'claude-sonnet-5-5' };
  let image = null;          // { mimeType, data(base64), url }
  let wikiText = null;

  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => (typeof markdownToHtml === 'function' ? markdownToHtml(String(s ?? '')) : `<p>${esc(s)}</p>`);

  function settings() {
    try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORE) || '{}') }; } catch (e) { return { ...DEFAULTS }; }
  }
  function saveSettings(s) { try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) { /* private mode */ } }
  const proxyUrl = () => (typeof CHAT_CONFIG !== 'undefined' && CHAT_CONFIG.proxyUrl) || '';

  /* ---------------- wiki context ---------------- */
  async function loadWiki() {
    if (wikiText) return wikiText;
    const pre = window.location.pathname.includes('/pages/') ? '../' : './';
    const idx = await (await fetch(`${pre}wiki/index.md`)).text();
    const files = [...new Set([...idx.matchAll(/\]\(([^)]+\.md)\)/g)].map(m => m[1]))].filter(f => !f.startsWith('http'));
    const parts = [];
    for (const f of files) {
      try { const r = await fetch(`${pre}wiki/${f}`); if (r.ok) parts.push(`===== FILE: wiki/${f} =====\n${await r.text()}`); } catch (e) { /* skip */ }
    }
    wikiText = parts.join('\n\n');
    return wikiText;
  }

  /* ---------------- prompt ---------------- */
  function systemPrompt(wiki, lang) {
    return `You are a kind, clear organic chemistry teacher for a university student.
The student sends a photo of a textbook problem (Wade, Organic Chemistry) and/or a question.

KNOWLEDGE SOURCE: the student's wiki below. Use it as your main source and cite the wiki files you used.
If you need a fact that is NOT in the wiki, you may still teach it, but list it in "notInWiki".

TEACHING STYLE:
- Explain like a teacher at the board: first say what the problem asks, then solve it step by step.
- Simple English (short sentences, explain each technical word once). Write the explanation text in: ${lang}.
  Keep chemical names, reagents and terms (e.g. carbocation, Markovnikov) in English.
- Answer ONLY what the problem/question asks. No unrelated reactions.
- Every mechanism step should have a diagram with curved arrows showing electron flow.

Return ONLY valid JSON (no markdown fences) with this shape:
{
  "problem": "what the photo/question asks, restated in one or two sentences",
  "topic": "main reaction or concept",
  "steps": [
    { "title": "short step title",
      "explain": "2-5 short sentences (markdown allowed: **bold**, lists)",
      "diagram": DIAGRAM or null }
  ],
  "answer": "the final answer (markdown)",
  "tip": "one short exam tip",
  "wiki": [ { "file": "syn-addition.md", "section": "Hydroboration–Oxidation" } ],
  "notInWiki": [ "facts you used that are not in the wiki" ]
}

DIAGRAM format (drawn by the website; coordinates in a 640 x 260 box, y grows downward):
{
  "atoms":  [ { "id": "c1", "t": "C", "x": 120, "y": 130, "charge": "+", "lp": 0 } ],
  "bonds":  [ { "a": "c1", "b": "c2", "order": 2, "style": "normal" } ],
  "arrows": [ { "from": "c1-c2", "to": "h1", "type": "pair", "bend": 1 } ],
  "texts":  [ { "x": 320, "y": 40, "t": "+", "size": 18 } ],
  "rxn":    [ { "x1": 300, "x2": 360, "y": 130, "above": "H2O", "below": "" } ]
}
Rules: "t" is the label (C, H, O, Br, CH3, OH, H2O, BH2, ...). Use "t": "" for a bare skeletal carbon.
"charge" is one of "+", "-", "δ+", "δ-" or omitted. "lp" = number of lone pairs to draw (0-3).
"order" 1, 2 or 3. "style": "normal", "wedge", "dash", or "partial" (forming/breaking bond in a transition state).
Arrow "from"/"to" is an atom id or a bond written "id1-id2". "type": "pair" (two-electron, full head) or "single" (radical, fishhook).
"bend": 1 or -1 chooses which side the arrow curves. Arrows start where the electrons ARE (lone pair atom or bond)
and end where they GO (atom or new bond position). Bonds are about 60 px long. Keep everything inside the box,
leave 30 px margins, and do not let labels overlap. Use subscript digits as plain numbers (H2O) — the site formats them.

===== STUDENT WIKI =====
${wiki}`;
  }

  /* ---------------- providers ---------------- */
  async function callLLM(sys, question, img) {
    const s = settings();
    const proxy = proxyUrl();
    if (proxy) {
      const r = await fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: s.provider, model: s.model, system: sys, text: question, image: img && { mimeType: img.mimeType, data: img.data } }) });
      if (!r.ok) throw new Error(`Proxy error ${r.status}: ${(await r.text()).slice(0, 200)}`);
      const j = await r.json(); return j.text || '';
    }
    if (!s.key) throw new Error('NO_KEY');
    if (s.provider === 'claude') {
      const content = [];
      if (img) content.push({ type: 'image', source: { type: 'base64', media_type: img.mimeType, data: img.data } });
      content.push({ type: 'text', text: question });
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': s.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: s.model || MODELS.claude, max_tokens: 8000, system: sys, messages: [{ role: 'user', content }] })
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error?.message || `Claude API error ${r.status}`);
      return (j.content || []).map(c => c.text || '').join('');
    }
    // Gemini (default)
    const parts = [{ text: question }];
    if (img) parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(s.model || MODELS.gemini)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': s.key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: 'user', parts }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.3 } })
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error?.message || `Gemini API error ${r.status}`);
    return (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
  }

  function parseJSON(text) {
    let t = String(text).trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a >= 0 && b > a) t = t.slice(a, b + 1);
    return JSON.parse(t);
  }

  /* ---------------- electron-flow diagram renderer ---------------- */
  const SUBS = s => esc(s).replace(/([A-Za-z\)])(\d+)/g, (m, a, d) => `${a}<tspan baseline-shift="sub" font-size="70%">${d}</tspan>`);
  const COLOR = t => /^(O|OH|H2O|OR|O-)/.test(t) ? '#DC2626' : /^(N|NH)/.test(t) ? '#2563EB' : /^(Br|Cl|I|F)/.test(t) ? '#B45309' :
    /^(B|BH)/.test(t) ? '#C2410C' : /^(Hg|Os|Mn|Ru|Mo|Zn|Pt|Pd|Ni|\[M\])/.test(t) ? '#0D9488' : 'var(--text)';
  let uid = 0;

  function renderDiagram(d) {
    if (!d || !Array.isArray(d.atoms)) return '';
    const id = `tut${++uid}`;
    const A = {}; d.atoms.forEach(a => { if (a && a.id != null) A[a.id] = { ...a, x: +a.x || 0, y: +a.y || 0, t: a.t ?? '' }; });
    const pt = ref => {
      if (A[ref]) return { x: A[ref].x, y: A[ref].y, atom: A[ref] };
      const [p, q] = String(ref).split('-');
      if (A[p] && A[q]) return { x: (A[p].x + A[q].x) / 2, y: (A[p].y + A[q].y) / 2 };
      return null;
    };
    const R = a => (a.t ? 11 + Math.max(0, a.t.length - 1) * 3 : 3);
    let svg = '';
    // bonds
    (d.bonds || []).forEach(b => {
      const a = A[b.a], c = A[b.b]; if (!a || !c) return;
      const dx = c.x - a.x, dy = c.y - a.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
      const x1 = a.x + ux * R(a), y1 = a.y + uy * R(a), x2 = c.x - ux * R(c), y2 = c.y - uy * R(c);
      const nx = -uy, ny = ux, st = b.style || 'normal';
      if (st === 'wedge') {
        svg += `<polygon points="${x1},${y1} ${x2 + nx * 5},${y2 + ny * 5} ${x2 - nx * 5},${y2 - ny * 5}" fill="var(--text)"/>`;
        return;
      }
      if (st === 'dash') {
        for (let k = 1; k <= 6; k++) { const f = k / 6, w = 5 * f; const mx = x1 + (x2 - x1) * f, my = y1 + (y2 - y1) * f;
          svg += `<line x1="${mx + nx * w}" y1="${my + ny * w}" x2="${mx - nx * w}" y2="${my - ny * w}" stroke="var(--text)" stroke-width="1.6"/>`; }
        return;
      }
      const dash = st === 'partial' ? ' stroke-dasharray="5 5"' : '';
      const ord = Math.max(1, Math.min(3, +b.order || 1));
      const offs = ord === 1 ? [0] : ord === 2 ? [-3, 3] : [-5, 0, 5];
      offs.forEach(o => { svg += `<line x1="${x1 + nx * o}" y1="${y1 + ny * o}" x2="${x2 + nx * o}" y2="${y2 + ny * o}" stroke="var(--text)" stroke-width="2"${dash}/>`; });
    });
    // atoms, charges, lone pairs
    Object.values(A).forEach(a => {
      if (a.t) svg += `<text x="${a.x}" y="${a.y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="${COLOR(a.t)}">${SUBS(a.t)}</text>`;
      if (a.charge) {
        const neg = /-|−/.test(a.charge);
        svg += `<circle cx="${a.x + R(a) + 4}" cy="${a.y - 12}" r="8" fill="none" stroke="${neg ? '#2563EB' : '#DC2626'}" stroke-width="1.3"/>
                <text x="${a.x + R(a) + 4}" y="${a.y - 8}" text-anchor="middle" font-size="${a.charge.length > 1 ? 9 : 12}" font-weight="700" fill="${neg ? '#2563EB' : '#DC2626'}">${esc(a.charge.replace('-', '−'))}</text>`;
      }
      const lp = Math.max(0, Math.min(3, +a.lp || 0));
      [[0, -1], [0, 1], [-1, 0]].slice(0, lp).forEach(([ox, oy]) => {
        const cx = a.x + ox * (R(a) + 3), cy = a.y + oy * (R(a) + 1) + (oy < 0 ? -1 : 2);
        const px = oy ? 3 : 0, py = ox ? 3 : 0;
        svg += `<circle cx="${cx - px}" cy="${cy - py}" r="1.8" fill="#CA8A04"/><circle cx="${cx + px}" cy="${cy + py}" r="1.8" fill="#CA8A04"/>`;
      });
    });
    // reaction arrows and free text
    (d.rxn || []).forEach(r => {
      svg += `<line x1="${r.x1}" y1="${r.y}" x2="${r.x2}" y2="${r.y}" stroke="#64748B" stroke-width="2" marker-end="url(#${id}-rx)"/>`;
      if (r.above) svg += `<text x="${(r.x1 + r.x2) / 2}" y="${r.y - 9}" text-anchor="middle" font-size="12" fill="#64748B">${SUBS(r.above)}</text>`;
      if (r.below) svg += `<text x="${(r.x1 + r.x2) / 2}" y="${r.y + 18}" text-anchor="middle" font-size="12" fill="#64748B">${SUBS(r.below)}</text>`;
    });
    (d.texts || []).forEach(t => { svg += `<text x="${t.x}" y="${t.y}" text-anchor="middle" font-size="${+t.size || 14}" font-weight="600" fill="#64748B">${SUBS(t.t)}</text>`; });
    // curved electron-flow arrows (drawn last, animated)
    (d.arrows || []).forEach((ar, i) => {
      const p = pt(ar.from), q = pt(ar.to); if (!p || !q) return;
      const single = ar.type === 'single';
      const col = single ? '#7C3AED' : '#DC2626';
      const [fa, fb] = String(ar.from).split('-');
      if (A[fa] && A[fb] && (ar.to === fa || ar.to === fb)) {
        // bond breaking toward one of its own atoms: loop out sideways, land beside that atom
        const tgt = A[ar.to], oth = A[ar.to === fa ? fb : fa];
        const bx = tgt.x - oth.x, by = tgt.y - oth.y, bl = Math.hypot(bx, by) || 1;
        const sgn = ar.bend === -1 ? -1 : 1, nx = -by / bl * sgn, ny = bx / bl * sgn;
        const sx = p.x + nx * 5, sy = p.y + ny * 5;
        const ex = tgt.x + nx * (R(tgt) + 8) + bx / bl * 4, ey = tgt.y + ny * (R(tgt) + 8) + by / bl * 4;
        const cx = p.x + nx * 42 + bx / bl * 6, cy = p.y + ny * 42 + by / bl * 6;
        svg += `<path class="tut-arrow" style="animation-delay:${0.4 + i * 0.7}s" d="M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}" fill="none" stroke="${col}" stroke-width="2.2" marker-end="url(#${id}-${single ? 'h' : 'f'})" pathLength="1"/>`;
        return;
      }
      const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
      const s0 = p.atom ? R(p.atom) + 4 : 4, e0 = q.atom ? R(q.atom) + 6 : 6;
      const sx = p.x + ux * s0, sy = p.y + uy * s0, ex = q.x - ux * e0, ey = q.y - uy * e0;
      const bend = (ar.bend === -1 ? -1 : 1) * Math.max(28, L * 0.35);
      const cx = (sx + ex) / 2 - uy * bend, cy = (sy + ey) / 2 + ux * bend;
      svg += `<path class="tut-arrow" style="animation-delay:${0.4 + i * 0.7}s" d="M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}" fill="none" stroke="${col}" stroke-width="2.2" marker-end="url(#${id}-${single ? 'h' : 'f'})" pathLength="1"/>`;
    });
    const defs = `<defs>
      <marker id="${id}-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#DC2626"/></marker>
      <marker id="${id}-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 5 z" fill="#7C3AED"/></marker>
      <marker id="${id}-rx" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#64748B"/></marker></defs>`;
    return `<div class="tut-diagram"><svg viewBox="0 0 640 260" width="100%" role="img" aria-label="electron-flow diagram">${defs}${svg}</svg>
      <button type="button" class="tut-replay" title="Replay arrows">↻ replay arrows</button></div>`;
  }

  /* ---------------- render the teacher answer ---------------- */
  function renderAnswer(j) {
    const steps = (j.steps || []).map((s, i) => `
      <li class="tut-step">
        <div class="tut-step-title"><span>${i + 1}</span>${esc(s.title)}</div>
        <div class="tut-step-text">${md(s.explain)}</div>
        ${renderDiagram(s.diagram)}
      </li>`).join('');
    const wiki = (j.wiki || []).map(w => {
      const f = String(w.file || '').replace(/^wiki\//, '').replace(/[^\w.-]/g, '');
      const page = f.replace('.md', '') === 'index' ? '../index.html' : `${f.replace('.md', '')}.html`;
      return `<a class="source-tag" href="${esc(page)}">📖 Source: wiki/${esc(f)}${w.section ? ' › ' + esc(w.section) : ''}</a>`;
    }).join('');
    const nw = (j.notInWiki || []).filter(Boolean);
    return `<div class="tut-answer">
      <div class="tut-head">🧑‍🏫 AI Tutor ${j.topic ? `<span class="tut-topic">${esc(j.topic)}</span>` : ''}</div>
      ${j.problem ? `<div class="tut-problem"><strong>The question asks:</strong> ${md(j.problem)}</div>` : ''}
      <ol class="tut-steps">${steps}</ol>
      ${j.answer ? `<div class="tut-final"><strong>✅ Answer</strong>${md(j.answer)}</div>` : ''}
      ${j.tip ? `<div class="tut-tip">💡 <strong>Exam tip:</strong> ${esc(j.tip)}</div>` : ''}
      ${wiki ? `<div class="tut-cites">${wiki}</div>` : ''}
      ${nw.length ? `<div class="tut-nowiki">⚠️ Not in the wiki yet (suggest adding): ${nw.map(esc).join('; ')}</div>` : ''}
    </div>`;
  }

  /* ---------------- image handling ---------------- */
  function readImage(file) {
    return new Promise((resolve, reject) => {
      if (!file || !/^image\//.test(file.type)) return reject(new Error('Please choose an image file.'));
      const fr = new FileReader();
      fr.onload = () => {
        const im = new Image();
        im.onload = () => {
          const max = 1600, k = Math.min(1, max / Math.max(im.width, im.height));
          const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          const url = c.toDataURL('image/jpeg', 0.88);
          resolve({ mimeType: 'image/jpeg', data: url.split(',')[1], url });
        };
        im.onerror = () => reject(new Error('Could not read this image.'));
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }
  function setImage(img) {
    image = img;
    const box = $('tutor-preview');
    if (!box) return;
    box.hidden = !img;
    box.innerHTML = img ? `<img src="${img.url}" alt="attached problem photo"><span>Photo attached — the AI Tutor will explain it.</span><button type="button" id="tutor-remove" title="Remove photo">✕</button>` : '';
    if (img) $('tutor-remove').onclick = () => setImage(null);
  }

  /* ---------------- ask ---------------- */
  async function ask(text) {
    const s = settings();
    const container = $('chat-messages');
    const u = document.createElement('div'); u.className = 'chat-bubble chat-user';
    u.innerHTML = `${image ? `<img class="tut-thumb" src="${image.url}" alt="problem photo">` : ''}${esc(text || '(photo question)')}`;
    container.appendChild(u);
    const img = image; setImage(null);
    const input = $('chat-input'); if (input) input.value = '';
    const t = document.createElement('div'); t.className = 'chat-bubble chat-bot typing-indicator'; t.innerHTML = '<span></span><span></span><span></span>';
    container.appendChild(t); container.scrollTop = container.scrollHeight;
    const bot = html => { t.remove(); const b = document.createElement('div'); b.className = 'chat-bubble chat-bot'; b.innerHTML = html; container.appendChild(b); container.scrollTop = container.scrollHeight; return b; };

    if (!proxyUrl() && !s.key) {
      bot(`<strong>The AI Tutor needs an API key first.</strong><p>Open <em>⚙️ AI Tutor settings</em> below the chat, choose Gemini or Claude, and paste your own API key. It is saved only in this browser — never in the GitHub repo.</p>`);
      $('tutor-settings')?.setAttribute('open', '');
      return;
    }
    try {
      const wiki = await loadWiki();
      const q = (text || 'Please read the problem in the photo and teach me how to solve it.') + `\n\n(Write the explanation in ${s.lang}.)`;
      const raw = await callLLM(systemPrompt(wiki, s.lang), q, img);
      let j;
      try { j = parseJSON(raw); } catch (e) { bot(`<div class="tut-answer"><div class="tut-head">🧑‍🏫 AI Tutor</div>${md(raw)}</div>`); return; }
      const b = bot(renderAnswer(j));
      b.querySelectorAll('.tut-replay').forEach(btn => btn.onclick = () => {
        const svg = btn.previousElementSibling; svg.querySelectorAll('.tut-arrow').forEach(p => { p.style.animation = 'none'; void p.getBBox(); p.style.animation = ''; });
      });
    } catch (err) {
      bot(`<strong>Sorry — the AI Tutor could not answer.</strong><p>${esc(err.message)}</p><p style="font-size:0.85rem;color:var(--text-muted)">Check the API key and model name in ⚙️ AI Tutor settings.</p>`);
    }
  }

  /* ---------------- wire up the page ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const form = $('chat-form'); if (!form) return;
    const s = settings();
    const set = $('tutor-settings');
    if (set) {
      $('tutor-provider').value = s.provider; $('tutor-model').value = s.model; $('tutor-key').value = s.key; $('tutor-lang').value = s.lang;
      $('tutor-provider').onchange = e => { $('tutor-model').value = MODELS[e.target.value]; };
      $('tutor-save').onclick = () => {
        saveSettings({ provider: $('tutor-provider').value, model: $('tutor-model').value.trim(), key: $('tutor-key').value.trim(), lang: $('tutor-lang').value });
        $('tutor-saved').textContent = '✓ Saved in this browser';
      };
      $('tutor-clear').onclick = () => { $('tutor-key').value = ''; const c = settings(); c.key = ''; saveSettings(c); $('tutor-saved').textContent = 'Key removed'; };
      if (proxyUrl()) $('tutor-proxy-note').hidden = false;
    }
    $('tutor-file')?.addEventListener('change', async e => {
      try { setImage(await readImage(e.target.files[0])); } catch (err) { alert(err.message); }
      e.target.value = '';
    });
    // paste a screenshot directly into the chat box
    $('chat-input')?.addEventListener('paste', async e => {
      const f = [...(e.clipboardData?.files || [])].find(x => /^image\//.test(x.type));
      if (f) { e.preventDefault(); try { setImage(await readImage(f)); } catch (err) { /* ignore */ } }
    });
    $('chat-input')?.removeAttribute('required');
    // capture-phase submit: photo or "Ask AI Tutor" goes to Mode B, everything else to Mode A (chat.js)
    form.addEventListener('submit', e => {
      const text = $('chat-input').value.trim();
      if (image || $('tutor-toggle')?.checked) {
        e.preventDefault(); e.stopImmediatePropagation();
        ask(text);
      } else if (!text) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
  });

  window.OchemTutor = { renderAnswer, renderDiagram, parseJSON };   // exposed for testing
})();
