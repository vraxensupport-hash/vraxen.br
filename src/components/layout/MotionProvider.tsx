'use client';

import { MotionConfig } from 'motion/react';

/* ────────────────────────────────────────────────────────────
   Faz o motion/react respeitar prefers-reduced-motion no site inteiro.

   Antes disto o site nao respeitava a preferencia em animacao nenhuma
   de JS: o bloco @media (prefers-reduced-motion: reduce) do globals.css
   zera transition-duration/animation-duration do CSS, mas o motion
   escreve transform e opacity inline, fora do alcance do @media.

   Com reducedMotion="user", o motion desliga transform/layout animation
   e mantem so opacidade quando a preferencia esta ligada, o que preserva
   as trocas de estado sem movimento.
   ──────────────────────────────────────────────────────────── */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
