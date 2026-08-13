'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────────
   Janela de mídia do hero.

   Deixou de ser fundo de tela cheia: agora é um bloco contido. O vídeo é
   uma mão preta sobre fundo branco, então dentro de um hero preto ele vira
   uma janela clara recortada — que é o elemento-assinatura da página.

   O <video> só é MONTADO no desktop. "Existir" tem que ser literal: antes
   ele ficava num `hidden md:flex` e o Lighthouse mobile baixava os 339kB do
   mesmo jeito, porque display:none não impede o download.

   O poster entra sempre e sem animação de opacidade, para pintar no
   primeiro frame.
   ──────────────────────────────────────────────────────────── */

export function HeroMedia({ className }: { className?: string }) {
  const [showVideo, setShowVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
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
    <div
      className={cn('relative overflow-hidden bg-white', className)}
      aria-hidden="true"
    >
      <Image
        src="/hero/hero-poster.jpg"
        alt=""
        fill
        sizes="(max-width: 1024px) 92vw, 40vw"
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
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-700',
            videoReady ? 'opacity-100' : 'opacity-0'
          )}
        />
      )}
    </div>
  );
}
