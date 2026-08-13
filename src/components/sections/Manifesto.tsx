'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Reveal } from '@/components/primitives/RevealText';
import { WavePath } from '@/components/ui/wave-path';

/* ────────────────────────────────────────────────────────────
   Manifesto cinético: cada palavra acende (cinza → cor) conforme
   a rolagem passa pela seção. Efeito premium ligado ao scroll.
   ──────────────────────────────────────────────────────────── */

type W = { text: string; tone?: 'white' | 'red'; br?: boolean };

const WORDS: W[] = [
  { text: 'Acreditamos' }, { text: 'que' }, { text: 'tecnologia' }, { text: 'bem-feita' }, { text: 'é' },
  { text: 'invisível', tone: 'white' }, { text: 'e' }, { text: 'marca' }, { text: 'bem-feita' }, { text: 'é' },
  { text: 'inevitável.', tone: 'red', br: true },
  { text: 'Construímos' }, { text: 'as' }, { text: 'duas' }, { text: 'coisas,' }, { text: 'no' },
  { text: 'mesmo' }, { text: 'lugar,' }, { text: 'com' }, { text: 'o' }, { text: 'mesmo' }, { text: 'cuidado.' },
];

const DIM = 'rgb(90 88 82)';
const TONE_COLOR: Record<string, string> = {
  default: 'rgb(215 213 206)',
  white: 'rgb(239 238 232)',
  red: 'rgb(239 6 6)',
};

function Word({
  w, i, total, progress,
}: { w: W; i: number; total: number; progress: MotionValue<number> }) {
  // Cada palavra acende num intervalo de rolagem deslocado no tempo.
  const start = (i / total) * 0.9;
  const end = start + 1.6 / total;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const color = useTransform(progress, [start, end], [DIM, TONE_COLOR[w.tone ?? 'default']]);

  return (
    <>
      <motion.span
        /* A palavra com `tone` usava o eixo SOFT da Fraunces para amolecer o
           traço. A Syne não tem esse eixo, então quem marca a diferença agora
           é só a cor, que já vem animada acima. */
        style={{ opacity, color }}
        className="inline-block mr-[0.25em]"
      >
        {w.text}
      </motion.span>
      {w.br && <span className="block h-0 w-full" aria-hidden="true" />}
    </>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.5'],
  });

  return (
    <section className="section border-b border-ghost/[0.06] relative overflow-hidden" aria-label="Manifesto">
      {/* brilho vinotinto ambiente */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 20% 50%, rgb(var(--wine) / 0.10) 0%, transparent 60%)' }}
      />
      <div className="container relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
          {/* Label */}
          <div className="md:col-span-3">
            <Reveal>
              <p className="section-label">02 / MANIFESTO</p>
            </Reveal>
          </div>

          {/* Texto cinético */}
          <div className="md:col-span-9" ref={ref}>
            <blockquote
              className="font-display font-light italic leading-[1.15] flex flex-wrap"
              style={{ fontSize: 'var(--fs-h2)' }}
            >
              {WORDS.map((w, i) => (
                <Word key={i} w={w} i={i} total={WORDS.length} progress={scrollYProgress} />
              ))}
            </blockquote>

            {/* Wave divider interativo */}
            <Reveal delay={0.3}>
              <div className="flex mt-16 text-paper/20">
                <WavePath />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
