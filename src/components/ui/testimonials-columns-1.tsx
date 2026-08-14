'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import type { Testimonial } from '@/content/testimonials';

/* ────────────────────────────────────────────────────────────
   Colunas de depoimento que sobem em loop.

   Do componente de referência veio: as três colunas em velocidades
   diferentes, o loop por translateY -50% com a lista duplicada, e a máscara
   de gradiente que faz o topo e a base sumirem.

   O QUE NÃO VEIO: as fotos de rosto do randomuser.me. Seriam pessoas reais e
   desconhecidas ilustrando depoimentos de clientes da Vraxen. Ficaram as
   iniciais, que dizem a mesma coisa sem inventar gente.

   O QUE MUDOU DEPOIS

   1. Cada depoimento trazia uma cor própria no dado (#EF0606, #f59e0b,
      #10b981, #25d366). Na tela viravam quatro acentos disputando atenção em
      seis cards vizinhos. Agora o acento é um só, o vermelho da marca, e só
      no ponto — o resultado em si ganhou tamanho, que é hierarquia de
      verdade em vez de cor.

   2. O resultado era uma pílula de mono 9px. Virou a primeira linha do card,
      em display: é o que a pessoa lembra depois de fechar a página.

   3. `truncate` no cargo cortava "Artesanato da Flores…" e "Imobiliária
      Pan…". Agora quebra em duas linhas.

   4. Com prefers-reduced-motion o marquee simplesmente parava, e a máscara
      mais o teto de 740px continuavam ali: sobrava um mural cortado no meio
      da frase, sem jeito de ler o resto. Agora, sob reduced-motion, a
      máscara e o teto somem e a cópia duplicada é escondida — vira um mural
      estático legível, sem card repetido.
   ──────────────────────────────────────────────────────────── */

/* As regras de `.vx-depo` moram no globals.css, não num <style> daqui.

   Esta seção é server component, então um <style> inline é renderizado no
   servidor E no cliente — e o React escapa `<`, `>` e `&` do texto só de um
   lado, o que derruba a hidratação inteira da página. Foi o que aconteceu:
   um comentário meu que citava `<style>` virou `&lt;style&gt;` no servidor e
   `<style>` no cliente. CSS de server component vai para a folha de estilo. */

function CardDepoimento({ t }: { t: Testimonial }) {
  return (
    <figure
      className={cn(
        'flex w-full flex-col rounded-2xl border border-ghost/[0.08] bg-ink-2/60 p-7',
        'shadow-[0_20px_60px_-30px_rgb(0_0_0_/_0.9)] backdrop-blur-sm'
      )}
    >
      {/* O resultado é a primeira coisa e a maior: é o que fica na cabeça. */}
      <p className="flex items-start gap-2.5 font-display text-[1.3rem] font-medium leading-snug text-paper">
        <span
          aria-hidden="true"
          className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-red"
        />
        <span>{t.result}</span>
      </p>

      <blockquote className="mt-5 font-sans text-[15px] leading-relaxed text-paper-dim">
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-ghost/[0.08] pt-5">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ghost/[0.12] bg-ghost/[0.05] font-mono text-[11px] font-bold text-paper-soft"
          aria-hidden="true"
        >
          {t.initials}
        </span>
        <span className="min-w-0">
          <span className="block font-sans text-sm font-medium leading-tight text-paper">
            {t.author}
          </span>
          <span className="mt-1 block font-sans text-[13px] leading-snug text-paper-soft/70">
            {t.role}, {t.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function TestimonialsColumn({
  className,
  testimonials,
  duration = 20,
}: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) {
  return (
    <div className={className}>
      {/* O laço saiu do motion/react e virou animação de CSS.

          Em JS ele passava pelo MotionConfig reducedMotion="user", que
          desliga transform quando o sistema pede menos movimento — e era por
          isso que o mural ficava congelado. Em CSS o laço é decorativo puro,
          fica visível no globals.css junto dos outros marquees, e ainda sai
          um loop de JS rodando o tempo todo na thread principal.

          A duração vem por variável, porque cada coluna corre num ritmo
          diferente: é o que impede as três de alinharem o mesmo card lado a
          lado. */}
      <div
        className="vx-depo-col flex flex-col gap-5 pb-5"
        style={{ ['--vx-dur' as string]: `${duration}s` }}
      >
        {[...new Array(2)].map((_, index) => (
          /* A segunda passada é a cópia que fecha o laço: quando a primeira
             termina de subir, a de baixo já está exatamente no lugar dela. */
          <div key={index} aria-hidden={index === 1} className="flex flex-col gap-5">
            {testimonials.map((t) => (
              <CardDepoimento key={t.id} t={t} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TestimonialsColumn;
