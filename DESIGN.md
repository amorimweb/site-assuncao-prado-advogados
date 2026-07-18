---
name: Assunção e Prado Advogados
description: Landing page institucional de advocacia em Parauapebas, PA — identidade própria, mármore + vinho envelhecido + dourado antigo
colors:
  ink: "#3d1019"
  inkDeep: "#24080d"
  accent: "#c9a668"
  paper: "#f7f2e7"
  soft: "#e2d3bd"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(50px, 7.6vw, 108px)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.22em"
rounded:
  pill: "100px"
spacing:
  section: "8-11vw"
motion:
  reveal: "IntersectionObserver + opacity/translateY, ~1s cubic-bezier(.16,1,.3,1), respeita prefers-reduced-motion"
  parallax: "scroll listener + rAF, translateY até 90px + scale(1.08) na foto do hero"
  marquee: "faixa de texto em loop, 46s por ciclo, pausa no hover"
  goldLine: "divisor dourado com scaleX(0→1) ao entrar na viewport"
components:
  callFloat:
    backgroundColor: "var(--accent)"
    textColor: "var(--ink-deep)"
    rounded: "{rounded.pill}"
---

# Design System: Assunção e Prado Advogados

Composição própria, não compartilhada com outros sites do mesmo template. Paleta e ritmo derivam da identidade real do escritório (fachada em mármore bege com detalhes em vinho/bordô, logo "Assunção e Prado" gravado na parede), mas com ajustes deliberados para ter fingerprint visual distinto:

- Tons mais profundos de vinho (`--ink` / `--ink-deep`) e um dourado mais quente/antigo (`--accent`), em vez do dourado genérico usado em outras variantes "wine" do template.
- Hero assimétrico (texto ancorado à esquerda/base, não centralizado) com parallax suave na foto da fachada.
- Faixa "marquee" abaixo do hero com nome, endereço e telefone reais — elemento novo, não presente na estrutura genérica do template.
- Seção "Áreas de Atuação" em lista editorial (linhas horizontais com número, título, descrição), não em grid de cartões.
- Seção "O Escritório" reaproveita a única foto real (`/hero.png`) com um recorte/tratamento diferente (zoom + leve sepia/contraste) em vez do stock genérico anterior, com uma moldura dourada que se desenha ao entrar na viewport.
- Divisores dourados (`.goldLine`) que se desenham (scaleX 0→1) ao rolar — assinatura visual recorrente do site.
- CTA principal é `tel:` (ligar), não WhatsApp — reflete os dados reais disponíveis (telefone fixo confirmado, WhatsApp não confirmado).

## Movimento (inspiração e adaptação)

A inspiração de efeito/movimento veio de https://mateuscastro-dev.vercel.app/ (tipografia grande em caixa alta, marquee, reveals de alta energia), mas adaptada para um tom sóbrio e elegante:

| Elemento do site de referência | Adaptação aqui |
|---|---|
| Marquee rápido/agressivo | Marquee lento (46s/ciclo), letras pequenas, pausa no hover |
| Reveals rápidos e bruscos | Reveals lentos (~1s), easing suave, sem "bounce" |
| Alta energia visual | Parallax discreto na foto + linha dourada que se desenha, sem elementos piscando ou zoom brusco |

Toda a camada de movimento é feita com CSS puro + `useEffect`/`IntersectionObserver` em React — nenhuma biblioteca nova foi instalada. `prefers-reduced-motion: reduce` desativa parallax, marquee e transições, mostrando o conteúdo já revelado.
