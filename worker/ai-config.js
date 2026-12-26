/* ============================================================================
   HOLOMATRIX AI MODELS: the only file you edit to change AI models. It is small on purpose.
   (The default AI knowledge text lives in worker/ai-knowledge.js.)

   Several model names per provider, separated by commas. The first one that works answers; the order matters, put the best and fastest first.
   The 4 main providers are tried first (in random order); Requesty, Cohere and AIHubMix are the backups.
   Checked against each provider's own model pages in December 2026.
   ============================================================================ */

export { KNOWLEDGE } from './ai-knowledge.js';

export const MODELS = {
  gemini:     'gemini-3.1-flash-lite,gemini-3.5-flash-lite',
  groq:       'openai/gpt-oss-20b,openai/gpt-oss-120b',
  openrouter: 'openrouter/free,google/gemma-4-31b-it:free,google/gemma-4-26b-a4b-it:free,nvidia/nemotron-3.5-lightning:free,nvidia/nemotron-3.5-super-vl:free,prime-intellect/intellect-4:free,particle-ai/particle-1:free,recursive/flint-v1.1:free,nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free,z-ai/glm-5.3:free',
  cloudflare: '@cf/google/gemma-4-26b-a4b-it,@cf/meta/llama-3.3-70b-instruct-fp8-fast,@cf/meta/llama-4-scout-17b-16e-instruct',
  requesty:   'google/gemma-4-31b-it,nvidia/nemotron-3.5-lightning-30b-a3b,nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
  cohere:     'command-a-plus-05-2026,command-a-03-2025,command-r7b-12-2024',
  aihubmix:   'xiaomi-mimo-v2.6-pro-free,xiaomi-mimo-v2.6-flash-free,gemini-3.8-flash-free,gemini-3.7-flash-free,gemini-3.6-flash-free,gemini-3.5-flash-lite-free,gpt-5.5-free,qwen3.8-max-free,qwen3.8-flash-free,minimax-m2.7-free,hy3-free,gemma-4-31b-it-free,gemma-4-26b-a4b-it-free,glm-5.3-free,glm-latest-free,glm-4.7-flash-free,intellect-4-free,flint-latest-free,flint-v1.1-free,flint-v1.0-free,particle-1-free,nemotron-3.5-lightning-free,nemotron-3.5-super-vl-free,nemotron-3-nano-omni-30b-a3b-reasoning-free,nemotron-3-super-120b-a12b-free,nemotron-3-nano-30b-a3b-free,nemotron-nano-12b-v2-vl-free,nemotron-nano-9b-v2-free,gpt-oss-20b-free,ling-3.2-flash-free,ling-3.0-flash-free,ling-3.0-tiny-free,laguna-s-2.1-free,laguna-xs-2.1-free,inkling-2-small-free,ernie-5.5-flash-preview-free,xiaomi-mimo-v2.5-pro-free,xiaomi-mimo-v2.5-free,xiaomi-mimo-v2-pro-free,xiaomi-mimo-v2-omni-free,mimo-v2-flash-free,qwen3.6-plus-preview-free,span-01-lite-free,elephant-1-free,mammoth-1-free,lfm-3-1.7b-free,agents-a1-free,intern-s2-free,dots-3-note-preview-free,muse-ember-1.1-free,tinsel-alpha-free,union-alpha-free,crouton-alpha-free,xing4.0-29b-a4b-free,north-mini-code-free,coding-glm-5.3-flash-free,coding-glm-5.3-free,coding-glm-5.4-free,coding-glm-5.2-free,coding-minimax-m3-free,coding-kimi-k3-free,kimi-for-coding-free,k2.6-code-preview-free'
};
