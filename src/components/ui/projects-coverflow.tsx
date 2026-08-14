'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { cn } from '@/lib/utils';
import type { Project } from '@/content/projects';

const EASE = [0.16, 1, 0.3, 1] as const;

/* Estilos do Swiper que precisam ser CSS de verdade (o Swiper escreve nas
   proprias classes). Cores puxadas dos tokens da marca em vez do preto do
   componente original, que era feito para fundo claro. */
const CSS = `
.vx-coverflow {
  width: 100%;
  padding-bottom: 3.5rem !important;
  overflow: visible;
}
.vx-coverflow .swiper-slide {
  width: min(440px, 82vw);
  height: auto;
}
/* Setas de 44px coladas no fundo: o centro delas fica a 22px da base, e os
   bullets vinham a 10px, desalinhados. */
.vx-coverflow .swiper-pagination {
  bottom: 20px !important;
}
/* Quadrados, para casar com as setas. O ativo e mais largo, entao da para
   achar a posicao no carrossel sem depender so da cor. */
.vx-coverflow .swiper-pagination-bullet {
  background-color: rgb(var(--paper));
  border-radius: 0;
  width: 10px;
  height: 3px;
  opacity: 0.25;
  transition: opacity .3s, background-color .3s, width .3s;
}
.vx-coverflow .swiper-pagination-bullet-active {
  background-color: rgb(var(--red));
  width: 26px;
  opacity: 1;
}
`;

/* Seta: alvo de 44px, que é o mínimo de área de toque do WCAG 2.5.8. */
const SETA =
  'flex h-11 w-11 shrink-0 items-center justify-center border border-ghost/[0.14] bg-ink/70 text-paper-soft backdrop-blur-sm transition-colors duration-200 hover:border-red/40 hover:bg-ink hover:text-paper';

export function ProjectsCoverflow({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const current = projects[active] ?? projects[0];
  const isExternal = current.url.startsWith('http');

  /* Elemento em estado, não seletor CSS: com `nextEl: '.vx-next'` o Swiper
     roda querySelector ao se montar, e os botões só aparecem depois dele no
     JSX. O seletor voltava null, a navegação nascia morta e nada avisava —
     o botão ficava lá, clicável, sem fazer nada. Era o motivo de a maioria
     das setas do site não responder. */
  const [botaoAnterior, setBotaoAnterior] = useState<HTMLElement | null>(null);
  const [botaoProximo, setBotaoProximo] = useState<HTMLElement | null>(null);

  return (
    <div className={cn('w-full', className)}>
      <style>{CSS}</style>

      {/* Este wrapper existe só para as setas terem uma âncora. O container de
          fora envolve o carrossel E o texto do projeto, então ancorar nele
          jogava as setas lá embaixo, em cima de "+6 atendimentos / 2025 /
          ver projeto". Aqui `bottom-0` é o rodapé do carrossel, e nada mais. */}
      <div className="relative">
      <Swiper
        effect="coverflow"
        grabCursor
        centeredSlides
        loop
        slidesPerView="auto"
        spaceBetween={0}
        coverflowEffect={{
          rotate: 40,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={{ clickable: true }}
        navigation={{ prevEl: botaoAnterior, nextEl: botaoProximo }}
        modules={[EffectCoverflow, Pagination, Navigation]}
        onSlideChange={(s) => setActive(s.realIndex)}
        className="vx-coverflow"
      >
        {projects.map((project, i) => (
          <SwiperSlide key={project.slug}>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-ghost/[0.08]">
              <Image
                src={project.cover}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 82vw, 440px"
                className="object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] text-paper backdrop-blur-sm">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Setas quadradas ladeando os bullets, no rodapé do carrossel. O vão do
          meio é o lugar dos bullets: o Swiper centraliza a paginação na
          largura toda, e sem espaço reservado as setas cairiam em cima. */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-6 sm:gap-12">
        <button ref={setBotaoAnterior} type="button" aria-label="Projeto anterior" className={SETA}>
          <ChevronLeft size={18} />
        </button>

        <span aria-hidden="true" className="w-28 shrink-0 sm:w-44" />

        <button ref={setBotaoProximo} type="button" aria-label="Próximo projeto" className={SETA}>
          <ChevronRight size={18} />
        </button>
      </div>
      </div>

      {/* Texto do projeto ativo */}
      <div className="mt-2 min-h-[16rem] sm:min-h-[13rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mx-auto max-w-[46rem] text-center"
          >
            <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
              {current.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="border border-ghost/[0.12] px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-paper-soft/70"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3
              className="font-display font-light leading-tight text-paper"
              style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)' }}
            >
              {current.title}
            </h3>

            <p className="mx-auto mt-4 max-w-[52ch] font-sans text-sm leading-relaxed text-paper-dim">
              {current.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <span className="flex items-center gap-2 border border-red/25 bg-red/[0.08] px-2.5 py-1.5">
                <span className="h-1 w-1 shrink-0 rounded-full bg-red" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-red">
                  {current.result}
                </span>
              </span>
              <span className="font-mono text-[10px] text-paper-soft/45">{current.year}</span>
              <a
                href={current.url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-paper transition-colors hover:text-red"
              >
                Ver projeto <ArrowUpRight size={12} />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default ProjectsCoverflow;
