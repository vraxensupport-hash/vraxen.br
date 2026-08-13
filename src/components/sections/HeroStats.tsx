'use client';

import { useEffect, useRef, useState } from 'react';

/* ────────────────────────────────────────────────────────────
   Rodapé de métricas do hero, com contagem crescente.

   Os quatro números são verificáveis dentro do próprio repositório, não
   inventados: 1–5 dias úteis está em content/services.ts, os 8 projetos em
   content/projects.ts, os 3 idiomas em config/i18n.ts, e "o código é seu"
   é a resposta do content/faq.ts.

   Curva e tempos vieram da especificação: easeOutCubic, 1500 + i*80ms de
   duração, 480 + i*90ms de atraso, disparo único via IntersectionObserver
   com threshold 0.25.
   ──────────────────────────────────────────────────────────── */

type Metrica = {
  glifo: string;
  alvo: number;
  sufixo: string;
  casas: number;
  rotulo: string;
};

const METRICAS: Metrica[] = [
  { glifo: '<', alvo: 5, sufixo: ' dias', casas: 0, rotulo: 'Entrega de um site' },
  { glifo: '#', alvo: 8, sufixo: '', casas: 0, rotulo: 'Projetos entregues' },
  { glifo: '*', alvo: 3, sufixo: '', casas: 0, rotulo: 'Idiomas atendidos' },
  { glifo: '%', alvo: 100, sufixo: '%', casas: 0, rotulo: 'Do código é seu' },
];

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function HeroStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [valores, setValores] = useState(() => METRICAS.map(() => 0));

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    /* Movimento reduzido: mostra o número final, sem contar. */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValores(METRICAS.map((m) => m.alvo));
      return;
    }

    let disparou = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const frames: number[] = [];

    const contar = () => {
      METRICAS.forEach((m, i) => {
        timers.push(
          setTimeout(() => {
            const duracao = 1500 + i * 80;
            const inicio = performance.now();
            const passo = (agora: number) => {
              const p = Math.min((agora - inicio) / duracao, 1);
              const v = m.alvo * easeOutCubic(p);
              setValores((atuais) => {
                const proximo = [...atuais];
                proximo[i] = v;
                return proximo;
              });
              if (p < 1) frames.push(requestAnimationFrame(passo));
            };
            frames.push(requestAnimationFrame(passo));
          }, 480 + i * 90)
        );
      });
    };

    const io = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting && !disparou) {
          disparou = true;
          contar();
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    io.observe(node);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      frames.forEach(cancelAnimationFrame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="grid w-full max-w-[920px] grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4"
    >
      {METRICAS.map((m, i) => (
        <div
          key={m.rotulo}
          className="hero-fade-up flex flex-col items-center text-center"
          style={{ animationDelay: `${0.5 + i * 0.08}s` }}
        >
          <span
            aria-hidden="true"
            className="font-mono leading-none text-paper/90"
            style={{ fontSize: 'clamp(20px, 3vw, 30px)' }}
          >
            {m.glifo}
          </span>

          <span
            className="mt-3 font-sans font-medium tabular-nums leading-none tracking-[-0.025em] text-paper"
            style={{ fontSize: 'clamp(18px, 2.2vw, 26px)' }}
          >
            {valores[i].toFixed(m.casas)}
            {m.sufixo}
          </span>

          <span
            className="mt-2 font-sans text-paper-soft/70"
            style={{ fontSize: 'clamp(11px, 1.2vw, 12.5px)' }}
          >
            {m.rotulo}
          </span>
        </div>
      ))}
    </div>
  );
}
