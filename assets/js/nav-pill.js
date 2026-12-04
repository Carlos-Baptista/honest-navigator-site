// Menu em pill de vidro: a cápsula marca a página actual e desliza até ao link
// em hover/foco; um reflexo de luz segue o cursor dentro do vidro.
(() => {
  const pill = document.querySelector('.nav-pill');
  if (!pill) return;
  const ind = pill.querySelector('.nav-pill__ind');
  const links = [...pill.querySelectorAll('a')];
  const current = pill.querySelector('a[aria-current]');

  const moveTo = (link) => {
    if (!link) { ind.classList.remove('is-on'); return; }
    ind.style.width = link.offsetWidth + 'px';
    ind.style.transform = `translateX(${link.offsetLeft}px)`;
    ind.classList.add('is-on');
  };
  const reset = () => moveTo(current);

  // primeira posição sem animação
  ind.style.transition = 'none';
  reset();
  requestAnimationFrame(() => requestAnimationFrame(() => { ind.style.transition = ''; }));

  links.forEach((a) => {
    a.addEventListener('pointerenter', () => moveTo(a));
    a.addEventListener('focus', () => moveTo(a));
  });
  pill.addEventListener('pointerleave', () => { reset(); pill.classList.remove('is-lit'); });
  pill.addEventListener('focusout', (e) => { if (!pill.contains(e.relatedTarget)) reset(); });
  pill.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = pill.getBoundingClientRect();
    pill.style.setProperty('--mx', `${e.clientX - r.left}px`);
    pill.style.setProperty('--my', `${e.clientY - r.top}px`);
    pill.classList.add('is-lit');
  });

  // as larguras mudam quando a fonte carrega, com o idioma e com o tamanho do ecrã
  const settle = () => { ind.style.transition = 'none'; reset(); requestAnimationFrame(() => { ind.style.transition = ''; }); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
  document.addEventListener('hn:lang', settle);
  window.addEventListener('resize', settle);
})();
