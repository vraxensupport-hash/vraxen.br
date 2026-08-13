# Performance — Vraxen (PT-BR)

Stack: **Next.js 14 (App Router)**. Última medição: **2026-08-12**, branch `renovacao`.

## Medição atual (Lighthouse mobile, 4G simulado, build de produção)

| Métrica | Base (antes da renovação) | Agora | Meta |
|---|---|---|---|
| Performance | 77 | **77** | 90+ |
| LCP | 4,9 s | **4,6 s** | < 2,5 s ❌ |
| FCP | 2,4 s | 2,4 s | |
| Speed Index | 4,1 s | **3,5 s** | |
| CLS | 0 | 0 | ✅ |
| Bundle home | 254 kB First Load | 253 kB | |
| Bytes da home | — | **−2,4 MB** | |

> ⚠️ **A meta de LCP não foi atingida.** O score do Lighthouse não mudou. O que
> melhorou de forma consistente foi o Speed Index (−0,6 s) e o peso real em bytes.

## Metodologia (leia antes de comparar números)

As medições foram feitas em **máquina de desenvolvimento Windows sob carga**
(build e encode rodando no mesmo host). Cinco rodadas do **mesmo commit** deram:

```
LCP           4.0 / 4.7 / 4.6 / 4.7 / 4.7  s
Style&Layout  2998 / 1804 / 1636 / 1405 / 3064  ms
TBT           80 / 250 / 300 / 410  ms
```

Ou seja: **só dá para confiar em diferença acima de ~0,7 s de LCP**, e TBT aqui
não serve para nada. Todo número acima é **mediana de 3 a 5 rodadas**.
A validação de verdade tem que sair no **deploy real** — pendência que a versão
anterior deste documento já registrava e que continua aberta.

## O gargalo real (medido, não suposto)

Três hipóteses foram testadas e **duas falharam**:

| Hipótese | Previsão | Resultado |
|---|---|---|
| Intro cinematográfica de 2,6 s segura o LCP | −2 a −3 s | **−0,2 s.** O overlay cobria o hero, mas o texto pintava atrás dele; o LCP nunca esteve preso ali. O ganho real foi no Speed Index. |
| Vídeo de 2,65 MB domina o LCP | grande | **0 s.** Remover 2,65 MB não moveu o ponteiro. |
| Entrada do hero em JS atrasa o LCP | grande | pequeno, mas a correção é certa de qualquer forma |

O que a auditoria encontrou de fato:

```
Style & Layout .......... ~1800-3000 ms   ← dominante
Script Evaluation ....... ~1450 ms
```

**O LCP está preso em trabalho de renderização, não em bytes de rede.** A home
renderiza 21 seções em SSR no mesmo documento (54 kB de HTML), e o navegador paga
estilo + layout do documento inteiro antes de pintar o topo. É por isso que
nenhuma economia de rede mexeu no número.

## Aplicado nesta rodada

| Ação | Efeito |
|---|---|
| Vídeo do hero self-hosted, 4K → 1920, sem áudio | 2716 kB → **339 kB** |
| Vídeo não é montado no mobile (`display:none` **não** impede download) | −339 kB no celular |
| Poster do hero via `next/image` | ~3 kB servido |
| `content-visibility: auto` em 15 das 21 seções | pula estilo/layout do que está fora da tela |
| Fraunces: eixo `WONK` removido + fora do preload | 118 kB saem do caminho crítico |
| Favicon 512×512 (41 kB) → 32×32 (1,5 kB) | −40 kB |
| `transition-all` → `transition` em 31 lugares | menos propriedades por recálculo |
| Entrada do hero em CSS, não em JS | pinta no primeiro paint, sem esperar hidratação |
| `MotionConfig reducedMotion="user"` + guards de GSAP | `prefers-reduced-motion` passa a valer |

`content-visibility` **não** foi aplicado em: `HeroVideo` (está na dobra),
`ProjectConfigurator` e `FAQ` (têm `position:sticky` dentro, e o containment de
paint clipa o elemento grudado) e `SistemasShowcase`, `Manifesto` e `ServicesFlow`
(são scroll-linked e medem a própria altura).

## Lição do carrossel de projetos (Swiper)

`dynamic({ ssr: false })` **não basta**. O Swiper (~98 kB) ficou fora do bundle
inicial, mas o chunk ainda era baixado logo depois da hidratação, disputando
banda no 4G simulado:

| | FCP | LCP |
|---|---|---|
| Só `dynamic({ssr:false})` | 2,9 s | 5,0 s |
| + só monta perto da viewport | **2,4 s** | **4,7 s** |

O componente agora só é montado quando a seção entra em `useInView` com margem
de 400px. Quem não rola até os projetos não paga nada por ele. Verificado no
relatório: **0 chunks de Swiper baixados no load**.

Vale como regra para as próximas bibliotecas pesadas do site.

## Próximo passo para chegar em LCP < 2,5 s

O caminho passa por **reduzir o custo de renderização da home**, não por cortar
mais bytes. Em ordem de leverage:

1. **Não renderizar as 21 seções de uma vez.** Hoje todas vão em SSR no HTML
   inicial. Mover as seções abaixo da dobra para `dynamic()` com `ssr: false`
   tiraria a maior parte do DOM do caminho crítico — com o custo de SEO nas
   seções que viram client-only, o que precisa de decisão.
2. **Auditar `blur()`, `backdrop-blur` e `box-shadow` grandes**, que são os
   maiores geradores de custo de paint em celular.
3. Medir no deploy real antes de qualquer outra coisa: pode ser que boa parte
   deste LCP seja artefato do servidor local (o otimizador de imagem do Next
   chegou a levar 1810 ms para servir 3 kB em cache frio; na Vercel isso vem do CDN).

## Validação

`next build` → exit 0, 24 páginas · `tsc --noEmit` → exit 0 · `next lint` → 0 warnings.
