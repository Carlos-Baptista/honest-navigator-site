// Cursor "ponto de luz": a fonte da luz que já segue o rato no site.
// Só em dispositivos com rato; sem atraso; abre-se em halo no que é clicável.
// O cursor do sistema volta em campos de texto, com movimento reduzido e em alto contraste.
(() => {
  const mq = (q) => window.matchMedia(q).matches;
  if (!mq('(hover: hover) and (pointer: fine)') || mq('(prefers-reduced-motion: reduce)') || mq('(forced-colors: active)')) return;

  const HOT = 'a, button, [role="button"], input[type="range"], label, summary, .chip';
  const TEXT = 'input:not([type="range"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"], select';

  const dot = document.createElement('div');
  dot.className = 'cursor is-hidden';
  dot.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);
  document.documentElement.classList.add('has-cursor');

  let x = -100, y = -100, queued = false;
  const paint = () => { queued = false; dot.style.transform = `translate3d(${x}px, ${y}px, 0)`; };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    dot.classList.remove('is-hidden');
    if (!queued) { queued = true; requestAnimationFrame(paint); }
  }, { passive: true });

  document.addEventListener('pointerover', (e) => {
    const t = e.target;
    const inText = !!(t.closest && t.closest(TEXT));
    dot.classList.toggle('is-text', inText);
    dot.classList.toggle('is-hot', !inText && !!(t.closest && t.closest(HOT)));
  });
  document.addEventListener('pointerdown', () => dot.classList.add('is-down'));
  document.addEventListener('pointerup', () => dot.classList.remove('is-down'));
  document.documentElement.addEventListener('pointerleave', () => dot.classList.add('is-hidden'));
  window.addEventListener('blur', () => dot.classList.add('is-hidden'));
})();
