import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactSchema, type FormData } from '@/lib/contact-schema';
import { SITE } from '@/config/site';

/* ────────────────────────────────────────────────────────────
   Persistencia de lead.

   Antes esta rota so fazia console.log e respondia {ok:true}: a pessoa
   preenchia 14 campos, via "enviado com sucesso" e o lead sumia. O unico
   motivo de nem todo lead ter se perdido e que o formulario tambem abre o
   WhatsApp com a mensagem pronta -- mas so vale se a pessoa apertar enviar la.

   Agora o lead vai por e-mail via Resend. Regras:
   - a resposta NUNCA falha por causa do e-mail. O fluxo do WhatsApp continua
     sendo o caminho principal do usuario e nao pode travar por um SMTP fora.
   - sem RESEND_API_KEY configurada, a rota grita no log em vez de fingir
     sucesso em silencio.
   ──────────────────────────────────────────────────────────── */

const RESEND_KEY = process.env.RESEND_API_KEY;
/* Dominio ainda nao verificado no Resend? onboarding@resend.dev funciona
   de imediato e so entrega para o dono da conta. Trocar por
   'Vraxen <site@vraxen.online>' depois de verificar o dominio no painel. */
const FROM = process.env.RESEND_FROM ?? 'Vraxen <onboarding@resend.dev>';
const TO = process.env.LEAD_INBOX ?? SITE.contact.email;

/* Tudo que veio do formulario passa por aqui antes de entrar no HTML.

   Sem isto, quem preenchesse o formulario escrevia HTML direto no e-mail que
   chega para o dono: bastava pôr <a href="..."> no nome ou na mensagem para
   plantar um link de phishing dentro de um e-mail que o dono confia, com o
   cabecalho "Novo lead pelo site" por cima. Tambem dava para quebrar o
   layout inteiro fechando as tags antes da hora.

   O zod valida o FORMATO dos campos, nao o conteudo — um nome com "<img" e
   uma string valida para ele. Escapar e a defesa certa e fica no ponto de
   saida, que e onde o dado vira HTML. */
function esc(valor: unknown): string {
  return String(valor)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderLead(data: FormData): string {
  const linha = (label: string, value?: string | boolean) =>
    value === undefined || value === '' || value === false
      ? ''
      : `<tr><td style="padding:6px 14px 6px 0;color:#888;white-space:nowrap">${esc(label)}</td><td style="padding:6px 0;color:#111"><strong>${esc(value)}</strong></td></tr>`;

  return `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px">
  <p style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#EF0606;margin:0 0 4px">Novo lead pelo site</p>
  <h1 style="font-size:22px;font-weight:600;margin:0 0 18px;color:#111">${esc(data.name || 'Sem nome')}</h1>
  <table style="border-collapse:collapse;font-size:14px">
    ${linha('E-mail', data.email)}
    ${linha('WhatsApp', `${data.whatsappCode} ${data.whatsappNumber}`)}
    ${linha('Empresa', data.company)}
    ${linha('Segmento', data.segment)}
    ${linha('Ja tem site', data.hasSite === 'sim' ? `Sim, ${data.currentSiteUrl || 'sem URL'}` : 'Nao')}
    ${linha('Servico', data.service)}
    ${linha('Objetivo', data.goal)}
    ${linha('Prazo', data.timeline)}
    ${linha('Contato por', data.contactMethod === 'meet' ? `Reuniao, ${data.meetDate ?? ''} ${data.meetTime ?? ''}` : 'Mensagem')}
  </table>
  <p style="margin:18px 0 6px;color:#888;font-size:13px">Mensagem</p>
  <p style="margin:0;color:#111;font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(data.message)}</p>
</div>`;
}

/* Limite por IP. A rota de chat já tinha; esta não tinha nenhum, e é a que
   gasta dinheiro: cada POST aceito vira um envio no Resend, que tem cota. Um
   script simples enchia a caixa do dono e queimava a cota da conta em
   minutos, sem nada no caminho.

   5 por minuto é folgado para gente de verdade — ninguém preenche 14 campos
   cinco vezes em um minuto — e corta o script.

   Em memória basta para uma instância. Com várias instâncias na Vercel cada
   uma tem o próprio Map, então o teto real é 5 vezes o número de instâncias;
   para apertar de verdade, trocar por Upstash/Redis. */
const JANELA_MS = 60_000;
const LIMITE_POR_JANELA = 5;
const acessos = new Map<string, { contagem: number; reinicioEm: number }>();

function excedeuLimite(ip: string): boolean {
  const agora = Date.now();
  const atual = acessos.get(ip);

  if (!atual || agora > atual.reinicioEm) {
    acessos.set(ip, { contagem: 1, reinicioEm: agora + JANELA_MS });
    // Varre entradas vencidas de vez em quando, para o Map não crescer sem fim.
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
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      req.headers.get('x-real-ip') ??
      'desconhecido';

    if (excedeuLimite(ip)) {
      return NextResponse.json(
        { error: 'Muitas tentativas. Espere um minuto e tente de novo.' },
        { status: 429 }
      );
    }

    const body = await req.json();

    // ── Honeypot: bots preenchem campo escondido; humanos não veem ──────────
    // Responde 200 fake para o bot não perceber que foi bloqueado
    if (body._hp) {
      return NextResponse.json({ ok: true });
    }

    // ── Validação server-side com o mesmo schema do formulário ───────────────
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: result.error.flatten() },
        { status: 400 }
      );
    }

    const data = result.data;

    if (!RESEND_KEY) {
      console.error(
        '[API /contact] RESEND_API_KEY nao configurada. O LEAD ABAIXO NAO FOI ENTREGUE A NINGUEM:',
        JSON.stringify(data, null, 2)
      );
      // Segue 200: o usuario ja esta a caminho do WhatsApp, nao trava o fluxo.
      return NextResponse.json({ ok: true, delivered: false });
    }

    try {
      const resend = new Resend(RESEND_KEY);
      const { error } = await resend.emails.send({
        from: FROM,
        to: TO,
        replyTo: data.email,
        subject: `Lead: ${data.name || data.email} — ${data.service}`,
        html: renderLead(data),
      });

      if (error) {
        console.error('[API /contact] Resend recusou o envio:', error, JSON.stringify(data));
        return NextResponse.json({ ok: true, delivered: false });
      }

      return NextResponse.json({ ok: true, delivered: true });
    } catch (mailErr) {
      console.error('[API /contact] Falha ao enviar o lead:', mailErr, JSON.stringify(data));
      return NextResponse.json({ ok: true, delivered: false });
    }
  } catch (err) {
    console.error('[API /contact] Erro:', err);
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 });
  }
}
