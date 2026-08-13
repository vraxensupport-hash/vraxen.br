import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
// Hero anterior preservado em '@/components/sections/Hero'.
// Para reverter: troque HeroVideo por Hero (import e uso abaixo).
import { HeroVideo } from '@/components/sections/HeroVideo';
import { SistemasShowcase } from '@/components/sections/SistemasShowcase';
import { faq } from '@/content/faq';
import { waLink } from '@/config/site';
import { ServicesRibbon } from '@/components/sections/ServicesRibbon';
import { Manifesto } from '@/components/sections/Manifesto';
import { ServicesFlow } from '@/components/sections/ServicesFlow';
import { ProjectsGrid } from '@/components/sections/ProjectsGrid';
import { LogoStrip } from '@/components/sections/LogoStrip';
import { BentoServicos, type BentoItem } from '@/components/ui/bento-servicos';

// Lazy, carregam só quando chegam na viewport
const BenefitsSection   = dynamic(() => import('@/components/sections/BenefitsSection').then(m => ({ default: m.BenefitsSection })));
const StackSection      = dynamic(() => import('@/components/sections/StackSection').then(m => ({ default: m.StackSection })));
const ComparisonSection = dynamic(() => import('@/components/sections/ComparisonSection').then(m => ({ default: m.ComparisonSection })));
const PricingSection    = dynamic(() => import('@/components/sections/PricingSection').then(m => ({ default: m.PricingSection })));
const Process           = dynamic(() => import('@/components/sections/Process').then(m => ({ default: m.Process })));
const Cases             = dynamic(() => import('@/components/sections/Cases').then(m => ({ default: m.Cases })));
const ProjectConfigurator = dynamic(() => import('@/components/sections/ProjectConfigurator').then(m => ({ default: m.ProjectConfigurator })));
const Testimonials      = dynamic(() => import('@/components/sections/Testimonials').then(m => ({ default: m.Testimonials })));
const CareersTeaser     = dynamic(() => import('@/components/sections/CareersTeaser').then(m => ({ default: m.CareersTeaser })));
const SocialConnect     = dynamic(() => import('@/components/sections/SocialConnect').then(m => ({ default: m.SocialConnect })));
const FAQ               = dynamic(() => import('@/components/sections/FAQ').then(m => ({ default: m.FAQ })));
const CTAFinal          = dynamic(() => import('@/components/sections/CTAFinal').then(m => ({ default: m.CTAFinal })));

const CircularRevealHeading = dynamic(
  () => import('@/components/ui/circular-reveal-heading').then(m => ({ default: m.CircularRevealHeading })),
  { ssr: false, loading: () => null }
);



export const metadata: Metadata = {
  title: 'Vraxen | Sites, Sistemas e Automação',
  description:
    'Creative studio de tecnologia em Boa Vista–RR. Sites em 1–5 dias, sistemas web e automação WhatsApp sob medida.',
};

/* Conteúdo do bento. Cada card aponta para uma página real e usa a capa de um
   projeto entregue: o argumento do serviço vem acompanhado da prova dele. */
const BENTO_ITENS: BentoItem[] = [
  {
    eyebrow: 'Sites',
    title: 'Do briefing ao ar em dias, não meses',
    description:
      'Institucional, portfólio ou landing page. Design exclusivo, sem template, com SEO técnico e painel para você editar sozinho.',
    image: '/projects/nova-store.png',
    href: '/servicos/sites',
    className: 'lg:col-span-3',
  },
  {
    eyebrow: 'Sistemas Web',
    title: 'O ERP que a sua operação realmente precisa',
    description:
      'Estoque, vendas, clientes, financeiro e relatórios num painel só. Construído a partir do seu processo, não de um modelo pronto.',
    image: '/projects/rafael-mota-toyota.png',
    href: '/servicos/sistemas',
    className: 'lg:col-span-3',
  },
  {
    eyebrow: 'Automação',
    title: 'Seu WhatsApp trabalhando sozinho',
    description:
      'Fluxos em n8n que prospectam, respondem e confirmam agendamento sem ninguém apertar botão.',
    image: '/projects/automacao-prospeccao.png',
    href: '/servicos/automacao',
    className: 'lg:col-span-2',
  },
  {
    eyebrow: 'Três idiomas',
    title: 'Vende em português, espanhol e inglês',
    description:
      'A Somos Green Life saiu em espanhol e passou de mil clientes ativos. Atendemos Brasil e América Latina.',
    image: '/projects/somos-green-life.png',
    href: '/projetos',
    className: 'lg:col-span-2',
  },
  {
    eyebrow: 'Loja + painel',
    title: 'E-commerce com admin de verdade',
    description:
      'Catálogo, carrinho e pedidos no WhatsApp, mais dashboard de vendas e controle de estoque.',
    image: '/projects/crevally-black.png',
    href: '/projetos',
    className: 'lg:col-span-2',
  },
];

const CRH_ITEMS = [
  { text: 'SITES PREMIUM', image: '/projects/toka-restaurante.png' },
  { text: 'AUTOMAÇÃO',     image: '/projects/financa-br.png'       },
  { text: 'SISTEMAS WEB',  image: '/projects/hospital-vet.png'     },
  { text: 'RESULTADOS',    image: '/projects/nova-store.png'       },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* .cv-section = content-visibility: auto. Ver globals.css.
          Fica de fora quem esta na dobra (HeroVideo), quem tem sticky dentro
          (ProjectConfigurator, FAQ) e quem e scroll-linked e precisa medir a
          propria altura (SistemasShowcase, Manifesto, ServicesFlow). */}
      <HeroVideo />
      <SistemasShowcase />
      <div className="cv-section"><LogoStrip /></div>
      <div className="cv-section"><ServicesRibbon /></div>

      {/* Bento de serviços, com as capas reais dos projetos como prova */}
      <section className="cv-section section border-b border-white/[0.06] overflow-hidden">
        <div className="container">
          <div className="mb-12 max-w-[52ch] lg:mb-16">
            <p className="section-label mb-4">O QUE ENTREGAMOS</p>
            <h2
              className="font-display font-light text-paper leading-tight mb-5"
              style={{ fontSize: 'var(--fs-h2)' }}
            >
              Três serviços.{' '}
              <span style={{ color: 'rgb(var(--red))' }}>Um studio.</span>
            </h2>
            <p className="font-sans text-paper-dim leading-relaxed" style={{ fontSize: 'var(--fs-lead)' }}>
              Sites do zero, automação de WhatsApp e sistemas web. Tudo sob medida,
              entregue com velocidade e sem enrolação.
            </p>
          </div>

          <BentoServicos items={BENTO_ITENS} />

          <a
            href={waLink('Olá! Quero falar com um especialista da Vraxen sobre o meu projeto.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com um especialista pelo WhatsApp"
            className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest bg-red text-paper px-8 py-4 mt-12 hover:bg-red-deep transition-colors duration-300 active:scale-[0.98]"
          >
            Falar com um especialista →
          </a>
        </div>
      </section>

      <Manifesto />

      {/* CircularRevealHeading, hover para ver projetos (hidden on mobile) */}
      <section className="cv-section hidden md:block section border-b border-white/[0.06]" aria-label="Serviços em destaque">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1">
              <p className="section-label mb-6">03 / ESPECIALIDADES</p>
              <h2
                className="font-display font-light text-paper leading-tight"
                style={{ fontSize: 'var(--fs-h2)' }}
              >
                Cada projeto,<br />
                <span style={{ color: 'rgb(var(--red))' }}>uma entrega.</span>
              </h2>
              <p className="font-sans text-paper-dim mt-6 max-w-[38ch]" style={{ fontSize: 'var(--fs-lead)' }}>
                <span className="hidden md:inline">Passe o mouse sobre as especialidades para ver exemplos reais do nosso trabalho.</span>
                <span className="md:hidden">Toque nas especialidades para ver exemplos reais do nosso trabalho.</span>
              </p>
            </div>
            {/* Wrapper responsivo */}
            <div className="flex justify-center w-[298px] h-[298px] sm:w-[374px] sm:h-[374px] lg:w-[480px] lg:h-[480px] overflow-hidden shrink-0">
              <div className="scale-[0.62] sm:scale-[0.78] lg:scale-100 origin-top-left shrink-0">
                <CircularRevealHeading
                  size="lg"
                  items={CRH_ITEMS}
                  centerText={
                    <div className="text-center">
                      <p className="wordmark font-display font-extrabold text-4xl text-paper tracking-tight lowercase">vraxen<span className="text-red">.</span></p>
                      <p className="font-mono text-[9px] text-paper-soft/50 uppercase tracking-[0.2em] mt-1">creative studio</p>
                    </div>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicesFlow />
      <ProjectConfigurator />

      <div className="cv-section"><ProjectsGrid /></div>
      <div className="cv-section"><BenefitsSection /></div>
      <div className="cv-section"><StackSection /></div>
      <div className="cv-section"><ComparisonSection /></div>
      {/* Sem cv-section: a PricingSection agora usa pin do ScrollTrigger, e
          content-visibility com containment de paint atrapalha o pin (mesma
          razão do FAQ e do ProjectConfigurator). */}
      <PricingSection />
      <div className="cv-section"><Process /></div>
      <div className="cv-section"><Cases /></div>
      <div className="cv-section"><Testimonials /></div>
      <div className="cv-section"><CareersTeaser /></div>
      <div className="cv-section"><SocialConnect /></div>
      <FAQ />
      <div className="cv-section"><CTAFinal /></div>
    </>
  );
}
