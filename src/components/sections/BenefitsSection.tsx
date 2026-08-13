'use client';

import { motion, useInView, animate, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { SplitReveal, Reveal } from '@/components/primitives/RevealText';
import { cn } from '@/lib/utils';
import { Globe, Zap, Clock, TrendingUp } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Bento card base: entrada em cascata + hover com brilho vinho ── */
function BentoCard({
  className,
  children,
  index = 0,
}: {
  className?: string;
  children: React.ReactNode;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.7, delay: index * 0.09, ease: EASE }}
      className={cn(
        'relative overflow-hidden border border-ghost/[0.08] bg-ink transition-[border-color,box-shadow] duration-500',
        'hover:border-red/25 hover:shadow-[0_24px_70px_-18px_rgb(92_12_26_/_0.55)]',
        className
      )}
    >
      {children}
    </motion.div>
  );
}

/* ── Visual: Crescimento com ponto viajando na linha ── */
function VisualGrowth() {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  const points: [number, number][] = [
    [0, 120], [40, 110], [80, 100], [120, 85], [160, 70],
    [200, 55], [240, 38], [280, 22], [320, 10],
  ];
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  const areaD = `${pathD} L 320 140 L 0 140 Z`;
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);

  return (
    <svg ref={ref} viewBox="0 0 320 140" className="w-full" preserveAspectRatio="none" style={{ height: 80 }}>
      <defs>
        <linearGradient id="growthFill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EF0606" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#EF0606" stopOpacity="0" />
        </linearGradient>
        <filter id="glow2">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {[35, 70, 105].map((y) => (
        <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="white" strokeOpacity="0.04" strokeWidth="1" />
      ))}
      <motion.path d={areaD} fill="url(#growthFill2)"
        initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.4 }}
      />
      <motion.path d={pathD} fill="none" stroke="#EF0606" strokeWidth="2"
        strokeLinecap="round" filter="url(#glow2)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
      />
      {/* Ponto viajando pela linha, em loop */}
      {isInView && (
        <motion.circle r="3.5" fill="#EFEEE8" filter="url(#glow2)"
          initial={{ cx: 0, cy: 120, opacity: 0 }}
          animate={{ cx: xs, cy: ys, opacity: [0, 1, 1, 1, 1, 1, 1, 1, 0] }}
          transition={{ duration: 2.6, delay: 1.6, repeat: Infinity, repeatDelay: 0.8, ease: 'linear' }}
        />
      )}
      {/* Pulso no destino */}
      <motion.circle cx="320" cy="10" r="4" fill="#EF0606" filter="url(#glow2)"
        initial={{ scale: 0 }} animate={isInView ? { scale: [1, 1.5, 1] } : {}}
        transition={{ duration: 1.6, delay: 1.4, repeat: Infinity, repeatDelay: 0.6 }}
      />
    </svg>
  );
}

/* ── Stat 3× com contagem animada ── */
function CountUpStat() {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, 3, {
      duration: 1.4,
      delay: 0.3,
      ease: EASE,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView]);

  return (
    <span ref={ref} className="font-display text-5xl font-light text-paper tabular-nums">
      {val}×
    </span>
  );
}

/* ── Visual: Chat WhatsApp em loop com "digitando…" ── */
const CHAT_MESSAGES = [
  { from: 'client', text: 'Olá! Gostaria de agendar.' },
  { from: 'bot',    text: '✓ Qual serviço você precisa?' },
  { from: 'client', text: 'Um site profissional.' },
  { from: 'bot',    text: '✓ Confirmado! Retorno em breve.' },
] as const;

function VisualChat() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: '-10% 0px' });
  const [step, setStep] = useState(0);

  /* Avança mensagem a mensagem; pausa no fim e recomeça */
  useEffect(() => {
    if (!isInView) return;
    const id = setInterval(() => {
      setStep((s) => (s >= CHAT_MESSAGES.length + 1 ? 0 : s + 1));
    }, 1300);
    return () => clearInterval(id);
  }, [isInView]);

  const upcoming = step < CHAT_MESSAGES.length ? CHAT_MESSAGES[step] : null;

  return (
    <div ref={ref} className="flex flex-col gap-2 px-4 py-3 min-h-[132px]">
      <AnimatePresence>
        {CHAT_MESSAGES.map((msg, i) =>
          i < step ? (
            <motion.div key={i}
              className={`flex ${msg.from === 'bot' ? 'justify-end' : 'justify-start'}`}
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <div className={`px-3 py-1.5 rounded-2xl max-w-[80%] font-sans text-[11px] leading-snug ${
                msg.from === 'bot'
                  ? 'bg-[#25d366]/15 text-[#25d366] border border-[#25d366]/20 rounded-tr-sm'
                  : 'bg-ghost/[0.06] text-ghost/70 border border-ghost/[0.06] rounded-tl-sm'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ) : null
        )}

        {/* Indicador "digitando…" antes da próxima mensagem */}
        {upcoming && (
          <motion.div
            key={`typing-${step}`}
            className={`flex ${upcoming.from === 'bot' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className={`px-3 py-2 rounded-2xl flex gap-1 ${
              upcoming.from === 'bot'
                ? 'bg-[#25d366]/10 border border-[#25d366]/15 rounded-tr-sm'
                : 'bg-ghost/[0.04] border border-ghost/[0.05] rounded-tl-sm'
            }`}>
              {[0, 1, 2].map((d) => (
                <span key={d}
                  className={`w-1 h-1 rounded-full ${upcoming.from === 'bot' ? 'bg-[#25d366]/60' : 'bg-ghost/40'}`}
                  style={{ animation: `chat-dot 1s ${d * 0.15}s ease-in-out infinite` }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Visual: Browser com shimmer de carregamento ── */
function VisualBrowser() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <div ref={ref} className="px-4 pb-2">
      <motion.div
        className="w-full rounded-lg overflow-hidden border border-ghost/[0.08] relative"
        initial={{ opacity: 0, y: 8, scale: 0.97 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
      >
        {/* Shimmer varrendo o mockup */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-1/3 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(105deg, transparent, rgb(255 255 255 / 0.05), transparent)',
            animation: 'bento-shimmer 3.2s ease-in-out 1.2s infinite',
          }}
        />
        <div className="bg-ghost/[0.04] border-b border-ghost/[0.06] px-3 py-2 flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-ghost/10" />
            <span className="w-2 h-2 rounded-full bg-ghost/10" />
            <span className="w-2 h-2 rounded-full bg-ghost/10" />
          </div>
          <div className="flex-1 bg-ghost/[0.04] rounded-full px-2 py-0.5 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF0606]/60" />
            <span className="font-mono text-[8px] text-ghost/30">vraxen.online</span>
          </div>
        </div>
        {/* Daqui até o fim deste bloco o fundo é #080809 cravado: é a "tela"
            dentro do mock de navegador, e ela é preta nos dois temas. Por isso
            aqui continua white/ e não ghost/ — ghost viraria preto no claro e
            sumiria contra o próprio preto. */}
        <div className="bg-[#080809] px-4 py-3 flex flex-col gap-2.5">
          {[
            { w: 'w-3/4', c: 'bg-white/20', d: 0.5 },
            { w: 'w-1/2', c: 'bg-white/10', d: 0.65 },
          ].map((l, i) => (
            <motion.div key={i} className={`h-1 rounded-full ${l.c} ${l.w} origin-left`}
              initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: l.d, ease: EASE }}
            />
          ))}
          <div className="flex flex-col gap-1">
            <div className="h-px bg-white/[0.05] rounded-full w-full" />
            <div className="h-px bg-white/[0.05] rounded-full w-5/6" />
          </div>
          <motion.div className="flex gap-2 mt-1"
            initial={{ opacity: 0, y: 6 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.9, ease: EASE }}
          >
            <div className="h-5 bg-[#EF0606]/80 rounded px-2 flex items-center">
              <span className="font-mono text-[7px] text-white uppercase tracking-widest">Agendar →</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Badge PageSpeed com anel + contagem 0→100 ── */
function PageSpeedBadge() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, 100, {
      duration: 1.8,
      delay: 0.5,
      ease: EASE,
      onUpdate: (v) => setScore(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView]);

  return (
    <div ref={ref} className="absolute bottom-3 right-3 bg-ghost/[0.04] border border-ghost/[0.08] rounded px-2.5 py-1.5 flex items-center gap-2">
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <circle cx="13" cy="13" r="10" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="2.5" />
        <motion.circle cx="13" cy="13" r="10" fill="none" stroke="#10b981" strokeWidth="2.5"
          strokeLinecap="round" transform="rotate(-90 13 13)"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.8, delay: 0.5, ease: EASE }}
        />
      </svg>
      <div>
        <p className="font-mono text-[8px] text-ghost/30 uppercase tracking-widest">PageSpeed</p>
        <p className="font-display text-xl text-[#10b981] font-light leading-none mt-0.5 tabular-nums">{score}</p>
      </div>
    </div>
  );
}

/* ── Timeline com etapas acendendo em sequência ── */
const TIMELINE_STEPS = [
  { step: '01', label: 'Briefing' },
  { step: '02', label: 'Design' },
  { step: '03', label: 'Código' },
  { step: '04', label: 'Deploy' },
];

function VisualTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: '-10% 0px' });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % (TIMELINE_STEPS.length + 1)), 1200);
    return () => clearInterval(id);
  }, [isInView]);

  return (
    <div ref={ref} className="flex flex-col gap-0 h-full justify-center">
      {TIMELINE_STEPS.map((item, i, arr) => {
        const isActive = i === active;
        const isDone = i < active;
        return (
          <div key={item.step} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <motion.div
                className={`w-7 h-7 rounded-full border flex items-center justify-center font-mono text-[9px] transition-colors duration-500 ${
                  isActive
                    ? 'border-red text-red'
                    : isDone
                      ? 'border-red/40 text-red/60'
                      : 'border-ghost/20 text-paper-soft/60'
                }`}
                animate={{
                  scale: isActive ? 1.15 : 1,
                  boxShadow: isActive ? '0 0 18px rgb(239 6 6 / 0.45)' : '0 0 0px rgb(239 6 6 / 0)',
                }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {isDone ? '✓' : item.step}
              </motion.div>
              {i < arr.length - 1 && (
                <div className="w-px h-6 bg-ghost/[0.06] relative overflow-hidden">
                  <motion.div
                    className="absolute inset-x-0 top-0 bg-red/60"
                    animate={{ height: isDone ? '100%' : '0%' }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                </div>
              )}
            </div>
            <span className={`font-sans text-sm mt-1.5 transition-colors duration-500 ${
              isActive ? 'text-paper' : 'text-paper-dim'
            }`}>
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ── Visual: mockup de design com construção sequencial ── */
function VisualDesign() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <div ref={ref} className="relative border-l border-ghost/[0.06] p-5 overflow-hidden">
      {/* Shimmer */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 w-1/3 pointer-events-none"
        style={{
          background: 'linear-gradient(105deg, transparent, rgb(239 6 6 / 0.04), transparent)',
          animation: 'bento-shimmer 4s ease-in-out 1.5s infinite',
        }}
      />
      <div className="absolute left-3 top-2 flex gap-1">
        <span className="block size-2 rounded-full border border-ghost/[0.10] bg-ghost/[0.08]" />
        <span className="block size-2 rounded-full border border-ghost/[0.10] bg-ghost/[0.08]" />
        <span className="block size-2 rounded-full border border-ghost/[0.10] bg-ghost/[0.08]" />
      </div>
      <div className="mt-6 flex flex-col gap-3">
        {[
          <div key="a" className="h-8 bg-red/[0.08] border border-red/20 rounded flex items-center px-3">
            <span className="font-mono text-[9px] text-red uppercase tracking-widest">Design exclusivo</span>
          </div>,
          <div key="b" className="grid grid-cols-2 gap-2">
            <div className="h-14 bg-ghost/[0.03] border border-ghost/[0.06] rounded" />
            <div className="h-14 bg-ghost/[0.03] border border-ghost/[0.06] rounded" />
          </div>,
          <div key="c" className="h-2 bg-ghost/[0.06] rounded-full w-3/4" />,
          <div key="d" className="h-2 bg-ghost/[0.04] rounded-full w-1/2" />,
        ].map((el, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.15, ease: EASE }}
          >
            {el}
          </motion.div>
        ))}
        {/* CTA com pulso */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0, scale: [1, 1.04, 1] } : {}}
          transition={{
            opacity: { duration: 0.5, delay: 0.9 },
            y: { duration: 0.5, delay: 0.9 },
            scale: { duration: 1.8, delay: 1.6, repeat: Infinity, repeatDelay: 1.2 },
          }}
          className="h-6 bg-red/80 rounded w-1/3 flex items-center justify-center"
          style={{ boxShadow: '0 0 20px rgb(239 6 6 / 0.25)' }}
        >
          <span className="font-mono text-[7px] text-white uppercase tracking-widest">Contato →</span>
        </motion.div>
      </div>
    </div>
  );
}

/* ── Section ── */
export function BenefitsSection() {
  return (
    <section className="section border-b border-ghost/[0.06] relative overflow-hidden" aria-labelledby="benefits-title">
      {/* Brilho vinotinto de fundo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 85% 20%, rgb(var(--wine) / 0.12) 0%, transparent 65%)',
        }}
      />

      <div className="container relative">

        {/* Heading */}
        <div className="mb-12">
          <Reveal>
            <p className="section-label mb-4">POR QUE INVESTIR</p>
          </Reveal>
          <SplitReveal
            text="Site ou automação"
            as="h2"
            delay={0.08}
            stagger={0.05}
            className="font-display font-light text-paper leading-tight"
            style={{ fontSize: 'var(--fs-h2)' }}
          />
          <SplitReveal
            text="multiplicam seus clientes."
            as="h2"
            delay={0.22}
            stagger={0.04}
            className="font-display font-light italic text-paper-dim leading-tight"
            style={{ fontSize: 'var(--fs-h2)' }}
          />
          <Reveal delay={0.4}>
            <p className="font-sans text-paper-dim mt-6 max-w-[55ch]">
              Negócios com presença digital profissional atraem até 3× mais clientes
              que concorrentes sem site, e automações reduzem em até 70% o tempo
              gasto com tarefas repetitivas.
            </p>
          </Reveal>
        </div>

        {/* Bento grid */}
        <div className="relative grid grid-cols-6 gap-3">

          {/* Card 1: Stat 3× */}
          <BentoCard index={0} className="col-span-full lg:col-span-2">
            <div className="p-6 flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div className="relative flex aspect-square size-12 rounded-full border border-ghost/[0.08] items-center justify-center before:absolute before:-inset-2 before:rounded-full before:border before:border-ghost/[0.04]">
                  <TrendingUp className="size-5 text-red/80" strokeWidth={1} />
                </div>
                <div className="flex items-center gap-1.5 bg-red/10 border border-red/20 px-2 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-red" style={{ animation: 'scroll-pulse 1.6s ease-in-out infinite' }} />
                  <span className="font-mono text-[9px] uppercase tracking-widest text-red">crescimento</span>
                </div>
              </div>
              <div>
                <CountUpStat />
                <h2 className="mt-3 font-display text-xl font-light text-paper">Mais clientes</h2>
                <p className="mt-2 font-sans text-sm text-paper-dim leading-relaxed">
                  Presença digital profissional multiplica o alcance do seu negócio.
                </p>
              </div>
              <VisualGrowth />
            </div>
          </BentoCard>

          {/* Card 2: Performance */}
          <BentoCard index={1} className="col-span-full sm:col-span-3 lg:col-span-2">
            <div className="pt-6">
              <div className="flex justify-center mb-4">
                <div className="relative flex aspect-square size-16 rounded-full border border-ghost/[0.08] items-center justify-center before:absolute before:-inset-2 before:rounded-full before:border before:border-ghost/[0.04]">
                  {/* Anel girando ao redor do globo */}
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-transparent border-t-red/40"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  />
                  <Globe className="size-6 text-paper-soft/60" strokeWidth={1} />
                </div>
              </div>
              <div className="px-5 pb-4 text-center">
                <h2 className="font-display text-xl font-light text-paper">Performance 100</h2>
                <p className="mt-2 font-sans text-sm text-paper-dim leading-relaxed">
                  Sites entregues com score máximo no Google PageSpeed, carregam em menos de 2s.
                </p>
              </div>
              <VisualBrowser />
              <PageSpeedBadge />
            </div>
          </BentoCard>

          {/* Card 3: WhatsApp Bot */}
          <BentoCard index={2} className="col-span-full sm:col-span-3 lg:col-span-2">
            <div className="pt-6">
              <div className="flex items-center gap-2 px-4 pb-3 border-b border-ghost/[0.06]">
                <div className="w-7 h-7 rounded-full bg-[#25d366]/20 border border-[#25d366]/30 flex items-center justify-center">
                  <span className="text-[10px]">🤖</span>
                </div>
                <div>
                  {/* Este fica no card do chat, que inverte com o tema — era o
                      "Vraxen Bot" branco sobre branco. Os outros dois
                      text-white do arquivo ficam, porque estão sobre o
                      vermelho da marca, que não inverte. */}
                  <p className="font-sans text-[11px] text-paper font-medium leading-none">Vraxen Bot</p>
                  <p className="font-mono text-[9px] text-[#25d366] mt-0.5">
                    <span style={{ animation: 'scroll-pulse 1.4s ease-in-out infinite' }} className="inline-block">●</span> online
                  </p>
                </div>
              </div>
              <VisualChat />
              <div className="px-4 pb-5 mt-2">
                <h2 className="font-display text-xl font-light text-paper">Atendimento automático</h2>
                <p className="mt-2 font-sans text-sm text-paper-dim leading-relaxed">
                  Confirma agendamentos e responde perguntas sem você digitar uma palavra.
                </p>
              </div>
            </div>
          </BentoCard>

          {/* Card 4: Design que converte */}
          <BentoCard index={3} className="col-span-full lg:col-span-3">
            <div className="grid sm:grid-cols-2 h-full">
              <div className="relative z-10 flex flex-col justify-between gap-10 p-6">
                <div className="relative flex aspect-square size-12 rounded-full border border-ghost/[0.08] items-center justify-center before:absolute before:-inset-2 before:rounded-full before:border before:border-ghost/[0.04]">
                  <Zap className="size-5 text-paper-soft/60" strokeWidth={1} />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-light text-paper">
                    Primeira impressão que converte
                  </h2>
                  <p className="font-sans text-sm text-paper-dim leading-relaxed">
                    Design profissional gera confiança antes mesmo do primeiro contato. Seu site é o cartão de visitas digital.
                  </p>
                </div>
              </div>
              <VisualDesign />
            </div>
          </BentoCard>

          {/* Card 5: Entrega rápida */}
          <BentoCard index={4} className="col-span-full lg:col-span-3">
            <div className="grid sm:grid-cols-2 h-full">
              <div className="relative z-10 flex flex-col justify-between gap-10 p-6">
                <div className="relative flex aspect-square size-12 rounded-full border border-ghost/[0.08] items-center justify-center before:absolute before:-inset-2 before:rounded-full before:border before:border-ghost/[0.04]">
                  <Clock className="size-5 text-paper-soft/60" strokeWidth={1} />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-light text-paper">
                    Entregue em 1–5 dias úteis
                  </h2>
                  <p className="font-sans text-sm text-paper-dim leading-relaxed">
                    Do briefing ao deploy sem enrolação. Sites prontos, testados e no ar em tempo recorde.
                  </p>
                </div>
              </div>
              <div className="relative border-l border-ghost/[0.06] p-5">
                <VisualTimeline />
              </div>
            </div>
          </BentoCard>

        </div>
      </div>
    </section>
  );
}
