/* ============================================================================
   HOLOMATRIX AI MODELS: the only file you edit to change AI models. It is small on purpose.
   (The default AI knowledge text lives in worker/ai-knowledge.js.)

   Several model names per provider, separated by commas. The first one that works answers; the order matters, put the best and fastest first.
   The 4 main providers are tried first (in random order); Requesty, Cohere and AIHubMix are the backups.
   The AI chat tries at most 40 models per question (Cloudflare's free plan allows 50 outside requests per visit), so keep the best ones near the front.
   AIHubMix: check https://aihubmix.com/models/retirements before adding a model (its main models page still shows retired ones).
   ============================================================================ */

export { KNOWLEDGE } from './ai-knowledge.js';

export const MODELS = {
  gemini:     'gemini-3.1-flash-lite,gemini-3.5-flash-lite',
  groq:       'openai/gpt-oss-20b,openai/gpt-oss-120b',
  openrouter: 'openrouter/free,google/gemma-4-31b-it:free,google/gemma-4-26b-a4b-it:free,nvidia/nemotron-3.5-lightning:free,nvidia/nemotron-3.5-super-vl:free,prime-intellect/intellect-4:free,particle-ai/particle-1:free,recursive/flint-v1.1:free,nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free,z-ai/glm-5.3:free',
  cloudflare: '@cf/google/gemma-4-26b-a4b-it,@cf/meta/llama-3.3-70b-instruct-fp8-fast,@cf/meta/llama-4-scout-17b-16e-instruct',
  requesty:   'google/gemma-4-31b-it,nvidia/nemotron-3.5-lightning-30b-a3b,nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
  cohere:     'command-a-plus-05-2026,command-a-03-2025,command-r7b-12-2024',
  aihubmix:   'xiaomi-mimo-v2.6-pro-free,xiaomi-mimo-v2.6-flash-free,glm-5.3-free,glm-latest-free,gemma-4-31b-it-free,gemma-4-26b-a4b-it-free,intellect-4-free,nemotron-3.5-lightning-free,nemotron-3.5-super-vl-free,nemotron-3-nano-omni-30b-a3b-reasoning-free,flint-v1.1-free,particle-1-free,ernie-5.5-flash-preview-free,qwen3.6-plus-preview-free,glm-4.7-flash-free'
};
