'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

type Item = { year: string; event: string };

export function SobreTimeline({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={ref} className="relative pl-8 md:pl-12">
      {/* Trilho base */}
      <div className="absolute left-2 md:left-3 top-2 bottom-2 w-px bg-ghost/[0.08]" aria-hidden="true" />
      {/* Trilho vermelho que se preenche */}
      <motion.div
        className="absolute left-2 md:left-3 top-2 bottom-2 w-px origin-top"
        style={{ scaleY: lineScale, background: 'linear-gradient(to bottom, rgb(var(--red)), rgb(var(--wine-soft)))' }}
        aria-hidden="true"
      />
      {/* Ponto brilhante que desce */}
      <motion.div
        className="absolute left-2 md:left-3 -translate-x-1/2 w-3 h-3 rounded-full bg-red"
        style={{ top: glowY, boxShadow: '0 0 16px rgb(var(--red) / 0.8)' }}
        aria-hidden="true"
      />

      <div className="flex flex-col">
        {items.map((item, i) => (
          <motion.div
            key={item.year}
            className="relative grid grid-cols-12 gap-6 py-6 border-t border-ghost/[0.06] first:border-t-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-20% 0px' }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
          >
            {/* Marcador na linha */}
            <span
              className="absolute -left-8 md:-left-12 top-7 w-3 h-3 rounded-full border-2 border-red bg-ink translate-x-[3px] md:translate-x-[7px]"
              aria-hidden="true"
            />
            <span className="col-span-3 md:col-span-2 font-mono text-sm text-red">{item.year}</span>
            <p className="col-span-9 md:col-span-10 font-sans text-paper-dim">{item.event}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
