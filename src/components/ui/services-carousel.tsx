'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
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

   POR QUE A FOTO SAIU

   Cada slide tinha a capa de um projeto real por trás do texto. Só que a capa
   é um site inteiro, com título, menu e botão próprios: dava dois layouts
   disputando o mesmo espaço. Dava para ler "Realizando o sonho da sua
   família" atravessando a descrição do serviço, e a seta do carrossel caía em
   cima da palavra. Escurecer mais só deixaria a foto ilegível sem parar de
   atrapalhar — foto ruim de ver continua ocupando lugar.

   O QUE ENTROU NO LUGAR

   Uma placa técnica, só CSS. O numeral do serviço vazado, gigante, sangrando
   pela borda; uma grade de engenharia de 48px; e um brilho vermelho por trás
   do numeral. O numeral é estrutura, não enfeite: são três serviços em
   sequência, e ele diz em qual você está. O vermelho aparece só nele, no
   eyebrow e nos bullets.

   A posição do brilho muda por slide, senão os três viram o mesmo card
   repetido três vezes.

   Sem imagem também caem três downloads de capa desta seção.

   OUTRAS MUDANÇAS EM RELAÇÃO AO COMPONENTE DE REFERÊNCIA

   - framer-motion -> motion/react (o projeto não tem framer-motion) e a
     entrada foi para CSS, então não depende de hidratação.
   - Fundo #f5f4f3 e bullets #000 eram de tema claro; viraram tokens da marca.
   - Autoplay a cada 1500ms era rápido demais para um slide com texto para
     ler: passou para 5000ms, e para de vez assim que a pessoa interage.
   - Sob prefers-reduced-motion o autoplay não liga e o brilho não deriva.
   ──────────────────────────────────────────────────────────── */

export type ServicoSlide = {
  service: Service;
  capa: string;
};

/* Cada serviço ganha o brilho num canto diferente. */
const BRILHOS = [
  'radial-gradient(58% 74% at 82% 24%, rgb(var(--red) / 0.20), transparent 68%)',
  'radial-gradient(64% 78% at 16% 78%, rgb(var(--red) / 0.17), transparent 70%)',
  'radial-gradient(60% 70% at 88% 82%, rgb(var(--red) / 0.19), transparent 66%)',
];

const CSS = `
.vx-servicos {
  width: 100%;
  padding-bottom: 3.5rem !important;
}
.vx-servicos .swiper-slide {
  border-radius: 1.5rem;
  overflow: hidden;
}
/* Os botões têm 44px e ficam colados no fundo, então o centro deles está a
   22px da base. Os bullets vêm a 10px por padrão e ficariam desalinhados. */
.vx-servicos .swiper-pagination {
  bottom: 20px !important;
}

/* Quadrados para casar com as setas. Bolinha ao lado de botão quadrado fica
   sem intenção. O ativo é mais largo, então dá para achar a posição no
   carrossel sem depender só da cor. */
.vx-servicos .swiper-pagination-bullet {
  background-color: rgb(var(--paper));
  border-radius: 0;
  width: 10px;
  height: 3px;
  opacity: 0.25;
  transition: opacity .3s, background-color .3s, width .3s;
}
.vx-servicos .swiper-pagination-bullet-active {
  background-color: rgb(var(--red));
  width: 26px;
  opacity: 1;
}

/* Grade de engenharia. 48px para casar com a escala de 8 do projeto. */
.vx-grade {
  background-image:
    repeating-linear-gradient(0deg, transparent 0 47px, rgb(var(--paper) / 0.05) 47px 48px),
    repeating-linear-gradient(90deg, transparent 0 47px, rgb(var(--paper) / 0.05) 47px 48px);
  -webkit-mask-image: radial-gradient(120% 100% at 50% 0%, #000 35%, transparent 88%);
  mask-image: radial-gradient(120% 100% at 50% 0%, #000 35%, transparent 88%);
}

/* Numeral vazado: contorno em vez de preenchimento, senão vira um bloco
   cinza que briga com o título em vez de ficar atrás dele. */
.vx-numeral {
  -webkit-text-stroke: 1.5px rgb(var(--paper) / 0.13);
  color: transparent;
  line-height: 0.72;
}

.vx-brilho { animation: vx-deriva 18s ease-in-out infinite alternate; }
@keyframes vx-deriva {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to   { transform: translate3d(-3%, 2%, 0) scale(1.08); }
}
@media (prefers-reduced-motion: reduce) {
  .vx-brilho { animation: none; }
}
`;

/* Seta: alvo de 44px, que é o mínimo de área de toque do WCAG 2.5.8. */
const SETA =
  'flex h-11 w-11 shrink-0 items-center justify-center border border-ghost/[0.14] bg-ink/80 text-paper-soft backdrop-blur-sm transition-colors duration-200 hover:border-red/40 hover:bg-ink hover:text-paper';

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

  /* Elemento em estado, não seletor CSS: com `nextEl: '.vx-serv-next'` o
     Swiper roda querySelector ao se montar, e os botões só aparecem depois
     dele no JSX. O seletor voltava null e a seta ficava clicável sem fazer
     nada. Com ref de callback o Swiper recebe o nó de verdade. */
  const [botaoAnterior, setBotaoAnterior] = useState<HTMLElement | null>(null);
  const [botaoProximo, setBotaoProximo] = useState<HTMLElement | null>(null);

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
        navigation={{ prevEl: botaoAnterior, nextEl: botaoProximo }}
        modules={[EffectCreative, Autoplay, Pagination, Navigation]}
        className="vx-servicos"
      >
        {slides.map(({ service, capa }, i) => (
          <SwiperSlide key={service.slug}>
            <article className="relative min-h-[30rem] w-full overflow-hidden rounded-3xl border border-ghost/[0.08] bg-ink-2 sm:min-h-[32rem]">
              {/* A capa volta, mas como TEXTURA: blur pesado, saturação zerada
                  e duotone preto->vermelho por cima. Assim ela dá cor e
                  profundidade sem que dê para ler o site que está atrás, que
                  era o problema — um layout inteiro competindo com o texto.

                  A escala 1.15 existe porque o blur de 44px come a borda: sem
                  ela sobra um halo claro nos quatro cantos. */}
              <span aria-hidden="true" className="absolute inset-0 overflow-hidden">
                <Image
                  src={capa}
                  alt=""
                  fill
                  /* Sai borrada de qualquer jeito, então não precisa da fonte
                     grande: 640px já é mais resolução do que o blur preserva. */
                  sizes="640px"
                  quality={45}
                  className="scale-[1.15] object-cover object-top opacity-60 blur-[44px] saturate-0"
                />
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 mix-blend-color"
                style={{ background: 'rgb(var(--red) / 0.55)' }}
              />

              <span aria-hidden="true" className="vx-grade absolute inset-0" />
              <span
                aria-hidden="true"
                className="vx-brilho absolute inset-0"
                style={{ background: BRILHOS[i % BRILHOS.length] }}
              />

              {/* Sangra pela direita de propósito: número inteiro dentro da
                  caixa parece rótulo, cortado parece marca d'água. */}
              <span
                aria-hidden="true"
                className="vx-numeral pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 select-none font-display font-light tracking-tighter sm:-right-10"
                style={{ fontSize: 'clamp(14rem, 30vw, 26rem)' }}
              >
                {service.number}
              </span>

              {/* Escurece a base para o texto não cair em cima da grade. */}
              <span
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgb(var(--ink) / 0.94) 0%, rgb(var(--ink) / 0.72) 42%, transparent 82%)',
                }}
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
                  className="group mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-ghost/[0.22] px-7 py-3.5 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors duration-300 hover:border-red/50 hover:bg-ghost/[0.05]"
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

      {/* Setas quadradas, na faixa de baixo. No meio da altura elas caíam em
          cima da descrição do serviço — dava para ver a seta esquerda cobrindo
          a primeira letra da frase. Aqui não cobrem nada.

          Os dois botões dividem a mesma borda (o segundo perde a da esquerda),
          então leem como um controle só em vez de dois botões soltos. */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-6 sm:gap-10">
        <button ref={setBotaoAnterior} type="button" aria-label="Serviço anterior" className={SETA}>
          <ChevronLeft size={18} />
        </button>

        {/* Os bullets ficam aqui no meio: o Swiper centraliza a paginação na
            largura toda, e sem espaço reservado as setas cairiam em cima. */}
        <span aria-hidden="true" className="w-24 shrink-0 sm:w-32" />

        <button ref={setBotaoProximo} type="button" aria-label="Próximo serviço" className={SETA}>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default ServicesCarousel;
