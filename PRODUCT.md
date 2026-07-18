# Product

## Register

brand

## Platform

web

## Users

Pessoas físicas e empresas em Parauapebas (PA) que buscam um escritório de advocacia com presença física estabelecida para demandas cíveis, empresariais e imobiliárias.

## Product Purpose

Site institucional de página única para Assunção e Prado Advogados: comunica presença física, tradição e discrição institucional, levando o visitante a ligar ou visitar o escritório.

## Positioning

Escritório tradicional e discreto em Parauapebas — sem nicho de marketing agressivo, com endereço fixo (Rua C, 364, Cidade Nova) e atuação cível, empresarial e imobiliária. A descrição pública do escritório (Facebook) é deliberadamente genérica: "Escritório de advocacia em Parauapebas" — o site reflete esse tom sóbrio em vez de forçar uma especialidade.

## Brand Personality

Mármore e vinho envelhecido, com dourado antigo — luxo discreto, não vistoso. Identidade visual própria (paleta e composição ajustadas para não repetir a variante "wine" usada em outros sites do mesmo template): tons mais profundos de vinho (`--ink-deep`), dourado mais quente/antigo, layout assimétrico no hero e lista editorial nas áreas de atuação (em vez do grid genérico).

## Movimento / Efeitos

Direção de movimento inspirada em https://mateuscastro-dev.vercel.app/ (tipografia grande, faixas em marquee, reveals por scroll), adaptada para um tom sóbrio:
- Parallax suave na foto da fachada (translateY + leve scale ao rolar, via JS/rAF).
- Faixa "marquee" lenta (46s por ciclo) com nome, endereço e telefone reais — não um ticker agressivo.
- Reveals por `IntersectionObserver`, com easing lento (`cubic-bezier(.16,1,.3,1)`, ~1s) em vez de reveals rápidos.
- Linha dourada que se "desenha" (scaleX 0→1) ao entrar na viewport, usada como divisor no manifesto e no bloco "como trabalhamos".
- Moldura dourada (`.frameLine`) que aparece com leve zoom-out ao redor da foto de detalhe.
- Tudo respeita `prefers-reduced-motion` (reveals aparecem direto, sem parallax/marquee).

## Design Principles

- Presença institucional fixa como sinal de confiança (endereço e telefone reais, sempre visíveis).
- Discrição: nenhuma promessa de marketing, nenhum nicho forçado.
- Movimento como reforço de sofisticação, nunca de urgência.

## Observações / Pendências reais

- **Apenas uma foto real está disponível**: a fachada do escritório (`public/hero.png`, mármore + vinho, com o logo "Assunção e Prado" gravado na parede). Ela é usada tanto no hero quanto na seção "O Escritório" — nesta segunda, com um recorte/zoom diferente (`object-position` + leve `sepia`/contraste) para não repetir a mesma composição, evitando depender do stock genérico que estava em `public/detail.jpg`. Esse arquivo de stock permanece no projeto mas não é mais referenciado por `page.tsx`.
- **Mais fotos seriam muito bem-vindas**: interior do escritório, sala de reuniões, equipe/sócios (especialmente do Dr. Nicolau Murad Prado) — assim que disponíveis, substituir os usos de `/hero.png` na seção de detalhe por fotos reais e diversificar o acervo visual do site.
- **WhatsApp não confirmado**: os dados públicos (Facebook) trazem apenas telefone fixo (94) 3346-2743, sem número de WhatsApp. Por isso o site usa `tel:` como call-to-action principal (botão flutuante "Ligar agora") em vez de simular um WhatsApp que não foi confirmado. Se o escritório tiver WhatsApp, preencher `site.whatsapp` em `app/config.ts` para reativar os links `wa.me`.
- **Redes sociais**: existe uma página no Facebook ("Assunção Prado Advogados", ~254 seguidores) mas a URL não foi confirmada — não foi inserida no rodapé/contato para evitar link incorreto. Confirmar e adicionar em `app/config.ts` (`instagram`/novo campo `facebook`).
- E-mail do escritório (`nicolaumuradprado@gmail.com`) revela o nome de um dos sócios, Dr. Nicolau Murad Prado, mencionado no texto "sobre o escritório".
