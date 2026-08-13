'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SplitReveal, Reveal } from '@/components/primitives/RevealText';
import { projects } from '@/content/projects';
import { waLink } from '@/config/site';

/* Swiper sao ~98kB de JS. Com dynamic({ssr:false}) sozinho ele ficava fora do
   bundle inicial, mas o chunk ainda era baixado logo depois da hidratacao, e
   isso custou 0.5s de FCP e 0.4s de LCP no Lighthouse mobile (4G simulado).
   Por isso ele so e montado quando a secao chega perto da viewport: quem nunca
   rola ate os projetos nao paga nada por ele. */
const ProjectsCoverflow = dynamic(
  () => import('@/components/ui/projects-coverflow').then((m) => ({ default: m.ProjectsCoverflow })),
  { ssr: false, loading: () => <div className="h-[34rem] w-full" /> }
);

export function ProjectsGrid() {
  const carouselRef = useRef<HTMLDivElement>(null);
  // margin generosa: comeca a baixar antes de a pessoa chegar, para o
  // carrossel ja estar de pe quando ela enxergar a secao.
  const nearViewport = useInView(carouselRef, { once: true, margin: '400px 0px' });

  return (
    <section className="section border-b border-white/[0.06]" aria-labelledby="projects-title">
      <div className="container">
        {/* Header */}
        <div className="flex items-end justify-between mb-16 gap-8">
          <div>
            <Reveal>
              <p className="section-label mb-4">04 / PROJETOS</p>
            </Reveal>
            <SplitReveal
              text="Trabalho selecionado."
              as="h2"
              delay={0.1}
              stagger={0.05}
              className="font-display font-light text-paper leading-tight"
              style={{ fontSize: 'var(--fs-h2)' } as React.CSSProperties}
            />
          </div>
          <Reveal delay={0.2} className="shrink-0 hidden md:block">
            <Link
              href="/projetos"
              className="font-mono text-xs uppercase tracking-widest text-paper-soft/40 hover:text-paper transition-colors duration-300 flex items-center gap-2"
            >
              Ver todos <ArrowUpRight size={12} />
            </Link>
          </Reveal>
        </div>

        {/* Carrossel coverflow, com o texto do projeto ativo embaixo.
            O ref segura o lugar para o IntersectionObserver medir mesmo antes
            de o Swiper existir, e evita salto de layout quando ele monta. */}
        <div ref={carouselRef} className="min-h-[34rem]">
          {nearViewport && <ProjectsCoverflow projects={projects} />}
        </div>

        {/* Mobile CTA */}
        <Reveal className="mt-10 md:hidden">
          <Link
            href="/projetos"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-paper-soft/40 hover:text-paper transition-colors"
          >
            Ver todos os projetos <ArrowUpRight size={12} />
          </Link>
        </Reveal>

        {/* CTA após os cases */}
        <Reveal className="mt-14 border-t border-white/[0.06] pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-display font-light text-paper leading-tight text-center sm:text-left" style={{ fontSize: 'var(--fs-h3)' }}>
            Quer um projeto assim<span className="text-red">?</span>
          </p>
          <a
            href={waLink('Olá! Vi os projetos da Vraxen e quero um sistema/site assim. Podem me passar um orçamento?')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quero um sistema assim, falar no WhatsApp"
            className="inline-flex items-center gap-3 font-mono text-sm uppercase tracking-widest bg-red text-paper px-8 py-4 hover:bg-red-deep transition-colors duration-300 active:scale-[0.98] shrink-0"
          >
            Quero um sistema assim <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
