import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { waLink } from '@/config/site';

/* ────────────────────────────────────────────────────────────
   HeroVideo, hero minimal claro com vídeo full-screen.
   Versão nova (experimental). Para voltar ao hero anterior,
   troque <HeroVideo /> por <Hero /> em src/app/(marketing)/page.tsx.

   PERFORMANCE — por que aqui não tem motion/react:
   a entrada era feita com `initial={{opacity:0}}` + delay de 0.5s a 1.17s.
   Como motion só roda depois da hidratação, o texto do hero ficava proibido
   de pintar por ~1.4s ALÉM do tempo de carregar e executar o JS, e o
   Lighthouse mobile marcava LCP em 4.9s apontando justamente para o badge
   daqui. Agora a entrada é CSS (classes .hero-rise / .hero-fade-up em
   globals.css): começa no primeiro paint, sem esperar JS, e o componente
   voltou a ser server component (zero JS no bundle).

   Regra: o texto que costuma ser o LCP (badge + h1) nunca anima opacidade.
   O badge nasce estático; o h1 sobe dentro de uma máscara, o que é transform
   puro e já conta como pintado.
   ──────────────────────────────────────────────────────────── */

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4';

const HERO_WA_TEXT =
  'Olá! Vim pelo site da Vraxen e quero um orçamento para o meu projeto.';

const TAGS = ['Sites', 'Sistemas Web', 'Automação'];

const LANGS = [
  { flag: '🇧🇷', label: 'Português' },
  { flag: '🇪🇸', label: 'Español' },
  { flag: '🇺🇸', label: 'English' },
];

/* Palavra que sobe de dentro de uma máscara. Transform puro, sem opacidade:
   a palavra já está pintada quando a animação começa. */
function Word({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom mr-[0.22em]">
      <span className="hero-rise inline-block" style={{ animationDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

export function HeroVideo() {
  return (
    <section
      className="relative flex flex-col justify-between overflow-hidden bg-white"
      style={{ minHeight: '100svh' }}
      aria-label="Apresentação"
    >
      {/* ── Vídeo de fundo (escondido no celular: fundo branco limpo) ── */}
      <div className="absolute inset-0 z-0 hidden md:flex items-center justify-center">
        <div className="hero-media-in w-full h-full">
          <video
            src={VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Espaçador (empurra o conteúdo para o rodapé do hero) */}
      <div aria-hidden="true" />

      {/* ── Conteúdo inferior sobre gradiente branco ── */}
      <div
        className="relative z-30 w-full"
        style={{
          background:
            'linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0.8) 50%, transparent 100%)',
        }}
      >
        <div className="container flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8 pb-24 md:pb-14 pt-20 md:pt-24">
          {/* Bloco esquerdo */}
          <div>
            {/* Subtítulo. É o elemento de LCP no mobile: entra estático, sem
                animação nenhuma, para pintar no primeiro frame. */}
            <div className="flex items-center gap-2.5 mb-5">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#EF0606] opacity-60" style={{ animation: 'scroll-pulse 1.6s ease-in-out infinite' }} />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EF0606]" />
              </span>
              <span className="font-sans text-[13px] text-black/55">
                Empresa brasileira, atendemos o mundo todo
              </span>
            </div>

            {/* Título com palavras animadas */}
            <h1
              className="font-sans font-light text-black"
              style={{
                fontSize: 'clamp(2.1rem, 8.5vw, 4.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.02,
              }}
            >
              <span className="block">
                <Word delay={0.06}>Um</Word>
                <Word delay={0.11}>estúdio,</Word>
                <Word delay={0.16}>zero</Word>
              </span>
              <span className="block">
                <Word delay={0.21}>
                  limites<span style={{ color: '#EF0606' }}>.</span>
                </Word>
                <Word delay={0.26}>Sob</Word>
                <Word delay={0.31}>medida.</Word>
              </span>
            </h1>

            {/* Botões */}
            <div
              className="hero-fade-up flex flex-col sm:flex-row sm:items-center gap-3 mt-7 md:mt-8"
              style={{ animationDelay: '0.34s' }}
            >
              <a
                href={waLink(HERO_WA_TEXT)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Quero meu orçamento pelo WhatsApp"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EF0606] text-white font-sans text-sm font-medium px-6 py-3.5 sm:py-3 hover:bg-[#c50505] transition-colors duration-300 active:scale-[0.98]"
              >
                Quero meu orçamento
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <Link
                href="/projetos"
                aria-label="Ver projetos da Vraxen"
                className="inline-flex items-center justify-center rounded-full border border-black/35 text-black font-sans text-sm px-6 py-3.5 sm:py-3 hover:border-black/60 hover:bg-black/[0.03] transition-colors duration-300"
              >
                Ver projetos
              </Link>
            </div>

            {/* Idiomas, chips no desktop */}
            <div
              className="hero-fade-up hidden md:flex flex-wrap items-center gap-2.5 mt-7"
              style={{ animationDelay: '0.42s' }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-black/40 mr-1">
                Falamos
              </span>
              {LANGS.map((lang) => (
                <span
                  key={lang.label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/70 backdrop-blur border border-black/[0.10] text-black/70 font-sans text-[12px] px-3 py-1.5 shadow-[0_2px_10px_rgb(0_0_0_/_0.06)]"
                >
                  <span className="text-[13px] leading-none">{lang.flag}</span>
                  {lang.label}
                </span>
              ))}
            </div>

            {/* Idiomas, texto simples no celular */}
            <p
              className="hero-fade-up md:hidden mt-6 font-sans text-[13px] text-black/55"
              style={{ animationDelay: '0.42s' }}
            >
              Atendemos em português, espanhol e inglês.
            </p>
          </div>

          {/* Bloco direito, tags (escondido no celular para não poluir) */}
          <div
            className="hero-fade-up hidden md:flex flex-wrap items-center gap-2 shrink-0"
            style={{ animationDelay: '0.46s' }}
          >
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white border border-black/[0.12] text-black/70 font-sans text-[11px] px-4 py-2"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
