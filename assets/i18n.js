/**
 * i18n.js — EN / 繁體中文 switch for the whole site (no reload).
 *
 * Dictionary: window.I18N_ZH (assets/i18n-zh.js)
 *   full : { "<normalized innerHTML of a text block>": "<Chinese innerHTML>" }  exact match
 *   seg  : { "<HTML fragment from widget data>": "<Chinese>" }  replaced inside a block (long text from quiz/problems/animations)
 *   word : { "<plain text>": "<Chinese>" }  short labels, button text, placeholders, SVG labels
 *   rules: [[regexSource, replacement]]  numbers that change (Step 2/3, 5 / 10 …)
 * A "text block" is the smallest element whose children are all inline (p, li, td, h2, a caption span …).
 * The original English is kept on the element, so switching back restores it exactly.
 * Language is saved in localStorage ('ochem_lang'); <html data-lang="zh"> is set for CSS.
 */
(function () {
  const KEY = 'ochem_lang';
  const D = window.I18N_ZH || { full: {}, seg: {}, word: {}, rules: [] };
  const INLINE = new Set(['B', 'STRONG', 'EM', 'I', 'SUB', 'SUP', 'CODE', 'BR', 'SPAN', 'A', 'SMALL', 'U', 'MARK', 'ABBR', 'KBD', 'TSPAN']);
  const SKIP = 'script,style,noscript,textarea,input,canvas,.notranslate,.chat-chunk-body,.chat-user,.tw-user';
  const norm = s => String(s).replace(/\s+/g, ' ').trim();
  let lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'zh' ? 'zh' : 'en'; } catch (e) { /* storage blocked */ }

  const segKeys = Object.keys(D.seg || {}).sort((a, b) => b.length - a.length);
  const rules = (D.rules || []).map(([re, to]) => [new RegExp(re, 'g'), to]);
  const hasWords = s => /[A-Za-z]{2,}/.test(s);
  const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  const encIfText = s => /<[a-z]/i.test(s) ? s : s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const enc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // look a plain or HTML string up in every table (keys are stored as serialized HTML, text nodes arrive unescaped)
  const W = t => { const k = norm(t); if (!k) return null; const e = enc(dec(k));
    return D.word[k] ?? D.word[dec(k)] ?? D.full[k] ?? D.seg[k] ?? D.full[e] ?? D.seg[e] ?? null; };
  const ruled = t => { let out = t, hit = false; for (const [re, to] of rules) { const n = out.replace(re, to); if (n !== out) { out = n; hit = true; } } return hit ? out : null; };
  // "A. Tetrahedral", "(b) …", "Syn Addition (5)", "Next ▶" → translate the core, keep the decoration
  const AFFIX = /^(\s*(?:[A-D]\.\s+|\([a-z]\)\s+|(?:▶|◀|✅|❌|💡|👀|📖|⚠️|🎯)\s*)?)(.*?)(\s*(?:\(\d+\)|▶|◀|→)?\s*)$/;
  function core(t) {
    const w = W(t); if (w != null) return w;
    const m = norm(t).match(AFFIX);
    if (m && m[2] && m[2] !== norm(t)) { const c = W(m[2]); if (c != null) return m[1] + c + m[3]; }
    return null;
  }

  function zhOf(html) {
    const h = norm(html);
    if (!h || !hasWords(h)) return null;
    if (D.full[h] != null) return D.full[h];
    if (D.seg[h] != null) return D.seg[h];
    const c0 = core(h); if (c0 != null) return encIfText(c0);
    let out = h, changed = false;
    for (const k of segKeys) if (out.indexOf(k) !== -1) { out = out.split(k).join(D.seg[k]); changed = true; }
    // short labels inside a mixed block (e.g. "<b>Why:</b> …")
    out = ('>' + out + '<').replace(/>([^<>]+)</g, (m, t) => { const w = core(t); if (w != null) { changed = true; return '>' + (t.match(/^\s*/)[0]) + encIfText(w) + (t.match(/\s*$/)[0]) + '<'; } return m; }).slice(1, -1);
    for (const [re, to] of rules) { const n = out.replace(re, to); if (n !== out) { out = n; changed = true; } }
    return changed ? out : null;
  }

  const isLeaf = el => { for (const c of el.children) if (!INLINE.has(c.tagName.toUpperCase()) || !isLeaf(c)) return false; return true; };

  function units(root) {
    const out = [];
    const walk = el => {
      if (el.nodeType !== 1 || el.matches(SKIP)) return;
      if (el.namespaceURI === 'http://www.w3.org/2000/svg') {
        if (el.closest('.svg-container')) el.querySelectorAll('text').forEach(t => out.push(t));
        return;
      }
      if (isLeaf(el)) { if (norm(el.textContent)) out.push(el); return; }
      // mixed block: loose text next to block children → translate those text nodes one by one
      for (const n of [...el.childNodes]) {
        if (n.nodeType === 3 && hasWords(n.nodeValue)) out.push(n);
        else if (n.nodeType === 1) walk(n);
      }
    };
    walk(root);
    return out;
  }

  let busy = false;
  function apply(root) {
    busy = true;
    try {
      units(root || document.body).forEach(u => {
        if (u.nodeType === 3) {
          if (lang === 'zh') {
            if (u.__en == null) { const w = core(u.nodeValue) ?? ruled(u.nodeValue); if (w != null) {
              if (/<[a-z]/i.test(w) && u.parentNode) { const sp = document.createElement('span'); sp.innerHTML = ' ' + w + ' '; sp.__en = enc(u.nodeValue); sp.__zh = sp.innerHTML; u.parentNode.replaceChild(sp, u); }
              else { u.__en = u.nodeValue; u.nodeValue = ' ' + w + ' '; } } }
          } else if (u.__en != null) { u.nodeValue = u.__en; u.__en = null; }
          return;
        }
        const isSvg = u.namespaceURI === 'http://www.w3.org/2000/svg';
        if (lang === 'zh') {
          const cur = isSvg ? u.textContent : u.innerHTML;
          if (u.__zh != null && cur === u.__zh) return;            // already translated
          const zh = isSvg ? core(cur) : zhOf(cur);
          if (zh == null) return;
          u.__en = cur; u.__zh = zh;
          if (isSvg) u.textContent = zh; else u.innerHTML = zh;
          u.__zh = isSvg ? u.textContent : u.innerHTML;
        } else if (u.__en != null) {
          const cur = isSvg ? u.textContent : u.innerHTML;
          if (cur === u.__zh) { if (isSvg) u.textContent = u.__en; else u.innerHTML = u.__en; }
          u.__en = u.__zh = null;
        }
      });
      // attributes
      (root && root.querySelectorAll ? root : document).querySelectorAll('[placeholder],[title],[aria-label]').forEach(el => {
        ['placeholder', 'title', 'aria-label'].forEach(a => {
          if (!el.hasAttribute(a)) return;
          const store = '__en_' + a;
          const cur = el.getAttribute(a), zs = '__zh_' + a;
          if (lang === 'zh') { if (cur === el[zs]) return; const w = core(cur) ?? ruled(cur); if (w != null) { el[store] = cur; el[zs] = w; el.setAttribute(a, w); } }
          else if (el[store] != null) { if (cur === el[zs]) el.setAttribute(a, el[store]); el[store] = el[zs] = null; }
        });
      });
    } finally { busy = false; }
  }

  function setTitle() {
    if (document.__enTitle == null) document.__enTitle = document.title;
    document.title = lang === 'zh' ? (core(document.__enTitle) || document.__enTitle) : document.__enTitle;
  }

  function button() {
    if (document.querySelector('.lang-toggle')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-toggle notranslate';
    b.setAttribute('aria-label', 'Switch language / 切換語言');
    const paint = () => { b.innerHTML = lang === 'zh' ? '<b>中</b><span>EN</span>' : '<span>中</span><b>EN</b>'; b.title = lang === 'zh' ? 'Switch to English' : '切換為繁體中文'; };
    paint(); window.__ochemLangPaint = paint;
    b.addEventListener('click', () => { set(lang === 'zh' ? 'en' : 'zh'); paint(); });
    const host = document.querySelector('.nav-right') || document.querySelector('.nav-container');
    if (host) host.insertBefore(b, host.querySelector('#theme-toggle') || host.firstChild);
    else { b.classList.add('lang-float'); document.body.appendChild(b); }
  }

  function set(l) {
    lang = l === 'zh' ? 'zh' : 'en';
    try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    apply(document.body); setTitle();
    window.dispatchEvent(new CustomEvent('ochem-lang', { detail: lang }));
    try { (window.__ochemLangChannel = window.__ochemLangChannel || new BroadcastChannel('ochem-lang')).postMessage(lang); } catch (e) { /* old browser */ }
  }

  // dynamic content (quiz cards, problems, game, captions, tutor replies)
  let queued = new Set(), timer = null;
  const obs = new MutationObserver(list => {
    if (busy || lang !== 'zh') return;
    for (const m of list) {
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!t || t.closest(SKIP) || t.closest('svg:not(.svg-container svg)')) continue;
      queued.add(t);
    }
    if (queued.size && !timer) timer = setTimeout(() => {
      timer = null; const q = [...queued]; queued = new Set();
      q.forEach(el => { if (el.isConnected) apply(el.closest('p,li,td,th,h1,h2,h3,h4,div,section,span,button,label') || el); });
    }, 30);
  });

  // collect(): every English text unit on the page (used to build the dictionary)
  function collect(root) {
    const out = { blocks: [], words: [] };
    units(root || document.body).forEach(u => {
      if (u.nodeType === 3) out.words.push(norm(u.nodeValue));
      else if (u.namespaceURI === 'http://www.w3.org/2000/svg') out.words.push(norm(u.textContent));
      else out.blocks.push(norm(u.innerHTML));
    });
    document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el => ['placeholder', 'title', 'aria-label'].forEach(a => { if (el.hasAttribute(a)) out.words.push(norm(el.getAttribute(a))); }));
    out.words.push(norm(document.__enTitle || document.title));
    return out;
  }
  const serialize = html => { const d = document.createElement('div'); d.innerHTML = html; return norm(d.innerHTML); };
  window.OCHEM_I18N = { get lang() { return lang; }, set, apply: r => apply(r || document.body), zhOf, norm, collect, serialize };

  function init() {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    button();
    if (lang === 'zh') { apply(document.body); setTitle(); }
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'aria-label', 'placeholder'] });
    try { new BroadcastChannel('ochem-lang').onmessage = e => { if (e.data !== lang) { set(e.data); if (window.__ochemLangPaint) window.__ochemLangPaint(); } }; } catch (e) { /* ignore */ }
  }
  // run after the other scripts (nav.js builds the header) have finished
  if (document.readyState === 'complete') setTimeout(init, 0);
  else window.addEventListener('load', () => setTimeout(init, 0));
})();
