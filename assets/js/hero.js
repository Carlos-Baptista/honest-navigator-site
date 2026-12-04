// Hero: pó → nome → exposição.
// 1. no escuro, o pó flutua e o cursor (ou o dedo) é a única luz;
// 2. com o scroll, as partículas juntam-se e desenham o nome;
// 3. o fotómetro sobe, o título sólido aparece e a luz apaga-se;
// 4. exposto: entram o texto e o botão.
(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return; // fica exposto, sem animação

  const stage = hero.querySelector('.hero__stage');
  const canvas = hero.querySelector('.hero__dust');
  const title = hero.querySelector('.hero__title');
  const statusEl = hero.querySelector('[data-hero-status]');
  const shutterEls = hero.querySelectorAll('[data-hero-shutter]');
  const evEls = hero.querySelectorAll('[data-hero-ev]');
  const ticks = [...hero.querySelectorAll('.meter__ticks span')];
  const ctx = canvas.getContext('2d');

  const SHUTTERS = ['1/1000', '1/800', '1/640', '1/500', '1/400', '1/320', '1/250', '1/200', '1/160', '1/125'];
  const STATUS = { pt: ['A expor', 'Exposto'], en: ['Exposing', 'Exposed'] };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  hero.classList.add('hero--live');
  let baseTitle = document.title;

  let W = 0, H = 0, parts = [], p = 0, visible = true, raf = 0;
  let mx = 0, my = 0, idle = true, lastMove = 0, t0 = performance.now();

  // ── partículas a partir das linhas reais do título ──
  const build = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = stage.clientWidth; H = stage.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cs = getComputedStyle(title);
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const o = off.getContext('2d');
    o.font = `${cs.fontWeight} ${cs.fontSize} Fraunces`;
    o.fillStyle = '#fff'; o.textBaseline = 'alphabetic';
    try { o.letterSpacing = cs.letterSpacing; } catch (e) {}
    const asc = o.measureText('Hg').fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.9;
    const sr = stage.getBoundingClientRect();
    const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const text = n.textContent.trim(); if (!text) continue;
      range.selectNodeContents(n);
      const r = range.getClientRects()[0]; if (!r) continue;
      o.fillText(text, r.left - sr.left, r.top - sr.top + asc);
    }
    const data = o.getImageData(0, 0, W, H).data, pts = [];
    const step = W < 640 ? 2 : 3;
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 140) pts.push(x, y);
    const max = W < 640 ? 900 : 1600, count = Math.min(pts.length / 2, max);
    parts = [];
    for (let i = 0; i < count; i++) {
      const k = (Math.random() * (pts.length / 2)) | 0;
      parts.push({ tx: pts[2 * k], ty: pts[2 * k + 1], hx: Math.random() * W, hy: 60 + Math.random() * (H - 120),
        s: 0.8 + Math.random() * 1.6, d: Math.random() * 0.35, ph: Math.random() * 6.28, sp: 0.2 + Math.random() * 0.5 });
    }
  };

  // ── estado ligado ao scroll ──
  const update = () => {
    const r = hero.getBoundingClientRect();
    p = clamp(-r.top / (r.height - innerHeight));
    const pe = clamp((p - 0.1) / 0.75);
    const step = Math.round(pe * 9), ev = -3 + step / 3;
    const evLabel = ev === 0 ? '0.0' : (ev < 0 ? '−' : '+') + Math.abs(ev).toFixed(1);
    const solid = clamp((p - 0.66) / 0.2), reveal = clamp((p - 0.82) / 0.16);
    const s = stage.style;
    s.setProperty('--shade', ((1 - pe) * 0.55).toFixed(3));
    s.setProperty('--glow', (pe * pe).toFixed(3));
    s.setProperty('--grain', (0.05 + (1 - pe) * 0.12).toFixed(3));
    s.setProperty('--solid', solid.toFixed(3));
    s.setProperty('--reveal', reveal.toFixed(3));
    s.setProperty('--lift', ((1 - reveal) * 16).toFixed(1));
    s.setProperty('--hint', clamp(1 - p * 4).toFixed(3));
    s.setProperty('--needle', ((ev + 3) / 6 * 100).toFixed(2) + '%');
    shutterEls.forEach((el) => { el.textContent = SHUTTERS[step]; });
    evEls.forEach((el) => { el.textContent = 'EV ' + evLabel; });
    ticks.forEach((tk, i) => tk.classList.toggle('on', i <= 9 && (i - 9) / 3 <= ev));
    const lang = window.hnLang === 'en' ? 'en' : 'pt';
    statusEl.textContent = STATUS[lang][p >= 0.999 ? 1 : 0];
    document.title = p >= 0.999 ? baseTitle : `f/2.8 · ${SHUTTERS[step]} · ${baseTitle}`;
    hero.querySelector('.hero__more').inert = reveal < 0.5;
  };

  // ── desenho ──
  const draw = (now) => {
    raf = requestAnimationFrame(draw);
    if (!visible || !parts.length) return;
    const t = (now - t0) / 1000;
    if (now - lastMove > 2500) idle = true;
    if (idle && p < 0.6) { mx = W * 0.45 + Math.cos(t * 0.32) * W * 0.27; my = H * 0.49 + Math.sin(t * 0.47) * H * 0.2; }
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const lightOn = 1 - clamp((p - 0.55) / 0.3), R = Math.max(240, Math.min(W, H) * 0.5);
    if (lightOn > 0) {
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, R);
      g.addColorStop(0, `rgba(245,210,140,${0.26 * lightOn})`);
      g.addColorStop(0.2, `rgba(200,160,64,${0.18 * lightOn})`);
      g.addColorStop(0.5, `rgba(200,96,26,${0.07 * lightOn})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    const conv = clamp((p - 0.1) / 0.5), fade = 1 - clamp((p - 0.7) / 0.2) * 0.9, lit = R * 0.74;
    for (const q of parts) {
      let e = clamp((conv - q.d) / 0.65);
      e = e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
      const dx = q.hx + Math.sin(t * q.sp + q.ph) * 22, dy = q.hy + Math.cos(t * q.sp * 0.8 + q.ph) * 16;
      const x = dx + (q.tx - dx) * e, y = dy + (q.ty - dy) * e;
      const near = clamp(1 - Math.hypot(x - mx, y - my) / lit) * lightOn;
      const a = Math.min(1, (0.10 + near * 0.85 + e * 0.45) * fade);
      if (a < 0.02) continue;
      ctx.fillStyle = `rgba(245,225,185,${a.toFixed(3)})`;
      ctx.fillRect(x, y, q.s, q.s);
    }
    ctx.globalCompositeOperation = 'source-over';
  };

  const point = (x, y) => { const r = stage.getBoundingClientRect(); mx = x - r.left; my = y - r.top; idle = false; lastMove = performance.now(); };
  window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') point(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener('touchstart', (e) => { const t = e.touches[0]; if (t) point(t.clientX, t.clientY); }, { passive: true });
  window.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) point(t.clientX, t.clientY); }, { passive: true });
  window.addEventListener('scroll', update, { passive: true });
  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { build(); update(); }, 150); });
  document.addEventListener('hn:lang', () => { baseTitle = document.title; update(); setTimeout(build, 50); });
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(hero);

  update();
  (document.fonts ? document.fonts.load(`250 100px Fraunces`).then(() => document.fonts.ready) : Promise.resolve())
    .then(() => { build(); update(); });
  raf = requestAnimationFrame(draw);
})();
