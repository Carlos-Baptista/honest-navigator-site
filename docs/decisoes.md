# Decisões

Registo do porquê das coisas. Quando uma decisão mudar, acrescenta uma entrada nova em vez de apagar a antiga.

## Conceito

**29 Nov 2026: a luz vive no código, não em fotografias novas.**
O site mantém o conceito de luz mas deixa de depender de produzir assets (a foto da secretária, o vídeo das falésias). Objectivo: reduzir o atrito sem perder algo único. Referência de ambiente: animaticss.com.

**29 Nov 2026: o hero é uma exposição.**
A página começa subexposta (escuro denso, não cinzento lavado) e expõe-se com o scroll; o cursor é a única luz no início. Lição do primeiro protótipo: o subexposto tem de ter pretos densos, senão a luz não se lê como luz.

**2 Dez 2026: o pó forma o nome (hero 4).**
Inspirado no animaticss.com, onde a identidade forma a imagem. As partículas juntam-se e desenham "The Honest Navigator" antes de o título sólido aparecer. O scroll pode ser longo desde que cada segmento traga um acontecimento.
O hero 3 (exposição + luz, sem pó) ficou nos protótipos como alternativa.

**4 Dez 2026: a dica de scroll fica.** Pode ser redesenhada mais tarde.

## Tipografia

**29 Nov 2026: sai a Awesome Serif, entra a Fraunces afinada.**
A Awesome Serif (Nicky Laatz) é comercial e vende a licença web separada da licença desktop. Não havia certeza de ter a licença certa, por isso saiu.
Substituta: Fraunces (SIL OFL), afinada com `'SOFT' 0, 'WONK' 0`. Sem isso parece a Fraunces de toda a gente. Peso 250 no hero e nos H1, 300 nos restantes títulos, tamanho óptico automático.
Critério pessoal: o "l" minúsculo não pode ser igual ao "I" maiúsculo.

**4 Dez 2026: fontes alojadas no próprio site.**
A Fraunces e a Anybody estão em `assets/fonts` (woff2 variáveis, OFL). Não há pedidos ao Google Fonts, por isso o IP dos visitantes não sai para terceiros.

## Interface

**Regra geral: cada função tem uma só linguagem.**
- Vidro: navegação.
- Texto pequeno e plano: informação de câmara (fotómetro, f/, ISO, EV).
- Pó e brilho: luz.

Quando duas destas linguagens se tocam, mistura-se. Exemplo: as marcas de visor nos cantos e a pill de vidro competiam, e as marcas saíram.

**4 Dez 2026: regra de formas.**
O que se clica é cápsula (`border-radius: 999px`). O que se lê ou vê (texto, fotografias, blocos, linhas) é recto. A forma une e o material distingue: laranja sólido para acção, vidro para navegação.

**4 Dez 2026: menu em pill de vidro.**
- A página actual fica numa cápsula de vidro com tom quente, que desliza com mola até ao link em hover ou foco. Na home não há cápsula em repouso.
- Um reflexo de luz segue o cursor dentro do vidro.
- As páginas do site são numeradas como fotogramas (01, 02). O Presets é externo e não tem número, e é isso que o distingue. A seta só aparece em hover.
- Sem parênteses `[ ]`, sem divisores e sem pulse no menu. O pulse fica só no cabeçalho da página Agora.
- Os números justificam-se como fotogramas de um rolo e porque já existe numeração no índice de Projectos. Se o site nunca passar de duas páginas, perdem força.

**4 Dez 2026: botões.**
Cápsula com "light chase" no hover e no foco: uma luz âmbar → creme corre à volta no sentido dos ponteiros. O light chase é reconstruído, porque o original da v1.2 perdeu-se.

**4 Dez 2026: mobile.**
- A pill desce para o fundo do ecrã, ao alcance do polegar.
- Sem cursor, a luz passeia sozinha e segue o dedo quando há toque.
- O fotómetro com régua passa a uma linha de texto junto ao título ("A expor · 1/640 · EV −2.0").

**4 Dez 2026: PT/EN.**
- O HTML está em português e os elementos com `data-en` têm a versão inglesa. A escolha fica guardada no browser. Por defeito segue a língua do browser (pt → PT, o resto → EN).
- Para SEO, mais tarde, pode passar a `/en/` com páginas próprias.

**4 Dez 2026: Projectos com visor de presets.**
O destaque dos presets é um visor antes/depois com as fotos reais dos seis presets: arrasta-se para comparar com o original e escolhe-se o preset. É o produto a demonstrar-se a si próprio, com assets que já existiam.

**4 Dez 2026: cursor "ponto de luz".**
O cursor é a fonte da luz que já segue o rato: um ponto creme com brilho âmbar, que se abre num halo sobre o que é clicável. Testaram-se outras duas hipóteses, "diafragma" (um anel que fecha) e "foco" (cantos de autofoco). O foco saiu por ser parente dos parênteses e das marcas de visor.
- Só com rato. Em toque, a luz segue o dedo como antes.
- O ponto segue o rato sem atraso.
- O cursor do sistema volta em campos de texto, com movimento reduzido e em modo de alto contraste.

**9 Dez 2026: media kit numa página isolada.**
O media kit (`media-kit/`) e o currículo existem, mas não se chega lá a partir do site: quem vem do Instagram não tem de lidar com essa parte. Partilho o link quando quero.
- Fora do menu, sem links internos a apontar para lá e com `noindex`. Não há `robots.txt` a listá-la, porque esse ficheiro é público e anunciava o endereço.
- O repositório é público, por isso o media kit fica visível no GitHub. Não tem dados sensíveis. O currículo, se tiver, não entra no repositório (PDF enviado à parte).
- Só a marca no cabeçalho leva de volta ao site. O caminho é num sentido: o media kit aponta para o site, o site nunca aponta para o media kit.
- Troca de produto por conteúdo, sem preços por agora. Sem secção de parcerias anteriores, porque ainda não as há.
- Números: mediana por reel como número principal (conservadora, porque inclui as 5 versões de cada reel) e o melhor reel em destaque à parte. Actualizar só antes de enviar a uma marca.
- O email é montado no browser, para os bots que lêem o HTML não o apanharem à primeira.
- Tem folha de impressão com fundo claro, para exportar em PDF quando uma marca pedir anexo.

## Em aberto

- [ ] Link directo para o produto Natural (0 €) na Payhip. Hoje aponta para a loja.
- [ ] Frase sobre o que faz o Honest Navigator Post Creator (marcada com `[ ]` no Agora).
- [ ] Reescrever os textos do Agora e dos Projectos com as minhas palavras. Os actuais são rascunhos.
- [ ] Imagem para partilha (og:image). As capas da Everyday Collection usam Poppins e Lora, que não são a tipografia do site.
- [ ] Portfolio de fotografia.
- [ ] Decidir se o hero 3 volta a ser opção ou se fica arquivado.
- [ ] Media kit: capas dos quatro reels (hoje são só texto, com link para o Instagram).
