'use client';

import { useRef, Children, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────────
   Cards que empilham no scroll (StickyCard_002, adaptado).

   A seção prende na tela e, a cada rolagem, o card da frente encolhe e
   inclina enquanto o próximo sobe por cima.

   O QUE MUDOU EM RELAÇÃO AO ORIGINAL

   1. Recebe children em vez de uma lista de URLs de imagem. Aqui os cards
      são conteúdo (nome do plano, itens inclusos, CTA), não fotos.

   2. O cleanup do original fazia
        ScrollTrigger.getAll().forEach((t) => t.kill())
      que mata TODO ScrollTrigger da página, não só os dele. Neste site isso
      derrubaria o Manifesto, o SistemasShowcase, o ServicesFlow e a barra de
      progresso de scroll no momento em que esta seção desmontasse. Agora só
      o próprio trigger é morto, via o ctx do useGSAP.

   3. gsap.matchMedia(): o empilhamento só roda em telas md+ e com movimento
      normal. No celular prender a tela por duas alturas de viewport para
      mostrar três cards é ruim de usar, então lá eles ficam empilhados na
      vertical, do jeito normal. Quem pede prefers-reduced-motion também vê
      a lista simples.

   4. Sem Lenis. O componente de referência vinha embrulhado em ReactLenis,
      que é só scroll suave e sequestra o scroll do site inteiro. O efeito
      funciona sem ele, e uma dependência a menos.

   5. rounded-4xl não existe no Tailwind 3 (é da 4).
   ──────────────────────────────────────────────────────────── */

export function StickyCards({
  children,
  className,
  cardClassName,
}: {
  children: ReactNode;
  className?: string;
  cardClassName?: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const items = Children.toArray(children);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        },
        () => {
          const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
          const total = cards.length;
          if (total < 2) return;

          gsap.set(cards[0], { yPercent: 0, scale: 1, rotation: 0 });
          for (let i = 1; i < total; i++) {
            gsap.set(cards[i], { yPercent: 100, scale: 1, rotation: 0 });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: container.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * (total - 1)}`,
              pin: true,
              scrub: 0.5,
              pinSpacing: true,
              invalidateOnRefresh: true,
            },
          });

          for (let i = 0; i < total - 1; i++) {
            tl.to(cards[i], { scale: 0.92, rotation: 4, duration: 1, ease: 'none' }, i);
            tl.to(cards[i + 1], { yPercent: 0, duration: 1, ease: 'none' }, i);
          }

          const ro = new ResizeObserver(() => ScrollTrigger.refresh());
          if (container.current) ro.observe(container.current);

          /* Só o que este matchMedia criou é desfeito. O ctx do useGSAP
             cuida do resto no unmount, sem tocar em trigger de outra seção. */
          return () => {
            ro.disconnect();
            tl.scrollTrigger?.kill();
            tl.kill();
            gsap.set(cards, { clearProps: 'all' });
          };
        }
      );

      return () => mm.revert();
    },
    { scope: container }
  );

  return (
    <div ref={container} className={cn('relative w-full', className)}>
      {/* Mobile: lista normal. Desktop: pilha ancorada. */}
      <div className="flex flex-col gap-4 md:relative md:h-[86vh] md:min-h-[38rem] md:block">
        {items.map((child, i) => (
          <div
            key={i}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className={cn(
              'md:absolute md:inset-0 md:will-change-transform',
              cardClassName
            )}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}

export default StickyCards;
