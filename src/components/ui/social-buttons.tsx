import { SITE, waLink } from '@/config/site';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────────
   Botões de rede social (Uiverse, by McHaXYT).

   DO ORIGINAL VEIO o disco de 40px que gira 360° no hover e inverte de
   preto para branco.

   O QUE MUDOU

   1. Eram <button>, que não navegam para lugar nenhum. Viraram <a> — e como
      abrem outro site, levam target="_blank" e rel="noopener noreferrer".
      Sem o noopener a página de destino ganha window.opener e pode trocar a
      URL desta aba.

   2. Os ícones eram Twitter, GitHub e YouTube. Aqui são Instagram, TikTok,
      LinkedIn, WhatsApp e Gmail, que são os canais que a Vraxen usa.

   3. `filter: invert(100%) sepia(100%)...` no hover: aquilo existia porque o
      SVG do original tinha `fill="#fff"` cravado em cada path, então não dava
      para mudar a cor por CSS e a saída era inverter a imagem inteira. Estes
      usam `fill="currentColor"`, então a cor vem do texto e o hover é uma
      troca de cor normal. O filtro de inversão saiu.

   4. #2d2e32 virou token da marca, então funciona no tema claro também.

   5. Cada botão tem aria-label, senão é um círculo sem nome nenhum para quem
      usa leitor de tela.

   Canal sem URL não renderiza: perfil que ainda não existe viraria link
   quebrado. Ver src/config/site.ts.
   ──────────────────────────────────────────────────────────── */

type Canal = {
  nome: string;
  href: string;
  cor: string;
  path: React.ReactNode;
};

const ICONES: Record<string, React.ReactNode> = {
  instagram: (
    <>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z"
      />
      <path d="M18 5C17.4477 5 17 5.44772 17 6C17 6.55228 17.4477 7 18 7C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1.65396 4.27606C1 5.55953 1 7.23969 1 10.6V13.4C1 16.7603 1 18.4405 1.65396 19.7239C2.2292 20.8529 3.14708 21.7708 4.27606 22.346C5.55953 23 7.23969 23 10.6 23H13.4C16.7603 23 18.4405 23 19.7239 22.346C20.8529 21.7708 21.7708 20.8529 22.346 19.7239C23 18.4405 23 16.7603 23 13.4V10.6C23 7.23969 23 5.55953 22.346 4.27606C21.7708 3.14708 20.8529 2.2292 19.7239 1.65396C18.4405 1 16.7603 1 13.4 1H10.6C7.23969 1 5.55953 1 4.27606 1.65396C3.14708 2.2292 2.2292 3.14708 1.65396 4.27606ZM13.4 3H10.6C8.88684 3 7.72225 3.00156 6.82208 3.0751C5.94524 3.14674 5.49684 3.27659 5.18404 3.43597C4.43139 3.81947 3.81947 4.43139 3.43597 5.18404C3.27659 5.49684 3.14674 5.94524 3.0751 6.82208C3.00156 7.72225 3 8.88684 3 10.6V13.4C3 15.1132 3.00156 16.2777 3.0751 17.1779C3.14674 18.0548 3.27659 18.5032 3.43597 18.816C3.81947 19.5686 4.43139 20.1805 5.18404 20.564C5.49684 20.7234 5.94524 20.8533 6.82208 20.9249C7.72225 20.9984 8.88684 21 10.6 21H13.4C15.1132 21 16.2777 20.9984 17.1779 20.9249C18.0548 20.8533 18.5032 20.7234 18.816 20.564C19.5686 20.1805 20.1805 19.5686 20.564 18.816C20.7234 18.5032 20.8533 18.0548 20.9249 17.1779C20.9984 16.2777 21 15.1132 21 13.4V10.6C21 8.88684 20.9984 7.72225 20.9249 6.82208C20.8533 5.94524 20.7234 5.49684 20.564 5.18404C20.1805 4.43139 19.5686 3.81947 18.816 3.43597C18.5032 3.27659 18.0548 3.14674 17.1779 3.0751C16.2777 3.00156 15.1132 3 13.4 3Z"
      />
    </>
  ),
  tiktok: (
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1 0-5.18c.27 0 .53.04.77.12v-3.2a5.76 5.76 0 0 0-.77-.05A5.72 5.72 0 0 0 4.14 15.3 5.72 5.72 0 0 0 9.86 21a5.72 5.72 0 0 0 5.72-5.72V9.01a7.35 7.35 0 0 0 4.28 1.37V7.3a4.28 4.28 0 0 1-3.26-1.48Z" />
  ),
  linkedin: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z" />
  ),
  whatsapp: (
    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.76.46 3.42 1.26 4.86L2 22l5.28-1.24A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.14.77.78-3.06-.2-.31A8.25 8.25 0 1 1 12 20.2Zm4.54-6.19c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.38-2-1.23a7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.09-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.47a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.57c.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.29Z" />
  ),
  gmail: (
    <path d="M22.29 4H1.71C.77 4 0 4.77 0 5.71v12.58C0 19.23.77 20 1.71 20h20.58c.94 0 1.71-.77 1.71-1.71V5.71C24 4.77 23.23 4 22.29 4Zm-.57 3.14v11.14H2.29V7.14L12 13.29l9.72-6.15ZM12 11.14 2.86 5.71h18.28L12 11.14Z" />
  ),
};

export function SocialButtons({ className }: { className?: string }) {
  const canais: Canal[] = [
    { nome: 'Instagram', href: SITE.socials.instagram, cor: '#E1306C', path: ICONES.instagram },
    { nome: 'TikTok', href: SITE.socials.tiktok, cor: '#25F4EE', path: ICONES.tiktok },
    { nome: 'LinkedIn', href: SITE.socials.linkedin, cor: '#0A66C2', path: ICONES.linkedin },
    { nome: 'WhatsApp', href: waLink('Oi! Vim pelo site da Vraxen.'), cor: '#25D366', path: ICONES.whatsapp },
    { nome: 'E-mail', href: `mailto:${SITE.contact.email}`, cor: '#EA4335', path: ICONES.gmail },
  ];

  const ativos = canais.filter((c) => c.href);

  return (
    /* gap-3 no celular porque os cinco canais somam 5x44px de alvo: com
       gap-5 dariam 300px e num aparelho de 360px encostariam nas bordas.
       flex-wrap é a rede de segurança para telas ainda menores. */
    <div className={cn('flex flex-wrap items-center justify-center gap-3 sm:gap-6', className)}>
      {ativos.map((canal) => {
        const externo = canal.href.startsWith('http');
        return (
          <a
            key={canal.nome}
            href={canal.href}
            aria-label={canal.nome}
            title={canal.nome}
            {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={cn(
              'group flex h-11 w-11 items-center justify-center rounded-full',
              'border-2 border-ghost/[0.14] bg-ink-2 text-paper-soft',
              /* 450ms e o giro inteiro são do original. Sob reduced-motion o
                 bloco global do globals.css já corta a transição de transform
                 e deixa só a de cor, então o disco troca de cor sem rodopiar. */
              'transition-all duration-[450ms] hover:rotate-[360deg]',
              'hover:border-transparent hover:bg-paper hover:text-[color:var(--cor-canal)]'
            )}
            style={{ ['--cor-canal' as string]: canal.cor }}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
              aria-hidden="true"
            >
              {canal.path}
            </svg>
          </a>
        );
      })}
    </div>
  );
}

export default SocialButtons;
