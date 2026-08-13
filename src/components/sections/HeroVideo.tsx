import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { waLink } from '@/config/site';
import { HeroMedia } from '@/components/sections/HeroMedia';
import { HeroStats } from '@/components/sections/HeroStats';

/* ────────────────────────────────────────────────────────────
   Hero.

   Composição vinda da referência enviada: vídeo cobrindo a viewport inteira,
   bloco central (prova social → título → subtítulo → CTA) e uma faixa de
   métricas presa no rodapé, tudo dentro de uma tela só.

   O QUE NÃO VEIO DE LÁ, E POR QUÊ

   - "Trusted by 2000+ Enterprises" com os logos de Microsoft, Amazon e
     Google. A Vraxen não tem esses clientes; publicar isso é inventar
     relação comercial que não existe. No lugar entraram as iniciais de três
     projetos reais e a contagem verdadeira do portfólio.
   - O título "Intelligence Designed To Evolve" e o subtítulo sobre
     plataforma de IA são de outra empresa.
   - A fonte BubbledotICG-FinePos vinda do onlinewebfonts.com. Seria uma
     quarta família, carregada de um CDN de terceiro com licenciamento
     duvidoso e bloqueando render — justamente o tipo de coisa que a Fase 1
     tirou daqui. O título usa Fraunces, que é a display da marca, e os
     glifos das métricas usam JetBrains Mono, que é o que mais perto chega do
     ar dot-matrix dentro das fontes que o site já carrega.
   - Reescrever em HTML/CSS/JS puro. O site é Next.js; isso derrubaria rota,
     SEO e todas as outras seções.

   PERFORMANCE: entrada em CSS, começa no primeiro paint sem esperar
   hidratação. O h1 sobe dentro de máscaras com transform puro, sem animar
   opacidade, então nasce pintado e não atrasa o LCP.
   ──────────────────────────────────────────────────────────── */

const HERO_WA_TEXT =
  'Olá! Vim pelo site da Vraxen e quero um orçamento para o meu projeto.';

/* Iniciais de projetos que existem em content/projects.ts. */
const PROVAS = [
  { sigla: 'TK', nome: 'Toka Restaurante' },
  { sigla: 'HV', nome: 'Hospital Vet' },
  { sigla: 'CB', nome: 'Crevally Black' },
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

      {/* ── Bloco central ── */}
      <div className="container relative z-10 flex flex-1 flex-col items-center justify-center pb-10 pt-28 text-center md:pt-32">
        {/* Prova social */}
        <div
          className="hero-fade-up mb-7 inline-flex items-center"
          style={{ animationDelay: '0.05s' }}
        >
          {PROVAS.map((p, i) => (
            <span
              key={p.sigla}
              title={p.nome}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 bg-ink-2 p-[5px] sm:h-11 sm:w-11"
              style={{ marginLeft: i === 0 ? 0 : '-0.42em', zIndex: i + 1 }}
            >
              <span className="grid h-full w-full place-items-center rounded-full bg-paper font-mono text-[9px] font-bold text-ink sm:text-[10px]">
                {p.sigla}
              </span>
            </span>
          ))}

          <span
            className="-ml-3 flex h-10 items-center rounded-full border border-white/40 bg-ink-2 pl-6 pr-4 font-sans text-[12px] text-paper-soft sm:h-11 sm:pl-7 sm:pr-5 sm:text-[13px]"
            style={{ zIndex: 0 }}
          >
            8 projetos entregues
          </span>
        </div>

        {/* Título */}
        <h1
          className="max-w-[16ch] font-display font-light text-paper"
          style={{
            fontSize: 'clamp(2.4rem, 7.5vw, 5rem)',
            lineHeight: 1.02,
            letterSpacing: '-0.04em',
          }}
        >
          <Linha delay={0.12}>Um estúdio,</Linha>
          <Linha delay={0.3}>
            <em className="italic text-paper-dim" style={{ fontVariationSettings: '"SOFT" 100' }}>
              zero limites
            </em>
            <span className="text-red">.</span>
          </Linha>
        </h1>

        <p
          className="hero-fade-up mt-6 max-w-[min(520px,92%)] font-sans leading-[1.55] text-paper-dim/85"
          style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)', animationDelay: '0.28s' }}
        >
          Sites, sistemas web e automação de WhatsApp, construídos do zero para o
          seu negócio. Sem template, sem enrolação.
        </p>

        <div
          className="hero-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          style={{ animationDelay: '0.4s' }}
        >
          <a
            href={waLink(HERO_WA_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quero meu orçamento pelo WhatsApp"
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-red px-8 py-4 font-sans text-[14px] font-semibold text-paper transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
            style={{
              boxShadow:
                '0 0 0 1px rgb(239 6 6 / 0.35), 0 0 22px rgb(239 6 6 / 0.32), 0 0 48px rgb(239 6 6 / 0.14)',
            }}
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
            className="inline-flex items-center justify-center rounded-full border border-white/[0.16] px-8 py-4 font-sans text-[14px] text-paper-soft transition-colors duration-300 hover:border-white/35 hover:text-paper"
          >
            Ver projetos
          </Link>
        </div>
      </div>

      {/* ── Métricas, presas no rodapé ── */}
      <div className="container relative z-10 flex justify-center pb-12 md:pb-14">
        <HeroStats />
      </div>
    </section>
  );
}
