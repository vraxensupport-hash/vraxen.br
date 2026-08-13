'use client';

import { motion, AnimatePresence } from 'motion/react';
import { useMemo, useState } from 'react';
import { waLink } from '@/config/site';
import { cn } from '@/lib/utils';
import { Globe, LayoutDashboard, Bot, Sparkles, Check, ArrowRight, ArrowLeft, MessageCircle } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Dados do configurador (nenhum preço, só escopo) ─────────────── */
type TypeId = 'site' | 'sistema' | 'automacao' | 'combo';

const TYPES: { id: TypeId; label: string; desc: string; icon: typeof Globe }[] = [
  { id: 'site',      label: 'Site / Landing', desc: 'Presença profissional que converte', icon: Globe },
  { id: 'sistema',   label: 'Sistema Web',    desc: 'ERP, painel ou app sob medida',      icon: LayoutDashboard },
  { id: 'automacao', label: 'Automação',      desc: 'WhatsApp e processos no automático', icon: Bot },
  { id: 'combo',     label: 'Combo',          desc: 'Mais de um dos acima, integrados',   icon: Sparkles },
];

const FEATURES: Record<TypeId, string[]> = {
  site: [
    'Design exclusivo', 'Blog / Notícias', 'Loja / Checkout', 'Agendamento online',
    'Multi-idioma', 'SEO avançado', 'Integração com WhatsApp', 'Área de membros',
  ],
  sistema: [
    'Dashboard / Relatórios', 'Cadastro de clientes (CRM)', 'Controle de estoque',
    'Financeiro', 'Múltiplos usuários e permissões', 'Emissão de documentos',
    'App / versão mobile', 'Integração com sistemas atuais',
  ],
  automacao: [
    'Atendimento no WhatsApp', 'Respostas automáticas', 'Disparo de mensagens',
    'Captação de leads', 'Integração com CRM', 'Relatórios de conversa',
    'Agendamento automático', 'Cobrança e lembretes',
  ],
  combo: [
    'Site + Sistema', 'Site + Automação', 'Sistema + Automação',
    'Tudo integrado', 'Design exclusivo', 'Dashboard / Relatórios',
    'Atendimento no WhatsApp', 'Multi-idioma',
  ],
};

const TIMELINES = ['O quanto antes', 'Nas próximas semanas', 'Ainda planejando', 'Sem pressa'];

const STEPS = ['Tipo', 'Recursos', 'Prazo', 'Envio'] as const;

export function ProjectConfigurator() {
  const [step, setStep] = useState(0);
  const [type, setType] = useState<TypeId | null>(null);
  const [features, setFeatures] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [note, setNote] = useState('');

  const canNext =
    (step === 0 && type !== null) ||
    (step === 1 && features.length > 0) ||
    (step === 2 && timeline !== null) ||
    step === 3;

  const toggleFeature = (f: string) =>
    setFeatures((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));

  const typeLabel = TYPES.find((t) => t.id === type)?.label ?? '';

  const message = useMemo(() => {
    const lines = [
      'Olá, Vraxen! Montei meu projeto no site e quero um orçamento sob medida:',
      '',
      `• Tipo: ${typeLabel}`,
      `• Recursos: ${features.length ? features.join(', ') : 'a definir com vocês'}`,
      `• Prazo: ${timeline ?? 'a combinar'}`,
    ];
    if (note.trim()) lines.push(`• Observações: ${note.trim()}`);
    lines.push('', 'Podem me passar os próximos passos?');
    return lines.join('\n');
  }, [typeLabel, features, timeline, note]);

  const goNext = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <section id="configurador" className="section border-b border-white/[0.06] overflow-hidden">
      <div className="container">
        {/* Cabeçalho */}
        <div className="max-w-[46ch] mb-12 lg:mb-16">
          <p className="section-label mb-4">MONTE SEU PROJETO</p>
          <h2 className="font-display font-light text-paper leading-tight mb-5" style={{ fontSize: 'var(--fs-h2)' }}>
            Monte seu projeto em{' '}
            <span style={{ color: 'rgb(var(--red))' }}>1 minuto.</span>
          </h2>
          <p className="font-sans text-paper-dim leading-relaxed" style={{ fontSize: 'var(--fs-lead)' }}>
            Responda três perguntas rápidas e a gente já chega no WhatsApp com o seu escopo em mãos.
            Sem formulário chato, sem compromisso.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-14 items-start">
          {/* ── Painel do wizard ── */}
          <div className="relative border border-white/[0.08] bg-ink-2 p-6 sm:p-10 min-h-[420px] flex flex-col">
            {/* Progresso */}
            <div className="flex items-center gap-2 mb-8">
              {STEPS.map((label, i) => (
                <div key={label} className="flex-1">
                  <div
                    className={cn(
                      'h-[3px] rounded-full transition-colors duration-500',
                      i <= step ? 'bg-red' : 'bg-white/10'
                    )}
                  />
                  <span
                    className={cn(
                      'mt-2 block font-mono text-[10px] uppercase tracking-widest transition-colors duration-500',
                      i === step ? 'text-paper' : 'text-paper-soft/50'
                    )}
                  >
                    {String(i + 1).padStart(2, '0')} {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex-1">
              <AnimatePresence mode="wait">
                {/* Passo 1, tipo */}
                {step === 0 && (
                  <motion.div
                    key="s0"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <p className="font-sans text-paper-dim mb-6">O que você precisa?</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {TYPES.map((t) => {
                        const Icon = t.icon;
                        const active = type === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              setType(t.id);
                              setFeatures([]);
                            }}
                            className={cn(
                              'group text-left p-5 border transition duration-300 active:scale-[0.98]',
                              active
                                ? 'border-red bg-red/[0.06] shadow-[0_20px_60px_-24px_rgb(239_6_6_/_0.5)]'
                                : 'border-white/[0.08] hover:border-white/25'
                            )}
                          >
                            <Icon
                              className={cn('w-6 h-6 mb-3 transition-colors', active ? 'text-red' : 'text-paper-soft')}
                              strokeWidth={1.5}
                            />
                            <p className="font-sans font-semibold text-paper mb-1">{t.label}</p>
                            <p className="font-sans text-sm text-paper-soft leading-snug">{t.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Passo 2, recursos */}
                {step === 1 && type && (
                  <motion.div
                    key="s1"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <p className="font-sans text-paper-dim mb-6">
                      Marque o que faz sentido. <span className="text-paper-soft">(pode escolher vários)</span>
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {FEATURES[type].map((f) => {
                        const active = features.includes(f);
                        return (
                          <button
                            key={f}
                            type="button"
                            onClick={() => toggleFeature(f)}
                            className={cn(
                              'inline-flex items-center gap-2 px-4 py-2.5 border font-sans text-sm transition duration-200 active:scale-[0.97]',
                              active
                                ? 'border-red bg-red text-paper'
                                : 'border-white/[0.1] text-paper-dim hover:border-white/30'
                            )}
                          >
                            {active && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                            {f}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Passo 3, prazo */}
                {step === 2 && (
                  <motion.div
                    key="s2"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <p className="font-sans text-paper-dim mb-6">Para quando você quer isso no ar?</p>
                    <div className="grid sm:grid-cols-2 gap-3 mb-8">
                      {TIMELINES.map((t) => {
                        const active = timeline === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTimeline(t)}
                            className={cn(
                              'text-left px-5 py-4 border font-sans transition duration-200 active:scale-[0.98]',
                              active ? 'border-red bg-red/[0.06] text-paper' : 'border-white/[0.08] text-paper-dim hover:border-white/25'
                            )}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                    <label className="block font-mono text-[11px] uppercase tracking-widest text-paper-soft mb-3">
                      Quer contar mais? (opcional)
                    </label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      rows={3}
                      placeholder="Ex.: já tenho a marca pronta, quero algo parecido com..."
                      className="w-full bg-ink border border-white/[0.1] p-4 font-sans text-sm text-paper placeholder:text-paper-soft/50 focus:border-red focus:outline-none transition-colors resize-none"
                    />
                  </motion.div>
                )}

                {/* Passo 4, resumo + envio */}
                {step === 3 && (
                  <motion.div
                    key="s3"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <p className="font-sans text-paper-dim mb-6">Tudo certo? É só isso:</p>
                    <ul className="space-y-4">
                      <SummaryRow label="Tipo" value={typeLabel} />
                      <SummaryRow label="Recursos" value={features.length ? features.join(', ') : 'a definir'} />
                      <SummaryRow label="Prazo" value={timeline ?? 'a combinar'} />
                      {note.trim() && <SummaryRow label="Observações" value={note.trim()} />}
                    </ul>
                    <div className="mt-8 flex items-start gap-2.5 text-paper-soft">
                      <MessageCircle className="w-4 h-4 mt-0.5 shrink-0 text-red" strokeWidth={1.5} />
                      <p className="font-sans text-sm leading-relaxed">
                        Ao enviar, a gente já abre uma conversa no WhatsApp com esse resumo preenchido.
                        O orçamento é sob medida, feito depois de entender seu projeto.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navegação */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/[0.06]">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 0}
                className={cn(
                  'inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest transition-opacity',
                  step === 0 ? 'opacity-0 pointer-events-none' : 'text-paper-soft hover:text-paper'
                )}
              >
                <ArrowLeft className="w-4 h-4" /> Voltar
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={!canNext}
                  className={cn(
                    'inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-7 py-3.5 transition duration-300 active:scale-[0.98]',
                    canNext ? 'bg-red text-paper hover:bg-red-deep' : 'bg-white/[0.06] text-paper-soft/50 cursor-not-allowed'
                  )}
                >
                  Continuar <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href={waLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enviar meu projeto pelo WhatsApp"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest bg-red text-paper px-7 py-3.5 hover:bg-red-deep transition duration-300 active:scale-[0.98]"
                >
                  Enviar no WhatsApp <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* ── Coluna lateral, resumo vivo ── */}
          <aside className="hidden lg:block sticky top-24 border border-white/[0.08] bg-gradient-to-b from-[rgb(var(--wine)/0.18)] to-ink-2 p-8">
            <p className="section-label mb-6">SEU PROJETO</p>
            <LivePreview typeLabel={typeLabel} features={features} timeline={timeline} />
            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <p className="font-mono text-[10px] uppercase tracking-widest text-paper-soft mb-2">Como funciona o valor</p>
              <p className="font-sans text-sm text-paper-dim leading-relaxed">
                Cada projeto é único, então o orçamento é sob medida. Nada de pacote pronto: você paga pelo que precisa.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 border-b border-white/[0.06] pb-4">
      <span className="font-mono text-[10px] uppercase tracking-widest text-paper-soft w-28 shrink-0">{label}</span>
      <span className="font-sans text-paper">{value}</span>
    </li>
  );
}

function LivePreview({
  typeLabel,
  features,
  timeline,
}: {
  typeLabel: string;
  features: string[];
  timeline: string | null;
}) {
  const empty = !typeLabel && features.length === 0 && !timeline;
  if (empty) {
    return (
      <p className="font-sans text-sm text-paper-soft leading-relaxed">
        Vá respondendo ao lado e seu projeto aparece aqui, montado em tempo real.
      </p>
    );
  }
  return (
    <div className="space-y-5">
      {typeLabel && (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-paper-soft mb-1">Tipo</p>
          <p className="font-display text-2xl font-light text-paper">{typeLabel}</p>
        </div>
      )}
      {features.length > 0 && (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-paper-soft mb-2">Recursos</p>
          <div className="flex flex-wrap gap-1.5">
            {features.map((f) => (
              <span key={f} className="inline-block px-2.5 py-1 text-[11px] font-sans text-paper-dim border border-white/[0.1]">
                {f}
              </span>
            ))}
          </div>
        </div>
      )}
      {timeline && (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-paper-soft mb-1">Prazo</p>
          <p className="font-sans text-paper-dim">{timeline}</p>
        </div>
      )}
    </div>
  );
}
