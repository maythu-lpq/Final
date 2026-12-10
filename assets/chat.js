/**
 * Organic Chemistry Reaction Mechanism LLM Wiki & Learning Hub
 * assets/chat.js — Section 8 Q&A Chatbot Engine
 * Mode A: Client-side RAG over wiki/*.md files
 * Grounded in AGENTS.md (Section 8)
 */

let wikiChunks = [];
let isWikiLoaded = false;
let isIndexing = false;

// Determine path prefixes based on page location
function getPathPrefix() {
  return window.location.pathname.includes('/pages/') ? '../' : './';
}

/**
 * 1. Auto-discover and parse all wiki files from wiki/index.md
 */
async function loadWikiKnowledgeBase() {
  if (isWikiLoaded || isIndexing) return;
  isIndexing = true;
  updateChatStatus('Indexing wiki knowledge base...', 'loading');

  const prefix = getPathPrefix();
  const indexUrl = `${prefix}wiki/index.md`;

  try {
    const res = await fetch(indexUrl);
    if (!res.ok) throw new Error(`Could not fetch ${indexUrl}`);
    const indexText = await res.text();

    // Extract all [label](filename.md) links from index.md
    const linkRegex = /\[([^\]]+)\]\(([^)]+\.md)\)/g;
    const fileSet = new Set();
    let match;
    while ((match = linkRegex.exec(indexText)) !== null) {
      const fileName = match[2].trim();
      if (!fileName.startsWith('http') && fileName.endsWith('.md')) {
        fileSet.add(fileName.replace(/^\.?\//, ''));
      }
    }

    // Always ensure core mechanisms and index are included
    ['sn1.md', 'sn2.md', 'e1.md', 'e2.md', 'electrophilic-addition.md', 'syn-addition.md', 'anti-addition.md', 'oxidative-cleavage.md', 'polymerization-metathesis.md', 'alkynes.md', 'alcohols.md', 'index.md'].forEach(f => fileSet.add(f));

    wikiChunks = [];

    // Fetch and chunk each markdown file
    for (const fileName of fileSet) {
      const fileUrl = `${prefix}wiki/${fileName}`;
      try {
        const fileRes = await fetch(fileUrl);
        if (!fileRes.ok) continue;
        const markdown = await fileRes.text();
        const chunks = parseMarkdownChunks(fileName, markdown);
        wikiChunks.push(...chunks);
      } catch (err) {
        console.warn(`Could not load wiki file ${fileName}:`, err);
      }
    }

    isWikiLoaded = true;
    isIndexing = false;
    updateChatStatus(`Knowledge base active (${wikiChunks.length} chunks indexed)`, 'ready');
  } catch (err) {
    console.error('Failed to load wiki knowledge base:', err);
    isIndexing = false;
    updateChatStatus('Error indexing wiki. Running with fallback.', 'error');
  }
}

/**
 * 2. Split markdown into small passages:
 *    '## Section' blocks, and inside them each '### Sub-section' is its own passage.
 *    Small passages let the bot answer only the part that was asked.
 */
function parseMarkdownChunks(fileName, text) {
  const chunks = [];
  const mechId = fileName.replace('.md', '').toLowerCase();
  const pageUrl = mechId === 'index' ? '../index.html' : `${mechId}.html`;
  const title = ((text.match(/^#\s+(.+)$/m) || [])[1] || mechId).trim();

  const push = (heading, sub, body, level) => {
    body = (body || '').trim();
    if (!body) return;
    const head = sub ? `${heading} › ${sub}` : heading;
    const combinedText = `${title} ${head} ${body}`.toLowerCase();
    chunks.push({
      fileName, sourceDisplay: `wiki/${fileName}`, heading: head, section: heading, sub: sub || '',
      title, mechId, pageUrl, rawContent: body, level,
      tokens: tokenize(combinedText), headTokens: tokenize(`${sub || heading}`), text: combinedText
    });
  };

  text.split(/\n(?=##\s+)/).forEach(section => {
    const trimmed = section.trim();
    if (!trimmed.startsWith('## ')) return;          // skip the file title / source banner
    const nl = trimmed.indexOf('\n');
    const heading = (nl === -1 ? trimmed.substring(3) : trimmed.substring(3, nl)).trim();
    const body = nl === -1 ? '' : trimmed.substring(nl + 1);
    const parts = body.split(/\n(?=###\s+)/);
    if (parts.length === 1) { push(heading, '', body, 2); return; }
    parts.forEach(part => {
      const t = part.trim();
      if (t.startsWith('### ')) {
        const n2 = t.indexOf('\n');
        const sub = (n2 === -1 ? t.substring(4) : t.substring(4, n2)).trim();
        push(heading, sub, n2 === -1 ? '' : t.substring(n2 + 1), 3);
      } else {
        push(heading, '', t, 2);                       // intro text before the first ###
      }
    });
  });
  return chunks;
}

/**
 * 3. Text Tokenizer and Stopwords Filter
 */
const STOPWORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren', 
  'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 
  'can', 'could', 'did', 'do', 'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from', 
  'further', 'had', 'has', 'have', 'having', 'he', 'her', 'here', 'hers', 'herself', 'him', 'himself', 
  'his', 'how', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'itself', 'just', 'me', 'more', 'most', 
  'my', 'myself', 'no', 'nor', 'not', 'now', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 
  'our', 'ours', 'ourselves', 'out', 'over', 'own', 's', 'same', 'she', 'should', 'so', 'some', 
  'such', 't', 'than', 'that', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 
  'these', 'they', 'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 
  'we', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'will', 'with', 
  'would', 'you', 'your', 'yours', 'yourself', 'yourselves'
]);

function tokenize(text) {
  const words = String(text).replace(/[\u2080-\u2089]/g, d => String.fromCharCode(d.charCodeAt(0) - 0x2050))
    .replace(/[^\w\s\u00C0-\u017F°⁺⁻¹²³–—\-\/]/g, ' ')
    .toLowerCase()
    .split(/\s+/);
  
  const tokens = [];
  for (const w of words) {
    const clean = w.replace(/^[-_–—]+|[-_–—]+$/g, '');
    if (clean.length >= 2 && !STOPWORDS.has(clean)) {
      tokens.push(clean);
      // also index the parts of hyphenated words (Simmons–Smith, hydroboration–oxidation)
      if (/[-–—\/]/.test(clean)) clean.split(/[-–—\/]+/).forEach(part => { if (part.length >= 2 && !STOPWORDS.has(part)) tokens.push(part); });
    }
  }
  return tokens;
}

/**
 * 4. Keyword Ranking Engine (Mode A) — topic-focused
 *    "Topic words" are the query words left after removing question words
 *    (explain, what, how, mechanism ...). A passage whose own heading names the
 *    topic wins strongly, so "explain hydroboration" returns only the
 *    hydroboration sub-section instead of every section of the wiki.
 */
const GENERIC = new Set(['explain', 'explanation', 'describe', 'tell', 'show', 'give', 'please', 'mechanism',
  'mechanisms', 'reaction', 'reactions', 'work', 'works', 'happen', 'happens', 'mean', 'means', 'meaning',
  'define', 'definition', 'example', 'examples', 'step', 'steps', 'detail', 'details', 'briefly', 'simple',
  'simply', 'want', 'know', 'learn', 'understand', 'question', 'help', 'need', 'use', 'used', 'get', 'only',
  'ok', 'okay', 'thanks', 'thank', 'like']);
const ALIASES = { 'markovnikov': ['markovnikov'], 'bromination': ['halogen', 'bromonium', 'br2'],
  'hydrogenation': ['hydrogenation'], 'ozonolysis': ['ozonolysis', 'ozone', 'ozonide'],
  'epoxide': ['epoxid'], 'epoxidation': ['epoxid'], 'diol': ['dihydroxylation', 'diol'], 'glycol': ['dihydroxylation', 'diol'],
  'metathesis': ['metathesis'], 'simmons': ['carbene', 'simmons'], 'bromonium': ['bromonium', 'halogen'], 'halonium': ['halonium', 'halogen'], 'mercurinium': ['mercurinium', 'oxymercuration'], 'polymer': ['polymer'], 'carbene': ['carbene', 'simmons'], 'cyclopropane': ['carbene', 'simmons', 'cyclopropan'],
  'acidic': ['acidity'], 'acid': ['acidity'], 'grignard': ['grignard', 'organometallic'], 'acetylide': ['acetylide'], 'hydride': ['hydride', 'reduction'] };

const ZH_TERMS = {"系統命名": "IUPAC nomenclature", "命名法": "nomenclature", "命名": "nomenclature naming", "順反": "cis-trans", "反馬可尼可夫": "anti-Markovnikov", "反式共平面": "anti-periplanar", "馬可尼可夫": "Markovnikov", "親電子加成": "electrophilic addition", "親核取代": "nucleophilic substitution", "親核試劑": "nucleophile", "碳陽離子": "carbocation", "碳正離子": "carbocation", "碳陰離子": "carbanion", "極性質子": "polar protic", "速率定律": "rate law", "速率決定": "rate-determining", "立體化學": "stereochemistry", "構型反轉": "inversion", "鏡像異構": "enantiomer", "札伊采夫": "Zaitsev", "查依采夫": "Zaitsev", "甲基轉移": "methyl shift", "順式加成": "syn addition", "反式加成": "anti addition", "臭氧分解": "ozonolysis", "過氧化物": "peroxide", "互變異構": "tautomerization", "溶劑效應": "solvent effects", "背面攻擊": "backside attack", "單分子": "unimolecular", "雙分子": "bimolecular", "親核基": "nucleophile", "親電子": "electrophile", "離去基": "leaving group", "質子性": "protic", "非質子": "aprotic", "過渡態": "transition state", "中間體": "intermediate", "外消旋": "racemic", "霍夫曼": "Hofmann", "氫轉移": "hydride shift", "大體積": "bulky", "反馬氏": "anti-Markovnikov", "硼氫化": "hydroboration", "羥汞化": "oxymercuration", "氧汞化": "oxymercuration", "過錳酸": "KMnO4", "雙羥化": "dihydroxylation", "複分解": "metathesis", "環丙烷": "cyclopropane", "自由基": "radical", "炔化物": "acetylide", "格任亞": "Grignard", "格林納": "Grignard", "有機鋰": "organolithium", "氫化物": "hydride", "能量圖": "energy diagram", "親電": "electrophile", "受質": "substrate", "基質": "substrate", "溶劑": "solvent", "速率": "rate", "反轉": "inversion", "消旋": "racemization", "脫去": "elimination", "消去": "elimination", "取代": "substitution", "重排": "rearrangement", "溫度": "temperature", "加熱": "heat", "強鹼": "strong base", "弱鹼": "weak base", "馬氏": "Markovnikov", "加成": "addition", "同側": "syn", "反側": "anti", "水合": "hydration", "氫化": "hydrogenation", "催化": "catalytic", "鹵醇": "halohydrin", "環氧": "epoxide", "溴鎓": "bromonium", "鹵鎓": "halonium", "汞鎓": "mercurinium", "臭氧": "ozonolysis", "斷裂": "cleavage", "氧化": "oxidation", "還原": "reduction", "二醇": "diol", "聚合": "polymerization", "碳烯": "carbene", "卡賓": "carbene", "烯醇": "enol", "三鍵": "triple bond", "格氏": "Grignard", "銅酸": "cuprate", "硫醇": "thiol", "雙硫": "disulfide", "烷氧": "alkoxide", "羰基": "carbonyl", "酸性": "acidity", "機構": "mechanism", "一級": "primary", "二級": "secondary", "三級": "tertiary", "甲基": "methyl", "協同": "concerted", "比較": "vs", "差別": "vs", "區別": "vs", "鹼": "base", "炔": "alkyne", "烯": "alkene", "醇": "alcohol", "酚": "phenol", "醛": "aldehyde", "酮": "ketone", "酯": "ester", "酸": "acid"};
// Chinese questions: add the English keywords of every Chinese term found (longest terms first), so the English wiki can be searched.
function withEnglishTerms(query) {
  if (!/[\u4e00-\u9fff]/.test(query)) return query;
  let rest = query; const add = [];
  for (const [zh, en] of Object.entries(ZH_TERMS)) if (rest.includes(zh)) { add.push(en); rest = rest.split(zh).join(' '); }
  return (query + ' ' + add.join(' ')).replace(/SN1|SN2/gi, m => m.toUpperCase());
}

function topicWords(query) {
  const words = tokenize(query).filter(w => !GENERIC.has(w));
  const out = new Set();
  words.forEach(w => { out.add(w); (ALIASES[w] || []).forEach(a => out.add(a)); });
  return [...out];
}
const hit = (tokens, w) => tokens.some(t => t === w || t.startsWith(w) || (w.length > 4 && w.startsWith(t) && t.length > 4));

let IDF = null;
function idf(w) {
  if (!IDF) IDF = {};
  if (IDF[w] === undefined) {
    const df = wikiChunks.filter(c => c.tokens.some(t => t === w || t.startsWith(w))).length;
    IDF[w] = Math.log((wikiChunks.length + 1) / (df + 1)) + 0.2;   // rare words count more
  }
  return IDF[w];
}

function rankChunks(query) {
  const topics = topicWords(query);
  if (topics.length === 0) return [];
  const qLower = query.toLowerCase();
  const mechs = { sn1: /\bs_?n1\b/i, sn2: /\bs_?n2\b/i, e1: /\be1\b/i, e2: /\be2\b/i };

  const scored = [];
  for (const chunk of wikiChunks) {
    let score = 0;
    let named = false;
    Object.entries(mechs).forEach(([id, re]) => { if (re.test(qLower) && chunk.mechId === id) { score += 12; named = true; } });
    for (const w of topics) {
      const wt = idf(w);
      if (hit(chunk.headTokens, w)) score += (chunk.level === 3 ? 12 : 8) * wt;  // topic named in the passage heading
      if (hit(tokenize(chunk.title), w)) score += 2 * wt;                       // topic named in the file title
      let count = 0; chunk.tokens.forEach(t => { if (t === w || t.startsWith(w)) count++; });
      if (count) score += (1 + Math.log(count)) * 1.2 * wt;
    }
    if (qLower.length > 5 && chunk.text.includes(qLower)) score += 20;
    // phrase bonus: two topic words side by side (e.g. "bromonium ion")
    const tw = tokenize(query).filter(w => !GENERIC.has(w));
    for (let i = 0; i + 1 < tw.length; i++) if (chunk.text.includes(`${tw[i]} ${tw[i + 1]}`)) score += 8 * idf(tw[i]);
    // coverage: passages missing the rare topic words are pushed down
    const tot = topics.reduce((a, w) => a + idf(w), 0);
    const cov = topics.reduce((a, w) => a + (hit(chunk.tokens, w) ? idf(w) : 0), 0) / (tot || 1);
    score *= cov * cov;
    if (named) score *= 1.6;                                                  // the mechanism the student named wins ties
    if (chunk.mechId === 'index') score *= 0.5;                               // prefer the detailed notes
    if (score > 0) scored.push({ chunk, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored;
}

/** Keep only the lines of a passage that talk about the topic (tables keep their header row). */
function focusLines(md, topics) {
  const lines = md.split('\n');
  const keep = [];
  let header = null;
  lines.forEach((ln, i) => {
    const low = ln.toLowerCase();
    if (/^\|/.test(ln) && lines[i + 1] && /^\|\s*-/.test(lines[i + 1])) { header = ln; return; }
    if (/^\|\s*-/.test(ln)) return;
    if (topics.some(w => low.includes(w))) {
      if (/^\|/.test(ln) && header) { if (!keep.includes(header)) keep.push(header, header.replace(/[^|]+/g, '---')); }
      keep.push(ln);
    }
  });
  return keep.join('\n');
}

/**
 * 5. Formatting Markdown to Clean HTML
 */
function markdownToHtml(md) {
  if (!md) return '';

  let html = md
    // Escape HTML special characters
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

    // Restore safe sub/sup if they were written
    .replace(/&lt;sub&gt;/gi, '<sub>')
    .replace(/&lt;\/sub&gt;/gi, '</sub>')
    .replace(/&lt;sup&gt;/gi, '<sup>')
    .replace(/&lt;\/sup&gt;/gi, '</sup>')

    // Code blocks
    .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')

    // Bold & italic
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')

    // Headings (### and ####)
    .replace(/^####\s+(.+)$/gm, '<h5 style="margin: 0.5rem 0; color: var(--primary);">$1</h5>')
    .replace(/^###\s+(.+)$/gm, '<h4 style="margin: 0.75rem 0 0.25rem; color: var(--primary);">$1</h4>')

    // Blockquotes
    .replace(/^>\s+(.+)$/gm, '<blockquote class="chat-quote">$1</blockquote>')

    // Markdown tables (simple conversion)
    .replace(/\|(.+)\|/g, function(match) {
      if (match.includes('---')) return '';
      const cells = match.split('|').slice(1, -1);
      const isHeader = false;
      const tdList = cells.map(c => `<td style="padding: 4px 8px; border: 1px solid var(--border); font-size: 0.85rem;">${c.trim()}</td>`).join('');
      return `<tr>${tdList}</tr>`;
    });

  // Wrap tables
  html = html.replace(/(<tr>[\s\S]*?<\/tr>)/g, '<table style="width: 100%; border-collapse: collapse; margin: 0.75rem 0;">$1</table>');

  // Convert bullet lists
  html = html.replace(/^\s*[-*]\s+(.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul style="padding-left: 1.25rem; margin: 0.5rem 0;">$1</ul>');

  // Convert clean paragraphs
  html = html.split('\n\n').map(p => {
    p = p.trim();
    if (!p) return '';
    if (p.startsWith('<') && (p.startsWith('<pre') || p.startsWith('<table') || p.startsWith('<blockquote') || p.startsWith('<h') || p.startsWith('<ul'))) {
      return p;
    }
    return `<p style="margin-bottom: 0.6rem; line-height: 1.6;">${p}</p>`;
  }).join('');

  return html;
}

/**
 * 6. Generate Answer from User Question
 */
async function answerQuestion(query) {
  if (!isWikiLoaded) {
    await loadWikiKnowledgeBase();
  }

  const trimmed = query.trim();
  if (!trimmed) return;

  // Add User Message to Chat UI
  appendMessage(trimmed, 'user');
  clearInput();

  // Show Typing Indicator
  const typingId = showTypingIndicator();

  // Search Knowledge Base Chunks
  setTimeout(() => {
    removeTypingIndicator(typingId);

    const scoredResults = rankChunks(withEnglishTerms(trimmed));
    const topResult = scoredResults[0];

    // Check if matching chunks were found with reasonable relevance
    const MIN_SCORE_THRESHOLD = 5;

    if (!topResult || topResult.score < MIN_SCORE_THRESHOLD) {
      // Suggest fallback file based on query context
      const qLower = withEnglishTerms(trimmed).toLowerCase();
      let suggestedFile = 'index.md';
      if (/alkyne|acetylide|lindlar|triple bond|tautomer|enol/.test(qLower)) suggestedFile = 'alkynes.md';
      else if (/alcohol|grignard|organolithium|cuprate|nabh4|lialh4|hydride|thiol|phenol|alkoxide/.test(qLower)) suggestedFile = 'alcohols.md';
      else if (/alkene|addition|markovnikov|hydrat|borat|ozon|epox|polymer|metathesis|halohydrin/.test(qLower)) suggestedFile = 'electrophilic-addition.md';
      else if (qLower.includes('sn1')) suggestedFile = 'sn1.md';
      else if (qLower.includes('sn2')) suggestedFile = 'sn2.md';
      else if (qLower.includes('e1')) suggestedFile = 'e1.md';
      else if (qLower.includes('e2')) suggestedFile = 'e2.md';

      const fallbackMsg = `This is not in the wiki yet. Suggested: add it to <code>wiki/${suggestedFile}</code>.`;
      appendBotResponse(fallbackMsg, null);
      return;
    }

    const topics = topicWords(trimmed);
    const isCompare = /\b(vs\.?|versus|compare|comparison|difference|differ)\b/i.test(trimmed);
    let selected = [topResult];
    const coreHits = ['sn1', 'sn2', 'e1', 'e2'].filter(id => new RegExp(`\\b${id.replace('n', '_?n')}\\b`, 'i').test(trimmed));
    if (coreHits.length >= 2 && (isCompare || /decide|choose|which/i.test(trimmed))) {
      const want = /decide|choose|which/i.test(trimmed) ? 'Decision Guide' : 'Comparison Table';
      const tbl = wikiChunks.find(c => c.mechId === 'index' && c.section === want);
      if (tbl) selected = [{ chunk: tbl, score: 99, cols: coreHits }];
    } else if (isCompare) {
      const second = scoredResults.find(it => it.chunk.fileName !== topResult.chunk.fileName && it.score >= topResult.score * 0.5);
      if (second) selected.push(second);
    }

    let botHtml = '';
    const citations = [];
    selected.forEach((item, index) => {
      const chunk = item.chunk;
      // A whole '## Section' that mixes many reactions is trimmed to the lines about the topic
      let body = chunk.rawContent;
      if (item.cols) {
        // comparison table: keep only the columns of the mechanisms that were asked about
        body = body.split('\n').map(ln => {
          if (!/^\|/.test(ln)) return ln;
          const cells = ln.split('|').slice(1, -1);
          const head = chunk.rawContent.split('\n').find(l => /^\|/.test(l)).split('|').slice(1, -1).map(c => c.toLowerCase().replace(/\*/g, '').trim());
          return '|' + cells.filter((c, j) => j === 0 || item.cols.includes(head[j])).join('|') + '|';
        }).join('\n');
      } else if (chunk.level === 2 && topics.some(w => !hit(chunk.headTokens, w))) {
        // keep only the lines about the topic words that the heading itself does not cover
        const rest = topics.filter(w => !hit(chunk.headTokens, w));
        const f = focusLines(body, rest);
        if (f.trim()) body = f;
      }
      const citationText = `Source: ${chunk.sourceDisplay} › ${chunk.heading}`;
      citations.push({ text: citationText, url: chunk.pageUrl });
      botHtml += `
        <div class="chat-chunk-result" ${index > 0 ? 'style="margin-top: 1rem; padding-top: 1rem; border-top: 1px dashed var(--border);"' : ''}>
          <div class="chat-chunk-header" style="font-size: 0.95rem; font-weight: 700; color: var(--primary); margin-bottom: 0.4rem;">
            📌 ${chunk.sub || chunk.section} <span style="font-size: 0.75rem; font-weight: 400; color: var(--text-subtle);">(${chunk.sourceDisplay})</span>
          </div>
          ${(window.OCHEM_I18N && window.OCHEM_I18N.lang === 'zh') ? '<div class="chat-zh-note">🌐 以下是英文 wiki 原文。打開下方連結的頁面，可以看完整的中文說明。</div>' : ''}
          <div class="chat-chunk-body">${markdownToHtml(body)}</div>
          <div class="chat-citation-bar" style="margin-top: 0.6rem; font-size: 0.8rem;">
            <a href="${chunk.pageUrl}" class="source-tag" target="_self">📖 ${citationText} &rarr;</a>
          </div>
        </div>`;
    });

    // Other places in the wiki that mention the same topic: folded away, short lines only
    const usedIds = new Set(selected.map(it => it.chunk));
    const extras = [];
    scoredResults.slice(0, 12).forEach(({ chunk }) => {
      if (usedIds.has(chunk) || extras.length >= 3 || chunk.mechId === 'index') return;
      const f = focusLines(chunk.rawContent, topics).split('\n').filter(l => l.trim() && !/^\|/.test(l))[0];
      if (f && f.length < 400) extras.push({ chunk, line: f });
    });
    if (extras.length) {
      botHtml += `<details class="chat-more"><summary>More about this in the wiki (${extras.length})</summary>
        ${extras.map(e => `<div class="chat-more-item">${markdownToHtml(e.line)}<a href="${e.chunk.pageUrl}" class="source-tag">📖 ${e.chunk.sourceDisplay} › ${e.chunk.heading}</a></div>`).join('')}
      </details>`;
    }

    appendBotResponse(botHtml, citations);
  }, 350);
}

/**
 * 7. Chat UI Helper Functions
 */
function appendMessage(text, sender) {
  const container = document.getElementById('chat-messages');
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = `chat-bubble chat-${sender}`;

  if (sender === 'user') {
    bubble.textContent = text;
  } else {
    bubble.innerHTML = text;
  }

  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function appendBotResponse(html, citations) {
  const container = document.getElementById('chat-messages');
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble chat-bot';
  bubble.innerHTML = html;

  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function showTypingIndicator() {
  const container = document.getElementById('chat-messages');
  if (!container) return null;

  const id = 'typing-' + Date.now();
  const typing = document.createElement('div');
  typing.id = id;
  typing.className = 'chat-bubble chat-bot typing-indicator';
  typing.innerHTML = '<span></span><span></span><span></span>';

  container.appendChild(typing);
  container.scrollTop = container.scrollHeight;
  return id;
}

function removeTypingIndicator(id) {
  if (!id) return;
  const el = document.getElementById(id);
  if (el) el.remove();
}

function clearInput() {
  const input = document.getElementById('chat-input');
  if (input) {
    input.value = '';
    input.focus();
  }
}

function updateChatStatus(text, statusClass) {
  const statusEl = document.getElementById('chat-status');
  if (statusEl) {
    statusEl.innerHTML = `<strong>Mode A:</strong> ${text}`;
    statusEl.className = `chat-status ${statusClass || ''}`;
  }
}

function askSuggested(questionText) {
  const input = document.getElementById('chat-input');
  if (input) {
    input.value = questionText;
  }
  answerQuestion(questionText);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  loadWikiKnowledgeBase();

  const chatForm = document.getElementById('chat-form');
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chat-input');
      if (input && input.value.trim()) {
        answerQuestion(input.value.trim());
      }
    });
  }
});


/**
 * 8. Hand-over to the AI Tutor side panel (assets/tutor.js):
 *    a photo, or the "Ask the AI Tutor" box, sends the question to the panel.
 */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const file = document.getElementById('tutor-file');
  const preview = document.getElementById('tutor-preview');
  let photo = null;
  const show = img => {
    photo = img;
    if (!preview) return;
    preview.hidden = !img;
    preview.innerHTML = img ? `<img src="${img.thumb}" alt="attached problem photo"><span>Photo attached — it will go to the AI Tutor.</span><button type="button" title="Remove photo">✕</button>` : '';
    if (img) preview.querySelector('button').onclick = () => show(null);
  };
  if (file) file.addEventListener('change', async e => {
    try { if (window.OchemTutor) show(await window.OchemTutor.readImage(e.target.files[0])); } catch (err) { alert(err.message); }
    e.target.value = '';
  });
  if (input) input.addEventListener('paste', async e => {
    const f = [...(e.clipboardData?.files || [])].find(x => /^image\//.test(x.type));
    if (f && window.OchemTutor) { e.preventDefault(); show(await window.OchemTutor.readImage(f)); }
  });
  if (form) form.addEventListener('submit', e => {
    const text = input.value.trim();
    const toggle = document.getElementById('tutor-toggle');
    if ((photo || (toggle && toggle.checked)) && window.OchemTutor) {
      e.preventDefault(); e.stopImmediatePropagation();
      window.OchemTutor.ask(text, photo); input.value = ''; show(null);
    } else if (!text) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
});
