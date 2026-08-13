'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCreative, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { cn } from '@/lib/utils';
import type { Service } from '@/content/services';

/* ────────────────────────────────────────────────────────────
   Carrossel de serviços (Carousel_005, efeito "creative").

   O slide da frente desliza para o lado enquanto o de trás sobe de -400 de
   profundidade — a mesma configuração do componente de referência.

   O QUE MUDOU

   - Os slides deixaram de ser só imagem. Aqui cada um é um SERVIÇO com
     número, título, descrição, entregáveis e CTA, sobre a capa de um projeto
     real. A seção precisa vender, não decorar.
   - framer-motion -> motion/react (o projeto não tem framer-motion) e a
     entrada foi para CSS, então não depende de hidratação.
   - <img> -> next/image, para as capas saírem em AVIF/WebP.
   - Fundo #f5f4f3 e bullets #000 eram de tema claro; viraram tokens da marca.
   - Autoplay a cada 1500ms era rápido demais para um slide com texto para
     ler: passou para 5000ms, e para de vez assim que a pessoa interage.
   - Sob prefers-reduced-motion o autoplay não liga.
   ──────────────────────────────────────────────────────────── */

export type ServicoSlide = {
  service: Service;
  capa: string;
};

const CSS = `
.vx-servicos {
  width: 100%;
  padding-bottom: 3.5rem !important;
}
.vx-servicos .swiper-slide {
  border-radius: 1.5rem;
  overflow: hidden;
}
.vx-servicos .swiper-pagination-bullet {
  background-color: rgb(var(--paper));
  opacity: 0.25;
  transition: opacity .3s, background-color .3s;
}
.vx-servicos .swiper-pagination-bullet-active {
  background-color: rgb(var(--red));
  opacity: 1;
}
`;

export function ServicesCarousel({
  slides,
  className,
}: {
  slides: ServicoSlide[];
  className?: string;
}) {
  const semMovimento =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className={cn('relative w-full', className)}>
      <style>{CSS}</style>

      <Swiper
        effect="creative"
        grabCursor
        centeredSlides
        loop
        slidesPerView="auto"
        spaceBetween={0}
        creativeEffect={{
          prev: { shadow: true, translate: [0, 0, -400] },
          next: { translate: ['100%', 0, 0] },
        }}
        autoplay={
          semMovimento ? false : { delay: 5000, disableOnInteraction: true }
        }
        pagination={{ clickable: true }}
        navigation={{ nextEl: '.vx-serv-next', prevEl: '.vx-serv-prev' }}
        modules={[EffectCreative, Autoplay, Pagination, Navigation]}
        className="vx-servicos"
      >
        {slides.map(({ service, capa }) => (
          <SwiperSlide key={service.slug}>
            <article className="relative min-h-[30rem] w-full overflow-hidden rounded-3xl border border-white/[0.08] sm:min-h-[32rem]">
              <Image
                src={capa}
                alt=""
                fill
                /* O card ocupa a largura do .container: 1440px de teto menos
                   2x clamp(1.25rem, 4vw, 4rem) de padding = ~1312px no
                   desktop largo. Declarar 900px aqui fazia o next/image
                   escolher uma fonte menor que a caixa e subir a escala. */
                sizes="(max-width: 1024px) 92vw, 1350px"
                className="object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/88 to-ink/55"
              />

              <div className="relative flex min-h-[30rem] flex-col justify-end p-7 sm:min-h-[32rem] sm:p-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red">
                  {service.number} — {service.title}
                </p>

                <h3
                  className="mt-4 font-display font-light uppercase leading-[0.9] tracking-tight text-paper"
                  style={{ fontSize: 'clamp(2.4rem, 6vw, 4.5rem)' }}
                >
                  {service.title}
                </h3>

                <p className="mt-5 max-w-[52ch] font-sans leading-relaxed text-paper-dim">
                  {service.summary}
                </p>

                <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {service.deliverables.slice(0, 4).map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 font-sans text-[13px] leading-relaxed text-paper-soft/70"
                    >
                      <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-red/70" />
                      {d}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/servicos/${service.slug}`}
                  className="group mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-white/[0.22] px-7 py-3.5 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors duration-300 hover:border-red/50 hover:bg-white/[0.05]"
                >
                  Ver detalhes
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Setas só no desktop: no celular o gesto de arrastar já resolve. */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 hidden -translate-y-1/2 justify-between px-3 md:flex">
        {[
          { cls: 'vx-serv-prev', Icon: ChevronLeft, label: 'Serviço anterior' },
          { cls: 'vx-serv-next', Icon: ChevronRight, label: 'Próximo serviço' },
        ].map(({ cls, Icon, label }) => (
          <button
            key={cls}
            type="button"
            aria-label={label}
            className={cn(
              cls,
              'pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.14] bg-ink/70 text-paper-soft backdrop-blur-sm transition hover:border-red/40 hover:text-paper'
            )}
          >
            <Icon size={19} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default ServicesCarousel;
