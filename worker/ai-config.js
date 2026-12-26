/* ============================================================================
   HOLOMATRIX AI MODELS: the only file you edit to change AI models. It is small on purpose.
   (The AI knowledge text lives in worker/ai-knowledge.js.)

   Several model names per provider, separated by commas. The first one that works answers.
   The 4 main providers are tried first (in random order); Requesty, Cohere and AIHubMix are the backups.
   Checked against each provider's lists in December 2026.
   ============================================================================ */

export { KNOWLEDGE } from './ai-knowledge.js';

export const MODELS = {
  gemini:     'gemini-3.1-flash-lite,gemini-3.5-flash-lite',
  groq:       'openai/gpt-oss-20b,openai/gpt-oss-120b',
  openrouter: 'openrouter/free,google/gemma-4-31b-it:free,google/gemma-4-26b-a4b-it:free,nvidia/nemotron-3.5-lightning:free,nvidia/nemotron-3.5-super-vl:free,prime-intellect/intellect-4:free,particle-ai/particle-1:free,recursive/flint-v1.1:free,nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free,z-ai/glm-5.3:free',
  cloudflare: '@cf/google/gemma-4-26b-a4b-it,@cf/meta/llama-3.3-70b-instruct-fp8-fast,@cf/meta/llama-4-scout-17b-16e-instruct',
  requesty:   'google/gemma-4-31b-it,nvidia/nemotron-3.5-lightning-30b-a3b,nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
  cohere:     'command-a-plus-05-2026,command-a-03-2025,command-r7b-12-2024',
  aihubmix:   'xiaomi-mimo-v2.6-pro-free,gemma-4-31b-it-free,coding-glm-5.3-flash-free,coding-minimax-m3-free,coding-glm-5.3-free,coding-glm-5.4-free,intellect-4-free,glm-4.7-flash-free'
};
