# RENOVAÇÃO DO SITE VRAXEN — Plano de trabalho

> Documento-ponte criado em **2026-08-12** por uma sessão do Claude Code que estava
> aberta na pasta errada (o cofre Obsidian). O trabalho de verdade acontece **nesta
> pasta** (`Vraxen PT-BR`). Se você é a sessão nova: **leia este arquivo inteiro
> antes de começar.** Ele é descartável — pode apagar quando a renovação acabar.

---

## 0. Objetivo (nas palavras do dono)

O site está **lento**, **sem animação de verdade**, "básico" e "não impõe respeito".
Queremos deixá-lo **foda**: rápido, com scroll e movimento de nível agência,
**mobile-first de verdade** (a maioria dos clientes chega pelo celular) e visualmente
distintivo — sem cara de template.

**Abordagem decidida:** redesign **incremental, seção por seção**. O site fica no ar e
funcionando o tempo todo; a gente reergue cada seção medindo performance a cada passo.
Nada de reconstrução radical que arrisca quebrar o que já vende.

---

## 1. Princípios inegociáveis

- **Mobile-first sempre.** Toda seção é pensada primeiro no celular, depois expande pro desktop.
- **Performance é feature.** Meta: **LCP < 2.5s no mobile** (4G simulado). Cada seção nova
  passa por Lighthouse mobile antes de seguir pra próxima. Sem regressão de bundle.
- **Respeito à marca.** Preto _ink_ · off-white _paper_ · vermelho sinal `#EF0606` · vinho nos
  brilhos. Fontes: Fraunces (display) · Manrope (texto) · JetBrains Mono (labels).
  → usar a skill **`vraxen-design`** como fonte da verdade da marca.
- **Não quebrar o que funciona.** Trabalhar em **branch separada** (`renovacao`), commit
  pequeno por seção, dev server rodando pra conferir no navegador (mobile viewport).
- **Acessibilidade + `prefers-reduced-motion`** em toda animação (usar `gsap.matchMedia`).

---

## 2. Stack atual (já instalado — reaproveitar)

Next.js 14 (App Router) · TypeScript · Tailwind 3 · **Motion v12** · **GSAP 3 + @gsap/react** ·
**ogl** (WebGL) · lucide-react · react-icons · react-hook-form + zod · jspdf/html2canvas (lazy).
shadcn configurado (`components.json`, baseColor zinc, registry `@react-bits`).
Gerenciador de pacotes: **npm** (tem `package-lock.json`) — usar `npx`, não `pnpm`.

---

## 3. SETUP a fazer na sessão nova (uma vez)

### 3.1 🔴 Rotacionar a chave do 21st.dev (segurança — PENDENTE / opcional)
A chave usada foi colada em texto puro num chat, então está **exposta**. O MCP está
funcionando com ela, mas o ideal é, quando tudo estiver rodando, **gerar uma nova no
21st.dev e revogar essa** — depois refazer o passo 3.2 com a chave nova. Não bloqueia nada.

### 3.2 Conectar o 21st MCP — ✅ FEITO (2026-08-12)
Já conectado no `local config` desta pasta, via:
```
claude mcp add-json 21st '{"type":"http","url":"https://21st.dev/api/mcp","headers":{"x-api-key":"<CHAVE>"}}'
```
`claude mcp list` confirma: `shadcn ✓ Connected` **e** `21st ✓ Connected`.
- Guardado em `local` (fora do git). **NÃO** usar `--scope project` (jogaria a chave no `.mcp.json` versionado).
- Pra trocar a chave depois: `claude mcp remove 21st` e rodar o `add-json` de novo com a chave nova.
- Alternativa (bundle MCP + skills do 21st): `/plugin marketplace add 21st-dev/claude-code-plugin` + `/plugin install 21st@21st`.

### 3.3 Registries de componentes (skiper-ui + cult-ui) — ✅ JÁ CONFIGURADOS
São registries do shadcn (não são MCP). **Já foram adicionados** ao `components.json`
(bloco `"registries"`), ao lado do `@react-bits` que já existia:
```json
"@skiper-ui": "https://skiper-ui.com/registry/{name}.json",   // confirmado
"@cult-ui":   "https://cult-ui.com/r/{name}.json"             // padrão oficial cult-ui
```
Instalar componentes **por seção, sob demanda** (não instalar tudo de uma vez):
```
npx shadcn@latest add @skiper-ui/skiper40
npx shadcn@latest add @cult-ui/texture-button
```
Antes de instalar de cada registry, use o **shadcn MCP** (`search_items_in_registries` /
`list_items_in_registries`) pra ver os nomes exatos dos componentes disponíveis e escolher
os mais bonitos que combinam com a marca. Se o `add` do cult-ui reclamar da URL, confirme o
nome exato do componente pelo shadcn MCP (a URL `/r/{name}.json` é a oficial deles).

### 3.4 Branch de trabalho
```
git checkout -b renovacao
```
(Antes: commitar ou guardar os 2 arquivos que já estavam modificados em `main`.)

---

## 4. Roadmap por fases

### FASE 0 — Fundação e auditoria
- [ ] Branch `renovacao` criada.
- [ ] **Auditoria de performance** real: `next build` + Lighthouse mobile na home. Anotar LCP,
      TBT, tamanho de bundle por rota. (Já existe um `PERFORMANCE.md` no projeto — ler.)
- [ ] **Auditoria de animação**: rodar a skill **`find-animation-opportunities`** / **`improve-animations`**
      na home pra mapear o que anima mal e o que deveria animar.
- [ ] Confirmar tokens de design com **`vraxen-design`**.

### FASE 1 — Performance base (atacar o "está lento") — PRIORIDADE
- [ ] **Hero video (`HeroVideo.tsx`)**: hoje depende de um CloudFront de TERCEIRO
      (`d8j0ntlcm91z4.cloudfront.net`). Se cair, a 1ª coisa que o visitante vê some.
      → **hospedar o vídeo no próprio projeto**, comprimir, `poster` de fallback, `preload`
      adequado, e no mobile talvez imagem/poster no lugar do vídeo pesado.
- [ ] Revisar **WebGL/ogl** (custo em celular fraco) — carregar só quando visível / desktop.
- [ ] Garantir que jspdf/html2canvas continuam **fora do bundle inicial** (dynamic import).
- [ ] Imagens em **WebP/AVIF**, `next/image`, lazy loading. Fontes com `next/font`.
- [ ] Meta: **LCP < 2.5s mobile** antes de seguir.

### FASE 2 — Seções principais: mobile-first + scroll/animação
Ordem sugerida (maior impacto comercial primeiro):
1. **Hero** — primeira impressão.
2. **SistemasShowcase** (o "Vraxen ERP" 3D) — prova de capacidade; hoje entra deitado em 3D.
3. **ProjectsGrid** (os 8 projetos) — portfólio.
4. **Preços / Comparação / Benefícios**.
5. **CTA final + FAQ**.
Para cada seção: GSAP ScrollTrigger / Motion, componente bonito do skiper/cult/21st quando
couber, **conferir no viewport mobile primeiro**, depois desktop; commit por seção; Lighthouse.
Lembrar: `CircularReveal` hoje some no mobile — decidir se recria em versão mobile ou substitui.

### FASE 3 — Polimento, consistência e correções conhecidas
Micro-interações, estados de foco/hover/loading, acessibilidade, `prefers-reduced-motion`.
E resolver o **backlog abaixo** (o próprio dono já mapeou).

---

## 5. Backlog de correções já conhecidas (do brief do dono)

1. **🔴 URGENTE — o formulário de contato não entrega o lead a lugar nenhum.**
   `route.ts:40` faz `console.log` e responde `{ok:true}`. A pessoa preenche 14 campos, vê
   "enviado com sucesso", e o lead se perde. Sugestão do dono: **Resend** (e-mail direto, sem
   conta nova pra gerenciar). Resolver cedo — é o item mais caro do site em dinheiro perdido.
2. **Prazos se contradizem.** FAQ da home diz "Sites simples: 7–12 dias"; fita/pacotes/`/servicos`
   dizem "1–5 dias úteis". Unificar a mensagem.
3. **Depoimentos sem projeto correspondente.** 6 dos 8 depoimentos citam empresas que não têm
   projeto no portfólio; o LogoStrip cita "Studio JK Moda" que não existe no código. Decisão do dono.
4. **Timeline do `/sobre` para em 2024** — mas o portfólio é 2025–2026. Falta o capítulo mais forte.
5. **Hero video em CloudFront de terceiro** (já coberto na Fase 1).

---

## 6. Skills e MCPs a usar

- **Design/marca:** `vraxen-design`, `redesign-existing-projects`, `frontend-design`,
  `impeccable`, `ui-ux-pro-max`, `high-end-visual-design`, `web-design-guidelines`.
- **Animação:** `find-animation-opportunities`, `improve-animations`, `animate`,
  o pacote **`gsap-*`** (core, scrolltrigger, react, timeline, performance), `apple-design`.
- **3D (se for evoluir o showcase/WebGL):** pacote `threejs-*`.
- **MCPs:** **shadcn** (já conectado — buscar/instalar componentes), **21st** (após setup),
  browser (`Claude_Browser`) pra conferir o site rodando no viewport mobile.

---

## 7. Como retomar (sessão nova, já dentro de `Vraxen PT-BR`)

Diga algo como:
> "Leia `RENOVACAO-PLANO.md` e vamos começar pela Fase 0 (auditoria)."

E toca o barco fase por fase. Cada boa decisão vira commit; nada se perde no chat.
