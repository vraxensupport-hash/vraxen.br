'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cases } from '@/content/cases';
import { waLink } from '@/config/site';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ────────────────────────────────────────────────────────────
   Cases.

   Antes eram os três cases empilhados, um embaixo do outro, cada um com
   desafio, solução e resultado por extenso. Dava três paredes de texto
   iguais e uma seção que ninguém termina de ler — e "cards idênticos
   empilhados sem hierarquia" é exatamente o que a referência de design do
   projeto manda evitar.

   Agora os três viram um seletor: a lista à esquerda, o conteúdo do ativo à
   direita. Só um case ocupa a tela por vez, e trocar é um clique.

   O ELEMENTO-ASSINATURA é o trilho: desafio, solução e resultado ligados por
   uma linha vertical que se desenha de cima para baixo quando o case entra.
   Os três não são uma lista qualquer, são uma SEQUÊNCIA — o problema vira
   trabalho, o trabalho vira resultado —, e por isso são numerados e ligados.
   Numeração aqui significa ordem real, não enfeite.

   O vermelho aparece em três lugares só: a marca do case ativo, o ponto do
   Resultado e o CTA. O resto é preto e off-white.

   No celular a lista vira um trilho horizontal com scroll-snap, porque
   coluna lateral em 360px não existe.
   ──────────────────────────────────────────────────────────── */

const BEATS = [
  { chave: 'problem', rotulo: 'Desafio', n: '01' },
  { chave: 'solution', rotulo: 'Solução', n: '02' },
  { chave: 'result', rotulo: 'Resultado', n: '03' },
] as const;

export function Cases() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [ativo, setAtivo] = useState(0);
  const atual = cases[ativo];

  return (
    <section className="section border-b border-ghost/[0.06]" aria-labelledby="cases-title">
      <div className="container" ref={ref}>
        {/* Cabeçalho */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-3">
            <motion.p
              className="section-label"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE }}
            >
              CASES REAIS
            </motion.p>
          </div>
          <div className="md:col-span-9">
            <motion.h2
              id="cases-title"
              className="font-display font-light leading-tight text-paper"
              style={{ fontSize: 'var(--fs-h2)' }}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
            >
              Problemas reais,
              <br />
              <span className="text-red">resolvidos sob medida.</span>
            </motion.h2>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-ghost/[0.06] pt-10 lg:mt-16 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
          {/* Seletor */}
          <div
            role="tablist"
            aria-label="Cases"
            className={cn(
              'flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0',
              '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            )}
          >
            {cases.map((item, i) => {
              const selecionado = i === ativo;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={selecionado}
                  aria-controls="case-painel"
                  onClick={() => setAtivo(i)}
                  className={cn(
                    'group relative w-[15rem] shrink-0 snap-start text-left transition-colors duration-300',
                    'lg:w-full lg:border-t lg:border-ghost/[0.08] lg:first:border-t-0',
                    'px-4 py-4 lg:px-0 lg:py-6',
                    'border border-ghost/[0.08] lg:border-x-0 lg:border-b-0',
                    selecionado ? 'text-paper' : 'text-paper-soft/60 hover:text-paper-dim'
                  )}
                >
                  {/* Marca do ativo. layoutId faz ela DESLIZAR de um case para
                      o outro em vez de sumir e reaparecer, que é o que dá a
                      sensação de uma coisa só se movendo. */}
                  {selecionado && (
                    <motion.span
                      layoutId="case-marca"
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-[2px] w-full bg-red lg:h-full lg:w-[2px]"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}

                  <span className="flex items-baseline gap-3">
                    <span
                      className={cn(
                        'font-display font-light leading-none transition-colors duration-300',
                        selecionado ? 'text-red' : 'text-paper-soft/30'
                      )}
                      style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-soft/50">
                      {item.label}
                    </span>
                  </span>

                  <span className="mt-2 block font-sans text-[15px] font-medium leading-snug">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Painel do case ativo */}
          <div id="case-painel" role="tabpanel" className="min-h-[30rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={atual.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <div className="mb-8 flex flex-wrap gap-2">
                  {atual.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-ghost/[0.10] px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-paper-soft/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* O trilho: os três tempos ligados por uma linha que se
                    desenha de cima para baixo. */}
                <ol className="relative">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="absolute bottom-6 left-[5px] top-3 w-px origin-top bg-gradient-to-b from-ghost/[0.18] via-ghost/[0.12] to-red/50"
                  />

                  {BEATS.map((beat, i) => {
                    const ultimo = i === BEATS.length - 1;
                    return (
                      <motion.li
                        key={beat.chave}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.12 + i * 0.12, ease: EASE }}
                        className="relative pb-9 pl-8 last:pb-0"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'absolute left-0 top-[7px] h-[11px] w-[11px] rounded-full border-2 border-ink',
                            ultimo ? 'bg-red' : 'bg-paper-soft/40'
                          )}
                        />

                        <p className="flex items-baseline gap-2.5">
                          <span className="font-mono text-[10px] text-paper-soft/35">{beat.n}</span>
                          <span
                            className={cn(
                              'font-mono text-[10px] uppercase tracking-[0.2em]',
                              ultimo ? 'text-red' : 'text-paper-soft/70'
                            )}
                          >
                            {beat.rotulo}
                          </span>
                        </p>

                        <p
                          className={cn(
                            'mt-3 max-w-[62ch] font-sans leading-relaxed',
                            ultimo ? 'text-paper' : 'text-paper-dim'
                          )}
                          style={ultimo ? { fontSize: 'var(--fs-lead)' } : undefined}
                        >
                          {atual[beat.chave]}
                        </p>
                      </motion.li>
                    );
                  })}
                </ol>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-ghost/[0.06] pt-10 sm:flex-row">
          <p
            className="text-center font-display font-light leading-tight text-paper sm:text-left"
            style={{ fontSize: 'var(--fs-h3)' }}
          >
            Tem um desafio parecido<span className="text-red">?</span>
          </p>
          <a
            href={waLink('Olá! Vi os cases da Vraxen e quero um sistema assim para o meu negócio.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quero um sistema assim, falar no WhatsApp"
            className="inline-flex shrink-0 items-center gap-3 bg-red px-8 py-4 font-mono text-sm uppercase tracking-widest text-paper transition-colors duration-300 hover:bg-red-deep active:scale-[0.98]"
          >
            Quero um sistema assim <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
