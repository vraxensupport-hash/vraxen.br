'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/* ────────────────────────────────────────────────────────────
   Vídeo de fundo do hero.

   COR: o original é roxo, magenta e laranja, fora da paleta. Foi dessaturado
   e puxado para o vinho da marca no encode, além de escurecido, porque o
   texto fica por cima. Feito no encode e não em filtro CSS: zero custo em
   runtime. 13.856kB -> 339kB.

   MOVIMENTO: toca sozinho, em loop, sempre. Decisão do dono, reafirmada
   depois de eu ter proposto o contrário duas vezes.

   Não há botão de pausa e o autoplay não consulta prefers-reduced-motion,
   então o fundo se mexe também para quem pediu menos movimento no sistema.
   É a única parte do site que ignora essa preferência: as entradas do hero,
   os carrosséis e os loops de GSAP continuam respeitando (ver globals.css e
   lib/motion.ts).

   `autoPlay` no atributo E `.play()` no efeito: o atributo cobre o caso
   normal, a chamada cobre browser que ignora o atributo mas libera o play
   programático de um vídeo mudo.
   ──────────────────────────────────────────────────────────── */

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.loop = true;

    /* O vídeo tem 339kB e o poster já está em cache: em rede local ele fica
       pronto ANTES do React hidratar e pendurar o onLoadedData. O evento
       acontece sem ninguém escutando, `pronto` nunca vira true, e o vídeo
       fica preso em opacity-0 para sempre — só se vê o poster parado atrás.
       Era esse o "fundo que não se mexe". readyState >= 2 (HAVE_CURRENT_DATA)
       significa que já existe frame, então perguntar vale mais que esperar. */
    if (video.readyState >= 2) setPronto(true);

    video.play().catch(() => {
      /* Se a política de autoplay do browser recusar, tenta de novo no
         primeiro toque ou clique da pessoa, que é quando ela passa a valer. */
      const destravar = () => {
        video.play().catch(() => {});
        window.removeEventListener('pointerdown', destravar);
        window.removeEventListener('keydown', destravar);
      };
      window.addEventListener('pointerdown', destravar, { once: true });
      window.addEventListener('keydown', destravar, { once: true });
    });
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
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={() => setPronto(true)}
        onCanPlay={() => setPronto(true)}
        onPlaying={() => setPronto(true)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
          pronto ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Scrim: sem isto o texto branco morre na chuva de binário, que é a
          parte mais clara do vídeo.

          O meio (38%) é de propósito o ponto mais claro dos quatro: é ali que
          o movimento do vídeo aparece. Se essa parada subir junto com as
          outras, o fundo fica preto bonito e volta a parecer imagem estática,
          que é justamente o que acabamos de consertar. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgb(var(--ink) / 0.96) 0%, rgb(var(--ink) / 0.78) 38%, rgb(var(--ink) / 0.92) 72%, rgb(var(--ink) / 0.99) 100%)',
        }}
      />
    </div>
  );
}
