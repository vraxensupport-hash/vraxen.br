import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { waLink } from '@/config/site';
import { NotFoundMeta } from '@/components/layout/NotFoundMeta';

/* ────────────────────────────────────────────────────────────
   404.

   Direção pedida: o 404 da Structured — dark, tipográfico, minimalista,
   "contenção sofisticada", premium e nada brincalhão.

   O domínio original (structured.money) não resolve mais, então trabalhei
   pela descrição da galeria mais a pista que o próprio nome dá: estrutura.
   Daí a grade de fios finos e as linhas de metadado em mono, que fazem a
   página se ler como um registro de sistema em vez de um aviso de erro.

   Marca: preto da casa, off-white, e o vermelho aparecendo UMA vez — no
   ponto do "404" e na ação principal. Como manda a referência da marca, o
   vermelho é acento, não decoração espalhada.

   Entrada em CSS (.hero-rise / .hero-fade-up), pelos mesmos motivos do
   hero: começa no primeiro paint e o @media de reduced-motion já cobre.
   ──────────────────────────────────────────────────────────── */

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-ink">
      {/* Brilho vinho, mesmo gesto do hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 12% 15%, rgb(var(--wine) / 0.22) 0%, transparent 62%)',
        }}
      />

      {/* Topo: wordmark + código, como cabeçalho de documento */}
      <header className="container relative z-10 flex items-center justify-between pt-8">
        <Link href="/" aria-label="Vraxen, início">
          <span
            className="wordmark font-display font-light lowercase text-paper"
            style={{ fontSize: '1.15rem', fontVariationSettings: '"SOFT" 60, "opsz" 144' }}
          >
            vraxen<span className="text-red">.</span>
          </span>
        </Link>
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-paper-soft/40">
          VRX–404
        </span>
      </header>

      {/* Corpo */}
      <section className="container relative z-10 grid items-end gap-12 py-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
        <div className="min-w-0">
          <span className="block overflow-hidden">
            <span
              className="hero-rise block font-display font-light leading-[0.8] tracking-[-0.05em] text-paper"
              style={{ fontSize: 'clamp(5.5rem, 22vw, 15rem)', animationDelay: '0.05s' }}
            >
              404<span className="text-red">.</span>
            </span>
          </span>

          <span className="mt-6 block overflow-hidden">
            <h1
              className="hero-rise block font-display font-light leading-tight text-paper"
              style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', animationDelay: '0.14s' }}
            >
              Esta página saiu do{' '}
              <em className="italic text-paper-dim" style={{ fontVariationSettings: '"SOFT" 100' }}>
                escopo
              </em>
              .
            </h1>
          </span>

          <p
            className="hero-fade-up mt-5 max-w-[46ch] font-sans leading-relaxed text-paper-dim"
            style={{ animationDelay: '0.24s' }}
          >
            O endereço que você abriu não existe, mudou de lugar ou nunca chegou a
            ser publicado. Acontece. O caminho de volta está aqui embaixo.
          </p>

          <div
            className="hero-fade-up mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '0.32s' }}
          >
            <Link
              href="/"
              className="group inline-flex items-center justify-center gap-2.5 bg-red px-7 py-4 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors duration-300 hover:bg-red-deep active:scale-[0.98]"
            >
              Voltar à base
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/projetos"
              className="inline-flex items-center justify-center border border-white/[0.14] px-7 py-4 font-mono text-[11px] uppercase tracking-widest text-paper-soft transition-colors duration-300 hover:border-white/30 hover:text-paper"
            >
              Ver projetos
            </Link>
          </div>
        </div>

        {/* Coluna de registro: é o que faz a página parecer "structured" */}
        <aside
          className="hero-fade-up w-full lg:pb-2"
          style={{ animationDelay: '0.4s' }}
          aria-label="Detalhes técnicos do erro"
        >
          <NotFoundMeta />

          <a
            href={waLink('Olá! Cheguei num link quebrado no site da Vraxen e queria falar com alguém.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-paper-soft/50 transition-colors duration-300 hover:text-paper"
          >
            Achou que deveria existir? Fala com a gente
            <span aria-hidden>↗</span>
          </a>
        </aside>
      </section>

      {/* Rodapé: atalhos, em grade */}
      <footer className="container relative z-10 border-t border-white/[0.08] pb-10 pt-6">
        <nav aria-label="Atalhos" className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {[
            { href: '/servicos', label: 'Serviços' },
            { href: '/projetos', label: 'Projetos' },
            { href: '/sobre', label: 'Sobre' },
            { href: '/contato', label: 'Contato' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-soft/45 transition-colors duration-300 hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </footer>
    </main>
  );
}
