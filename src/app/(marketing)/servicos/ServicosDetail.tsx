'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { MagneticLink } from '@/components/primitives/MagneticLink';
import type { Service } from '@/content/services';

const EASE = [0.16, 1, 0.3, 1] as const;

function ServiceRow({ service }: { service: Service }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  /* Número gigante faz parallax + gira levemente */
  const numY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const numOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.9, 0.9, 0]);
  const numRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section
      ref={ref}
      className="section border-b border-ghost/[0.06] relative overflow-hidden"
      aria-labelledby={`service-${service.slug}`}
    >
      {/* Número gigante de fundo com parallax */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-4 md:right-8 top-1/2 -translate-y-1/2 font-display font-light leading-none text-transparent"
        style={{
          y: numY,
          opacity: numOpacity,
          rotate: numRotate,
          fontSize: 'clamp(10rem, 28vw, 30rem)',
          WebkitTextStroke: '1px rgb(var(--red) / 0.10)',
        }}
      >
        {service.number}
      </motion.span>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Conteúdo */}
          <div className="lg:col-span-6">
            <motion.p
              className="section-label mb-4 text-red"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {service.number} / {service.title}
            </motion.p>
            <motion.h2
              className="font-display font-light text-paper leading-tight mb-5"
              id={`service-${service.slug}`}
              style={{ fontSize: 'var(--fs-h2)' }}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {service.tagline}
            </motion.h2>
            <motion.p
              className="font-sans text-paper-dim leading-relaxed mb-8 max-w-[48ch]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            >
              {service.description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            >
              <MagneticLink>
                <Link
                  href={`/servicos/${service.slug}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest bg-red text-paper px-6 py-3 hover:bg-red-deep transition-colors duration-300"
                >
                  Ver detalhes <ArrowRight size={14} />
                </Link>
              </MagneticLink>
            </motion.div>
          </div>

          {/* Entregáveis, cada um entra no scroll */}
          <div className="lg:col-span-6">
            <motion.p
              className="section-label mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.5 }}
            >
              O QUE INCLUI
            </motion.p>
            <ul className="flex flex-col">
              {service.deliverables.map((d, i) => (
                <motion.li
                  key={d}
                  className="flex items-center gap-4 py-3.5 border-b border-ghost/[0.05] font-sans text-paper-dim group"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-10% 0px' }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                >
                  <span className="w-7 h-7 rounded-full border border-red/25 bg-red/[0.05] flex items-center justify-center shrink-0 group-hover:bg-red/15 transition-colors">
                    <Check size={13} className="text-red" />
                  </span>
                  <span className="group-hover:text-paper transition-colors">{d}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicosDetail({ services }: { services: Service[] }) {
  return (
    <div className="border-t border-ghost/[0.06]">
      {services.map((service) => (
        <ServiceRow key={service.slug} service={service} />
      ))}
    </div>
  );
}
