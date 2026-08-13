'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

/* ────────────────────────────────────────────────────────────
   Fundo do hero.

   Por que isto e um componente separado e client: o <video> so pode
   existir no desktop, e "existir" tem que ser literal. Antes o video
   ficava dentro de um `hidden md:flex`, e display:none NAO impede o
   download: o Lighthouse mobile baixava os 2656KB assim mesmo, que era
   o maior peso da home inteira. Montar condicionalmente resolve.

   O poster entra sempre e sem animacao, porque no celular ele passa a
   ser o provavel elemento de LCP e precisa pintar no primeiro frame.
   O video, quando existe, cobre o poster com um fade so depois que
   consegue tocar, entao nao ha buraco nem piscada.
   ──────────────────────────────────────────────────────────── */

export function HeroMedia() {
  const [showVideo, setShowVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Movimento reduzido tambem fica so no poster: video em loop e movimento.
    const update = () => setShowVideo(desktop.matches && !reduced.matches);
    update();

    desktop.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      desktop.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Sem `priority` de proposito: o Lighthouse aponta o LCP desta pagina
          no texto do hero, nao nesta imagem. Com priority o browser preloada
          e decodifica uma imagem de viewport inteiro competindo com as fontes,
          que sao o que de fato atrasa esse texto. */}
      <Image
        src="/hero/hero-poster.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {showVideo && (
        <video
          src="/hero/hero-1920.mp4"
          poster="/hero/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
