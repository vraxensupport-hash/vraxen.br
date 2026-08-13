'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { SITE } from '@/config/site';
import { projects } from '@/content/projects';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

/* ────────────────────────────────────────────────────────────
   Navbar: pílula fixa que encolhe ao rolar, mega menu no hover
   (desktop) e menu de tela cheia no celular.

   Portada de uma navbar de e-commerce em React Router. O que mudou:
   - react-router-dom -> next/link + usePathname;
   - as cores estavam fixas em hex claro (#1A1815 sobre branco). Aqui usam
     os tokens da marca, porque o site tem alternador claro/escuro e um hex
     fixo quebraria num dos dois;
   - sacola, favoritos, conta e busca saíram: isto é um studio de serviços,
     não uma loja. No lugar ficaram o WhatsApp, o tema e o CTA de agendar;
   - o "Lettering" de várias marcas virou o wordmark único da Vraxen.

   Mantido do original: o encolhimento ao rolar, o scroll em
   requestAnimationFrame, o respiro de 140ms antes de fechar o mega menu
   (senão ele pisca ao atravessar a borda), o Escape e a prisão de Tab
   dentro do menu do celular.
   ──────────────────────────────────────────────────────────── */

type PainelItem = { nome: string; href: string; chamada?: string; externo?: boolean };

/* Projetos em destaque vêm de projects.ts para não haver dado duplicado aqui.
   Atenção: /projetos/[slug] só tem página real quando o projeto tem downloads
   (hoje só a automação); os outros dão redirect(project.url) para o site do
   cliente. Por isso o item aponta direto para a URL final e abre em nova aba,
   em vez de tirar a pessoa do site sem ela perceber. */
const DESTAQUES = ['somos-green-life', 'crevally-black', 'hospital-vet', 'automacao-prospeccao'];

const projetosDestaque: PainelItem[] = DESTAQUES.map((slug) =>
  projects.find((p) => p.slug === slug)
)
  .filter((p): p is (typeof projects)[number] => Boolean(p))
  .map((p) => ({
    nome: p.title,
    href: p.url,
    chamada: p.result,
    externo: p.url.startsWith('http'),
  }));

const projetoFoto = projects.find((p) => p.slug === 'crevally-black');
const servicoFoto = projects.find((p) => p.slug === 'rafael-mota-toyota');

type Secao = {
  slug: string;
  nome: string;
  href: string;
  exato?: boolean;
  destaque?: boolean;
  painel?: {
    titulo: string;
    itens: PainelItem[];
    foto?: { src: string; nome: string; chamada?: string; href: string; externo?: boolean };
    verTudo?: { rotulo: string; href: string };
  };
};

const SECOES: Secao[] = [
  {
    slug: 'servicos',
    nome: 'Serviços',
    href: '/servicos',
    painel: {
      titulo: 'O que fazemos',
      itens: [
        { nome: 'Sites', href: '/servicos/sites', chamada: 'Institucional, portfólio ou landing page, do zero' },
        { nome: 'Sistemas Web', href: '/servicos/sistemas', chamada: 'ERP, painel admin e portal do cliente' },
        { nome: 'Automação', href: '/servicos/automacao', chamada: 'WhatsApp e processos que rodam sozinhos' },
      ],
      foto: servicoFoto && {
        src: servicoFoto.cover,
        nome: servicoFoto.title,
        chamada: 'Site + ERP com dashboard de vendas',
        href: servicoFoto.url,
        externo: servicoFoto.url.startsWith('http'),
      },
      verTudo: { rotulo: 'Ver todos os serviços', href: '/servicos' },
    },
  },
  {
    slug: 'projetos',
    nome: 'Projetos',
    href: '/projetos',
    painel: {
      titulo: 'Trabalho selecionado',
      itens: projetosDestaque,
      foto: projetoFoto && {
        src: projetoFoto.cover,
        nome: projetoFoto.title,
        chamada: 'Loja + painel admin completo',
        href: projetoFoto.url,
        externo: projetoFoto.url.startsWith('http'),
      },
      verTudo: { rotulo: 'Ver os 8 projetos', href: '/projetos' },
    },
  },
  { slug: 'sobre', nome: 'Sobre', href: '/sobre' },
  { slug: 'contato', nome: 'Contato', href: '/contato' },
];

/* ── Ícones: traço único, herdam a cor do texto ── */
const svgBase = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false as const,
};

function Svg({ children, className = 'h-5 w-5' }: { children: React.ReactNode; className?: string }) {
  return (
    <svg className={className} {...svgBase}>
      {children}
    </svg>
  );
}

const IconeMenu = (p: { className?: string }) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);

const IconeFechar = (p: { className?: string }) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);

const IconeSeta = (p: { className?: string }) => (
  <Svg {...p}>
    <path d="M4 12h15" />
    <path d="M13.5 6.5L19.5 12l-6 5.5" />
  </Svg>
);

/* Link que vira <a> quando o destino é externo (site do cliente) e Link do
   Next quando é rota interna. Evita o Next tentar prefetch de domínio de fora. */
function LinkAdaptativo({
  href,
  externo,
  className,
  onClick,
  children,
}: {
  href: string;
  externo?: boolean;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (externo) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

function Wordmark({ tamanho = 'md' }: { tamanho?: 'sm' | 'md' }) {
  return (
    <span
      className="wordmark font-display font-light lowercase text-paper whitespace-nowrap"
      style={{
        fontSize: tamanho === 'sm' ? '1.15rem' : '1.4rem',
        fontVariationSettings: '"SOFT" 60, "opsz" 144',
      }}
    >
      vraxen<span className="dot text-red">.</span>
    </span>
  );
}

/* ── Mega menu (só desktop) ── */
function MegaMenu({
  secao,
  ancorado,
  aoFechar,
}: {
  secao: Secao;
  ancorado: boolean;
  aoFechar: () => void;
}) {
  const painel = secao.painel;
  if (!painel?.itens.length) return null;

  return (
    <div
      onMouseLeave={aoFechar}
      className={cn(
        'absolute inset-x-0 top-full z-10 hidden overflow-hidden border-t border-white/[0.08] bg-ink/98 backdrop-blur-xl lg:block',
        ancorado ? 'rounded-b border-x border-b border-white/[0.10]' : 'border-b border-white/[0.08]'
      )}
    >
      <div className="px-8 py-10">
        <div className="mx-auto flex max-w-[1100px] items-start justify-between gap-14">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-soft/50">
              {painel.titulo}
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-x-12 gap-y-7">
              {painel.itens.map((item) => (
                <li key={item.href}>
                  <LinkAdaptativo
                    href={item.href}
                    externo={item.externo}
                    onClick={aoFechar}
                    className="group/secao block"
                  >
                    <span className="flex items-center gap-1.5 font-display text-[1.35rem] font-light leading-none text-paper transition-colors duration-300 group-hover/secao:text-red">
                      {item.nome}
                      {item.externo && (
                        <span aria-hidden className="font-sans text-xs text-paper-soft/40">
                          ↗
                        </span>
                      )}
                    </span>
                    {item.chamada && (
                      <span className="mt-2 block font-sans text-[13px] leading-relaxed text-paper-dim">
                        {item.chamada}
                      </span>
                    )}
                  </LinkAdaptativo>
                </li>
              ))}
            </ul>

            {painel.verTudo && (
              <Link
                href={painel.verTudo.href}
                onClick={aoFechar}
                className="group mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-paper-soft/60 transition-colors duration-300 hover:text-paper"
              >
                {painel.verTudo.rotulo}
                <IconeSeta className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}
          </div>

          {painel.foto && (
            <LinkAdaptativo
              href={painel.foto.href}
              externo={painel.foto.externo}
              onClick={aoFechar}
              className="group/foto relative block w-[300px] shrink-0 overflow-hidden rounded border border-white/[0.08]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-2">
                <Image
                  src={painel.foto.src}
                  alt={painel.foto.nome}
                  fill
                  sizes="300px"
                  className="object-cover transition-transform duration-[640ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/foto:scale-[1.04]"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 p-5">
                <span className="block font-display text-lg font-light leading-tight text-paper">
                  {painel.foto.nome}
                </span>
                {painel.foto.chamada && (
                  <span className="mt-1 block font-sans text-[12px] leading-relaxed text-paper-dim">
                    {painel.foto.chamada}
                  </span>
                )}
              </span>
            </LinkAdaptativo>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Menu de tela cheia (celular) ── */
function MenuMobile({
  aberto,
  aoFechar,
  pathname,
}: {
  aberto: boolean;
  aoFechar: () => void;
  pathname: string;
}) {
  const painelRef = useRef<HTMLDivElement>(null);
  const [montado, setMontado] = useState(false);

  useEffect(() => setMontado(true), []);

  useEffect(() => {
    if (!aberto) return;

    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    /* Prende o Tab dentro do painel enquanto ele está aberto. */
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') aoFechar();
      if (evento.key !== 'Tab' || !painelRef.current) return;
      const focaveis = painelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focaveis.length === 0) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro.focus();
      }
    };

    document.addEventListener('keydown', aoTeclar);
    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener('keydown', aoTeclar);
    };
  }, [aberto, aoFechar]);

  if (!aberto || !montado) return null;

  return createPortal(
    <div
      id="menu-mobile"
      ref={painelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[60] flex flex-col bg-ink md:hidden"
    >
      <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] px-5">
        <Link href="/" onClick={aoFechar}>
          <Wordmark tamanho="sm" />
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar menu"
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center text-paper transition-colors duration-150 hover:bg-white/[0.06]"
          >
            <IconeFechar className="h-6 w-6" />
          </button>
        </div>
      </div>

      <nav
        aria-label="Todas as seções"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6"
      >
        <ul className="grid">
          {SECOES.map((secao) => {
            const ativo = pathname.startsWith(secao.href);
            return (
              <li key={secao.slug}>
                <Link
                  href={secao.href}
                  onClick={aoFechar}
                  className={cn(
                    'flex h-16 items-center justify-between gap-3 border-b border-white/[0.06] transition-colors duration-300',
                    ativo ? 'text-red' : 'text-paper hover:text-red'
                  )}
                >
                  <span className="font-display text-3xl font-light">{secao.nome}</span>
                  <IconeSeta className="h-4 w-4 shrink-0 text-paper-soft/40" />
                </Link>

                {/* No celular os subitens entram como lista, já que não há hover. */}
                {secao.painel && (
                  <ul className="flex flex-wrap gap-x-5 gap-y-1 py-3">
                    {secao.painel.itens.map((item) => (
                      <li key={item.href}>
                        <LinkAdaptativo
                          href={item.href}
                          externo={item.externo}
                          onClick={aoFechar}
                          className="flex h-9 items-center gap-1 font-sans text-sm text-paper-dim transition-colors hover:text-paper"
                        >
                          {item.nome}
                          {item.externo && (
                            <span aria-hidden className="text-xs text-paper-soft/40">
                              ↗
                            </span>
                          )}
                        </LinkAdaptativo>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        <Link
          href="/contato"
          onClick={aoFechar}
          className="mt-8 inline-flex items-center font-mono text-xs uppercase tracking-widest bg-paper text-ink px-6 py-3.5 transition-colors hover:bg-paper-dim"
        >
          Agendar conversa
        </Link>
      </nav>
    </div>,
    document.body
  );
}

export function Nav() {
  const [rolou, setRolou] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const [megaAberto, setMegaAberto] = useState<Secao | null>(null);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    /* requestAnimationFrame no lugar de reagir a todo evento de rolagem:
       sem isso o navegador recalcula layout dezenas de vezes por segundo. */
    let quadro = 0;
    const aoRolar = () => {
      if (quadro) return;
      quadro = window.requestAnimationFrame(() => {
        setRolou(window.scrollY > 10);
        quadro = 0;
      });
    };
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => {
      window.removeEventListener('scroll', aoRolar);
      if (quadro) window.cancelAnimationFrame(quadro);
    };
  }, []);

  useEffect(() => () => {
    if (temporizador.current) clearTimeout(temporizador.current);
  }, []);

  /* Troca de rota fecha tudo. */
  useEffect(() => {
    setMenuAberto(false);
    setMegaAberto(null);
  }, [pathname]);

  useEffect(() => {
    if (!megaAberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaAberto(null);
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [megaAberto]);

  const abrirMega = (secao: Secao) => {
    if (temporizador.current) clearTimeout(temporizador.current);
    setMegaAberto(secao.painel?.itens.length ? secao : null);
  };

  /* Um respiro antes de fechar evita o painel piscar ao atravessar a borda. */
  const agendarFechamento = useCallback(() => {
    if (temporizador.current) clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setMegaAberto(null), 140);
  }, []);

  return (
    <>
      <header
        onMouseLeave={agendarFechamento}
        className={cn(
          'fixed inset-x-0 top-0 z-50 mx-auto w-full border-b border-transparent',
          'md:rounded md:border md:transition-all md:duration-300 md:ease-[cubic-bezier(0.22,1,0.36,1)]',
          /* Uma classe de largura por vez: emitir duas md:max-w faz o Tailwind
             decidir pela ordem no CSS, não pela ordem escrita aqui. */
          rolou ? 'md:max-w-[1080px]' : 'md:max-w-[1200px]',
          rolou || menuAberto || megaAberto
            ? 'border-white/[0.10] bg-ink/97 backdrop-blur-xl'
            : 'bg-ink/90 backdrop-blur-lg md:border-white/[0.08]',
          rolou && 'md:top-3 md:shadow-[0_8px_40px_rgb(0_0_0_/_0.55)]',
          megaAberto && 'md:rounded-b-none md:border-b-transparent'
        )}
      >
        <nav
          aria-label="Navegação principal"
          className={cn(
            'flex h-16 w-full items-center gap-2 px-4',
            'md:grid md:h-14 md:grid-cols-[1fr_auto_1fr] md:gap-3 md:px-6 lg:gap-4',
            'md:transition-all md:duration-300 md:ease-[cubic-bezier(0.22,1,0.36,1)]',
            rolou && 'md:px-5'
          )}
        >
          <div className="flex min-w-0 flex-1 items-center md:flex-none">
            <Link href="/" aria-label="Vraxen, início" className="flex items-center">
              <span className="hidden lg:block">
                <Wordmark />
              </span>
              <span className="lg:hidden">
                <Wordmark tamanho="sm" />
              </span>
            </Link>
          </div>

          <div className="hidden min-w-0 items-center justify-center whitespace-nowrap md:flex">
            {SECOES.map((secao) => {
              const ativo = pathname.startsWith(secao.href);
              return (
                <Link
                  key={secao.slug}
                  href={secao.href}
                  onMouseEnter={() => (secao.painel ? abrirMega(secao) : setMegaAberto(null))}
                  onFocus={() => (secao.painel ? abrirMega(secao) : setMegaAberto(null))}
                  className={cn(
                    'flex h-11 items-center px-2 font-sans text-[14px] font-semibold leading-none transition-colors duration-300 lg:px-3 lg:text-[15px]',
                    ativo || megaAberto?.slug === secao.slug
                      ? 'text-paper'
                      : 'text-paper-soft hover:text-paper'
                  )}
                >
                  {secao.nome}
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-0.5 md:justify-end lg:gap-1">
            <span className="hidden md:block">
              <ThemeToggle />
            </span>

            <a
              href={SITE.contact.waBase}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
              className="hidden h-11 w-11 items-center justify-center rounded transition-colors duration-150 hover:bg-[#25D366]/12 md:flex"
            >
              <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M16 2C8.268 2 2 8.268 2 16c0 2.47.67 4.784 1.836 6.773L2 30l7.418-1.808A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.54 11.54 0 01-5.898-1.612l-.424-.25-4.4 1.072 1.1-4.28-.278-.44A11.558 11.558 0 014.4 16c0-6.396 5.204-11.6 11.6-11.6S27.6 9.604 27.6 16 22.396 27.6 16 27.6zm6.354-8.668c-.348-.174-2.058-1.016-2.378-1.132-.32-.116-.552-.174-.784.174-.232.348-.9 1.132-1.102 1.364-.202.232-.406.26-.754.086-.348-.174-1.47-.542-2.8-1.726-1.034-.922-1.732-2.062-1.934-2.41-.202-.348-.022-.536.152-.708.156-.156.348-.406.522-.61.174-.202.232-.348.348-.58.116-.232.058-.436-.028-.61-.086-.174-.784-1.888-1.074-2.588-.282-.68-.57-.588-.784-.598l-.668-.012c-.232 0-.61.086-.928.434-.32.348-1.218 1.19-1.218 2.9s1.246 3.364 1.42 3.596c.174.232 2.452 3.744 5.942 5.252.83.358 1.478.572 1.982.732.832.264 1.59.226 2.188.138.668-.1 2.058-.842 2.348-1.654.29-.812.29-1.508.204-1.654-.086-.146-.32-.232-.668-.406z"
                  fill="#25D366"
                />
              </svg>
            </a>

            <Link
              href="/contato"
              className="ml-1 hidden items-center rounded bg-paper px-5 py-2.5 font-mono text-[12px] font-medium uppercase tracking-widest text-ink transition-colors duration-200 hover:bg-paper-dim md:inline-flex"
            >
              Agendar
            </Link>

            <button
              type="button"
              onClick={() => setMenuAberto((atual) => !atual)}
              aria-controls="menu-mobile"
              aria-expanded={menuAberto}
              aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
              className="ml-1 flex h-11 w-11 items-center justify-center rounded border border-white/[0.10] text-paper transition-colors duration-150 hover:bg-white/[0.06] md:hidden"
            >
              {menuAberto ? <IconeFechar className="h-6 w-6" /> : <IconeMenu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {megaAberto && (
          <MegaMenu secao={megaAberto} ancorado={rolou} aoFechar={() => setMegaAberto(null)} />
        )}
      </header>

      <MenuMobile
        aberto={menuAberto}
        aoFechar={() => setMenuAberto(false)}
        pathname={pathname}
      />
    </>
  );
}

export default Nav;
