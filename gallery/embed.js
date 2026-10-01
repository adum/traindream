(() => {
  const params = new URLSearchParams(location.search);
  const preview = params.get('preview') === '1';
  if (!preview) return;
  document.documentElement.classList.add('gallery-preview');
  const style = document.createElement('style');
  style.textContent = '.gallery-preview .interface,.gallery-preview .hud,.gallery-preview [data-gallery-ui],.gallery-preview .toast{display:none!important}';
  document.head.append(style);

  // Thumbnails never need sound. Full versions keep their original audio controls.
  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (AudioContextType) {
    const mutedContext = class extends AudioContextType {
      constructor(...args) { super(...args); this.suspend().catch(() => {}); }
      resume() { return Promise.resolve(); }
    };
    window.AudioContext = mutedContext;
    if (window.webkitAudioContext) window.webkitAudioContext = mutedContext;
  }
  const muteMedia = () => document.querySelectorAll('audio,video').forEach(media => { media.muted = true; media.volume = 0; });
  document.addEventListener('play', muteMedia, true);
  document.addEventListener('DOMContentLoaded', muteMedia);
  window.addEventListener('load', () => {
    const announce = () => requestAnimationFrame(() => requestAnimationFrame(() => {
      parent.postMessage({ type: 'traindream:preview-ready' }, '*');
    }));
    const loader = document.querySelector('.loading-screen');
    if (loader && !loader.classList.contains('ready')) {
      const observer = new MutationObserver(() => {
        if (loader.classList.contains('ready')) { observer.disconnect(); announce(); }
      });
      observer.observe(loader, { attributes: true, attributeFilter: ['class'] });
    } else announce();
  }, { once: true });
})();
