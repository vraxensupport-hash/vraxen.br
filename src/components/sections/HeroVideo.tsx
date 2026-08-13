import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { waLink } from '@/config/site';
import { HeroMedia } from '@/components/sections/HeroMedia';

/* ────────────────────────────────────────────────────────────
   Hero.

   POV: preto editorial. A hero anterior era branca, com um vídeo de tela
   cheia atrás e o texto espremido num gradiente na base. O site inteiro é
   preto — a pessoa entrava e parecia outra marca até rolar a página.

   Agora a tipografia é a protagonista, sobre o preto da casa, e o vídeo
   (mão preta sobre fundo branco) vira uma JANELA CLARA recortada dentro do
   escuro. É o elemento-assinatura: contraste máximo, e usa um ativo que já
   era da marca em vez de mais um fundo genérico.

   Vermelho com parcimônia, como manda a referência: só no ponto do título,
   no dot pulsante e no CTA principal. Nada mais.

   PERFORMANCE — por que não tem motion/react aqui:
   a entrada é CSS (.hero-rise / .hero-fade-up em globals.css), então começa
   no primeiro paint em vez de esperar a hidratação. O título, que é o
   elemento de LCP, sobe dentro de uma máscara: transform puro, sem animar
   opacidade, então nasce pintado. O componente é server component, zero JS.
   ──────────────────────────────────────────────────────────── */

const HERO_WA_TEXT =
  'Olá! Vim pelo site da Vraxen e quero um orçamento para o meu projeto.';

const TAGS = ['Sites', 'Sistemas Web', 'Automação'];

/* Linha do título que sobe de dentro de uma máscara. */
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
      className="relative flex flex-col justify-end overflow-hidden bg-ink"
      style={{ minHeight: '100svh' }}
      aria-label="Apresentação"
    >
      {/* Brilho vinho, ancorado no canto onde o olho entra */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 15% 20%, rgb(var(--wine) / 0.28) 0%, transparent 62%), radial-gradient(ellipse 45% 40% at 85% 90%, rgb(var(--red) / 0.07) 0%, transparent 70%)',
        }}
      />

      <div className="container relative z-10 grid items-end gap-10 pb-14 pt-28 md:pb-16 md:pt-32 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        {/* ── Coluna do texto ── */}
        <div className="min-w-0">
          {/* Estático de propósito: é o primeiro texto a pintar. */}
          <div className="mb-7 flex items-center gap-2.5">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span
                className="absolute inline-flex h-full w-full rounded-full bg-red opacity-60"
                style={{ animation: 'scroll-pulse 1.6s ease-in-out infinite' }}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-soft/70">
              Empresa brasileira, atendemos o mundo todo
            </span>
          </div>

          <h1
            className="font-display font-light text-paper"
            style={{
              fontSize: 'clamp(2.6rem, 9vw, 6rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.035em',
            }}
          >
            <Linha delay={0.05}>Um estúdio,</Linha>
            <Linha delay={0.12}>
              <em className="italic text-paper-dim" style={{ fontVariationSettings: '"SOFT" 100' }}>
                zero limites
              </em>
              <span className="text-red">.</span>
            </Linha>
            <Linha delay={0.19}>Sob medida.</Linha>
          </h1>

          <p
            className="hero-fade-up mt-7 max-w-[46ch] font-sans leading-relaxed text-paper-dim"
            style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.1rem)', animationDelay: '0.28s' }}
          >
            Sites, sistemas web e automação de WhatsApp, construídos do zero para o
            seu negócio. Sem template, sem enrolação.
          </p>

          <div
            className="hero-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '0.34s' }}
          >
            <a
              href={waLink(HERO_WA_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Quero meu orçamento pelo WhatsApp"
              className="group inline-flex items-center justify-center gap-2.5 bg-red px-7 py-4 font-mono text-[12px] uppercase tracking-widest text-paper transition-colors duration-300 hover:bg-red-deep active:scale-[0.98]"
            >
              Quero meu orçamento
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <Link
              href="/projetos"
              aria-label="Ver projetos da Vraxen"
              className="inline-flex items-center justify-center border border-white/[0.14] px-7 py-4 font-mono text-[12px] uppercase tracking-widest text-paper-soft transition-colors duration-300 hover:border-white/30 hover:text-paper"
            >
              Ver projetos
            </Link>
          </div>
        </div>

        {/* ── A janela clara: assinatura da página ── */}
        <div
          className="hero-fade-up relative lg:pb-2"
          style={{ animationDelay: '0.42s' }}
        >
          {/* 4:5 nos dois tamanhos: é o recorte em que a figura foi encodada,
              então o object-cover não corta nada dela. */}
          <HeroMedia className="aspect-[4/5] w-full" />

          {/* Rodapé da janela: o que fazemos, sem virar mais um card */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            {TAGS.map((tag, i) => (
              <span key={tag} className="flex items-center gap-5">
                {i > 0 && <span aria-hidden className="h-3 w-px bg-white/[0.14]" />}
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-soft/60">
                  {tag}
                </span>
              </span>
            ))}
            <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.16em] text-paper-soft/40">
              PT · ES · EN
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
