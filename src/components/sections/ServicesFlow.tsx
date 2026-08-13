'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { useInView } from 'motion/react';
import { SplitReveal, Reveal } from '@/components/primitives/RevealText';
import { services } from '@/content/services';
import type { ServicoSlide } from '@/components/ui/services-carousel';

/* ────────────────────────────────────────────────────────────
   "Três serviços. Uma equipe."

   Era um story-scroll de quatro painéis de tela cheia (FlowArt/FlowSection),
   que ocupava quatro alturas de viewport para dizer o que cabe num carrossel.
   Agora o cabeçalho fica fixo e os três serviços viraram slides com efeito
   creative: o da frente desliza para o lado enquanto o de trás sobe da
   profundidade.

   Swiper entra sob demanda, quando a seção chega perto da viewport. Só
   dynamic({ssr:false}) não bastaria: o chunk seria baixado logo após a
   hidratação e disputaria banda no 4G (medido no carrossel de projetos:
   custava 0.5s de FCP).
   ──────────────────────────────────────────────────────────── */

const ServicesCarousel = dynamic(
  () => import('@/components/ui/services-carousel').then((m) => ({ default: m.ServicesCarousel })),
  { ssr: false, loading: () => <div className="min-h-[32rem] w-full" /> }
);

/* A capa do projeto que comprova cada serviço. Ela entra desfocada e em
   duotone, como textura de fundo — nítida ela competia com o texto do slide
   (ver o comentário em services-carousel). */
const SLIDES: ServicoSlide[] = [
  { service: services[0], capa: '/projects/nova-store.png' },
  { service: services[1], capa: '/projects/rafael-mota-toyota.png' },
  { service: services[2], capa: '/projects/automacao-prospeccao.png' },
];

export function ServicesFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const perto = useInView(ref, { once: true, margin: '400px 0px' });

  return (
    <section className="section border-b border-ghost/[0.06]" aria-label="Serviços Vraxen">
      <div className="container">
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <p className="section-label mb-5">O QUE FAZEMOS</p>
            </Reveal>
            <SplitReveal
              text="Três serviços."
              as="h2"
              delay={0.1}
              stagger={0.05}
              className="font-display font-light uppercase leading-[0.9] tracking-tight text-paper"
              style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)' } as React.CSSProperties}
            />
            <SplitReveal
              text="Uma equipe."
              as="h2"
              delay={0.22}
              stagger={0.05}
              className="font-display font-light italic uppercase leading-[0.9] tracking-tight text-paper-dim"
              style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)' } as React.CSSProperties}
            />
          </div>

          <Reveal delay={0.3} className="lg:max-w-[38ch] lg:pb-3">
            <p
              className="font-sans leading-relaxed text-paper-dim"
              style={{ fontSize: 'var(--fs-lead)' }}
            >
              Sites premium, sistemas sob medida e automação inteligente, tudo com a
              mesma equipe, o mesmo padrão.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="min-h-[32rem]">
          {perto && <ServicesCarousel slides={SLIDES} />}
        </div>
      </div>
    </section>
  );
}
