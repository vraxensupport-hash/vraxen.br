'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/* ────────────────────────────────────────────────────────────
   Vídeo de fundo do hero.

   COR: o original é roxo, magenta e laranja, fora da paleta. Foi dessaturado
   e puxado para o vinho da marca no encode, além de escurecido, porque o
   texto fica por cima. Feito no encode e não em filtro CSS: zero custo em
   runtime. 13.856kB -> 339kB.

   MOVIMENTO — por que existe um botão aqui:
   um vídeo em loop no fundo é movimento autônomo, e a norma (WCAG 2.2.2)
   pede um MECANISMO DE PAUSA para conteúdo que se move sozinho por mais de
   5s. Antes eu simplesmente não tocava o vídeo quando o sistema pedia
   movimento reduzido, o que resolvia a norma mas tirava do usuário qualquer
   escolha: quem tem a preferência ligada por hábito ficava com um quadro
   parado e sem saída.

   Agora:
   - sem a preferência ligada, toca sozinho (comportamento esperado);
   - com a preferência ligada, começa PAUSADO, que é o respeito devido;
   - nos dois casos existe um botão para inverter isso quando o usuário
     quiser. Escolha em vez de imposição, nos dois sentidos.
   ──────────────────────────────────────────────────────────── */

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    video.loop = true;

    if (reduzido) {
      setTocando(false);
      return;
    }

    video
      .play()
      .then(() => setTocando(true))
      .catch(() => setTocando(false));
  }, []);

  const alternar = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.loop = true;
      video.play().then(() => setTocando(true)).catch(() => {});
    } else {
      video.pause();
      setTocando(false);
    }
  }, []);

  return (
    <>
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

        {/* Scrim: sem isto o texto branco morre na chuva de binário, que é a
            parte mais clara do vídeo. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgb(var(--ink) / 0.86) 0%, rgb(var(--ink) / 0.52) 38%, rgb(var(--ink) / 0.72) 72%, rgb(var(--ink) / 0.94) 100%)',
          }}
        />
      </div>

      <button
        type="button"
        onClick={alternar}
        aria-label={tocando ? 'Pausar o vídeo de fundo' : 'Reproduzir o vídeo de fundo'}
        /* Canto superior direito: embaixo o botão caía em cima da faixa de
           painéis e ficava cortado na borda da tela. Aqui ele fica sobre o
           vídeo, longe da nav (que é centralizada) e sempre visível. */
        className="absolute right-4 top-20 z-20 inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-ink/70 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-paper-soft/70 backdrop-blur-sm transition-colors duration-300 hover:border-white/35 hover:text-paper md:right-6 md:top-24"
      >
        {tocando ? (
          <Pause size={11} aria-hidden="true" />
        ) : (
          <Play size={11} aria-hidden="true" />
        )}
        {tocando ? 'Pausar' : 'Reproduzir'}
      </button>
    </>
  );
}
