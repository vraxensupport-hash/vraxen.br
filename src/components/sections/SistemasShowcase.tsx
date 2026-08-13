'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import {
  Search, Bell, ChevronDown, ChevronRight, Home, ListTodo, ArrowLeftRight,
  CreditCard, Landmark, Wallet, Plus, MoreHorizontal, ArrowRight,
  MessageSquare, BellRing, Puzzle, BarChart3,
} from 'lucide-react';
import { waLink } from '@/config/site';

/* ────────────────────────────────────────────────────────────
   SistemasShowcase, seção de venda de sistemas sob demanda.
   Dashboard 100% codado em React (não é imagem), estilo SaaS,
   posicionada logo após o hero para vender sistema primeiro.
   ──────────────────────────────────────────────────────────── */

const EASE = [0.16, 1, 0.3, 1] as const;

const WA_TEXT =
  'Olá! Quero um sistema sob demanda para a minha empresa. Podem me passar um orçamento?';

/* ── Mini componentes do dashboard ── */

function SidebarItem({
  icon,
  label,
  active,
  badge,
  chevron,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: string;
  chevron?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between px-2.5 py-1.5 rounded-md ${
        active ? 'bg-black/[0.06] text-black font-medium' : 'text-black/55'
      }`}
    >
      <span className="flex items-center gap-2">
        <span className="opacity-70">{icon}</span>
        {label}
      </span>
      {badge && (
        <span className="bg-[#EF0606] text-white rounded-full px-1.5 py-px text-[8px] font-semibold">
          {badge}
        </span>
      )}
      {chevron && <ChevronRight size={10} className="opacity-40" />}
    </div>
  );
}

function ActionPill({ label, primary }: { label: string; primary?: boolean }) {
  return (
    <span
      className={`rounded-full px-3 py-1.5 text-[10px] whitespace-nowrap ${
        primary
          ? 'bg-[#EF0606] text-white font-medium'
          : 'bg-black/[0.05] text-black/70'
      }`}
    >
      {label}
    </span>
  );
}

/* Gráfico SVG com curva Bézier suave + gradiente vermelho */
function AreaChart() {
  return (
    <svg viewBox="0 0 300 80" className="w-full h-16 md:h-20" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="vxChart" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EF0606" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#EF0606" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,62 C30,58 45,40 75,44 C105,48 120,24 150,28 C180,32 195,50 225,38 C255,26 270,16 300,10 L300,80 L0,80 Z"
        fill="url(#vxChart)"
      />
      <path
        d="M0,62 C30,58 45,40 75,44 C105,48 120,24 150,28 C180,32 195,50 225,38 C255,26 270,16 300,10"
        fill="none"
        stroke="#EF0606"
        strokeWidth="1.5"
      />
    </svg>
  );
}

const TRANSACTIONS = [
  { date: '18 Jul', desc: 'Venda Corolla XEi',   amount: '+R$ 125.000,00', status: 'Concluído', color: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-700' },
  { date: '17 Jul', desc: 'Fornecedor de peças', amount: '-R$ 5.200,00',   status: 'Pendente',  color: 'text-black/70',   badge: 'bg-amber-100 text-amber-700' },
  { date: '15 Jul', desc: 'Folha de pagamento',  amount: '-R$ 85.450,00',  status: 'Concluído', color: 'text-black/70',   badge: 'bg-black/[0.06] text-black/60' },
  { date: '14 Jul', desc: 'Suprimentos',         amount: '-R$ 1.200,00',   status: 'Concluído', color: 'text-black/70',   badge: 'bg-black/[0.06] text-black/60' },
];

function DashboardPreview() {
  return (
    <div
      className="rounded-2xl overflow-hidden p-2.5 md:p-4"
      style={{
        background: 'rgba(255, 255, 255, 0.06)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow:
          '0 25px 80px -12px rgba(0, 0, 0, 0.55), 0 0 60px rgb(var(--wine) / 0.25)',
      }}
    >
      <div className="rounded-xl overflow-hidden bg-white text-[11px] font-sans select-none pointer-events-none">
        {/* Top bar */}
        <div className="flex items-center justify-between px-3 md:px-4 py-2.5 border-b border-black/[0.07]">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-[#EF0606] text-white flex items-center justify-center font-display lowercase text-[11px] leading-none">
              v
            </span>
            <span className="font-semibold text-black">Vraxen ERP</span>
            <ChevronDown size={10} className="text-black/40" />
          </div>
          <div className="hidden sm:flex items-center gap-1.5 bg-black/[0.04] rounded-md px-2.5 py-1.5 text-black/45 w-44 md:w-56">
            <Search size={10} />
            <span>Buscar</span>
            <span className="ml-auto text-[9px] border border-black/10 rounded px-1">⌘K</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex bg-[#EF0606] text-white rounded-md px-2.5 py-1.5 text-[10px] font-medium">
              Nova venda
            </span>
            <Bell size={12} className="text-black/45" />
            <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-[9px] font-semibold">
              RM
            </span>
          </div>
        </div>

        <div className="flex">
          {/* Sidebar (esconde no mobile) */}
          <div className="hidden md:flex flex-col w-40 shrink-0 border-r border-black/[0.07] p-2.5 gap-0.5">
            <SidebarItem icon={<Home size={11} />} label="Início" active />
            <SidebarItem icon={<ListTodo size={11} />} label="Tarefas" badge="12" />
            <SidebarItem icon={<ArrowLeftRight size={11} />} label="Movimentações" />
            <SidebarItem icon={<CreditCard size={11} />} label="Vendas" chevron />
            <SidebarItem icon={<Wallet size={11} />} label="Estoque" />
            <SidebarItem icon={<Landmark size={11} />} label="Financeiro" />
            <SidebarItem icon={<BarChart3 size={11} />} label="Relatórios" chevron />
            <p className="text-[9px] uppercase tracking-wider text-black/35 mt-3 mb-1 px-2.5">
              Automações
            </p>
            <SidebarItem icon={<MessageSquare size={11} />} label="WhatsApp" />
            <SidebarItem icon={<BellRing size={11} />} label="Notificações" />
            <SidebarItem icon={<Puzzle size={11} />} label="Integrações" />
          </div>

          {/* Conteúdo principal */}
          <div className="flex-1 bg-black/[0.02] p-3 md:p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-black">Bem-vindo, Rafael</p>
              <span className="hidden sm:inline text-[10px] text-black/40">Personalizar</span>
            </div>

            {/* Ações rápidas */}
            <div className="flex gap-1.5 overflow-hidden">
              <ActionPill label="Nova venda" primary />
              <ActionPill label="Orçamento" />
              <ActionPill label="Cadastrar veículo" />
              <span className="hidden sm:contents">
                <ActionPill label="Relatório" />
                <ActionPill label="Cobrança" />
              </span>
            </div>

            {/* Cards lado a lado */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Faturamento */}
              <div className="flex-1 basis-0 bg-white rounded-lg border border-black/[0.07] p-3">
                <div className="flex items-center gap-1.5 text-black/55 text-[10px]">
                  Faturamento
                  <span className="w-3 h-3 rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center text-[7px]">✓</span>
                </div>
                <p className="text-black font-semibold text-base md:text-lg mt-1">
                  R$ 8.450.190<span className="text-xs text-black/40">,32</span>
                </p>
                <div className="flex gap-3 text-[9px] mt-1 mb-1">
                  <span className="text-black/40">Últimos 30 dias</span>
                  <span className="text-emerald-600">+R$ 1,8M</span>
                  <span className="text-[#EF0606]">-R$ 900K</span>
                </div>
                <AreaChart />
              </div>

              {/* Contas */}
              <div className="flex-1 basis-0 bg-white rounded-lg border border-black/[0.07] p-3">
                <div className="flex items-center justify-between text-black/55 text-[10px] mb-1">
                  Contas
                  <span className="flex items-center gap-1.5 text-black/35">
                    <Plus size={10} />
                    <MoreHorizontal size={10} />
                  </span>
                </div>
                {[
                  { name: 'Crédito',    value: 'R$ 98.125,50' },
                  { name: 'Reserva',    value: 'R$ 6.750.200,00' },
                  { name: 'Operações',  value: 'R$ 1.592.864,82' },
                ].map((acc) => (
                  <div key={acc.name} className="flex items-center justify-between py-2.5 text-xs">
                    <span className="text-black/60">{acc.name}</span>
                    <span className="text-black font-medium">{acc.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Movimentações */}
            <div className="bg-white rounded-lg border border-black/[0.07] p-3">
              <p className="text-[10px] text-black/55 mb-2">Últimas movimentações</p>
              <table className="w-full text-[10px]">
                <thead>
                  <tr className="text-black/35 text-left">
                    <th className="font-normal pb-1.5 hidden sm:table-cell">Data</th>
                    <th className="font-normal pb-1.5">Descrição</th>
                    <th className="font-normal pb-1.5 text-right">Valor</th>
                    <th className="font-normal pb-1.5 text-right hidden sm:table-cell">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSACTIONS.map((t) => (
                    <tr key={t.desc} className="border-t border-black/[0.05]">
                      <td className="py-1.5 text-black/40 hidden sm:table-cell">{t.date}</td>
                      <td className="py-1.5 text-black/75">{t.desc}</td>
                      <td className={`py-1.5 text-right font-medium ${t.color}`}>{t.amount}</td>
                      <td className="py-1.5 text-right hidden sm:table-cell">
                        <span className={`rounded-full px-2 py-0.5 text-[9px] ${t.badge}`}>{t.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Seção ── */
export function SistemasShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  // Dashboard entra "deitado" em 3D e se endireita conforme rola.
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 1], [26, 0]), { stiffness: 90, damping: 26 });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [0.86, 1]), { stiffness: 90, damping: 26 });

  /* O tilt 3D fica so no desktop. No celular ele custava dois springs por
     frame de scroll numa secao que ja e a mais pesada da home (ficou de fora
     do content-visibility justamente por ser scroll-linked), e ainda inclinava
     em perspectiva um mock cujo texto ja e de 8 a 11px. Sem o tilt o dashboard
     aparece reto e legivel, e o scroll no celular para de pagar por isso. */
  const [tilt3d, setTilt3d] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setTilt3d(desktop.matches && !reduced.matches);
    update();
    desktop.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      desktop.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-white/[0.06] overflow-hidden"
      aria-labelledby="sistemas-title"
    >
      {/* Fundo: brilho vinotinto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgb(var(--wine) / 0.22) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 50% 100%, rgb(var(--red) / 0.06) 0%, transparent 70%)',
        }}
      />

      <div className="container relative z-10 flex flex-col items-center pt-20 md:pt-28 pb-0 text-center">
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.5, ease: EASE }}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper-soft mb-6"
        >
          <span className="text-red">✦</span> Sistemas sob demanda
        </motion.span>

        {/* Título */}
        <motion.h2
          id="sistemas-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="font-display font-light text-paper max-w-[18ch]"
          style={{ fontSize: 'clamp(2.2rem, 6vw, 4.6rem)', lineHeight: 0.98, letterSpacing: '-0.02em' }}
        >
          O sistema que a sua empresa{' '}
          <em className="italic text-red" style={{ fontVariationSettings: '"SOFT" 100' }}>
            realmente
          </em>{' '}
          precisa.
        </motion.h2>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="font-sans text-paper-dim mt-5 max-w-[600px] leading-relaxed px-2"
          style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.125rem)' }}
        >
          ERP, painel administrativo, portal interno ou e-commerce: construído do zero,
          a partir do que você pedir. Você foca no negócio, o sistema trabalha por você.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={waLink(WA_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quero meu sistema, falar no WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-red text-paper font-sans text-sm font-medium px-7 py-3.5 hover:bg-red-deep transition-colors duration-300 active:scale-[0.98]"
            style={{ boxShadow: '0 0 40px rgb(var(--red) / 0.3)' }}
          >
            Quero meu sistema
            <ArrowRight size={15} aria-hidden="true" />
          </a>
          <a
            href="#cases-title"
            aria-label="Ver cases de sistemas entregues"
            className="inline-flex items-center rounded-full border border-white/[0.15] text-paper-soft hover:text-paper hover:border-white/[0.3] font-sans text-sm px-7 py-3.5 transition-colors duration-300"
          >
            Ver cases
          </a>
        </motion.div>

        {/* Dashboard codado, com tilt 3D que se endireita no scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-5% 0px' }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="mt-10 md:mt-14 w-full max-w-5xl -mb-10 md:-mb-16"
          style={{ perspective: '1400px' }}
        >
          <motion.div style={tilt3d ? { rotateX, scale, transformOrigin: 'center top' } : undefined}>
            <DashboardPreview />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
