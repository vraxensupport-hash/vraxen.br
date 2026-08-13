import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { waLink } from '@/config/site';
import { HeroMedia } from '@/components/sections/HeroMedia';
import { HeroPaineis } from '@/components/sections/HeroPaineis';
import { FileTree, type FileTreeElement } from '@/components/ui/file-tree';

/* A árvore mostra a estrutura de um sistema que a Vraxen entrega, não o repo
   deste site. Assim ela trabalha: em vez de enfeite de dev, o visitante lê os
   três serviços (site, painel admin, automação) na forma de arquivos. Os itens
   em vermelho são os que mais interessam a quem está avaliando. */
const ARVORE: FileTreeElement[] = [
  {
    id: 'raiz',
    name: 'sistema-do-cliente/',
    type: 'folder',
    defaultOpen: true,
    children: [
      {
        id: 'site',
        name: 'site/',
        type: 'folder',
        defaultOpen: true,
        children: [
          { id: 'catalogo', name: 'catalogo.tsx' },
          { id: 'checkout', name: 'checkout.tsx' },
        ],
      },
      {
        id: 'admin',
        name: 'painel-admin/',
        type: 'folder',
        defaultOpen: true,
        children: [
          { id: 'dash', name: 'dashboard.tsx', highlight: true },
          { id: 'estoque', name: 'estoque.tsx' },
          { id: 'vendas', name: 'vendas.tsx' },
        ],
      },
      {
        id: 'auto',
        name: 'automacao/',
        type: 'folder',
        children: [
          { id: 'wpp', name: 'whatsapp.ts', highlight: true },
          { id: 'fluxo', name: 'fluxo-n8n.json' },
        ],
      },
    ],
  },
];

/* ────────────────────────────────────────────────────────────
   Hero.

   POSICIONAMENTO: saiu "estúdio" e saiu "Um estúdio, zero limites". Estúdio
   soa a freela criativo; quem contrata sistema quer contratar engenharia.
   Entrou "Vraxen Labs · Engenharia de software" e uma promessa que diz o que
   a empresa resolve, não o que ela é: "Seu problema vira software."

   O rodapé do hero é o funil, explícito: Site → Sistema → Automação. É a
   primeira coisa que o visitante lê depois do CTA, e já diz por onde ele
   entra.

   Entrada em CSS (.hero-rise / .hero-fade-up), começa no primeiro paint sem
   esperar hidratação. O h1 sobe dentro de máscaras: transform puro, sem
   animar opacidade, então nasce pintado e não atrasa o LCP.
   Sob prefers-reduced-motion essas classes viram um fade de opacidade em vez
   de sumirem (ver globals.css) — a página continua viva sem deslocamento.
   ──────────────────────────────────────────────────────────── */

const HERO_WA_TEXT =
  'Olá! Vim pelo site da Vraxen e quero um orçamento para o meu projeto.';

function Linha({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden">
      <span className="hero-rise block" style={{ animationDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

export function HeroVideo() {
  return (
    <section
      className="relative flex flex-col overflow-hidden bg-ink"
      style={{ minHeight: '100svh' }}
      aria-label="Apresentação"
    >
      <HeroMedia />

      {/* Duas colunas no desktop: texto à esquerda, árvore à direita.
          A árvore é lg:block — no celular a hero já tem título, CTA e a faixa
          de painéis, e mais um bloco empurraria tudo para fora da dobra. */}
      <div className="container relative z-10 flex flex-1 items-center gap-12 pb-8 pt-28 md:pt-32 lg:gap-16">
        <div className="min-w-0 flex-1">
        {/* Eyebrow: quem somos, em uma linha */}
        <div
          className="hero-fade-up mb-8 flex flex-wrap items-center gap-x-4 gap-y-2"
          style={{ animationDelay: '0.05s' }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-red">
            Vraxen Labs
          </span>
          <span aria-hidden className="h-3 w-px bg-white/20" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-soft/60">
            Engenharia de software
          </span>
          <span aria-hidden className="h-3 w-px bg-white/20" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-soft/60">
            8 projetos entregues
          </span>
        </div>

        <h1
          className="max-w-[14ch] font-display font-light text-paper"
          style={{
            fontSize: 'clamp(2.7rem, 8.5vw, 6rem)',
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
          }}
        >
          <Linha delay={0.12}>Seu problema</Linha>
          <Linha delay={0.24}>
            vira software<span className="text-red">.</span>
          </Linha>
        </h1>

        <p
          className="hero-fade-up mt-7 max-w-[52ch] font-sans leading-[1.6] text-paper-dim"
          style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', animationDelay: '0.36s' }}
        >
          Sites que vendem, sistemas que organizam e automações que trabalham
          sozinhas. Engenharia sob medida para empresas que já passaram da fase
          do improviso.
        </p>

        <div
          className="hero-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          style={{ animationDelay: '0.46s' }}
        >
          <a
            href={waLink(HERO_WA_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quero meu orçamento pelo WhatsApp"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-red px-8 py-4 font-sans text-[14px] font-semibold text-paper transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
            style={{
              boxShadow:
                '0 0 0 1px rgb(239 6 6 / 0.35), 0 0 24px rgb(239 6 6 / 0.32), 0 0 52px rgb(239 6 6 / 0.14)',
            }}
          >
            Diagnóstico gratuito
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <Link
            href="/projetos"
            aria-label="Ver projetos da Vraxen"
            className="inline-flex items-center justify-center rounded-full border border-white/[0.16] px-8 py-4 font-sans text-[14px] text-paper-soft transition-colors duration-300 hover:border-white/35 hover:text-paper"
          >
            Ver o que já entregamos
          </Link>
        </div>
        </div>

        {/* ── Árvore de arquivos: o que a gente entrega, em forma de projeto ── */}
        <div
          className="hero-fade-up hidden w-[22rem] shrink-0 lg:block xl:w-[24rem]"
          style={{ animationDelay: '0.52s' }}
        >
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-soft/50">
              Um projeto por dentro
            </span>
          </div>
          <FileTree
            elements={ARVORE}
            className="bg-ink/60 backdrop-blur-sm"
            defaultOpenIds={['raiz']}
          />
        </div>
      </div>

      {/* ── Faixa de painéis no rodapé do hero ── */}
      <div
        className="hero-fade-up container relative z-10 pb-10 md:pb-12"
        style={{ animationDelay: '0.58s' }}
      >
        <HeroPaineis />
      </div>
    </section>
  );
}
