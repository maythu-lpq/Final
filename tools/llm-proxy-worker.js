/**
 * Optional Cloudflare Worker proxy for the AI Tutor (assets/tutor.js).
 * Keeps the API key on the server so students do not need their own key.
 *
 * Setup: create a Worker, paste this file, add a secret named GEMINI_API_KEY
 * (Settings → Variables → Secret), deploy, then put the Worker URL in
 * assets/config.js → CHAT_CONFIG.proxyUrl. Never put the key in this repo.
 */
export default {
  async fetch(req, env) {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('POST only', { status: 405, headers: cors });
    const { model = 'gemini-3.8-flash', system, text, image } = await req.json();
    const parts = [{ text }];
    if (image) parts.push({ inlineData: { mimeType: image.mimeType, data: image.data } });
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.3 } })
    });
    const j = await r.json();
    const out = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
    return new Response(JSON.stringify(r.ok ? { text: out } : { error: j.error?.message }), { status: r.ok ? 200 : r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
  }
};
