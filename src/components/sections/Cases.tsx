'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cases } from '@/content/cases';
import { waLink } from '@/config/site';

function CaseCard({ item, index }: { item: typeof cases[0]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-8% 0px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-12 border-b border-ghost/[0.06]"
    >
      {/* Left: label + number */}
      <div className="md:col-span-3">
        <span className="font-mono text-[11px] text-red/70 uppercase tracking-widest">
          Case {String(index + 1).padStart(2, '0')}
        </span>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-soft/40 mt-2">
          {item.label}
        </p>
        <h3
          className="font-display font-light text-paper leading-tight mt-4"
          style={{ fontSize: 'var(--fs-h3)' }}
        >
          {item.title}
        </h3>
        <div className="flex flex-wrap gap-2 mt-5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[9px] uppercase tracking-widest border border-ghost/[0.08] px-2 py-1 text-paper-soft/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right: problem → solution → result */}
      <div className="md:col-span-9 flex flex-col gap-6">
        {([
          { k: 'Desafio', v: item.problem },
          { k: 'Solução', v: item.solution },
          { k: 'Resultado', v: item.result },
        ] as const).map(({ k, v }) => (
          <div key={k} className="flex flex-col sm:flex-row gap-2 sm:gap-6">
            <span
              className={`font-mono text-[10px] uppercase tracking-widest shrink-0 sm:w-28 pt-1 ${
                k === 'Resultado' ? 'text-red' : 'text-paper-soft/45'
              }`}
            >
              {k}
            </span>
            <p
              className={`font-sans leading-relaxed ${
                k === 'Resultado' ? 'text-paper' : 'text-paper-dim'
              }`}
              style={{ fontSize: 'var(--fs-body)' }}
            >
              {v}
            </p>
          </div>
        ))}
      </div>
    </motion.article>
  );
}

export function Cases() {
  const headRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headRef, { once: true, margin: '-10% 0px' });

  return (
    <section className="section border-b border-ghost/[0.06]" aria-labelledby="cases-title">
      <div className="container">
        {/* Header */}
        <div
          ref={headRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-end mb-4"
        >
          <div className="md:col-span-3">
            <motion.p
              className="section-label"
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              CASES REAIS
            </motion.p>
          </div>
          <div className="md:col-span-9">
            <motion.h2
              id="cases-title"
              className="font-display font-light text-paper leading-tight"
              style={{ fontSize: 'var(--fs-h2)' }}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Problemas reais,<br />
              <span style={{ color: 'rgb(var(--red))' }}>resolvidos sob medida.</span>
            </motion.h2>
          </div>
        </div>

        {/* Cases */}
        <div className="border-t border-ghost/[0.06] mt-10">
          {cases.map((item, i) => (
            <CaseCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p
            className="font-display font-light text-paper leading-tight text-center sm:text-left"
            style={{ fontSize: 'var(--fs-h3)' }}
          >
            Tem um desafio parecido<span className="text-red">?</span>
          </p>
          <a
            href={waLink('Olá! Vi os cases da Vraxen e quero um sistema assim para o meu negócio.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quero um sistema assim, falar no WhatsApp"
            className="inline-flex items-center gap-3 font-mono text-sm uppercase tracking-widest bg-red text-paper px-8 py-4 hover:bg-red-deep transition-colors duration-300 active:scale-[0.98] shrink-0"
          >
            Quero um sistema assim <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
