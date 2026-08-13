'use client';

import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { Reveal } from '@/components/primitives/RevealText';
import { Parallax } from '@/components/primitives/Parallax';
import { ProjectCard } from '@/components/primitives/ProjectCard';
import { projects, projectCategories } from '@/content/projects';
import { cn } from '@/lib/utils';

type Filter = typeof projectCategories[number];

export default function ProjetosPage() {
  const [active, setActive] = useState<Filter>('Todos');

  const filtered = active === 'Todos'
    ? projects
    : projects.filter((p) => p.category === active);

  return (
    <>
      {/* Hero */}
      <section className="min-h-[45vh] flex items-end border-b border-white/[0.06] relative overflow-hidden">
        <Parallax speed={80} className="absolute -top-20 right-0 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] pointer-events-none">
          <div
            aria-hidden="true"
            className="w-full h-full rounded-full"
            style={{ background: 'radial-gradient(circle, rgb(var(--wine) / 0.35) 0%, transparent 65%)' }}
          />
        </Parallax>
        <div className="container pb-16 pt-[120px] relative z-10">
          <Reveal>
            <p className="section-label mb-6">PROJETOS / PORTFÓLIO</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display font-light leading-tight" style={{ fontSize: 'var(--fs-h1)' }}>
              Trabalho selecionado.
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="font-sans text-paper-dim mt-5 max-w-[52ch]" style={{ fontSize: 'var(--fs-lead)' }}>
              Uma seleção do que já construímos: sites, sistemas web, ERPs e automações
              para clientes no Brasil e no exterior.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filtros */}
      <section className="section">
        <div className="container">
          {/* Pills de filtro */}
          <div className="flex flex-wrap gap-2 mb-12">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  'font-mono text-xs uppercase tracking-widest px-4 py-2 border transition duration-300',
                  active === cat
                    ? 'bg-red border-red text-paper'
                    : 'border-white/20 text-paper-soft hover:border-paper/40 hover:text-paper'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid com layout animation */}
          <LayoutGroup>
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((project) => (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>

          {filtered.length === 0 && (
            <div className="py-24 text-center">
              <p className="font-display text-2xl font-light text-paper-soft">
                Nenhum projeto nessa categoria ainda.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
