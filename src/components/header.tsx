'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useScroll } from '@/hooks/use-scroll';
import { SITE } from '@/config/site';
import { projects } from '@/content/projects';

/* ────────────────────────────────────────────────────────────
   Header, no formato do bloco @efferd/header-2.

   DO BLOCO VEIO: a pílula estreita e baixa que encolhe ao rolar
   (max-w-4xl -> max-w-3xl, h-14 -> h-12, top-2, sombra e cantos ao rolar),
   e o hook useScroll com histerese — limiares diferentes para descer e subir,
   para a barra não piscar quando o scroll fica na fronteira.

   DO BLOCO NÃO VEIO, E POR QUÊ:
   - `logo.tsx`: é o logotipo em SVG de outra marca. A Vraxen usa wordmark
     em texto (decisão registrada no BUGS-E-CORRECOES, item 3).
   - `button.tsx`, `portal.tsx`, `mobile-nav.tsx`: dependem dos tokens do
     shadcn (bg-background, border-border, bg-primary, hover:bg-muted), e
     NENHUM existe no tailwind.config deste projeto. Classe inexistente no
     Tailwind não dá erro, ela some — o header sairia sem fundo, sem borda e
     com botões sem cor. Aqui está tudo em tokens da marca.
   - O `mobile-nav` do bloco também não prendia o foco nem fechava no Escape;
     o menu daqui faz as duas coisas.
   - `size-4.5` aparecia no mobile-nav e não existe na escala do Tailwind 3.

   O conteúdo é o da Vraxen: as quatro seções, o mega menu de Serviços e
   Projetos, WhatsApp e o CTA de agendar.

   Os links ficam numa grade de três faixas (1fr auto 1fr) e não em
   justify-between: assim eles caem no centro exato da barra, e não no ponto
   em que a wordmark e os botões da direita se encontram.

   O botão de tema saiu junto com o tema claro do site.
   ──────────────────────────────────────────────────────────── */

type PainelItem = { nome: string; href: string; chamada?: string; externo?: boolean };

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
        { nome: 'Sites', href: '/servicos/sites', chamada: 'Institucional, portfólio ou landing page' },
        { nome: 'Sistemas Web', href: '/servicos/sistemas', chamada: 'ERP, painel admin e portal do cliente' },
        { nome: 'Automação', href: '/servicos/automacao', chamada: 'WhatsApp e processos rodando sozinhos' },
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

/* Vira <a> quando o destino é externo (site do cliente) e Link do Next quando
   é rota interna, para o Next não tentar prefetch de domínio de fora. */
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
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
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
        fontSize: tamanho === 'sm' ? '1.15rem' : '1.45rem',
      }}
    >
      vraxen<span className="dot text-red">.</span>
    </span>
  );
}

function MegaMenu({
  secao,
  aoFechar,
}: {
  secao: Secao;
  aoFechar: () => void;
}) {
  const painel = secao.painel;
  if (!painel?.itens.length) return null;

  return (
    <div
      onMouseLeave={aoFechar}
      className="absolute inset-x-0 top-full z-10 hidden overflow-hidden rounded-b-md border-x border-b border-ghost/[0.10] bg-ink/[0.98] backdrop-blur-xl lg:block"
    >
      <div className="px-7 py-8">
        <div className="flex items-start justify-between gap-10">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-soft/50">
              {painel.titulo}
            </p>

            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-5">
              {painel.itens.map((item) => (
                <li key={item.href}>
                  <LinkAdaptativo
                    href={item.href}
                    externo={item.externo}
                    onClick={aoFechar}
                    className="group/secao block"
                  >
                    <span className="flex items-center gap-1.5 font-display text-[1.15rem] font-light leading-none text-paper transition-colors duration-300 group-hover/secao:text-red">
                      {item.nome}
                      {item.externo && (
                        <span aria-hidden className="font-sans text-[10px] text-paper-soft/40">
                          ↗
                        </span>
                      )}
                    </span>
                    {item.chamada && (
                      <span className="mt-1.5 block font-sans text-[12px] leading-relaxed text-paper-dim">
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
                className="group mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-paper-soft/60 transition-colors duration-300 hover:text-paper"
              >
                {painel.verTudo.rotulo}
                <ArrowUpRight
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            )}
          </div>

          {painel.foto && (
            <LinkAdaptativo
              href={painel.foto.href}
              externo={painel.foto.externo}
              onClick={aoFechar}
              className="group/foto relative block w-[240px] shrink-0 overflow-hidden rounded border border-ghost/[0.08]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-2">
                <Image
                  src={painel.foto.src}
                  alt={painel.foto.nome}
                  fill
                  sizes="240px"
                  className="object-cover transition-transform duration-[640ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/foto:scale-[1.04]"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block font-display text-base font-light leading-tight text-paper">
                  {painel.foto.nome}
                </span>
                {painel.foto.chamada && (
                  <span className="mt-1 block font-sans text-[11px] leading-relaxed text-paper-dim">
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

    /* Escape fecha, e o Tab fica preso dentro do painel enquanto ele estiver
       aberto. O mobile-nav do bloco não fazia nem uma coisa nem outra. */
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
      <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-ghost/[0.08] px-4">
        <Link href="/" onClick={aoFechar}>
          <Wordmark tamanho="sm" />
        </Link>
        <button
          type="button"
          onClick={aoFechar}
          aria-label="Fechar menu"
          className="-mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-paper transition-colors duration-150 hover:bg-ghost/[0.06]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Todas as seções" className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
        <ul className="grid">
          {SECOES.map((secao) => {
            const ativo = pathname.startsWith(secao.href);
            return (
              <li key={secao.slug}>
                <Link
                  href={secao.href}
                  onClick={aoFechar}
                  className={cn(
                    'flex h-14 items-center justify-between gap-3 border-b border-ghost/[0.06] transition-colors duration-300',
                    ativo ? 'text-red' : 'text-paper hover:text-red'
                  )}
                >
                  <span className="font-display text-2xl font-light">{secao.nome}</span>
                  <ArrowUpRight size={16} className="shrink-0 text-paper-soft/40" />
                </Link>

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
          className="mt-8 inline-flex items-center rounded-md bg-paper px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:bg-paper-dim"
        >
          Agendar conversa
        </Link>
      </nav>
    </div>,
    document.body
  );
}

export function Header() {
  /* Histerese do hook do bloco: desce a 10px, sobe a 5px. Sem isso a barra
     pisca quando o scroll fica parado na fronteira. */
  const rolou = useScroll(10);
  const [menuAberto, setMenuAberto] = useState(false);
  const [megaAberto, setMegaAberto] = useState<Secao | null>(null);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => () => {
    if (temporizador.current) clearTimeout(temporizador.current);
  }, []);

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
          'fixed inset-x-0 top-0 z-50 mx-auto w-full border-b',
          'md:rounded-md md:border md:transition-all md:duration-300 md:ease-out',
          /* Uma classe por propriedade, sempre via ternário. Emitir duas
             md:max-w (ou duas cores de borda) faz o Tailwind decidir pela
             ordem no CSS, não pela ordem escrita aqui. */
          rolou ? 'md:max-w-5xl' : 'md:max-w-6xl',
          /* Em repouso ela fica COLADA no topo, transparente e sem borda:
             nada de pílula, só os links sobre o vídeo. Ao rolar é que
             descola, desce 0.5rem, estreita e ganha fundo, borda e sombra. */
          rolou || menuAberto || megaAberto
            ? 'border-ghost/[0.10] bg-ink/95 backdrop-blur-sm'
            : 'border-transparent bg-transparent',
          rolou && 'md:top-2 md:shadow-[0_8px_30px_rgb(0_0_0_/_0.5)]',
          megaAberto && 'md:rounded-b-none md:border-b-transparent'
        )}
      >
        <nav
          aria-label="Navegação principal"
          /* Grade de três faixas em vez de justify-between: as laterais são
             1fr cada e o miolo é auto, então os links ficam no centro exato
             da barra, e não no ponto em que a wordmark e os botões da direita
             se encontram. Com justify-between o meio pende para o lado de
             quem for mais estreito, que era o caso — a wordmark é curta e a
             direita tem WhatsApp mais CTA.

             Em repouso a barra é alta (h-20) para os links não ficarem
             colados na borda da tela. Ao rolar encolhe para h-14. */
          className={cn(
            'grid w-full grid-cols-[1fr_auto_1fr] items-center px-4 md:transition-all md:duration-300 md:ease-out',
            rolou ? 'h-16 md:h-14 md:px-3' : 'h-20 md:px-6'
          )}
        >
          <Link
            href="/"
            aria-label="Vraxen, início"
            className="flex w-fit items-center rounded-md p-2 transition-colors hover:bg-ghost/[0.06]"
          >
            <Wordmark tamanho={rolou ? 'sm' : 'md'} />
          </Link>

          <div className="hidden items-center md:flex">
            <div className="flex items-center">
              {SECOES.map((secao) => {
                const ativo = pathname.startsWith(secao.href);
                return (
                  <Link
                    key={secao.slug}
                    href={secao.href}
                    onMouseEnter={() => (secao.painel ? abrirMega(secao) : setMegaAberto(null))}
                    onFocus={() => (secao.painel ? abrirMega(secao) : setMegaAberto(null))}
                    className={cn(
                      'flex h-9 items-center rounded-md px-4 font-sans text-[15px] font-medium leading-none transition-colors duration-200 hover:bg-ghost/[0.06]',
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
          </div>

          {/* Terceira faixa da grade: as ações. `justify-self-end` cola no
              canto direito sem empurrar o miolo, que continua centrado. */}
          <div className="hidden items-center justify-self-end md:flex">
            <a
              href={SITE.contact.waBase}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-150 hover:bg-[#25D366]/[0.12]"
            >
              <svg width="17" height="17" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M16 2C8.268 2 2 8.268 2 16c0 2.47.67 4.784 1.836 6.773L2 30l7.418-1.808A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.54 11.54 0 01-5.898-1.612l-.424-.25-4.4 1.072 1.1-4.28-.278-.44A11.558 11.558 0 014.4 16c0-6.396 5.204-11.6 11.6-11.6S27.6 9.604 27.6 16 22.396 27.6 16 27.6zm6.354-8.668c-.348-.174-2.058-1.016-2.378-1.132-.32-.116-.552-.174-.784.174-.232.348-.9 1.132-1.102 1.364-.202.232-.406.26-.754.086-.348-.174-1.47-.542-2.8-1.726-1.034-.922-1.732-2.062-1.934-2.41-.202-.348-.022-.536.152-.708.156-.156.348-.406.522-.61.174-.202.232-.348.348-.58.116-.232.058-.436-.028-.61-.086-.174-.784-1.888-1.074-2.588-.282-.68-.57-.588-.784-.598l-.668-.012c-.232 0-.61.086-.928.434-.32.348-1.218 1.19-1.218 2.9s1.246 3.364 1.42 3.596c.174.232 2.452 3.744 5.942 5.252.83.358 1.478.572 1.982.732.832.264 1.59.226 2.188.138.668-.1 2.058-.842 2.348-1.654.29-.812.29-1.508.204-1.654-.086-.146-.32-.232-.668-.406z"
                  fill="#25D366"
                />
              </svg>
            </a>

            <Link
              href="/contato"
              className="ml-3 inline-flex h-10 items-center rounded-md bg-paper px-5 font-sans text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-paper-dim"
            >
              Agendar
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuAberto((atual) => !atual)}
            aria-controls="menu-mobile"
            aria-expanded={menuAberto}
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            /* col-start-3 é obrigatório aqui, não é enfeite. No celular o
               bloco dos links e o das ações são display:none, e elemento
               nesse estado SAI do fluxo do grid — não ocupa célula. Sem a
               coluna explícita o botão era colocado automaticamente na
               segunda (a `auto`, do tamanho dele), e parava no meio da barra;
               `justify-self-end` não tinha para onde empurrar. */
            className="col-start-3 flex h-11 w-11 items-center justify-center justify-self-end rounded-md border border-ghost/[0.10] text-paper transition-colors duration-150 hover:bg-ghost/[0.06] md:hidden"
          >
            {menuAberto ? <X className="h-[1.125rem] w-[1.125rem]" /> : <Menu className="h-[1.125rem] w-[1.125rem]" />}
          </button>
        </nav>

        {megaAberto && <MegaMenu secao={megaAberto} aoFechar={() => setMegaAberto(null)} />}
      </header>

      <MenuMobile aberto={menuAberto} aoFechar={() => setMenuAberto(false)} pathname={pathname} />
    </>
  );
}

export default Header;
