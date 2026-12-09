/**
 * Organic Chemistry Reaction Mechanism LLM Wiki & Learning Hub
 * assets/config.js — Chatbot Configuration
 * 
 * Rules:
 * - NEVER put API keys in any file in this repository.
 * - If an external LLM backend is added in the future, it is called ONLY
 *   through the proxy URL defined below.
 * - Mode A operates 100% locally in the browser via client-side RAG over wiki/*.md.
 */

const CHAT_CONFIG = {
  // Mode A: Local client-side wiki chunk retriever (default)
  mode: "A",
  
  // Mode B (AI Tutor for photo questions, assets/tutor.js):
  // Optional proxy URL that holds the API key on a server (e.g. tools/llm-proxy-worker.js on Cloudflare).
  // Leave empty to let each student paste their own key in "AI Tutor settings" (saved only in their browser).
  // NO API keys here.
  proxyUrl: ""
};
