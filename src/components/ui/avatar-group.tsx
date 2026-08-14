'use client';

import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────────
   Grupo de avatares sobrepostos.

   DO COMPONENTE DE REFERÊNCIA VEIO o gesto: discos encavalados com -ml, o
   z-index decrescente para o primeiro ficar por cima, a badge "+N" fechando
   a fila, a entrada escalonada e o disco que sobe um pouco no hover.

   O QUE NÃO VEIO, E POR QUÊ

   1. As FOTOS. O original puxa cinco rostos do Unsplash. Seriam pessoas
      reais e desconhecidas posando de clientes da Vraxen, do lado de
      "Rafaela M., Fundadora, Clínica Lumina" — isso não é ilustração, é
      depoimento inventado. Ficam as iniciais, que é a mesma decisão já
      tomada nos cards de depoimento e na faixa do hero.

      Efeito colateral bom: zero requisição de imagem. E o remotePatterns do
      next.config está vazio por segurança, então images.unsplash.com nem
      carregaria.

   2. framer-motion. O projeto usa motion/react; a API é a mesma.

   3. O botão de tema, o fundo de grade e a página de demonstração inteira.
      O site não tem mais tema claro, e isto aqui é um pedaço de seção, não
      uma página.

   4. bg-gray-900/gray-50 e border-white cravados: viraram token da marca.

   A borda grossa na cor do fundo é o que faz um disco parecer recortado por
   cima do outro. Sem ela vira uma mancha só.
   ──────────────────────────────────────────────────────────── */

export type AvatarItem = {
  id: string;
  iniciais: string;
  nome: string;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const avatarVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
  },
};

export function AvatarGroup({
  itens,
  extras = 0,
  legenda,
  className,
}: {
  itens: AvatarItem[];
  extras?: number;
  legenda?: string;
  className?: string;
}) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      className={cn('flex flex-wrap items-center gap-x-4 gap-y-3', className)}
    >
      <div className="flex items-center">
        {itens.map((item, i) => (
          <motion.span
            key={item.id}
            variants={avatarVariants}
            whileHover={{ y: -3, scale: 1.08 }}
            title={item.nome}
            className={cn(
              'relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full',
              /* A borda tem a cor do FUNDO, não uma cor própria: é ela que
                 recorta um disco do outro. */
              'border-[3px] border-ink bg-ink-2 font-mono text-[11px] font-bold text-paper-soft',
              i > 0 && '-ml-3'
            )}
            style={{ zIndex: itens.length - i }}
          >
            {item.iniciais}
            <span className="sr-only">{item.nome}</span>
          </motion.span>
        ))}

        {extras > 0 && (
          <motion.span
            variants={avatarVariants}
            whileHover={{ y: -3, scale: 1.08 }}
            className="relative -ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-red/[0.14] font-mono text-[11px] font-bold text-red"
            style={{ zIndex: 0 }}
          >
            +{extras}
          </motion.span>
        )}
      </div>

      {legenda && (
        <motion.p
          variants={avatarVariants}
          className="font-sans text-[13px] leading-snug text-paper-soft/70"
        >
          {legenda}
        </motion.p>
      )}
    </motion.div>
  );
}

export default AvatarGroup;
