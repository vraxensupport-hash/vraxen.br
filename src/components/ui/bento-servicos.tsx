'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────────
   Bento de serviços.

   Portado do FUIBentoGridDark. Estrutura mantida: grade de 6 colunas com
   duas linhas, dois cards largos em cima e três menores embaixo, cantos
   externos arredondados, e o bloco de texto em backdrop-blur subindo por
   cima da imagem.

   O que precisou mudar para poder ir ao ar:
   - o texto do original é de um SaaS fictício que se gaba de "usar
     engenharia social", "burlar leis de privacidade" e "vender em países
     sob embargo". É piada do demo, mas num site de verdade viraria promessa
     criminosa. Todo o conteúdo aqui vem de content/services.ts e
     content/projects.ts;
   - as imagens vinham de framerusercontent.com, que além de ser asset de
     outra empresa não está liberado no next.config. Trocadas pelas capas
     reais dos projetos da Vraxen, via next/image;
   - framer-motion -> motion/react, que é o que o projeto usa;
   - rounded-4xl não existe no Tailwind 3 (é da 4); virou rounded-[1.75rem];
   - cores do dark: cru trocadas pelos tokens da marca, senão quebra no
     tema claro.
   ──────────────────────────────────────────────────────────── */

export type BentoItem = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  href: string;
  className?: string;
};

function BentoCard({ eyebrow, title, description, image, href, className }: BentoItem) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-[1.75rem]',
        'border border-white/[0.08] bg-ink-2',
        'shadow-[0_-20px_80px_-20px_rgb(var(--wine)/0.22)_inset]',
        'transition-colors duration-500 hover:border-red/25',
        className
      )}
    >
      <Link href={href} className="absolute inset-0 z-30" aria-label={title} />

      {/* Imagem */}
      <div className="relative h-[16rem] shrink-0 sm:h-[19rem] lg:h-[21rem]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent"
        />
      </div>

      {/* Texto, subindo por cima da imagem */}
      <div className="relative z-20 -mt-24 flex min-h-[11rem] flex-col p-7 backdrop-blur-xl sm:p-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red">{eyebrow}</p>

        <h3 className="mt-3 font-display text-[1.6rem] font-light leading-tight tracking-tight text-paper">
          {title}
        </h3>

        <p className="mt-2.5 max-w-[46ch] font-sans text-sm leading-relaxed text-paper-dim">
          {description}
        </p>

        <span className="mt-auto flex items-center gap-2 pt-5 font-mono text-[10px] uppercase tracking-widest text-paper-soft/50 transition-colors duration-300 group-hover:text-paper">
          Ver mais
          <ArrowUpRight
            size={12}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </motion.div>
  );
}

export function BentoServicos({ items }: { items: BentoItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-6 lg:grid-rows-2">
      {items.map((item) => (
        <BentoCard key={item.title} {...item} />
      ))}
    </div>
  );
}

export default BentoServicos;
