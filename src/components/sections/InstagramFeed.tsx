import { Reveal } from '@/components/primitives/RevealText';
import { postsInstagram } from '@/content/instagram';
import { PostsCarousel } from '@/components/ui/posts-carousel';
import { SocialButtons } from '@/components/ui/social-buttons';

/* ────────────────────────────────────────────────────────────
   "What's up on socials".

   O conteúdo vem de src/content/instagram.ts, que tem as instruções de
   preenchimento no topo do arquivo. Se a lista estiver vazia a seção inteira
   não renderiza — assim o site não fica com um buraco.

   Por que a lista é manual: puxar automaticamente exige a Instagram Basic
   Display API, que precisa de app aprovado pela Meta e de um token que
   expira a cada 60 dias. Sem alguém renovando, a seção quebraria sozinha.
   ──────────────────────────────────────────────────────────── */

export function InstagramFeed() {
  if (postsInstagram.length === 0) return null;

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
              Toque para ver a arte inteira.
            </p>
          </Reveal>
        </div>
      </div>

      <PostsCarousel posts={postsInstagram} />

      <div className="container mt-16 md:mt-20">
        <Reveal>
          <p className="mb-7 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-paper-soft/50">
            Onde a gente está
          </p>
        </Reveal>
        <SocialButtons />
      </div>
    </section>
  );
}
