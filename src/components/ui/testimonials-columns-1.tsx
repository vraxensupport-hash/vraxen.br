'use client';

import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { Testimonial } from '@/content/testimonials';

/* ────────────────────────────────────────────────────────────
   Colunas de depoimento que sobem em loop.

   Do componente de referência veio: as três colunas em velocidades
   diferentes, o loop por translateY -50% com a lista duplicada, e a máscara
   de gradiente que faz o topo e a base sumirem.

   O que NÃO veio: as fotos de rosto do randomuser.me. Seriam pessoas reais
   e desconhecidas ilustrando depoimentos de clientes da Vraxen. Ficaram as
   iniciais em disco colorido, que dizem a mesma coisa sem inventar gente.
   ──────────────────────────────────────────────────────────── */

export function TestimonialsColumn({
  className,
  testimonials,
  duration = 20,
}: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: '-50%' }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="flex flex-col gap-5 pb-5"
      >
        {[...new Array(2)].map((_, index) => (
          <React.Fragment key={index}>
            {testimonials.map((t, i) => (
              <figure
                key={i}
                className={cn(
                  'w-full max-w-xs rounded-2xl border border-white/[0.07] bg-ink-2/50 p-7',
                  'shadow-[0_20px_60px_-30px_rgb(0_0_0_/_0.9)] backdrop-blur-sm'
                )}
              >
                {/* Resultado: o que a pessoa vai lembrar do card */}
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1"
                  style={{ borderColor: `${t.color}33`, background: `${t.color}0d` }}
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: t.color }}
                  />
                  <span
                    className="font-mono text-[9px] uppercase tracking-[0.16em]"
                    style={{ color: t.color }}
                  >
                    {t.result}
                  </span>
                </div>

                <blockquote className="mt-5 font-sans text-[15px] leading-relaxed text-paper-dim">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold"
                    style={{
                      background: `${t.color}1a`,
                      border: `1px solid ${t.color}33`,
                      color: t.color,
                    }}
                    aria-hidden="true"
                  >
                    {t.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-sans text-sm font-medium leading-tight text-paper">
                      {t.author}
                    </span>
                    <span className="mt-0.5 block truncate font-sans text-[13px] leading-tight text-paper-soft/60">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}

export default TestimonialsColumn;
