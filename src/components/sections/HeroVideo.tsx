import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { waLink } from '@/config/site';
import { HeroMedia } from '@/components/sections/HeroMedia';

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

const FUNIL = [
  {
    n: '01',
    titulo: 'Site',
    desc: 'Presença que converte visita em conversa',
    href: '/servicos/sites',
  },
  {
    n: '02',
    titulo: 'Sistema',
    desc: 'ERP e painel que organizam a operação',
    href: '/servicos/sistemas',
  },
  {
    n: '03',
    titulo: 'Automação',
    desc: 'WhatsApp e processos rodando sozinhos',
    href: '/servicos/automacao',
  },
];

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

      <div className="container relative z-10 flex flex-1 flex-col justify-center pb-8 pt-28 md:pt-32">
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

      {/* ── O funil, no rodapé do hero ── */}
      <div className="container relative z-10 pb-10 md:pb-12">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-3">
          {FUNIL.map((etapa, i) => (
            <Link
              key={etapa.n}
              href={etapa.href}
              className="hero-fade-up group flex items-start gap-4 bg-ink/70 p-5 backdrop-blur-sm transition-colors duration-300 hover:bg-ink-2/80"
              style={{ animationDelay: `${0.58 + i * 0.08}s` }}
            >
              <span className="font-mono text-[10px] leading-none text-red">{etapa.n}</span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-display text-lg font-light leading-none text-paper">
                  {etapa.titulo}
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="text-paper-soft/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-red"
                  />
                </span>
                <span className="mt-2 block font-sans text-[13px] leading-relaxed text-paper-soft/70">
                  {etapa.desc}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
