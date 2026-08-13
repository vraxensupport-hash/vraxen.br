'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Code2, LayoutDashboard, MessageSquare, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { waLink } from '@/config/site';

/* ────────────────────────────────────────────────────────────
   Faixa de 3 painéis no rodapé do hero.

   Estrutura vinda da referência enviada (TerraElix):
   grid 2fr / 1fr / 2fr, painel claro com chamada e link sublinhado, painel
   do meio com carrossel automático de 4 cards e barrinhas de progresso, e
   painel escuro com prova social.

   Nas cores da casa: os dois primeiros em off-white sobre fundo escuro, o
   terceiro em preto. O vermelho aparece uma vez só, no círculo do card de
   automação, como a referência da marca pede.

   O carrossel troca sozinho a cada 3500ms. Sob prefers-reduced-motion ele
   NÃO roda sozinho: as barrinhas viram botões e a pessoa troca no clique.
   ──────────────────────────────────────────────────────────── */

const CARDS = [
  {
    Icone: Globe,
    fundo: 'bg-ink',
    texto: 'Site institucional ou landing page no ar em até 5 dias úteis',
  },
  {
    Icone: LayoutDashboard,
    fundo: 'bg-ink',
    texto: 'ERP e painel administrativo construídos a partir do seu processo',
  },
  {
    Icone: MessageSquare,
    fundo: 'bg-red',
    texto: 'Automação de WhatsApp em n8n, prospectando e respondendo sozinha',
  },
  {
    Icone: Code2,
    fundo: 'bg-ink',
    texto: 'O repositório é seu no fim do projeto, sem lock-in de plataforma',
  },
];

const PROVAS = [
  { src: '/projects/crevally-black.png', nome: 'Crevally Black' },
  { src: '/projects/somos-green-life.png', nome: 'Somos Green Life' },
  { src: '/projects/rafael-mota-toyota.png', nome: 'Rafael Mota, Toyota' },
];

export function HeroPaineis() {
  const [ativo, setAtivo] = useState(0);
  const [automatico, setAutomatico] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAutomatico(false);
    }
  }, []);

  useEffect(() => {
    if (!automatico) return;
    const id = setInterval(() => setAtivo((i) => (i + 1) % CARDS.length), 3500);
    return () => clearInterval(id);
  }, [automatico]);

  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-[2fr_1fr_2fr]">
      {/* ── Painel 1: a chamada ── */}
      <div className="relative flex min-h-[9.5rem] flex-col justify-between overflow-hidden bg-paper p-6 sm:p-7">
        <p
          className="relative z-10 max-w-[22ch] font-display font-light leading-[1.1] tracking-tight text-ink"
          style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.9rem)' }}
        >
          Comece com um diagnóstico gratuito do seu processo
        </p>

        <a
          href={waLink(
            'Olá! Quero um diagnóstico gratuito do meu processo para saber o que dá para automatizar ou virar sistema.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 mt-5 self-start font-sans text-[15px] text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-300 hover:decoration-ink"
        >
          Falar no WhatsApp
        </a>

        {/* Decorativa, sangrando na direita como na referência */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-[0.18] mix-blend-multiply"
        >
          <Image
            src="/projects/automacao-prospeccao.png"
            alt=""
            fill
            sizes="220px"
            className="object-cover object-left"
          />
        </div>
      </div>

      {/* ── Painel 2: carrossel ── */}
      <div className="flex min-h-[9.5rem] flex-col justify-between bg-paper p-6 sm:p-7">
        <div className="relative flex-1">
          {CARDS.map((card, i) => {
            const visivel = i === ativo;
            return (
              <div
                key={card.texto}
                aria-hidden={!visivel}
                className={cn(
                  'flex items-start gap-3 transition-all duration-500',
                  visivel
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none absolute inset-0 translate-y-3 opacity-0'
                )}
              >
                <span
                  className={cn(
                    'grid h-10 w-10 shrink-0 place-items-center rounded-full sm:h-11 sm:w-11',
                    card.fundo
                  )}
                >
                  <card.Icone size={17} strokeWidth={1.6} className="text-paper" />
                </span>
                <span className="font-sans text-[13px] leading-snug text-ink/80 sm:text-sm">
                  {card.texto}
                </span>
              </div>
            );
          })}
        </div>

        {/* Barrinhas: indicam e também trocam no clique */}
        <div className="mt-5 flex gap-1.5">
          {CARDS.map((card, i) => (
            <button
              key={card.texto}
              type="button"
              onClick={() => {
                setAutomatico(false);
                setAtivo(i);
              }}
              aria-label={`Ver item ${i + 1} de ${CARDS.length}`}
              aria-current={i === ativo ? 'true' : undefined}
              className="group h-4 flex-1"
            >
              <span
                className={cn(
                  'block h-0.5 w-full rounded-full transition-colors duration-300',
                  i === ativo ? 'bg-ink' : 'bg-ink/20 group-hover:bg-ink/40'
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* ── Painel 3: prova ── */}
      <Link
        href="/projetos"
        className="group flex min-h-[9.5rem] items-center gap-5 bg-ink p-6 transition-colors duration-300 hover:bg-ink-2 sm:p-7"
      >
        <span className="flex shrink-0 items-center">
          {PROVAS.map((p, i) => (
            <span
              key={p.src}
              title={p.nome}
              className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-ink sm:h-14 sm:w-14"
              style={{ marginLeft: i === 0 ? 0 : '-0.9rem', zIndex: PROVAS.length - i }}
            >
              <Image src={p.src} alt="" fill sizes="56px" className="object-cover" />
            </span>
          ))}
        </span>

        <span className="min-w-0">
          <span
            className="block font-sans font-light leading-none tracking-tight text-paper"
            style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2.2rem)' }}
          >
            +8
          </span>
          <span className="mt-1.5 block font-sans text-[13px] leading-snug text-paper-soft/60 sm:text-sm">
            Projetos entregues, de Boa Vista ao resto do Brasil
          </span>
        </span>
      </Link>
    </div>
  );
}
