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
.vx-coverflow .swiper-pagination-bullet {
  background-color: rgb(var(--paper));
  opacity: 0.25;
  transition: opacity .3s, background-color .3s;
}
.vx-coverflow .swiper-pagination-bullet-active {
  background-color: rgb(var(--red));
  opacity: 1;
}
`;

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

  return (
    <div className={cn('relative w-full', className)}>
      <style>{CSS}</style>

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
        navigation={{ nextEl: '.vx-next', prevEl: '.vx-prev' }}
        modules={[EffectCoverflow, Pagination, Navigation]}
        onSlideChange={(s) => setActive(s.realIndex)}
        className="vx-coverflow"
      >
        {projects.map((project, i) => (
          <SwiperSlide key={project.slug}>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08]">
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

      {/* Setas. Escondidas no mobile, onde o gesto de arrastar ja resolve. */}
      <div className="pointer-events-none absolute inset-x-0 top-[38%] z-20 hidden -translate-y-1/2 justify-between px-2 md:flex">
        {[
          { cls: 'vx-prev', Icon: ChevronLeft, label: 'Projeto anterior' },
          { cls: 'vx-next', Icon: ChevronRight, label: 'Próximo projeto' },
        ].map(({ cls, Icon, label }) => (
          <button
            key={cls}
            type="button"
            aria-label={label}
            className={cn(
              cls,
              'pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-ink/70 text-paper-soft backdrop-blur-sm transition hover:border-red/40 hover:text-paper'
            )}
          >
            <Icon size={18} />
          </button>
        ))}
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
                  className="border border-white/[0.12] px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-paper-soft/70"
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
