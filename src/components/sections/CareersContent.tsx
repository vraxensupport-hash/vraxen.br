'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, animate } from 'motion/react';
import {
  ArrowRight, TrendingUp, Globe2, Rocket, HandCoins,
  MessagesSquare, Target, Sparkles,
} from 'lucide-react';
import { waLink } from '@/config/site';

const EASE = [0.16, 1, 0.3, 1] as const;

const APPLY_TEXT =
  'Olá! Vi a vaga de vendedor(a) de sistemas na Vraxen e quero me candidatar. Meu nome é ';

/* Número que conta de `from` até `to` ao entrar na viewport */
function CountUp({ from, to, suffix = '' }: { from: number; to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const [val, setVal] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const c = animate(from, to, { duration: 1.6, delay: 0.2, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, from, to]);

  return <span ref={ref} className="tabular-nums">{val}{suffix}</span>;
}

const WHAT_YOU_SELL = [
  { icon: Globe2, label: 'Sites & Landing Pages' },
  { icon: Rocket, label: 'Sistemas web & ERPs' },
  { icon: MessagesSquare, label: 'Automações de WhatsApp' },
];

const PROFILE = [
  { icon: MessagesSquare, title: 'Boa de conversa', desc: 'Você gosta de gente, sabe ouvir e transformar necessidade em proposta.' },
  { icon: Target, title: 'Foco em resultado', desc: 'Comissão alta é pra quem gosta de meta. Quanto mais você vende, mais você ganha.' },
  { icon: Sparkles, title: 'Não precisa ser dev', desc: 'A parte técnica é com a gente. Você vende, a Vraxen constrói e entrega.' },
];

const STEPS = [
  { n: '01', title: 'Você prospecta e conversa', desc: 'Encontra empresas que precisam de site ou sistema e apresenta a Vraxen.' },
  { n: '02', title: 'A gente monta a proposta', desc: 'Você traz o cliente, nosso time cuida do escopo, do orçamento e da entrega.' },
  { n: '03', title: 'Fechou, você comissiona', desc: 'A cada projeto vendido, você recebe de 25% a 45% do lucro. Simples assim.' },
];

export function CareersContent() {
  return (
    <>
      {/* ── Hero da vaga ── */}
      <section className="relative overflow-hidden border-b border-ghost/[0.06]">
        {/* Atmosfera vinotinto/vermelho */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 0%, rgb(var(--wine) / 0.30) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 80% 90%, rgb(var(--red) / 0.08) 0%, transparent 65%)',
          }}
        />
        <div className="container relative z-10 pt-[140px] pb-20 md:pb-28 flex flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-red/30 bg-red/[0.08] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-red mb-7"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-red opacity-70" style={{ animation: 'scroll-pulse 1.5s ease-in-out infinite' }} />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red" />
            </span>
            Vaga aberta, comece agora
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="font-display font-light text-paper max-w-[16ch]"
            style={{ fontSize: 'clamp(2.4rem, 7vw, 5.5rem)', lineHeight: 0.98, letterSpacing: '-0.02em' }}
          >
            Venda sistemas.{' '}
            <em className="italic text-red">
              Ganhe de verdade.
            </em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="font-sans text-paper-dim mt-6 max-w-[600px] leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)' }}
          >
            A Vraxen está buscando um(a) vendedor(a) de sistemas e sistemas web para crescer com a gente.
            Trabalho remoto, sem teto de ganho e comissão de gente grande.
          </motion.p>

          {/* Comissão em destaque */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
            className="mt-12 flex flex-col items-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-soft/50 mb-2">
              Você leva
            </p>
            <div
              className="font-display font-light leading-none flex items-end justify-center max-w-full flex-nowrap whitespace-nowrap"
              style={{ fontSize: 'clamp(2.6rem, 13vw, 11rem)' }}
            >
              <span className="text-paper"><CountUp from={0} to={25} /></span>
              <span className="text-red mx-1.5 md:mx-4" style={{ fontSize: '0.5em' }}>a</span>
              <span
                style={{
                  background: 'linear-gradient(120deg, #EF0606, rgb(var(--wine-soft)))',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                <CountUp from={0} to={45} suffix="%" />
              </span>
            </div>
            <p className="font-sans text-paper-dim mt-3 text-sm md:text-base">
              do lucro de cada projeto que você vender.
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
            className="mt-12"
          >
            <a
              href={waLink(APPLY_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Quero me candidatar pelo WhatsApp"
              className="inline-flex items-center gap-3 rounded-full bg-red text-paper font-sans text-base font-medium px-9 py-4 hover:bg-red-deep transition-colors duration-300 active:scale-[0.98]"
              style={{ boxShadow: '0 0 50px rgb(var(--red) / 0.35)' }}
            >
              Quero me candidatar
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── Como funciona ── */}
      <section className="section border-b border-ghost/[0.06]">
        <div className="container">
          <div className="text-center mb-14">
            <p className="section-label mb-4">COMO FUNCIONA</p>
            <h2 className="font-display font-light text-paper" style={{ fontSize: 'var(--fs-h2)' }}>
              Três passos até a sua comissão.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ghost/[0.05]">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                className="bg-ink p-8 group hover:bg-ink-2 transition-colors duration-500"
              >
                <span className="font-display text-5xl font-light text-red/30 group-hover:text-red/60 transition-colors duration-500">
                  {s.n}
                </span>
                <h3 className="font-display text-xl font-light text-paper mt-4 mb-3">{s.title}</h3>
                <p className="font-sans text-sm text-paper-dim leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── O que você vende + Perfil ── */}
      <section className="section border-b border-ghost/[0.06]">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* O que vende */}
          <div className="lg:col-span-5">
            <p className="section-label mb-6">O QUE VOCÊ VENDE</p>
            <div className="flex flex-col gap-3">
              {WHAT_YOU_SELL.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-8% 0px' }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
                  className="flex items-center gap-4 border border-ghost/[0.07] bg-ghost/[0.02] px-5 py-4 hover:border-red/25 transition-colors duration-300"
                >
                  <span className="w-10 h-10 rounded-full border border-red/25 bg-red/[0.06] flex items-center justify-center shrink-0">
                    <item.icon size={17} className="text-red" />
                  </span>
                  <span className="font-sans text-paper">{item.label}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3 text-paper-soft/60">
              <HandCoins size={16} className="text-red shrink-0" />
              <p className="font-sans text-sm">
                Ticket alto: sistemas e ERPs rendem comissões muito maiores que produtos comuns.
              </p>
            </div>
          </div>

          {/* Perfil */}
          <div className="lg:col-span-7">
            <p className="section-label mb-6">O PERFIL QUE BUSCAMOS</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-ghost/[0.05]">
              {PROFILE.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-8% 0px' }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                  className="bg-ink p-6"
                >
                  <span className="w-11 h-11 rounded-full border border-ghost/[0.08] flex items-center justify-center mb-4">
                    <p.icon size={18} className="text-paper-soft" />
                  </span>
                  <h3 className="font-display text-lg font-light text-paper mb-2">{p.title}</h3>
                  <p className="font-sans text-sm text-paper-dim leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="section relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 100%, rgb(var(--wine) / 0.28) 0%, transparent 65%)' }}
        />
        <div className="container relative z-10 text-center">
          <TrendingUp size={32} className="text-red mx-auto mb-6" strokeWidth={1.2} />
          <h2 className="font-display font-light text-paper mb-5" style={{ fontSize: 'var(--fs-h2)' }}>
            Bora crescer junto<span className="text-red">?</span>
          </h2>
          <p className="font-sans text-paper-dim max-w-[48ch] mx-auto mb-9" style={{ fontSize: 'var(--fs-lead)' }}>
            Chama a gente no WhatsApp, conta um pouco de você e da sua experiência com vendas.
            A conversa é rápida e sem enrolação.
          </p>
          <a
            href={waLink(APPLY_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Candidatar-se pelo WhatsApp"
            className="inline-flex items-center gap-3 rounded-full bg-red text-paper font-sans text-base font-medium px-9 py-4 hover:bg-red-deep transition-colors duration-300 active:scale-[0.98]"
            style={{ boxShadow: '0 0 50px rgb(var(--red) / 0.35)' }}
          >
            Quero me candidatar
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
