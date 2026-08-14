'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Briefcase } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ────────────────────────────────────────────────────────────
   Chamada da vaga de vendedor.

   Era `justify-between` dentro de um container de 1440px: o texto ia para
   uma ponta, o botão para a outra, e sobravam uns 800px de nada no meio.
   Numa tela larga a faixa parecia vazia justamente onde deveria convencer.

   Agora o espaço tem conteúdo: os três passos até a comissão, que são os
   mesmos da arte de recrutamento da Vraxen. E a comissão saiu do meio da
   frase e virou número grande — é o que decide se a pessoa clica.

   Responsivo em três degraus, não dois: no celular tudo empilha; do sm em
   diante os passos viram duas colunas; do lg em diante o bloco de passos vai
   para o lado do texto.
   ──────────────────────────────────────────────────────────── */

const PASSOS = [
  { n: '01', titulo: 'Você prospecta', texto: 'Encontra empresas que precisam de site ou sistema.' },
  { n: '02', titulo: 'A gente monta', texto: 'Nosso time cuida do escopo, do orçamento e da entrega.' },
  { n: '03', titulo: 'Você comissiona', texto: 'A cada projeto vendido, de 25% a 45% do lucro.' },
];

export function CareersTeaser() {
  return (
    <section className="section border-b border-ghost/[0.06]" aria-labelledby="careers-teaser">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8, ease: EASE }}
          /* O fundo era um gradiente de 120° do ink-2 até o vinho a 35%. Na
             tela o vinho misturado com o preto não lia como vinho: saía um
             marrom sujo cobrindo a faixa inteira, e ainda por cima puxava o
             vermelho do CTA e dos numerais para perto do fundo, tirando
             contraste justo dos elementos que precisam saltar.

             Agora a base é preta e limpa, com a mesma grade de engenharia dos
             cards de serviço e um único brilho vermelho vindo da direita. O
             vermelho fica só onde significa alguma coisa. */
          className="relative overflow-hidden border border-red/25 bg-ink-2"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent 0 47px, rgb(var(--paper) / 0.045) 47px 48px), repeating-linear-gradient(90deg, transparent 0 47px, rgb(var(--paper) / 0.045) 47px 48px)',
              WebkitMaskImage:
                'radial-gradient(120% 100% at 100% 0%, #000 20%, transparent 75%)',
              maskImage: 'radial-gradient(120% 100% at 100% 0%, #000 20%, transparent 75%)',
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(62% 88% at 88% 34%, rgb(var(--red) / 0.16) 0%, transparent 68%)',
            }}
          />
          <div className="noise-heavy" aria-hidden="true" />

          {/* items-center: a coluna dos passos é mais baixa que a do
              argumento, e alinhada no topo deixava um buraco embaixo dela. */}
          <div className="relative z-10 grid gap-9 p-6 sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12 lg:p-10">
            {/* Coluna do argumento */}
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-red/30 bg-red/[0.08] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-red">
                <Briefcase size={11} aria-hidden="true" /> Estamos contratando
              </span>

              <h2
                id="careers-teaser"
                className="font-display font-light leading-[1.1] text-paper"
                style={{ fontSize: 'clamp(1.75rem, 4vw, 2.9rem)' }}
              >
                Você vende,
                <br />a gente constrói.
              </h2>

              {/* A comissão estava perdida no meio da frase. É o número que
                  decide o clique, então vira o maior elemento do bloco. */}
              <p className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span
                  className="font-display font-light leading-none text-red"
                  style={{ fontSize: 'clamp(2.6rem, 7vw, 4.2rem)' }}
                >
                  25<span className="text-[0.55em]">%</span>
                  <span className="mx-2 text-[0.4em] text-paper-soft/60">a</span>
                  45<span className="text-[0.55em]">%</span>
                </span>
                <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-paper-soft/70">
                  do lucro de cada
                  <br />
                  projeto que você vender
                </span>
              </p>

              <p className="mt-5 max-w-[46ch] font-sans leading-relaxed text-paper-dim">
                Buscamos um(a) vendedor(a) de sistemas e sistemas web para crescer com a
                Vraxen. Remoto, sem teto de ganho, e a parte técnica é com a gente.
              </p>

              <Link
                href="/vagas"
                aria-label="Ver a vaga de vendedor de sistemas"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-red px-7 py-4 font-sans text-sm font-medium text-paper transition-colors duration-300 hover:bg-red-deep"
                style={{ boxShadow: '0 0 40px rgb(var(--red) / 0.3)' }}
              >
                Ver a vaga
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            {/* Coluna dos passos: era o vazio. */}
            <div className="lg:border-l lg:border-ghost/[0.08] lg:pl-12">
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-soft/50">
                Três passos até a sua comissão
              </p>

              <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {PASSOS.map((passo) => (
                  <li
                    key={passo.n}
                    className="flex gap-4 border-t border-ghost/[0.08] pt-5 lg:gap-5"
                  >
                    <span
                      className="shrink-0 font-display font-light leading-none text-red/70"
                      style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)' }}
                    >
                      {passo.n}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-sans text-[15px] font-medium leading-tight text-paper">
                        {passo.titulo}
                      </span>
                      <span className="mt-1.5 block font-sans text-[13px] leading-relaxed text-paper-dim">
                        {passo.texto}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>

              <p className="mt-7 border-t border-ghost/[0.08] pt-5 font-sans text-[13px] leading-relaxed text-paper-soft/70">
                Não precisa ser dev. Você vende, a Vraxen constrói e entrega.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
