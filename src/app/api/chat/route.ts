import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { SYSTEM_PROMPT } from '@/lib/chat-knowledge';

/* ────────────────────────────────────────────────────────────
   Chatbot com IA.

   A base de conhecimento vem de src/lib/chat-knowledge.ts, que é montada a
   partir dos próprios arquivos de conteúdo do site. Não há segunda cópia do
   conteúdo para desatualizar.

   Sem ANTHROPIC_API_KEY configurada a rota devolve 503 com um motivo, e o
   Chatbot cai no fluxo de botões que já existe. O site não quebra.
   ──────────────────────────────────────────────────────────── */

const MODEL = 'claude-opus-5';

const bodySchema = z.object({
  message: z.string().min(1).max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(4000),
      })
    )
    .max(20)
    .default([]),
});

/* Limite por IP em memória. O endpoint chama uma API paga e fica aberto na
   internet: sem isto, uma pessoa com um laço de repetição queima o crédito
   da conta em minutos. Em memória basta para uma instância; com várias
   instâncias na Vercel, trocar por Upstash/Redis. */
const JANELA_MS = 60_000;
const LIMITE_POR_JANELA = 12;
const acessos = new Map<string, { contagem: number; reinicioEm: number }>();

function excedeuLimite(ip: string): boolean {
  const agora = Date.now();
  const atual = acessos.get(ip);

  if (!atual || agora > atual.reinicioEm) {
    acessos.set(ip, { contagem: 1, reinicioEm: agora + JANELA_MS });
    // Varre entradas vencidas de vez em quando, para o Map não crescer sem fim.
    // forEach em vez de for..of: o target do tsconfig não permite iterar Map.
    if (acessos.size > 5000) {
      acessos.forEach((valor, chave) => {
        if (agora > valor.reinicioEm) acessos.delete(chave);
      });
    }
    return false;
  }

  atual.contagem += 1;
  return atual.contagem > LIMITE_POR_JANELA;
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error('[API /chat] ANTHROPIC_API_KEY nao configurada.');
    return NextResponse.json(
      { error: 'ia_nao_configurada' },
      { status: 503 }
    );
  }

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'desconhecido';

  if (excedeuLimite(ip)) {
    return NextResponse.json({ error: 'muitas_mensagens' }, { status: 429 });
  }

  let dados: z.infer<typeof bodySchema>;
  try {
    dados = bodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: 'requisicao_invalida' }, { status: 400 });
  }

  try {
    const client = new Anthropic({ apiKey });

    const response = await client.beta.messages.create({
      model: MODEL,
      /* Resposta de chat é curta de propósito: 2 a 4 frases. */
      max_tokens: 1024,
      /* Pensamento ligado com esforço baixo, e não desligado: em esforço
         baixo o custo e a latência já caem, e desligar o pensamento no
         Opus 5 tem dois efeitos conhecidos (vazamento de tags <thinking> no
         texto visível e chamadas de ferramenta escritas como texto). */
      thinking: { type: 'adaptive' },
      output_config: { effort: 'low' },
      /* O prompt de sistema é estável entre requisições, então vale cache:
         a partir da segunda mensagem ele custa cerca de 10% do preço. */
      system: [
        {
          type: 'text',
          text: SYSTEM_PROMPT,
          cache_control: { type: 'ephemeral' },
        },
      ],
      /* Se um classificador recusar, a resposta é servida por outro modelo em
         vez de voltar vazia para o visitante. */
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      messages: [
        ...dados.history.map((m) => ({ role: m.role, content: m.content })),
        { role: 'user' as const, content: dados.message },
      ],
    });

    if (response.stop_reason === 'refusal') {
      console.warn('[API /chat] recusa:', response.stop_details);
      return NextResponse.json({
        reply:
          'Essa eu prefiro não responder por aqui. Me chama no WhatsApp que a gente conversa direito.',
      });
    }

    /* content é uma união: blocos de pensamento vêm junto e não têm texto. */
    const texto = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === 'text')
      .map((b) => b.text)
      .join('\n')
      .trim();

    if (!texto) {
      return NextResponse.json({ error: 'resposta_vazia' }, { status: 502 });
    }

    return NextResponse.json({ reply: texto });
  } catch (err) {
    /* Cadeia do mais específico para o mais geral: o que é tentável de novo
       (429, 5xx, rede) precisa ser distinguido do que não é (400, 401). */
    if (err instanceof Anthropic.RateLimitError) {
      console.warn('[API /chat] rate limit da Anthropic');
      return NextResponse.json({ error: 'ia_ocupada' }, { status: 429 });
    }
    if (err instanceof Anthropic.AuthenticationError) {
      console.error('[API /chat] chave da Anthropic invalida');
      return NextResponse.json({ error: 'ia_nao_configurada' }, { status: 503 });
    }
    if (err instanceof Anthropic.APIConnectionError) {
      console.error('[API /chat] falha de conexao com a Anthropic:', err.message);
      return NextResponse.json({ error: 'ia_indisponivel' }, { status: 503 });
    }
    if (err instanceof Anthropic.APIError) {
      console.error('[API /chat] erro da Anthropic:', err.status, err.message);
      return NextResponse.json({ error: 'ia_indisponivel' }, { status: 502 });
    }

    console.error('[API /chat] erro inesperado:', err);
    return NextResponse.json({ error: 'erro_interno' }, { status: 500 });
  }
}
