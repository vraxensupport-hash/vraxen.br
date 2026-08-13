'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/* ────────────────────────────────────────────────────────────
   Vídeo de fundo do hero, cobrindo a viewport inteira.

   COR: o original é roxo, magenta e laranja — fora da paleta. Foi
   dessaturado e puxado para o vinho da marca no próprio encode
   (hue + colorbalance), além de escurecido, porque o texto fica por cima.
   Feito no encode e não em filtro CSS: zero custo em runtime.

   PESO: 13.856kB no original (1920x1080, 11Mbps) para 339kB — é fundo atrás
   de um scrim escuro, então aguenta CRF alto sem ninguém notar.

   MOVIMENTO: aqui é autoplay em loop, ou seja, movimento autônomo, que é
   exatamente o que prefers-reduced-motion existe para conter. Quem liga essa
   preferência fica com o poster parado, e isso é o comportamento correto.
   (O scrubbing por mouse da versão anterior era comandado pelo usuário e por
   isso continuava valendo; um fundo em loop não é a mesma coisa.)
   ──────────────────────────────────────────────────────────── */

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    video.loop = true;
    video.play().catch(() => {});
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-ink" aria-hidden="true">
      <Image
        src="/hero/vraxen-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <video
        ref={videoRef}
        src="/hero/vraxen-bg.mp4"
        poster="/hero/vraxen-bg.jpg"
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setPronto(true)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
          pronto ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Scrim: sem isto o texto branco morre em cima da chuva de binário,
          que é a parte mais clara do vídeo. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgb(var(--ink) / 0.86) 0%, rgb(var(--ink) / 0.52) 38%, rgb(var(--ink) / 0.72) 72%, rgb(var(--ink) / 0.94) 100%)',
        }}
      />
    </div>
  );
}
