// PT/EN sem duplicar páginas: o HTML está em português; os elementos com
// data-en têm a versão inglesa. A escolha fica guardada no browser.
// (Mais tarde, para SEO, pode passar a /en/ com páginas próprias.)
(() => {
  const KEY = 'hn-lang';
  const get = () => {
    try { const s = localStorage.getItem(KEY); if (s === 'pt' || s === 'en') return s; } catch (e) {}
    return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
  };

  const apply = (lang) => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-PT';
    document.querySelectorAll('[data-en]').forEach((el) => {
      if (el.dataset.pt === undefined) el.dataset.pt = el.innerHTML;
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.pt;
    });
    document.querySelectorAll('[data-en-label]').forEach((el) => {
      if (el.dataset.ptLabel === undefined) el.dataset.ptLabel = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'en' ? el.dataset.enLabel : el.dataset.ptLabel);
    });
    const t = document.querySelector('meta[name="hn-title-en"]');
    if (t) {
      if (!document.documentElement.dataset.ptTitle) document.documentElement.dataset.ptTitle = document.title;
      document.title = lang === 'en' ? t.content : document.documentElement.dataset.ptTitle;
    }
    document.querySelectorAll('.lang-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    window.hnLang = lang;
    document.dispatchEvent(new CustomEvent('hn:lang', { detail: lang }));
  };

  document.addEventListener('click', (e) => {
    const b = e.target.closest('.lang-switch button');
    if (!b) return;
    try { localStorage.setItem(KEY, b.dataset.lang); } catch (err) {}
    apply(b.dataset.lang);
  });

  apply(get());
})();
