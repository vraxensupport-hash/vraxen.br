'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────────
   A figura do hero.

   COR — o vídeo original tem uma luz irisada azul e magenta no rosto, fora
   da paleta. Foi dessaturado E invertido no encode (hue=s=0,negate): a
   figura vira branca sobre preto, então ela se dissolve no fundo do site em
   vez de morar dentro de uma caixa branca. Sem moldura, sem borda.
   Tudo no encode, não em filtro CSS: zero custo em runtime.

   MOVIMENTO — scrubbing pelo mouse, como no componente de referência.
   O vídeo não toca sozinho no desktop: ele avança e volta conforme você move
   o mouse na horizontal. Isso importa por dois motivos:
   - é o comportamento que o código original tem;
   - é movimento COMANDADO pelo usuário, não autônomo, então continua
     disponível para quem liga prefers-reduced-motion. Antes eu escondia o
     vídeo inteiro nesse caso e o hero ficava numa foto parada.
   No celular não há mouse: lá ele toca em loop, e aí sim o autoplay respeita
   a preferência de movimento reduzido.
   ──────────────────────────────────────────────────────────── */

export function HeroMedia({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const semMouse = window.matchMedia('(max-width: 1023px), (pointer: coarse)');
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* Sem mouse: toca em loop, desde que o usuário não tenha pedido menos
       movimento. Aqui o autoplay é movimento autônomo e a preferência vale. */
    if (semMouse.matches) {
      if (reduzido.matches) return;
      video.loop = true;
      video.play().catch(() => {});
      return;
    }

    /* Com mouse: o usuário conduz o vídeo. */
    let alvo = 0;
    let anteriorX: number | null = null;
    let quadro = 0;

    const aplicar = () => {
      quadro = 0;
      if (!video.duration || Number.isNaN(video.duration)) return;
      video.currentTime = alvo;
    };

    const aoMover = (e: MouseEvent) => {
      const duracao = video.duration;
      if (!duracao || Number.isNaN(duracao)) return;

      if (anteriorX === null) {
        anteriorX = e.clientX;
        return;
      }

      const delta = e.clientX - anteriorX;
      anteriorX = e.clientX;

      alvo += (delta / window.innerWidth) * 0.8 * duracao;
      /* Dá a volta em vez de bater na parede: o loop fica contínuo nos dois
         sentidos, independente de para que lado o mouse anda. */
      alvo = ((alvo % duracao) + duracao) % duracao;

      if (!quadro) quadro = window.requestAnimationFrame(aplicar);
    };

    window.addEventListener('mousemove', aoMover, { passive: true });
    return () => {
      window.removeEventListener('mousemove', aoMover);
      if (quadro) window.cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <div className={cn('pointer-events-none relative', className)} aria-hidden="true">
      {/* Poster: pinta no primeiro frame, sem animar opacidade. */}
      <Image
        src="/hero/vraxen-figura.jpg"
        alt=""
        fill
        sizes="(max-width: 1024px) 90vw, 50vw"
        className="object-cover object-bottom"
      />

      <video
        ref={videoRef}
        src="/hero/vraxen-figura.mp4"
        poster="/hero/vraxen-figura.jpg"
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setPronto(true)}
        className={cn(
          'absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-700',
          pronto ? 'opacity-100' : 'opacity-0'
        )}
      />
    </div>
  );
}
