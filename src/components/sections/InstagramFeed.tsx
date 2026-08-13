import Image from 'next/image';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { Reveal, SplitReveal } from '@/components/primitives/RevealText';
import { postsInstagram } from '@/content/instagram';
import { SITE } from '@/config/site';

/* ────────────────────────────────────────────────────────────
   Grade de posts do Instagram.

   O conteúdo vem de src/content/instagram.ts, que tem as instruções de
   preenchimento no topo do arquivo.

   Se a lista estiver vazia a seção inteira não renderiza — assim o site não
   fica com um buraco enquanto o dono não adiciona os posts.

   Por que a lista é manual: puxar automaticamente exige a Instagram Basic
   Display API, que precisa de app aprovado pela Meta e de um token que
   expira a cada 60 dias. Sem alguém renovando, a seção quebraria sozinha.
   ──────────────────────────────────────────────────────────── */

export function InstagramFeed() {
  if (postsInstagram.length === 0) return null;

  return (
    <section
      className="section border-b border-white/[0.06]"
      aria-labelledby="instagram-title"
    >
      <div className="container">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <p className="section-label mb-4">NO INSTAGRAM</p>
            </Reveal>
            <SplitReveal
              text="Bastidores do trabalho."
              as="h2"
              delay={0.1}
              stagger={0.05}
              className="font-display font-light text-paper leading-tight"
              style={{ fontSize: 'var(--fs-h2)' } as React.CSSProperties}
            />
          </div>

          <Reveal delay={0.2} className="shrink-0">
            <a
              href={SITE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-paper-soft/50 transition-colors duration-300 hover:text-paper"
            >
              <Instagram size={14} aria-hidden="true" />
              Seguir no Instagram
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {postsInstagram.map((post) => (
            <li key={post.id}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-xl border border-white/[0.08]"
              >
                <Image
                  src={post.imagem}
                  alt={post.legenda}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />

                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                />

                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <span className="font-sans text-[13px] leading-snug text-paper">
                    {post.legenda}
                  </span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="shrink-0 text-paper-soft/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
