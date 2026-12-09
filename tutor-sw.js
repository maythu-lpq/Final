/**
 * tutor-sw.js — background worker for the AI Tutor.
 * The question is sent here, so it keeps running while the student opens other
 * pages. The conversation is saved in Cache Storage and every open page is told
 * when it changes (BroadcastChannel 'ochem-tutor').
 * No API key is stored here: it arrives with each request and is not saved.
 */
importScripts('assets/tutor-core.js');

const CACHE = 'ochem-tutor-v1';
const KEY = new URL('__tutor_state.json', self.registration.scope).href;
const chan = new BroadcastChannel('ochem-tutor');

async function getState() {
  const c = await caches.open(CACHE);
  const r = await c.match(KEY);
  return r ? r.json() : { messages: [] };
}
async function setState(s) {
  const c = await caches.open(CACHE);
  await c.put(KEY, new Response(JSON.stringify(s), { headers: { 'Content-Type': 'application/json' } }));
  chan.postMessage({ type: 'update' });
}
let queue = Promise.resolve();                       // serialise state writes
const edit = fn => (queue = queue.then(async () => { const s = await getState(); fn(s); await setState(s); }));

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('message', e => {
  const m = e.data || {};
  if (m.type === 'clear') { e.waitUntil(edit(s => { s.messages = []; })); return; }
  if (m.type !== 'ask') return;
  const botId = m.id + '-a';
  e.waitUntil((async () => {
    await edit(s => {
      s.messages.push({ id: m.id, role: 'user', text: m.text, thumb: m.thumb || null, at: Date.now() });
      s.messages.push({ id: botId, role: 'bot', status: 'pending', startedAt: Date.now() });
    });
    let result;
    try {
      result = await self.TutorCore.solve({ base: self.registration.scope, settings: m.settings, text: m.text, image: m.image, proxyUrl: m.proxyUrl });
    } catch (err) {
      result = { error: err.message || String(err) };
    }
    await edit(s => {
      const b = s.messages.find(x => x.id === botId);
      if (b) Object.assign(b, result, { status: result.error ? 'error' : 'done', doneAt: Date.now(), unread: true });
    });
  })());
});
