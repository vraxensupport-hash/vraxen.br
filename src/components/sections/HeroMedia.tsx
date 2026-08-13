'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────────
   Janela de mídia do hero.

   Deixou de ser fundo de tela cheia: agora é um bloco contido. A figura é
   preta e brilhante sobre fundo off-white, então dentro de um hero preto ela
   vira uma janela clara recortada — o elemento-assinatura da página.

   TRATAMENTO DE COR: o vídeo original tinha uma luz irisada azul e magenta
   no rosto, fora da paleta. Foi dessaturado para preto e branco puro no
   próprio encode (ffmpeg hue=s=0), não por filtro CSS: assim não custa nada
   em runtime e o arquivo já sai na cor certa.
   Testei antes rotacionar o matiz para o vermelho da marca e tingir só as
   altas luzes; as duas versões contaminaram o fundo (uma deixou verde no
   rosto, a outra deixou o fundo laranja). Em preto e branco a figura fica
   exatamente na marca, e o vermelho continua sendo acento só da interface.

   Enquadramento: o original é 16:9 com a figura à direita e muito vazio à
   esquerda. Foi recortado no encode para 4:5 centrado nela (crop 1728x2160),
   senão o object-cover da janela retrato cortaria a figura fora.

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
        src="/hero/vraxen-figura.jpg"
        alt=""
        fill
        sizes="(max-width: 1024px) 92vw, 40vw"
        className="object-cover object-center"
      />

      {showVideo && (
        <video
          src="/hero/vraxen-figura.mp4"
          poster="/hero/vraxen-figura.jpg"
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
