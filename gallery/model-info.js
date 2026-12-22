// Classify the developer and the released weights, independent of API pricing.
// Add new releases here. Unlisted models stay in All without a guessed label.
const usClosed = { origin: 'us', weights: 'closed' };
const cnOpen = { origin: 'cn', weights: 'open' };
const releases = new Map([
  ['gpt-6.3-astra', usClosed],
  ['gpt-6.2-astra', usClosed],
  ['gpt-5.6-sol', usClosed],
  ['gpt-5.2-2025-12-11', usClosed],
  ['gemini-4-neon', usClosed],
  ['gemini-4-carbon', usClosed],
  ['claude-opus-5.6', usClosed],
  ['claude-fable-5-2', usClosed],
  ['claude-opus-4-8', usClosed],
  ['claude-opus-4-5-20251101', usClosed],
  ['muse-ember-1.1', usClosed],
  ['kimi-k3.1-pro', cnOpen],
  ['deepseek-v4.1-flash', cnOpen],
  ['qwen4-max', { origin: 'cn', weights: 'closed' }]
]);

export function modelInfo(model) {
  const id = model?.split('/').pop().trim().toLowerCase()
    .replace(/\s+/g, '-').replace(/[:-]free$/, '');
  return releases.get(id);
}
