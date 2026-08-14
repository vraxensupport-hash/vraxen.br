/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tree-shaking agressivo de libs de ícones/animação: bundles menores e mais rápidos.
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons', 'motion'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    /* remotePatterns vazio de propósito. Aqui liberava picsum.photos e
       images.unsplash.com, e nenhuma imagem do site vem desses domínios — era
       resto de um placeholder. Domínio liberado no /_next/image é um
       otimizador aberto: qualquer pessoa monta /_next/image?url=... apontando
       para lá e faz o servidor baixar e processar imagem alheia na conta do
       dono. Sem uso, sem permissão. */
    remotePatterns: [],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Impede clickjacking (site embutido em iframe malicioso)
          { key: 'X-Frame-Options', value: 'DENY' },
          // Impede MIME sniffing (browser interpretar arquivo diferente do tipo declarado)
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Controla informações enviadas no header Referer
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Bloqueia acesso desnecessário a câmera, microfone e geolocalização
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          /* HSTS: obriga o browser a só falar HTTPS com este domínio pelos
             próximos dois anos, mesmo que alguém digite http://. Fecha a
             janela do primeiro pedido em texto puro, que é onde um ataque de
             rede consegue se meter. A Vercel já manda isto em domínio
             próprio, mas depender do provedor deixa o site sem proteção se um
             dia ele mudar ou se a hospedagem trocar.
             Sem `preload`: entrar na lista de preload dos browsers é difícil
             de desfazer e exige que TODO subdomínio já esteja em HTTPS. */
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
          /* Impede que Flash/PDF antigos leiam dados entre domínios. */
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
        ],
      },
    ];
  },
};

export default nextConfig;
