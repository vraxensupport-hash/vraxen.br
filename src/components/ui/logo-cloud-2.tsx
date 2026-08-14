import { Plus, MessageSquare, Webhook } from 'lucide-react';
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiSupabase,
  SiPostgresql,
  SiVercel,
  SiNetlify,
  SiN8N,
  SiMake,
  SiZapier,
  SiFigma,
} from 'react-icons/si';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────────
   Grade da stack (logo-cloud-2).

   DO COMPONENTE DE REFERÊNCIA VEIO: a grade de 2 colunas no celular e 4 no
   desktop, as células divididas por fio, o xadrez de fundo e o "+" nos
   cruzamentos, que é a assinatura do desenho.

   O QUE NÃO VEIO, E POR QUÊ

   1. Os logos. O original busca oito SVGs de https://svgl.app em runtime —
      oito requisições a um serviço de terceiro só para desenhar a seção. Se
      o svgl sair do ar ou trocar um caminho, a seção fica vazia e ninguém
      fica sabendo. Aqui os ícones vêm do react-icons, que já estava no
      projeto e é empacotado junto: zero requisição, zero dependência de
      terceiro em runtime.

   2. Os tokens. bg-secondary, bg-background, text-muted-foreground e o
      `border` sem cor são do shadcn e NENHUM existe no tailwind.config
      daqui. Classe que não existe no Tailwind não dá erro, ela some — a
      grade sairia sem fio nenhum e sem xadrez. Está tudo em token da marca.

   3. `dark:brightness-0 dark:invert` nos logos. Só funciona com wordmark
      preto em PNG/SVG achatado; nossos ícones são glifos que já herdam
      currentColor.

   4. A lista de empresas (Nvidia, OpenAI, Turso, Clerk...). Esta seção diz o
      que a Vraxen usa, então a lista é a stack real do projeto.

   O xadrez sai de nth-child no globals.css e não de classe por célula: a
   paridade muda entre 2 e 4 colunas, e o original resolvia isso escrevendo
   à mão um conjunto de classes diferente em cada um dos oito cards. Com
   nth-child a regra é uma só e continua valendo se a lista crescer.
   ──────────────────────────────────────────────────────────── */

type Tech = { nome: string; icone: React.ReactNode; cor: string };

const COLUNAS_DESKTOP = 4;

/* 16 tecnologias em 4 colunas: fecha 4x4 sem célula sobrando. Saíram HTML5 e
   CSS3 da lista antiga, que num grid ao lado de React e Next.js soam a
   preenchimento — estão implícitos em tudo que ficou.

   A ordem segue o fluxo do trabalho: linguagem, framework, backend, infra,
   automação, design. Não é alfabética nem aleatória. */
const STACK: Tech[] = [
  { nome: 'JavaScript', icone: <SiJavascript />, cor: '#f7df1e' },
  { nome: 'TypeScript', icone: <SiTypescript />, cor: '#3178c6' },
  { nome: 'React', icone: <SiReact />, cor: '#61dafb' },
  { nome: 'Next.js', icone: <SiNextdotjs />, cor: '#ffffff' },

  { nome: 'Tailwind', icone: <SiTailwindcss />, cor: '#06b6d4' },
  { nome: 'Node.js', icone: <SiNodedotjs />, cor: '#339933' },
  { nome: 'Supabase', icone: <SiSupabase />, cor: '#3ecf8e' },
  { nome: 'PostgreSQL', icone: <SiPostgresql />, cor: '#4169e1' },

  { nome: 'Vercel', icone: <SiVercel />, cor: '#ffffff' },
  { nome: 'Netlify', icone: <SiNetlify />, cor: '#00c7b7' },
  { nome: 'n8n', icone: <SiN8N />, cor: '#ea4b71' },
  { nome: 'Make', icone: <SiMake />, cor: '#6d4aff' },

  { nome: 'Zapier', icone: <SiZapier />, cor: '#ff4a00' },
  { nome: 'WhatsApp', icone: <MessageSquare />, cor: '#25d366' },
  { nome: 'Webhooks', icone: <Webhook />, cor: '#a0aec0' },
  { nome: 'Figma', icone: <SiFigma />, cor: '#f24e1e' },
];

/* O contador da seção lia 18 cravado. Agora sai daqui, então a grade e o
   número nunca mais divergem. */
export const TOTAL_STACK = STACK.length;

export function LogoCloud({ className }: { className?: string }) {
  const ultimaLinha = Math.floor((STACK.length - 1) / COLUNAS_DESKTOP);

  return (
    <div
      className={cn(
        'vx-stack relative grid grid-cols-2 border-y border-ghost/[0.10] md:grid-cols-4',
        className
      )}
    >
      {STACK.map((tech, i) => {
        /* O "+" marca cruzamento, então não vai em quem está na borda: sem
           isso sobra meio sinal pendurado fora da grade. */
        const naUltimaColuna = i % COLUNAS_DESKTOP === COLUNAS_DESKTOP - 1;
        const naUltimaLinha = Math.floor(i / COLUNAS_DESKTOP) === ultimaLinha;
        const temCruzamento = !naUltimaColuna && !naUltimaLinha;

        return (
          <div
            key={tech.nome}
            className={cn(
              'group relative flex flex-col items-center justify-center gap-3 px-4 py-9 md:p-10',
              'border-ghost/[0.10]',
              /* No celular são 2 colunas: só quem é par leva fio à direita.
                 No desktop são 4, e aí quem é múltiplo de 4 fica sem. */
              i % 2 === 0 ? 'border-r' : 'md:border-r',
              naUltimaColuna && 'md:border-r-0',
              'border-b md:border-b',
              naUltimaLinha && 'md:border-b-0'
            )}
          >
            <span
              className="text-[1.6rem] leading-none text-paper-soft transition-colors duration-300 group-hover:text-[color:var(--cor-tech)] md:text-[1.9rem]"
              style={{ ['--cor-tech' as string]: tech.cor }}
              aria-hidden="true"
            >
              {tech.icone}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-soft/60">
              {tech.nome}
            </span>

            {temCruzamento && (
              <Plus
                aria-hidden="true"
                strokeWidth={1}
                className="absolute -bottom-[12.5px] -right-[12.5px] z-10 hidden size-6 text-ghost/25 md:block"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default LogoCloud;
