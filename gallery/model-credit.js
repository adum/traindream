const families = new Map([
  ['gpt', 'openai'], ['claude', 'claude'], ['gemini', 'gemini'],
  ['kimi', 'kimi'], ['muse', 'muse'], ['deepseek', 'deepseek'],
  ['qwen4', 'qwen']
]);

export function renderModelCredit(node, model) {
  node.textContent = model || 'Model not recorded';
  if (!model) return;
  const name = model.split('/').pop().toLowerCase();
  const family = families.get(name.split(/[-\s]/)[0]);
  if (!family) return;
  const icon = document.createElement('img');
  icon.src = `/gallery/model-icons/${family}.svg`;
  icon.className = 'model-icon';
  icon.width = icon.height = 16;
  icon.alt = '';
  node.prepend(icon);
}
