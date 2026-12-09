/**
 * assets/tutor-core.js — shared AI Tutor logic (no DOM).
 * Loaded by pages (window.TutorCore) and by the background service worker
 * tutor-sw.js (self.TutorCore), so a question keeps running while the student
 * moves to other pages.
 *
 * API keys are NEVER stored in this repository: they come from the student's
 * browser settings (localStorage) or the request goes through CHAT_CONFIG.proxyUrl.
 */
(function (root) {
  const MODELS = { gemini: 'gemini-3.8-flash', claude: 'claude-sonnet-5-5' };
  const DEFAULTS = { provider: 'gemini', model: MODELS.gemini, key: '', lang: 'English', speed: 'fast' };

  async function loadWiki(base) {
    const idx = await (await fetch(new URL('wiki/index.md', base))).text();
    const files = [...new Set([...idx.matchAll(/\]\(([^)]+\.md)\)/g)].map(m => m[1]))].filter(f => !/^https?:/.test(f));
    if (!files.includes('index.md')) files.unshift('index.md');
    const parts = [];
    for (const f of files) {
      try { const r = await fetch(new URL(`wiki/${f}`, base)); if (r.ok) parts.push(`===== FILE: wiki/${f} =====\n${await r.text()}`); } catch (e) { /* skip */ }
    }
    return parts.join('\n\n');
  }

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
leave 30 px margins, and do not let labels overlap. Use plain digits for subscripts (H2O) — the site formats them.

===== STUDENT WIKI =====
${wiki}`;
  }

  async function callLLM(s, sys, question, img, proxyUrl) {
    if (proxyUrl) {
      const r = await fetch(proxyUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: s.provider, model: s.model, system: sys, text: question, speed: s.speed, image: img && { mimeType: img.mimeType, data: img.data } }) });
      if (!r.ok) throw new Error(`Proxy error ${r.status}: ${(await r.text()).slice(0, 200)}`);
      const j = await r.json(); if (j.error) throw new Error(j.error); return j.text || '';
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
    // Gemini (default). Fast mode asks for low thinking; if the model refuses that option, retry without it.
    const parts = [{ text: question }];
    if (img) parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
    const send = async fast => {
      const gen = { responseMimeType: 'application/json', temperature: 0.3 };
      if (fast) gen.thinkingConfig = { thinkingLevel: 'LOW' };
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(s.model || MODELS.gemini)}:generateContent`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': s.key },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: 'user', parts }], generationConfig: gen })
      });
      return { r, j: await r.json() };
    };
    let { r, j } = await send(s.speed === 'fast');
    if (!r.ok && s.speed === 'fast' && r.status === 400 && /thinking/i.test(j.error?.message || '')) ({ r, j } = await send(false));
    if (!r.ok) throw new Error(j.error?.message || `Gemini API error ${r.status}`);
    return (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
  }

  function parseJSON(text) {
    let t = String(text).trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a >= 0 && b > a) t = t.slice(a, b + 1);
    return JSON.parse(t);
  }

  /** Full pipeline used by both the worker and the in-page fallback. */
  async function solve({ base, settings, text, image, proxyUrl }) {
    const wiki = await loadWiki(base);
    const q = (text || 'Please read the problem in the photo and teach me how to solve it.') + `\n\n(Write the explanation in ${settings.lang}.)`;
    const raw = await callLLM(settings, systemPrompt(wiki, settings.lang), q, image, proxyUrl);
    try { return { json: parseJSON(raw) }; } catch (e) { return { raw }; }
  }

  root.TutorCore = { MODELS, DEFAULTS, loadWiki, systemPrompt, callLLM, parseJSON, solve };
})(typeof self !== 'undefined' ? self : window);
