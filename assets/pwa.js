/**
 * pwa.js — makes Nomenclature Practice installable as a phone app ("O-Chem Naming", naming.webmanifest).
 * - registers the site service worker (tutor-sw.js), which caches every page for offline use
 * - shows an "📲 Install app" button (Android/desktop Chrome) or "Add to Home Screen" steps (iPhone/iPad Safari)
 * - app mode (opened from the home-screen icon, or ?app=1): compact layout for a phone
 * - shows whether the app is ready to work offline
 */
(function () {
  const html = document.documentElement;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone || /[?&]app=1\b/.test(location.search)) html.classList.add('app-mode');
  const base = new URL('..', document.currentScript ? document.currentScript.src : location.href).href; // site root (assets/..)
  let deferred = null;

  function bar() {
    let b = document.querySelector('.pwa-bar');
    if (b) return b;
    b = document.createElement('div'); b.className = 'pwa-bar';
    b.innerHTML = '<span class="pwa-status">⏳ Preparing offline mode…</span><span class="pwa-net" hidden>📴 No internet — still working</span><button type="button" class="pwa-install" hidden>📲 Install app</button><span class="pwa-ios" hidden></span>';
    const host = document.querySelector('.header-box') || document.querySelector('main');
    if (host) host.appendChild(b);
    b.querySelector('.pwa-install').onclick = async () => {
      if (!deferred) return;
      deferred.prompt(); await deferred.userChoice.catch(() => {}); deferred = null;
      b.querySelector('.pwa-install').hidden = true;
    };
    return b;
  }

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; if (!standalone) bar().querySelector('.pwa-install').hidden = false; });
  window.addEventListener('appinstalled', () => { const b = bar(); b.querySelector('.pwa-install').hidden = true; b.querySelector('.pwa-status').textContent = '✅ Installed — open "O-Chem Naming" from your home screen.'; });

  async function offlineReady() {
    try {
      const keys = await caches.keys(); const k = keys.find(x => x.startsWith('ochem-offline-')); if (!k) return false;
      const c = await caches.open(k);
      return !!(await c.match(new URL('pages/nomenclature.html', base).href, { ignoreSearch: true })) && !!(await c.match(new URL('assets/nomenclature-data.js', base).href));
    } catch (e) { return false; }
  }

  async function init() {
    const b = bar();
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios && !standalone) { const t = b.querySelector('.pwa-ios'); t.hidden = false; t.innerHTML = '📲 iPhone: tap <b>Share</b> <span aria-hidden="true">⬆️</span> → <b>Add to Home Screen</b>'; }
    if (!('serviceWorker' in navigator) || !/^https?:/.test(location.protocol)) { b.querySelector('.pwa-status').textContent = '⚠️ Offline mode needs the https:// site (GitHub Pages).'; return; }
    try { await navigator.serviceWorker.register(new URL('tutor-sw.js', base).href, { scope: base }); await navigator.serviceWorker.ready; } catch (e) { /* tutor.js may register it too */ }
    for (let i = 0; i < 20; i++) {                       // the first install caches ~1.5 MB; check for up to ~10 s
      if (await offlineReady()) { b.querySelector('.pwa-status').textContent = '✅ Works offline'; b.classList.add('ready'); break; }
      await new Promise(r => setTimeout(r, 500));
    }
    if (!b.classList.contains('ready')) b.querySelector('.pwa-status').textContent = '⏳ Offline mode is loading — keep the page open for a moment.';
    const upd = () => { b.querySelector('.pwa-net').hidden = navigator.onLine; };
    addEventListener('online', upd); addEventListener('offline', upd); upd();
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
