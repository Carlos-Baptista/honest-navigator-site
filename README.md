# The Honest Navigator — site

Site estático (HTML, CSS e JS, sem build) para o GitHub Pages.

## Ver localmente

```bash
cd honest-navigator-site
python3 -m http.server 8000
# abrir http://localhost:8000
```

É preciso um servidor local: os caminhos são relativos e as fontes não carregam a partir de `file://`.

## Publicar no GitHub Pages

1. Settings → Pages → Build and deployment → Source: **Deploy from a branch**.
2. Branch: `main`, pasta `/ (root)` → Save.
3. Fica em `https://carlos-baptista.github.io/honest-navigator-site/`.

Todos os caminhos são relativos, por isso o site funciona tanto nesse endereço como num domínio próprio.

## Estrutura

```
index.html              hero (o pó forma o nome, a imagem expõe-se) + índice
agora/index.html        página "now"
projectos/index.html    presets (visor antes/depois) + índice de projectos
media-kit/index.html    media kit (isolado: fora do menu, noindex; o link só se partilha)
assets/
  css/  tokens.css (design system v1.5), base, components (pill, botões), hero, pages
  js/   i18n.js (PT/EN), nav-pill.js, hero.js, pages.js (brilho + visor de presets)
  fonts/ Fraunces e Anybody, variáveis, OFL (licenças incluídas)
  img/  presets/ (original + 6 presets, 720 e 1080 px, webp), favicon.svg
docs/
  design-system.html    a fonte de verdade visual
  decisoes.md           porquê de cada escolha + o que está em aberto
design/prototipos/      artboards do canvas (arquivo; só correm dentro do canvas)
```

## Princípios

- Sem dependências externas: as fontes e as imagens são servidas pelo próprio site.
- Acessível por defeito: com `prefers-reduced-motion` o hero aparece logo exposto e sem animações. Com `prefers-reduced-transparency` o vidro passa a sólido. Os alvos de toque têm ≥ 44 px e o contraste do texto é ≥ 4.5:1.
- Sem JavaScript, tudo continua legível: o hero aparece exposto e os links funcionam.
