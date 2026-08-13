'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

export function RebrandNote() {
  return (
    <section className="section border-b border-ghost/[0.06] relative overflow-hidden" aria-labelledby="rebrand-note">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 55% 60% at 50% 50%, rgb(var(--wine) / 0.14) 0%, transparent 65%)' }}
      />
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            className="section-label mb-8"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            NOVA IDENTIDADE
          </motion.p>

          {/* arvex  →  vraxen. */}
          <motion.div
            className="flex items-center justify-center gap-4 md:gap-8 mb-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span
              className="font-display font-light lowercase relative text-paper-soft/35"
              style={{ fontSize: 'clamp(1.8rem, 6vw, 3.5rem)' }}
            >
              arvex
              {/* Riscado que se desenha */}
              <motion.span
                className="absolute left-0 top-1/2 h-px bg-red"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              />
            </span>

            <motion.span
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <ArrowRight className="text-red" style={{ width: 'clamp(1.4rem, 4vw, 2.5rem)', height: 'auto' }} />
            </motion.span>

            <motion.span
              className="wordmark font-display font-light lowercase text-paper"
              style={{ fontSize: 'clamp(2.2rem, 8vw, 5rem)' }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.1, ease: EASE }}
            >
              vraxen<span className="text-red">.</span>
            </motion.span>
          </motion.div>

          <motion.h2
            id="rebrand-note"
            className="font-display font-light text-paper leading-tight mb-5"
            style={{ fontSize: 'var(--fs-h3)' }}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A Arvex agora é Vraxen.
          </motion.h2>

          <motion.p
            className="font-sans text-paper-dim leading-relaxed"
            style={{ fontSize: 'var(--fs-lead)' }}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Trocamos de nome por um conflito de registro, mas nada mais mudou: mesma equipe,
            mesmo padrão de qualidade e os mesmos clientes de sempre. Se você conhecia a gente
            como Arvex, seja bem-vindo à Vraxen. É a mesma casa, com uma cara nova.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
