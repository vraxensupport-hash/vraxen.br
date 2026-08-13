'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { services } from '@/content/services';
import { Reveal } from '@/components/primitives/RevealText';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ────────────────────────────────────────────────────────────
   Painéis de serviço que expandem no hover (interação estilo
   DynamicFrameLayout), sem imagens e clicáveis: cada painel leva
   para a página do serviço.
   ──────────────────────────────────────────────────────────── */

export function ServicesExpandingGrid() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="section border-b border-ghost/[0.06] relative overflow-hidden pt-[120px] md:pt-[140px]" aria-labelledby="services-grid-title">
      {/* brilho vinotinto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 30%, rgb(var(--wine) / 0.14) 0%, transparent 62%)' }}
      />

      <div className="container relative">
        {/* Cabeçalho */}
        <div className="mb-12 max-w-[46ch]">
          <Reveal><p className="section-label mb-4">O QUE ENTREGAMOS</p></Reveal>
          <Reveal delay={0.1}>
            <h1
              id="services-grid-title"
              className="font-display font-light text-paper leading-tight"
              style={{ fontSize: 'var(--fs-h1)' }}
            >
              Três serviços.{' '}
              <span style={{ color: 'rgb(var(--red))' }}>Uma equipe.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-sans text-paper-dim mt-5" style={{ fontSize: 'var(--fs-lead)' }}>
              Sites premium, sistemas sob medida e automação inteligente, tudo com a mesma
              equipe e o mesmo padrão. Clique no serviço que você precisa.
            </p>
          </Reveal>
        </div>

        {/* Painéis expansíveis */}
        <div className="flex flex-col md:flex-row gap-3 md:h-[440px]">
          {services.map((s, i) => {
            const isActive = active === i;
            const isDimmed = active !== null && !isActive;

            return (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                style={{
                  flexGrow: isActive ? 2.6 : isDimmed ? 0.75 : 1,
                  flexBasis: 0,
                  transition: 'flex-grow 0.5s cubic-bezier(0.16,1,0.3,1)',
                }}
                className="min-h-[220px] md:min-h-0"
              >
                <Link
                  href={`/servicos/${s.slug}`}
                  aria-label={`Ver serviço: ${s.title}`}
                  className={`group relative flex flex-col justify-between h-full w-full overflow-hidden border p-6 md:p-8 transition-colors duration-500 ${
                    isActive
                      ? 'border-red/40 bg-ink-2'
                      : 'border-ghost/[0.08] bg-ink-2/40 hover:border-ghost/[0.15]'
                  }`}
                >
                  {/* Fundo em gradiente quando ativo */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                    style={{
                      opacity: isActive ? 1 : 0,
                      background: 'linear-gradient(160deg, transparent 40%, rgb(var(--wine) / 0.35) 100%)',
                    }}
                  />

                  {/* Número gigante de fundo */}
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 -bottom-6 font-display font-light leading-none text-transparent select-none pointer-events-none"
                    style={{
                      fontSize: 'clamp(7rem, 12vw, 12rem)',
                      WebkitTextStroke: `1px rgb(var(--red) / ${isActive ? 0.18 : 0.07})`,
                      transition: 'all 0.5s ease',
                    }}
                  >
                    {s.number}
                  </span>

                  {/* Topo: label */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-red">
                      {s.number} / Serviço
                    </span>
                    <ArrowRight
                      size={18}
                      className={`transition duration-500 ${
                        isActive ? 'text-red translate-x-0 opacity-100' : 'text-paper-soft/40 -translate-x-2 opacity-0 md:opacity-100'
                      }`}
                    />
                  </div>

                  {/* Base: título + descrição revelada */}
                  <div className="relative z-10">
                    <h3
                      className="font-display font-light text-paper leading-[0.95]"
                      style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
                    >
                      {s.title}
                    </h3>

                    {/* Descrição: sempre visível no mobile, revela no hover no desktop */}
                    <div
                      className="overflow-hidden transition-[max-height,opacity] duration-500 md:max-h-0 md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100"
                    >
                      <p className="font-sans text-sm text-paper-dim leading-relaxed mt-3 max-w-[42ch]">
                        {s.tagline}
                      </p>
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-red mt-5">
                        Ver detalhes <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
