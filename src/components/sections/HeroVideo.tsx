import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { waLink } from '@/config/site';
import { HeroMedia } from '@/components/sections/HeroMedia';

/* ────────────────────────────────────────────────────────────
   Hero.

   A figura não mora mais dentro de uma janela com borda: ela é invertida no
   encode (branca sobre preto) e sangra direto no fundo do site, com máscara
   de gradiente dissolvendo as bordas. Era a moldura branca que estava feia.

   Ela reage ao mouse (ver HeroMedia): o vídeo avança e volta conforme você
   move o cursor. Movimento comandado pelo usuário, não autoplay.

   Vermelho com parcimônia, como manda a referência da marca: só o ponto do
   título, o dot pulsante e o CTA principal.

   PERFORMANCE: entrada em CSS (.hero-rise / .hero-fade-up), então começa no
   primeiro paint em vez de esperar hidratação. O h1, que é o elemento de
   LCP, sobe dentro de máscaras — transform puro, sem animar opacidade,
   então nasce pintado.
   ──────────────────────────────────────────────────────────── */

const HERO_WA_TEXT =
  'Olá! Vim pelo site da Vraxen e quero um orçamento para o meu projeto.';

const TAGS = ['Sites', 'Sistemas Web', 'Automação'];

/* Máscara que dissolve a figura no preto em vez de cortá-la num retângulo. */
const MASCARA_MOBILE =
  'linear-gradient(to bottom, black 0%, black 52%, transparent 88%)';
const MASCARA_DESKTOP =
  'linear-gradient(to right, transparent 0%, black 26%, black 100%)';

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
      {/* Brilho vinho */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 12% 18%, rgb(var(--wine) / 0.26) 0%, transparent 62%)',
        }}
      />

      {/* ── A figura, sangrando no fundo ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[58%] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[52%]"
        style={{
          WebkitMaskImage: MASCARA_MOBILE,
          maskImage: MASCARA_MOBILE,
        }}
      >
        <div
          className="h-full w-full"
          style={{
            WebkitMaskImage: MASCARA_DESKTOP,
            maskImage: MASCARA_DESKTOP,
          }}
        >
          <HeroMedia className="h-full w-full" />
        </div>
      </div>

      {/* ── Texto ── */}
      <div className="container relative z-10 pb-14 pt-28 md:pb-16 md:pt-32">
        <div className="max-w-[54ch] lg:max-w-[46ch]">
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
              fontSize: 'clamp(2.6rem, 8.5vw, 5.6rem)',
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
            className="hero-fade-up mt-7 max-w-[44ch] font-sans leading-relaxed text-paper-dim"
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

          <div
            className="hero-fade-up mt-10 flex flex-wrap items-center gap-x-5 gap-y-2"
            style={{ animationDelay: '0.42s' }}
          >
            {TAGS.map((tag, i) => (
              <span key={tag} className="flex items-center gap-5">
                {i > 0 && <span aria-hidden className="h-3 w-px bg-white/[0.14]" />}
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-soft/60">
                  {tag}
                </span>
              </span>
            ))}
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-soft/35">
              PT · ES · EN
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
