import { z } from 'zod';

/* Todo campo de texto tem TETO, não só piso.

   Sem `max()` o schema aceitava uma mensagem de qualquer tamanho: dava para
   fazer POST de dezenas de MB, que iam parar inteiros no corpo do e-mail, no
   log do servidor e na memória do processo. Piso sem teto valida contra o
   usuário distraído e não contra quem está tentando derrubar a caixa.

   Os limites são folgados de propósito — ninguém escreve 4000 caracteres
   sobre um projeto sem querer. */
export const contactSchema = z.object({
  name:           z.string().max(120, 'Nome muito longo').optional(),
  email:          z.string().email('Email inválido').max(254, 'E-mail muito longo'),
  whatsappCode:   z.string().max(8),
  whatsappNumber: z.string().min(8, 'Número inválido').max(20, 'Número muito longo'),
  company:        z.string().max(160, 'Nome de empresa muito longo').optional(),
  segment:        z.string().min(1,  'Selecione o segmento').max(80),
  hasSite:        z.enum(['sim', 'nao']),
  currentSiteUrl: z.string().max(300, 'URL muito longa').optional(),
  service:        z.string().min(1,  'Selecione um serviço').max(80),
  goal:           z.string().min(1,  'Selecione um objetivo').max(120),
  timeline:       z.string().min(1,  'Selecione um prazo').max(80),
  message:        z.string()
                    .min(10, 'Conte mais sobre o projeto (mínimo 10 caracteres)')
                    .max(4000, 'Mensagem muito longa (máximo 4000 caracteres)'),
  contactMethod:  z.enum(['mensagem', 'meet']),
  meetDate:       z.string().optional(),
  meetTime:       z.string().optional(),
  lgpdConsent:    z.boolean().refine((v) => v === true, {
    message: 'Você precisa concordar com a Política de Privacidade para continuar',
  }),
}).superRefine((data, ctx) => {
  if (data.contactMethod === 'meet') {
    if (!data.meetDate) {
      ctx.addIssue({ code: 'custom', path: ['meetDate'], message: 'Selecione uma data' });
    } else {
      // Item 1: impede datas passadas (validação server-side complementar ao min= do input)
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selected = new Date(data.meetDate + 'T00:00:00');
      if (selected <= today) {
        ctx.addIssue({ code: 'custom', path: ['meetDate'], message: 'A data deve ser amanhã ou depois' });
      }
    }
    if (!data.meetTime) {
      ctx.addIssue({ code: 'custom', path: ['meetTime'], message: 'Selecione um horário' });
    }
  }
});

export type FormData = z.infer<typeof contactSchema>;
