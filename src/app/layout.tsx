import type { Metadata } from 'next';
import { Syne, Manrope, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import { MotionProvider } from '@/components/layout/MotionProvider';
import { SITE } from '@/config/site';
import { alternates } from '@/config/i18n';
import '@/styles/globals.css';

/* Syne e a fonte de display (titulos, wordmark). Substituiu a Fraunces, que
   era serifada e dava um ar de revista; a Syne e uma sans larga de estudio de
   design, que combina com "labs / engenharia de software" e nao se confunde
   com template.

   Sem lista de pesos de proposito: assim vem o arquivo variavel inteiro
   (400-800) num download so. O site usa `font-display font-light` em 69
   lugares, e 300 nao existe na Syne; com o variavel o browser prende em 400,
   que e o peso leve dela, e o titulo continua leve como o design pedia. Com
   uma lista de pesos estaticos o 300 cairia no mais proximo carregado e os
   titulos sairiam gordos.

   preload LIGADO: com o hero reescrito o h1 passou a ser font-display, entao
   esta e a fonte do elemento de LCP. A regra e preloadar a fonte que define o
   LCP, e so ela. */
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  preload: true,
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vraxen.online"),
  title: {
    default: "Criação de Sites, Sistemas e Automação | Vraxen",
    template: "%s | Vraxen",
  },
  description:
    "Vraxen é uma empresa brasileira de criação de sites, sistemas web sob medida e automação de WhatsApp. Orçamento personalizado, atendimento em todo o Brasil e no exterior.",
  keywords: [
    "criação de sites",
    "desenvolvimento de sistemas web",
    "sistema sob medida",
    "automação de processos",
    "automação de WhatsApp",
    "ERP personalizado",
    "agência de desenvolvimento web",
    "integração de sistemas",
    "chatbot com IA",
    "desenvolvimento web Boa Vista Roraima Brasil",
  ],
  alternates: alternates(''),
  /* Antes as tres apontavam para /logo.png, que e 512x512 e 41kB, baixado
     inteiro so para virar um icone de 16px na aba. Agora cada uma tem o
     tamanho certo: 1.5kB no favicon e 15kB no apple-touch. */
  icons: {
    icon: '/favicon-32.png?v=3',
    shortcut: '/favicon-32.png?v=3',
    apple: '/apple-icon-180.png?v=3',
  },
  openGraph: {
    title: "Vraxen | Sites, Sistemas e Automação",
    description:
      "Sites profissionais, automação WhatsApp e sistemas web em Boa Vista RR.",
    url: "https://www.vraxen.online",
    siteName: "Vraxen",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://www.vraxen.online/og",
        width: 1200,
        height: 630,
        alt: "Vraxen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vraxen | Sites e Automação",
    description:
      "Sites profissionais, automação WhatsApp e sistemas web em Boa Vista RR.",
    images: ["https://www.vraxen.online/og"],
  },
};

const sameAs = [SITE.socials.instagram, SITE.socials.facebook];

const schemaOrg = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      email: SITE.contact.email,
      description:
        'Empresa brasileira de desenvolvimento web, sistemas sob medida e automação. Atende clientes em todo o Brasil e no exterior, em português, espanhol e inglês.',
      knowsLanguage: ['pt-BR', 'es', 'en'],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: SITE.contact.phone,
        contactType: 'sales',
        availableLanguage: ['Portuguese', 'Spanish', 'English'],
      },
      sameAs,
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE.url}/#localbusiness`,
      name: SITE.name,
      description:
        'Sites profissionais, sistemas web sob medida, automação de WhatsApp, segurança e manutenção mensal.',
      url: SITE.url,
      telephone: SITE.contact.phone,
      email: SITE.contact.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE.location.city,
        addressRegion: SITE.location.region,
        addressCountry: SITE.location.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE.location.lat,
        longitude: SITE.location.lng,
      },
      areaServed: [
        { '@type': 'Country', name: 'Brasil' },
        { '@type': 'GeoShape', name: 'Internacional' },
      ],
      sameAs,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: 'pt-BR',
      publisher: { '@id': `${SITE.url}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE.url}/projetos?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${syne.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* Aqui rodava um script que lia localStorage.theme e punha a classe
            `light` no html antes da pintura. O tema claro saiu do site, e o
            script tinha de sair JUNTO: sozinho, ele continuaria devolvendo ao
            claro quem já tivesse trocado alguma vez, e sem o botão não
            haveria como voltar. O `dark` do html acima agora é o único tema.

            A chave 'theme' que ficou no localStorage de quem testou é inerte:
            ninguém mais a lê. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-red focus:text-paper focus:text-sm"
        >
          Pular para conteúdo
        </a>
        <MotionProvider>{children}</MotionProvider>
        <Analytics />

        {/* Google Analytics 4.

            Vai por next/script e nao pela tag <script> crua do snippet do
            Google: no JSX, <script> escrito a mao NAO executa. O React trata
            o conteudo como texto, entao o codigo entraria no HTML e nunca
            rodaria, e o Analytics ficaria sempre zerado sem dar erro nenhum.

            strategy="afterInteractive" carrega depois da pagina ficar
            utilizavel. Analytics nao pode disputar banda com o LCP, que aqui
            ja e o gargalo (4,7s medido).

            O ID fica cravado de proposito: measurement ID nao e segredo, ele
            aparece no fonte de qualquer jeito. Por em variavel de ambiente so
            criaria um jeito de esquecer de configurar. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-W1CKK4SBW0"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-W1CKK4SBW0');`}
        </Script>
      </body>
    </html>
  );
}
