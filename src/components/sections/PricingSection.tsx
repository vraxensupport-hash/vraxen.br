'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { CheckCheck, Wrench, Zap, LayoutDashboard } from 'lucide-react';
import { waLink } from '@/config/site';
import { StickyCards } from '@/components/ui/sticky-cards';

const plans = [
  {
    id: 'landing-page',
    name: 'Landing Page',
    tagline: 'Uma página única e objetiva para apresentar seu negócio e captar clientes.',
    cta: 'Quero minha landing page',
    waText: 'Olá! Tenho interesse em uma Landing Page. Podem me passar um orçamento?',
    popular: false,
    Icon: Wrench,
    features: [
      '1 página completa (do zero)',
      'Design responsivo mobile + desktop',
      'Formulário ou botão de WhatsApp',
      'Otimização de SEO e performance',
      'Testes de segurança inclusos',
      'Suporte via WhatsApp',
    ],
  },
  {
    id: 'site-institucional',
    name: 'Site Institucional',
    tagline: 'Site com múltiplas páginas, home, sobre, serviços, contato e mais.',
    cta: 'Quero meu site',
    waText: 'Olá! Tenho interesse em um Site Institucional. Podem me passar um orçamento?',
    popular: true,
    Icon: Zap,
    features: [
      'Múltiplas páginas (home, sobre, serviços…)',
      'Design responsivo mobile + desktop',
      'Blog ou seção de novidades',
      'Otimização de SEO e performance',
      'Testes de segurança inclusos',
      'Plano de manutenção mensal opcional',
    ],
  },
  {
    id: 'site-dashboard',
    name: 'Sistema + Dashboard',
    tagline: 'Sistema web sob medida com painel para gerir produtos, estoque, vendas e cadastros.',
    cta: 'Quero o completo',
    waText: 'Olá! Tenho interesse em um Sistema Web com Dashboard. Podem me passar um orçamento?',
    popular: false,
    Icon: LayoutDashboard,
    features: [
      'ERP / painel administrativo sob medida',
      'Cadastro, edição e remoção de itens',
      'Controle de estoque, vendas e clientes',
      'Relatórios e banco de dados seguro',
      'Integrações (pagamentos, WhatsApp, APIs)',
      'Testes de segurança inclusos',
    ],
  },
];

/* Sem entrada por useInView de propósito: empilhado no desktop, os cards 2 e
   3 nascem fora da viewport (yPercent 100) e o inView nunca dispararia — eles
   ficariam em opacity 0 mesmo depois de o GSAP trazê-los para cima. Quem
   apresenta os cards agora é o StickyCards. */
function PlanCard({ plan }: { plan: typeof plans[0] }) {
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl ${
        plan.popular
          ? 'bg-ink-2 border border-red/35 shadow-[0_30px_90px_-40px_rgb(239_6_6_/_0.35)]'
          : 'bg-ink-2 border border-ghost/[0.07] shadow-[0_30px_90px_-50px_rgb(0_0_0_/_0.9)]'
      }`}
    >
      {/* Top accent line for popular */}
      {plan.popular && (
        <div className="absolute inset-x-0 -top-px h-px bg-red" />
      )}

      {/* Popular badge */}
      {plan.popular && (
        <span className="absolute -top-[13px] left-6 font-mono text-[9px] uppercase tracking-[0.18em] bg-red text-paper px-3 py-1">
          Mais procurado
        </span>
      )}

      {/* overflow-y-auto é rede de segurança: empilhado o card tem altura
          fixa, e em notebook de tela baixa a lista de itens estouraria. */}
      <div className="p-7 sm:p-8 flex flex-col flex-1 overflow-y-auto">

        {/* Hierarquia invertida de propósito: antes o NOME do plano (que é o
            que diferencia os três) estava em mono de 10px, e os três cards
            gritavam "Sob medida" em display extrabold no mesmo tamanho.
            Lendo lado a lado, pareciam o mesmo card três vezes. Agora o nome
            é a manchete e "sob medida" volta a ser o rótulo que sempre foi. */}
        <div className="flex items-center gap-2.5 mb-5">
          <plan.Icon
            size={15}
            className={plan.popular ? 'text-red' : 'text-paper-soft/50'}
          />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper-soft/45">
            {plan.popular ? 'Mais procurado' : 'Plano'}
          </span>
        </div>

        <h3
          className="font-display font-light text-paper leading-[1.05] tracking-tight"
          style={{ fontSize: 'clamp(1.9rem, 2.6vw, 2.6rem)' }}
        >
          {plan.name}
        </h3>

        <p className="mt-3 inline-flex items-center gap-2 self-start border border-ghost/[0.10] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-paper-soft/60">
          <span className="h-1 w-1 rounded-full bg-red/70" />
          Orçamento sob medida
        </p>

        <p className="font-sans text-sm text-paper-dim leading-relaxed mt-4 mb-8">
          {plan.tagline}
        </p>

        {/* CTA, WhatsApp */}
        <a
          href={waLink(plan.waText)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={plan.cta}
          className={`w-full flex items-center justify-center font-mono text-[11px] uppercase tracking-widest py-4 mb-8 transition-colors duration-250 ${
            plan.popular
              ? 'bg-red text-paper hover:bg-red-deep'
              : 'border border-ghost/[0.10] text-paper-soft hover:text-paper hover:border-ghost/[0.20] bg-ghost/[0.03]'
          }`}
          style={
            plan.popular
              ? { boxShadow: '0 0 40px rgb(239 6 6 / 0.22)' }
              : undefined
          }
        >
          {plan.cta}
        </a>

        {/* Feature list */}
        <div className="border-t border-ghost/[0.06] pt-7">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper-soft/35 mb-5">
            O que está incluso
          </p>
          <ul className="flex flex-col gap-3.5">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCheck
                  size={13}
                  className={`mt-[3px] shrink-0 ${
                    plan.popular ? 'text-red' : 'text-paper-soft/40'
                  }`}
                />
                <span className="font-sans text-sm text-paper-dim leading-snug">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function PricingSection() {
  const headRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headRef, { once: true, margin: '-10% 0px' });

  return (
    <section className="section border-b border-ghost/[0.06]" aria-label="Orçamento">
      <div className="container">

        {/* Header */}
        <div
          ref={headRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-end mb-16"
        >
          <div className="md:col-span-3">
            <motion.p
              className="section-label"
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              05 / ORÇAMENTO
            </motion.p>
          </div>
          <div className="md:col-span-9">
            <motion.h2
              className="font-display font-light text-paper leading-tight"
              style={{ fontSize: 'var(--fs-h2)' }}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Cada projeto é único.<br />
              <span style={{ color: 'rgb(var(--red))' }}>O orçamento também.</span>
            </motion.h2>
            <motion.p
              className="font-sans text-paper-dim mt-5 max-w-[52ch]"
              style={{ fontSize: 'var(--fs-lead)' }}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.22 }}
            >
              Nada de tabela genérica. Definimos o escopo com você e montamos um orçamento
              sob medida, de acordo com a sua necessidade. Fale com a gente e receba uma
              proposta personalizada, sem compromisso.
            </motion.p>
          </div>
        </div>

        {/* Cards que empilham no scroll (desktop). No celular a StickyCards
            devolve a lista vertical normal, sem prender a tela. */}
        <StickyCards cardClassName="md:flex">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </StickyCards>

        {/* Garantia */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="mt-10 border border-ghost/[0.07] bg-ghost/[0.02] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          <div className="w-10 h-10 border border-red/30 flex items-center justify-center shrink-0">
            <CheckCheck size={18} className="text-red" />
          </div>
          <div className="flex-1">
            <p className="font-mono text-[11px] uppercase tracking-widest text-paper mb-1">
              Garantia de satisfação
            </p>
            <p className="font-sans text-sm text-paper-dim leading-relaxed">
              Garantia após a entrega, qualquer erro no site a gente resolve sem custo.
              Trabalhamos até você ficar 100% satisfeito.
            </p>
          </div>
          <div className="shrink-0 text-right hidden sm:block">
            <span className="font-display font-extrabold text-3xl text-red leading-none">100%</span>
            <p className="font-mono text-[9px] uppercase tracking-widest text-paper-soft/40 mt-1">satisfação</p>
          </div>
        </motion.div>

        {/* Rodapé */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="font-mono text-[10px] text-paper-soft/25 tracking-wide text-center sm:text-right w-full">
            Sites · Sistemas web · Automações · Segurança · Manutenção mensal, tudo orçado sob medida
          </p>
        </motion.div>

      </div>
    </section>
  );
}
