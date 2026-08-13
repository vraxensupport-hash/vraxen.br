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

function renderLead(data: FormData): string {
  const linha = (label: string, value?: string | boolean) =>
    value === undefined || value === '' || value === false
      ? ''
      : `<tr><td style="padding:6px 14px 6px 0;color:#888;white-space:nowrap">${label}</td><td style="padding:6px 0;color:#111"><strong>${String(value)}</strong></td></tr>`;

  return `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px">
  <p style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#EF0606;margin:0 0 4px">Novo lead pelo site</p>
  <h1 style="font-size:22px;font-weight:600;margin:0 0 18px;color:#111">${data.name || 'Sem nome'}</h1>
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
  <p style="margin:0;color:#111;font-size:14px;line-height:1.6;white-space:pre-wrap">${data.message}</p>
</div>`;
}

export async function POST(req: NextRequest) {
  try {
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
