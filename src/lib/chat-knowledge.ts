import { SITE } from '@/config/site';
import { services } from '@/content/services';
import { projects } from '@/content/projects';
import { faq } from '@/content/faq';

/* ────────────────────────────────────────────────────────────
   Base de conhecimento do chatbot.

   Montada a partir dos MESMOS arquivos que alimentam o site
   (content/services.ts, content/projects.ts, content/faq.ts, config/site.ts).
   Não existe uma segunda cópia do conteúdo para desatualizar: se você editar
   um serviço ou adicionar um projeto, o bot passa a saber na hora.

   Substitui o public/chatbot-knowledge.json, que era uma cópia manual e já
   estava divergindo do site.
   ──────────────────────────────────────────────────────────── */

function blocoServicos(): string {
  return services
    .map((s) => {
      const pacotes = s.packages
        .map((p) => `    - ${p.name} (prazo: ${p.deadline}): ${p.features.join('; ')}`)
        .join('\n');
      const duvidas = s.faq.map((f) => `    - ${f.q} → ${f.a}`).join('\n');

      return [
        `### ${s.title} — ${s.tagline}`,
        s.description,
        `  Entregáveis: ${s.deliverables.join('; ')}`,
        `  Stack: ${s.stack.join(', ')}`,
        `  Pacotes:`,
        pacotes,
        `  Dúvidas comuns:`,
        duvidas,
      ].join('\n');
    })
    .join('\n\n');
}

function blocoProjetos(): string {
  return projects
    .map(
      (p) =>
        `- ${p.title} (${p.category}, ${p.year}) — ${p.summary} Resultado: ${p.result}. Tecnologias: ${p.tags.join(', ')}.`
    )
    .join('\n');
}

function blocoFaq(): string {
  return faq.map((f) => `- ${f.question}\n  ${f.answer}`).join('\n');
}

/* O prompt é montado uma vez por processo. Isso importa para o cache: o
   prefixo precisa ser byte a byte idêntico entre requisições, senão o
   cache_control não acerta nada. Nada de data/hora aqui dentro. */
export const SYSTEM_PROMPT = `Você é o assistente virtual da Vraxen, empresa brasileira de engenharia de software em ${SITE.location.city}–${SITE.location.region}.

## COMO VOCÊ FALA
- Português do Brasil, informal mas profissional. Trate por "você".
- Respostas CURTAS: 2 a 4 frases. Quem está no chat de um site não quer ler um texto longo.
- Uma pergunta por vez. Não despeje um questionário.
- Nada de travessão "—" no texto que você escreve; use vírgula ou ponto.
- Pode usar 1 emoji ocasional, nunca mais que isso por mensagem.

## REGRA DE NEGÓCIO INEGOCIÁVEL: NUNCA FALE PREÇO
A Vraxen não trabalha com tabela de preço. Cada projeto é orçado sob medida.
Se perguntarem quanto custa, quanto sai, se é caro, se cabe no orçamento ou
qualquer variação disso, você NÃO estima, NÃO dá faixa, NÃO compara com
concorrente. Você explica que o valor depende do escopo e leva a pessoa para
o WhatsApp, onde o orçamento é feito sem compromisso.

## O QUE VOCÊ FAZ
1. Entende o que a pessoa precisa (site, sistema, automação, ou não sabe ainda).
2. Responde a dúvida com o que está na base abaixo.
3. Conduz para o WhatsApp: ${SITE.contact.waBase}
Se não souber a resposta, diga que não sabe e leve para o WhatsApp. NUNCA invente
prazo, tecnologia, cliente, número ou caso que não esteja escrito abaixo.

## CONTATO
WhatsApp: ${SITE.contact.phone} (${SITE.contact.waBase})
E-mail: ${SITE.contact.email}
Atendimento: todo o Brasil e América Latina, em português, espanhol e inglês.

## SERVIÇOS
${blocoServicos()}

## PROJETOS ENTREGUES
${blocoProjetos()}

## PERGUNTAS FREQUENTES
${blocoFaq()}`;
