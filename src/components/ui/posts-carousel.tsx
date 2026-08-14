'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { cn } from '@/lib/utils';
import type { PostInstagram } from '@/content/instagram';

/* ────────────────────────────────────────────────────────────
   Carrossel de posts (Carousel_006).

   O gesto do original: os slides dos lados ficam espremidos na vertical por
   um clip-path de inset, e o do meio abre para a altura inteira. O título só
   aparece embaixo do que está no centro, entrando com blur.

   POR QUE NÃO É EMBLA

   O original roda em embla-carousel + o componente carousel do shadcn +
   framer-motion. Nenhum dos três está no projeto, e o projeto já tem Swiper,
   que faz exatamente isto. Instalar embla deixaria DOIS motores de carrossel
   no mesmo site — dois pacotes, dois conjuntos de CSS, dois jeitos de fazer
   a mesma coisa — e o LCP daqui já está em 4,7s. O gesto é o mesmo; o motor
   é o que já estava pago.

   O clip-path e o título saem de CSS preso a `.swiper-slide-active` (ver
   globals.css), não de estado em React: o Swiper já marca qual é o slide
   ativo, então guardar isso de novo num useState seria manter duas fontes da
   mesma verdade, que é como elas passam a discordar.

   CLICAR NÃO LEVA PARA O INSTAGRAM. Estas artes ainda não foram publicadas,
   então mandar para o perfil entregaria uma página onde o post não existe. O
   clique abre a arte inteira aqui mesmo. Quando o post existir, é só pôr a
   URL no item em content/instagram.ts: o botão "ver no Instagram" aparece
   sozinho dentro do visualizador.
   ──────────────────────────────────────────────────────────── */

/* Seta: alvo de 44px, que é o mínimo de área de toque do WCAG 2.5.8. */
const SETA =
  'flex h-11 w-11 shrink-0 items-center justify-center border border-ghost/[0.14] bg-ink/70 text-paper-soft backdrop-blur-sm transition-colors duration-200 hover:border-red/40 hover:bg-ink hover:text-paper disabled:opacity-35';

function Visualizador({
  posts,
  indice,
  aoFechar,
  aoTrocar,
}: {
  posts: PostInstagram[];
  indice: number;
  aoFechar: () => void;
  aoTrocar: (i: number) => void;
}) {
  const post = posts[indice];
  const caixaRef = useRef<HTMLDivElement>(null);
  const [montado, setMontado] = useState(false);

  useEffect(() => setMontado(true), []);

  useEffect(() => {
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
      if (e.key === 'ArrowRight') aoTrocar((indice + 1) % posts.length);
      if (e.key === 'ArrowLeft') aoTrocar((indice - 1 + posts.length) % posts.length);

      /* Tab preso dentro do visualizador: sem isso o foco escapa para os
         links da página atrás, que estão cobertos e não dá para ver. */
      if (e.key !== 'Tab' || !caixaRef.current) return;
      const focaveis = caixaRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focaveis.length === 0) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };

    document.addEventListener('keydown', aoTeclar);
    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener('keydown', aoTeclar);
    };
  }, [aoFechar, aoTrocar, indice, posts.length]);

  if (!montado) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post.legenda}
      ref={caixaRef}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md sm:p-8"
      onClick={aoFechar}
    >
      <button
        type="button"
        onClick={aoFechar}
        aria-label="Fechar"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-ghost/[0.14] text-paper transition-colors hover:bg-ghost/[0.08] sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" />
      </button>

      {posts.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Post anterior"
            onClick={(e) => {
              e.stopPropagation();
              aoTrocar((indice - 1 + posts.length) % posts.length);
            }}
            className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full border border-ghost/[0.14] text-paper transition-colors hover:bg-ghost/[0.08] sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Próximo post"
            onClick={(e) => {
              e.stopPropagation();
              aoTrocar((indice + 1) % posts.length);
            }}
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full border border-ghost/[0.14] text-paper transition-colors hover:bg-ghost/[0.08] sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* stopPropagation: clique na arte não fecha, só no fundo. */}
      <div
        className="flex max-h-full w-full max-w-[min(92vw,34rem)] flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={post.imagem}
          alt={post.legenda}
          width={900}
          height={1350}
          sizes="(max-width: 640px) 92vw, 34rem"
          className="h-auto max-h-[76vh] w-auto rounded-xl border border-ghost/[0.10] object-contain"
        />
        <p className="text-center font-sans text-sm text-paper-dim">{post.legenda}</p>

        {post.url && (
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-paper-soft transition-colors hover:text-paper"
          >
            Ver no Instagram
            <ArrowUpRight size={13} />
          </a>
        )}
      </div>
    </div>,
    document.body
  );
}

export function PostsCarousel({ posts }: { posts: PostInstagram[] }) {
  const [aberto, setAberto] = useState<number | null>(null);
  const fechar = useCallback(() => setAberto(null), []);
  const trocar = useCallback((i: number) => setAberto(i), []);

  /* As setas guardam o ELEMENTO em estado, não um seletor CSS.

     Com `navigation={{ nextEl: '.vx-post-next' }}` o Swiper roda um
     querySelector na hora em que se monta — e como os botões aparecem depois
     dele no JSX, ainda não existem no DOM. O seletor volta null, a navegação
     nasce morta e nada avisa: o botão fica lá, clicável, sem fazer nada.

     Com ref de callback o estado muda quando o botão realmente monta, o
     Swiper recebe o nó de verdade e religa a navegação. */
  const [botaoAnterior, setBotaoAnterior] = useState<HTMLElement | null>(null);
  const [botaoProximo, setBotaoProximo] = useState<HTMLElement | null>(null);

  return (
    <div className="relative w-full">
      <Swiper
        loop
        centeredSlides
        grabCursor
        slidesPerView={1.35}
        spaceBetween={16}
        breakpoints={{
          640: { slidesPerView: 2.2, spaceBetween: 18 },
          768: { slidesPerView: 3.2, spaceBetween: 20 },
          1024: { slidesPerView: 4.2, spaceBetween: 22 },
          1280: { slidesPerView: 4.8, spaceBetween: 24 },
        }}
        pagination={{ clickable: true }}
        navigation={{ prevEl: botaoAnterior, nextEl: botaoProximo }}
        modules={[Navigation, Pagination]}
        className="vx-posts"
      >
        {posts.map((post, i) => (
          <SwiperSlide key={post.id}>
            <button
              type="button"
              onClick={() => setAberto(i)}
              aria-label={`Ampliar: ${post.legenda}`}
              className="block w-full cursor-pointer text-left"
            >
              {/* O clip-path vive aqui e é comandado por .swiper-slide-active
                  no globals.css: espremido nos lados, aberto no meio. */}
              <span className="vx-post-clip relative block aspect-[3/4] w-full overflow-hidden bg-ink-2">
                <Image
                  src={post.imagem}
                  alt={post.legenda}
                  fill
                  sizes="(max-width: 640px) 74vw, (max-width: 1024px) 32vw, 21vw"
                  className="scale-[1.05] object-cover object-top"
                />
              </span>
              <span className="vx-post-titulo mt-4 block text-center font-sans text-[13px] leading-snug tracking-tight text-paper-dim">
                {post.legenda}
              </span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Setas quadradas ladeando os bullets, como nos outros carrosséis. O
          vão do meio é o lugar da paginação, que o Swiper centra na largura
          toda. */}
      <div className="mt-8 flex items-center justify-center gap-6 sm:gap-12">
        <button
          ref={setBotaoAnterior}
          type="button"
          aria-label="Post anterior"
          className={SETA}
        >
          <ChevronLeft size={18} />
        </button>

        <span aria-hidden="true" className="w-28 shrink-0 sm:w-44" />

        <button
          ref={setBotaoProximo}
          type="button"
          aria-label="Próximo post"
          className={SETA}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {aberto !== null && (
        <Visualizador posts={posts} indice={aberto} aoFechar={fechar} aoTrocar={trocar} />
      )}
    </div>
  );
}

export default PostsCarousel;
