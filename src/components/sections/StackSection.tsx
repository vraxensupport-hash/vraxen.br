'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { SplitReveal, Reveal } from '@/components/primitives/RevealText';
import { prefersReducedMotion } from '@/lib/motion';
import { LogoCloud, TOTAL_STACK } from '@/components/ui/logo-cloud-2';

/* ────────────────────────────────────────────────────────────
   Nossa stack.

   Aqui havia uma visualização orbital: três anéis de ícones girando em
   velocidades diferentes, mais varredura de radar, partículas e núcleo
   pulsante. Umas 250 linhas.

   O problema é que ela só existia EM MOVIMENTO. Sob prefers-reduced-motion
   os anéis paravam e sobravam dezoito ícones espalhados em círculo, sem
   ordem nem leitura — e é assim que boa parte das pessoas via a seção.

   No lugar entrou a grade do logo-cloud-2: célula dividida por fio, xadrez
   de fundo e "+" nos cruzamentos. Ela diz a mesma coisa parada, e lê melhor
   em movimento também, porque dá para procurar uma tecnologia específica em
   vez de esperar ela passar girando.
   ──────────────────────────────────────────────────────────── */

function TechCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest: number) => Math.round(latest));
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      // animate() imperativo nao le o MotionConfig, entao o guard vem na mao.
      if (prefersReducedMotion()) {
        setDisplayCount(TOTAL_STACK);
        return;
      }
      const controls = animate(count, TOTAL_STACK, { duration: 2, ease: [0.16, 1, 0.3, 1] });
      const unsub = rounded.on('change', (v: number) => setDisplayCount(v));
      return () => { controls.stop(); unsub(); };
    }
  }, [isInView, count, rounded]);

  const stats = [
    { value: displayCount.toString() + '+', label: 'Tecnologias' },
    { value: '4', label: 'Categorias' },
    { value: '100%', label: 'Modernas' },
  ];

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-3 gap-4 sm:gap-8 mt-14 md:mt-20 pt-8 md:pt-10 border-t border-ghost/[0.06]"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-paper mb-1">{stat.value}</p>
          <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-paper-soft/50">{stat.label}</p>
        </div>
      ))}
    </motion.div>
  );
}

export function StackSection() {
  return (
    <section
      className="section border-b border-ghost/[0.06] overflow-hidden relative"
      aria-labelledby="stack-title"
    >
      {/* Fundo vinotinto sutil da seção */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 45%, rgb(var(--wine) / 0.14) 0%, transparent 65%)',
        }}
      />

      <div className="container relative">
        <div className="mb-10 md:mb-16 text-center">
          <Reveal>
            <p className="section-label mb-4">NOSSA STACK</p>
          </Reveal>
          <SplitReveal
            text="Tecnologia de ponta"
            as="h2"
            delay={0.08}
            stagger={0.04}
            className="font-display font-light text-paper leading-tight justify-center"
            style={{ fontSize: 'var(--fs-h2)' } as React.CSSProperties}
          />
          <SplitReveal
            text="para projetos escaláveis."
            as="h2"
            delay={0.2}
            stagger={0.04}
            className="font-display font-light italic text-paper-dim leading-tight justify-center"
            style={{ fontSize: 'var(--fs-h2)' } as React.CSSProperties}
          />
          <Reveal delay={0.35}>
            <p className="font-sans text-paper-dim mt-6 max-w-[52ch] mx-auto px-4">
              As ferramentas mais modernas do mercado para garantir alta performance, segurança e automação.
            </p>
          </Reveal>
        </div>

        <LogoCloud />

        <TechCounter />
      </div>
    </section>
  );
}
