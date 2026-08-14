import Image from 'next/image';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { Reveal } from '@/components/primitives/RevealText';
import { postsInstagram } from '@/content/instagram';
import { SITE } from '@/config/site';

/* ────────────────────────────────────────────────────────────
   "What's up on socials" — leque de cards.

   As artes ficam abertas em arco, como uma mão de cartas: a do meio reta e
   na frente, e as outras girando e descendo progressivamente para os lados.

   O ângulo e a descida saem de conta, não de classe escrita à mão em cada
   card. `desloc` é a distância até o centro (-3 a +3 com sete cards), e daí
   saem as três coisas que mudam:

     rotação  = desloc * 7deg      abre o leque
     descida  = desloc² * 22px     as pontas caem em curva, não em rampa;
                                   é o quadrado que faz o arco parecer arco
     z-index  = 10 - |desloc|      o centro na frente, as pontas atrás

   Com classe à mão isso seria sete blocos quase iguais, e mudar o número de
   posts obrigaria a reescrever todos. Aqui é só mexer na lista.

   A sobreposição é negativa (-ml) para os cards se encavalarem. No celular
   o leque não cabe: vira rolagem horizontal com scroll-snap, cards retos.

   O conteúdo vem de src/content/instagram.ts. Se a lista estiver vazia a
   seção inteira não renderiza, para o site não ficar com um buraco.

   Por que a lista é manual: puxar automaticamente exige a Instagram Basic
   Display API, que precisa de app aprovado pela Meta e de um token que
   expira a cada 60 dias. Sem alguém renovando, a seção quebraria sozinha.
   ──────────────────────────────────────────────────────────── */

const GIRO_POR_CARD = 7;
const DESCIDA_POR_CARD = 22;

export function InstagramFeed() {
  if (postsInstagram.length === 0) return null;

  const meio = (postsInstagram.length - 1) / 2;

  return (
    <section
      className="section border-b border-ghost/[0.06] overflow-hidden"
      aria-labelledby="instagram-title"
    >
      <div className="container">
        <div className="mb-14 text-center md:mb-20">
          <Reveal>
            <p className="section-label mb-4">07 / INSTAGRAM</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              id="instagram-title"
              className="font-display font-light uppercase leading-[0.92] tracking-tight text-paper"
              style={{ fontSize: 'clamp(2.6rem, 8vw, 6rem)' }}
            >
              What&rsquo;s up
              <br />
              <span className="italic text-paper-dim">on socials</span>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mx-auto mt-6 max-w-[46ch] font-sans text-paper-dim">
              O que a gente anda publicando sobre sistemas, sites e automação.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Desktop: o leque. */}
      <div className="hidden justify-center px-6 md:flex">
        {postsInstagram.map((post, i) => {
          const desloc = i - meio;
          const distancia = Math.abs(desloc);
          const central = distancia < 0.5;

          return (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block w-[15rem] shrink-0 origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:!translate-y-[-14px] hover:!rotate-0 focus-visible:!translate-y-[-14px] focus-visible:!rotate-0 lg:w-[17rem] [&:not(:first-child)]:-ml-16 lg:[&:not(:first-child)]:-ml-20"
              style={{
                transform: `rotate(${desloc * GIRO_POR_CARD}deg) translateY(${
                  desloc * desloc * DESCIDA_POR_CARD
                }px)`,
                zIndex: 10 - Math.round(distancia),
              }}
            >
              <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-[1.4rem] border border-ghost/[0.10] bg-ink-2 shadow-[0_30px_70px_-30px_rgb(0_0_0_/_0.85)]">
                <Image
                  src={post.imagem}
                  alt={post.legenda}
                  fill
                  sizes="(max-width: 1024px) 15rem, 17rem"
                  className="object-cover object-top"
                />

                {/* O card do meio fica limpo; os de trás escurecem, senão sete
                    artes cheias de texto competem todas ao mesmo tempo. */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-ink transition-opacity duration-500 group-hover:opacity-0 ${
                    central ? 'opacity-0' : 'opacity-40'
                  }`}
                />

                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/95 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end gap-2 p-5 font-sans text-[13px] leading-snug text-paper opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {post.legenda}
                  <ArrowUpRight size={14} className="mb-0.5 shrink-0" />
                </span>
              </span>
            </a>
          );
        })}
      </div>

      {/* Celular: o leque não cabe, então vira trilho com scroll-snap. */}
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {postsInstagram.map((post) => (
          <a
            key={post.id}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-[68vw] shrink-0 snap-center"
          >
            <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-2xl border border-ghost/[0.10] bg-ink-2">
              <Image
                src={post.imagem}
                alt={post.legenda}
                fill
                sizes="68vw"
                className="object-cover object-top"
              />
            </span>
            <span className="mt-3 block font-sans text-[13px] leading-snug text-paper-dim">
              {post.legenda}
            </span>
          </a>
        ))}
      </div>

      <div className="container mt-14 flex justify-center md:mt-20">
        <a
          href={SITE.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full border border-ghost/[0.18] px-7 py-3.5 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors duration-300 hover:border-red/50 hover:bg-ghost/[0.05]"
        >
          <Instagram size={15} aria-hidden="true" />
          Seguir no Instagram
          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </section>
  );
}
