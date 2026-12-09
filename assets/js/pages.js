// Páginas interiores: brilho quente que segue o cursor + visor de presets.
(() => {
  const glow = document.querySelector('.page-glow');
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      glow.style.setProperty('--gx', e.clientX + 'px');
      glow.style.setProperty('--gy', e.clientY + 'px');
    }, { passive: true });
  }

  // Email montado no browser: quem visita vê-o, os bots que lêem o HTML não o apanham à primeira
  document.querySelectorAll('[data-mail-u]').forEach((el) => {
    const addr = el.dataset.mailU + '@' + el.dataset.mailD;
    el.href = 'mailto:' + addr;
    if (el.hasAttribute('data-mail-show')) el.textContent = addr;
  });

  // Visor antes/depois: arrastar (ou setas do teclado) e escolher o preset
  const viewer = document.querySelector('[data-viewer]');
  if (!viewer) return;
  const compare = viewer.querySelector('.compare');
  const range = compare.querySelector('input[type="range"]');
  const after = compare.querySelector('.compare__after');
  const tag = compare.querySelector('.compare__tag--after');
  const chips = [...viewer.querySelectorAll('.chip')];

  const setPos = (v) => compare.style.setProperty('--pos', v + '%');
  range.addEventListener('input', () => setPos(range.value));
  setPos(range.value);

  chips.forEach((chip) => chip.addEventListener('click', () => {
    const id = chip.dataset.preset;
    const img = new Image();
    img.srcset = `../assets/img/presets/${id}-720.webp 720w, ../assets/img/presets/${id}-1080.webp 1080w`;
    img.sizes = after.sizes;
    img.decode ? img.decode().catch(() => {}).finally(swap) : swap();
    function swap() {
      after.srcset = img.srcset;
      after.alt = chip.dataset.alt;
      tag.textContent = chip.dataset.name;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    }
  }));
})();
