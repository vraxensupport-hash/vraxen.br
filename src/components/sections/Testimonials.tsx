import { Reveal } from '@/components/primitives/RevealText';
import { testimonials } from '@/content/testimonials';
import { TestimonialsColumn } from '@/components/ui/testimonials-columns-1';
import { AvatarGroup } from '@/components/ui/avatar-group';

/* São 8 depoimentos em 3 colunas, sem repetir nenhum: 3 / 3 / 2.

   Antes a terceira era slice(5, 8) e reaproveitava o #6 da segunda. Em
   movimento ninguém via, porque as colunas correm em velocidades diferentes e
   nunca alinham o mesmo card lado a lado. Só que quando o marquee para (é o
   que acontece com prefers-reduced-motion), a repetição fica escancarada,
   parada, uma do lado da outra. */
const col1 = testimonials.slice(0, 3);
const col2 = testimonials.slice(3, 6);
const col3 = testimonials.slice(6, 8);

/* Os avatares saem dos MESMOS depoimentos que estão logo abaixo, e não de
   uma lista à parte: mostram cinco e a badge conta o resto sozinha. Se um
   depoimento entrar ou sair do content, a fila e o número acompanham. */
const AVATARES = testimonials.slice(0, 5).map((t) => ({
  id: t.id,
  iniciais: t.initials,
  nome: `${t.author} — ${t.company}`,
}));
const AVATARES_EXTRAS = testimonials.length - AVATARES.length;

export function Testimonials() {
  return (
    <section
      className="section border-b border-ghost/[0.06] overflow-hidden"
      aria-labelledby="testimonials-title"
    >
      <div className="container mb-12">
        <Reveal>
          <p className="section-label mb-4">06 / O QUE DIZEM</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2
            id="testimonials-title"
            className="font-display font-light text-paper leading-tight"
            style={{ fontSize: 'var(--fs-h2)' }}
          >
            Quem investiu,
            <br />
            <em className="italic text-paper-dim">viu resultado.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.18}>
          <p
            className="font-sans text-paper-dim mt-4 max-w-[48ch]"
            style={{ fontSize: 'var(--fs-lead)' }}
          >
            Resultados reais de clientes de Boa Vista e do Brasil.
          </p>
        </Reveal>

        <AvatarGroup
          className="mt-8"
          itens={AVATARES}
          extras={AVATARES_EXTRAS}
          legenda={`${testimonials.length} depoimentos de quem já contratou`}
        />
      </div>

      {/* Dentro do container: antes era um bloco centrado na largura da tela,
          e as colunas não batiam com a margem esquerda do título. */}
      <div className="container">
        <div className="vx-depo grid grid-cols-1 items-start gap-5 overflow-hidden md:grid-cols-2 lg:grid-cols-3">
          <TestimonialsColumn testimonials={col1} duration={20} />
          <TestimonialsColumn testimonials={col2} duration={26} />
          <TestimonialsColumn testimonials={col3} className="hidden lg:block" duration={23} />
        </div>
      </div>
    </section>
  );
}
