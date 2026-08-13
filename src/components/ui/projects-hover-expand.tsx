'use client';

import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Project } from '@/content/projects';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProjectsHoverExpand({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.6, ease: EASE }}
      className={cn('w-full', className)}
    >
      <div className="flex h-[42rem] w-full flex-col gap-1.5 md:h-[26rem] md:flex-row lg:h-[28rem] xl:h-[30rem]">
        {projects.map((project, index) => {
          const isActive = activeIndex === index;
          const isExternal = project.url.startsWith('http');

          return (
            <motion.div
              key={project.slug}
              animate={{ flexGrow: isActive ? 1 : 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className={cn(
                'relative shrink-0 basis-[3.25rem] overflow-hidden rounded-2xl md:basis-[3rem] lg:basis-[4rem] xl:basis-[6rem]',
                'border transition-colors duration-300',
                isActive ? 'border-red/30' : 'border-white/[0.08]'
              )}
            >
              <Image
                src={project.cover}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className={cn(
                  'object-cover transition-[filter] duration-500',
                  isActive ? 'saturate-100 brightness-100' : 'saturate-[0.35] brightness-[0.55]'
                )}
              />

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    key="scrim"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent"
                  />
                )}
              </AnimatePresence>

              {/* Número. No desktop fica no topo; no mobile ele acompanha o
                  título dentro da faixa fechada (ver abaixo). */}
              <span
                className={cn(
                  'pointer-events-none absolute left-4 top-4 z-10 hidden font-mono text-[10px] transition-colors duration-300 md:block',
                  isActive ? 'text-red' : 'text-paper-soft/40'
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Faixa fechada no mobile: sem isto sao 8 tiras empilhadas sem
                  dizer qual e qual. No desktop a tira e estreita demais para
                  caber texto, por isso e md:hidden. */}
              <div
                className={cn(
                  'pointer-events-none absolute inset-0 z-10 flex items-center gap-3 bg-gradient-to-r from-black/80 via-black/40 to-transparent px-4 transition-opacity duration-300 md:hidden',
                  isActive ? 'opacity-0' : 'opacity-100'
                )}
              >
                <span className="font-mono text-[10px] text-red">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="truncate font-display text-lg font-light text-paper">
                  {project.title}
                </span>
                <ArrowUpRight size={14} className="ml-auto shrink-0 text-paper-soft/50" />
              </div>

              {/* Texto do projeto, aparece ao abrir */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    key="detail"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.12 }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7"
                  >
                    {/* Largura fixa: impede o texto de refluir durante a animação */}
                    <div className="w-[26rem] max-w-full">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="border border-white/[0.14] bg-white/[0.04] px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-paper-soft/70 backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3
                        className="font-display font-light leading-tight text-paper"
                        style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.25rem)' }}
                      >
                        {project.title}
                      </h3>

                      <p className="mt-3 font-sans text-sm leading-relaxed text-paper-dim">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <span className="flex items-center gap-2 border border-red/25 bg-red/[0.08] px-2.5 py-1.5">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-red" />
                          <span className="font-mono text-[9px] uppercase tracking-widest text-red">
                            {project.result}
                          </span>
                        </span>
                        <span className="font-mono text-[10px] text-paper-soft/45">
                          {project.year}
                        </span>
                        <span className="ml-auto flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-paper">
                          Ver projeto <ArrowUpRight size={12} />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Camada interativa: hover/foco abre, clique no card aberto navega */}
              <a
                href={project.url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={`${project.title}, ${project.result}`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={(e) => {
                  if (!isActive) {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default ProjectsHoverExpand;
