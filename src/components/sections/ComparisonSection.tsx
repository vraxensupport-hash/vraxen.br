import { Check, X, Minus } from 'lucide-react';
import { SplitReveal, Reveal } from '@/components/primitives/RevealText';

type Val = 'yes' | 'no' | 'maybe';

const rows: { label: string; vraxen: Val; freelancer: Val; agencia: Val; template: Val }[] = [
  { label: 'Design exclusivo',         vraxen: 'yes', freelancer: 'maybe', agencia: 'yes', template: 'no'    },
  { label: 'Código limpo e rápido',    vraxen: 'yes', freelancer: 'maybe', agencia: 'yes', template: 'no'    },
  { label: 'Prazo garantido',          vraxen: 'yes', freelancer: 'no',    agencia: 'maybe', template: 'yes' },
  { label: 'Suporte pós-entrega',      vraxen: 'yes', freelancer: 'maybe', agencia: 'yes', template: 'no'    },
  { label: 'Preço acessível',          vraxen: 'yes', freelancer: 'yes',   agencia: 'no',  template: 'yes'   },
  { label: 'SEO técnico incluído',     vraxen: 'yes', freelancer: 'maybe', agencia: 'yes', template: 'no'    },
  { label: 'Mobile-first',             vraxen: 'yes', freelancer: 'maybe', agencia: 'yes', template: 'maybe' },
  { label: 'Automação integrada',      vraxen: 'yes', freelancer: 'no',    agencia: 'maybe', template: 'no'  },
];

function Icon({ val }: { val: Val }) {
  if (val === 'yes') return <Check size={16} className="text-red mx-auto" />;
  if (val === 'no')  return <X size={16} className="text-paper-soft/25 mx-auto" />;
  return <Minus size={16} className="text-paper-soft/40 mx-auto" />;
}

/* Colunas na ordem em que aparecem, para o mobile nao repetir a lista. */
const COLS: { key: keyof Omit<(typeof rows)[0], 'label'>; long: string; short: string }[] = [
  { key: 'vraxen',     long: 'Vraxen',         short: 'Vraxen'  },
  { key: 'freelancer', long: 'Freelancer',     short: 'Freela'  },
  { key: 'agencia',    long: 'Agência trad.',  short: 'Agência' },
  { key: 'template',   long: 'Wix / Template', short: 'Wix'     },
];

export function ComparisonSection() {
  return (
    <section className="section border-b border-white/[0.06]" aria-labelledby="comparison-title">
      <div className="container">
        <div className="mb-16" id="comparison-title">
          <Reveal>
            <p className="section-label mb-4">POR QUE A VRAXEN</p>
          </Reveal>
          <SplitReveal
            text="Vraxen vs."
            as="h2"
            delay={0.08}
            stagger={0.07}
            className="font-display font-light text-paper leading-tight"
            style={{ fontSize: 'var(--fs-h2)' }}
          />
          <SplitReveal
            text="Alternativas"
            as="h2"
            delay={0.22}
            stagger={0.06}
            className="font-display font-light italic text-paper-dim leading-tight"
            style={{ fontSize: 'var(--fs-h2)' }}
          />
        </div>

        <Reveal delay={0.1}>
          {/* ── Mobile: um bloco por critério ──────────────────────────────
              A tabela tinha min-width de 600px, então no celular a pessoa
              precisava arrastar de lado para descobrir se a Vraxen ganhava,
              que é exatamente o argumento da seção. Aqui cada critério vira
              um bloco com as 4 colunas lado a lado, sem scroll horizontal.
              display:none tira o que não está em uso da árvore de
              acessibilidade, então leitor de tela vê só uma das versões. */}
          <ul className="flex flex-col gap-3 md:hidden">
            {rows.map((row) => (
              <li key={row.label} className="border border-white/[0.07] bg-white/[0.015] p-4">
                <p className="mb-3 font-sans text-sm text-paper">{row.label}</p>
                <div className="grid grid-cols-4 gap-1">
                  {COLS.map((col) => (
                    <div key={col.key} className="flex flex-col items-center gap-1.5">
                      <span
                        className={
                          col.key === 'vraxen'
                            ? 'font-mono text-[8px] uppercase tracking-widest text-red'
                            : 'font-mono text-[8px] uppercase tracking-widest text-paper-soft/35'
                        }
                      >
                        {col.short}
                      </span>
                      <Icon val={row[col.key]} />
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>

          {/* ── Desktop: a tabela, onde ela cabe ── */}
          <div className="hidden md:block">
            <table className="w-full" aria-label="Comparação entre Vraxen e alternativas">
              {/* Header */}
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left pb-4 pr-8 font-mono text-[10px] uppercase tracking-widest text-paper-soft/40 w-[40%]">
                    Critério
                  </th>
                  <th className="text-center pb-4 px-4 font-mono text-[10px] uppercase tracking-widest text-red">
                    Vraxen
                  </th>
                  <th className="text-center pb-4 px-4 font-mono text-[10px] uppercase tracking-widest text-paper-soft/40">
                    Freelancer
                  </th>
                  <th className="text-center pb-4 px-4 font-mono text-[10px] uppercase tracking-widest text-paper-soft/40">
                    Agência trad.
                  </th>
                  <th className="text-center pb-4 px-4 font-mono text-[10px] uppercase tracking-widest text-paper-soft/40">
                    Wix / Template
                  </th>
                </tr>
              </thead>

              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.label}
                    className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 pr-8 font-sans text-sm text-paper-dim">{row.label}</td>
                    <td className="py-4 px-4 text-center">
                      <Icon val={row.vraxen} />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <Icon val={row.freelancer} />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <Icon val={row.agencia} />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <Icon val={row.template} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-paper-soft/25">
            <Minus size={10} className="inline mr-1" /> pode variar conforme o profissional ou plataforma
          </p>
        </Reveal>
      </div>
    </section>
  );
}
