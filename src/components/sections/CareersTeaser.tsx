'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Briefcase } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

export function CareersTeaser() {
  return (
    <section className="section border-b border-ghost/[0.06]" aria-labelledby="careers-teaser">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative overflow-hidden border border-red/25 rounded-none"
          style={{
            background:
              'linear-gradient(120deg, rgb(var(--ink-2)) 0%, rgb(var(--wine) / 0.35) 100%)',
          }}
        >
          {/* Textura/brilho */}
          <div className="noise-heavy" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgb(var(--red) / 0.18) 0%, transparent 70%)' }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-8 md:p-12">
            <div className="max-w-[46ch]">
              <span className="inline-flex items-center gap-2 rounded-full border border-red/30 bg-red/[0.08] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-red mb-5">
                <Briefcase size={11} /> Estamos contratando
              </span>
              <h2
                id="careers-teaser"
                className="font-display font-light text-paper leading-tight"
                style={{ fontSize: 'var(--fs-h3)' }}
              >
                Você vende, a gente constrói.{' '}
                <span className="text-red">Comissão de 25% a 45%.</span>
              </h2>
              <p className="font-sans text-paper-dim mt-4 leading-relaxed">
                Buscamos um(a) vendedor(a) de sistemas e sistemas web para crescer com a Vraxen.
                Remoto, sem teto de ganho.
              </p>
            </div>

            <Link
              href="/vagas"
              aria-label="Ver a vaga de vendedor de sistemas"
              className="group inline-flex items-center gap-3 rounded-full bg-red text-paper font-sans text-sm font-medium px-7 py-4 hover:bg-red-deep transition-colors duration-300 shrink-0 self-start lg:self-center"
              style={{ boxShadow: '0 0 40px rgb(var(--red) / 0.3)' }}
            >
              Ver a vaga
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
