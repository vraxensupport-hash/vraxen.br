import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
// Hero anterior preservado em '@/components/sections/Hero'.
// Para reverter: troque HeroVideo por Hero (import e uso abaixo).
import { HeroVideo } from '@/components/sections/HeroVideo';
import { SistemasShowcase } from '@/components/sections/SistemasShowcase';
import { faq } from '@/content/faq';
import { ServicesRibbon } from '@/components/sections/ServicesRibbon';
import { Manifesto } from '@/components/sections/Manifesto';
import { ServicesFlow } from '@/components/sections/ServicesFlow';
import { ProjectsGrid } from '@/components/sections/ProjectsGrid';
import { LogoStrip } from '@/components/sections/LogoStrip';

// Lazy, carregam só quando chegam na viewport
const BenefitsSection   = dynamic(() => import('@/components/sections/BenefitsSection').then(m => ({ default: m.BenefitsSection })));
const StackSection      = dynamic(() => import('@/components/sections/StackSection').then(m => ({ default: m.StackSection })));
const ComparisonSection = dynamic(() => import('@/components/sections/ComparisonSection').then(m => ({ default: m.ComparisonSection })));
const Process           = dynamic(() => import('@/components/sections/Process').then(m => ({ default: m.Process })));
const Cases             = dynamic(() => import('@/components/sections/Cases').then(m => ({ default: m.Cases })));
const ProjectConfigurator = dynamic(() => import('@/components/sections/ProjectConfigurator').then(m => ({ default: m.ProjectConfigurator })));
const Testimonials      = dynamic(() => import('@/components/sections/Testimonials').then(m => ({ default: m.Testimonials })));
const CareersTeaser     = dynamic(() => import('@/components/sections/CareersTeaser').then(m => ({ default: m.CareersTeaser })));
const FAQ               = dynamic(() => import('@/components/sections/FAQ').then(m => ({ default: m.FAQ })));
const CTAFinal          = dynamic(() => import('@/components/sections/CTAFinal').then(m => ({ default: m.CTAFinal })));
const InstagramFeed     = dynamic(() => import('@/components/sections/InstagramFeed').then(m => ({ default: m.InstagramFeed })));

const CircularRevealHeading = dynamic(
  () => import('@/components/ui/circular-reveal-heading').then(m => ({ default: m.CircularRevealHeading })),
  { ssr: false, loading: () => null }
);



export const metadata: Metadata = {
  title: 'Vraxen | Sites, Sistemas e Automação',
  description:
    'Engenharia de software em Boa Vista–RR. Sites, sistemas web sob medida e automação de WhatsApp para empresas que precisam crescer.',
};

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
          Fica de fora quem esta na dobra (HeroVideo), quem tem sticky ou pin
          dentro (ProjectConfigurator, FAQ) e quem e
          scroll-linked e precisa medir a propria altura (SistemasShowcase,
          Manifesto). O ServicesFlow saiu dessa lista: deixou de ser
          story-scroll e virou carrossel. */}
      <HeroVideo />
      <SistemasShowcase />
      <div className="cv-section"><LogoStrip /></div>
      <div className="cv-section"><ServicesRibbon /></div>

      <Manifesto />

      {/* CircularRevealHeading, hover para ver projetos (hidden on mobile) */}
      <section className="cv-section hidden md:block section border-b border-ghost/[0.06]" aria-label="Serviços em destaque">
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
                      <p className="font-mono text-[9px] text-paper-soft/50 uppercase tracking-[0.2em] mt-1">engenharia de software</p>
                    </div>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectConfigurator />

      <div className="cv-section"><ProjectsGrid /></div>
      <div className="cv-section"><BenefitsSection /></div>
      <div className="cv-section"><StackSection /></div>
      <div className="cv-section"><ComparisonSection /></div>
      {/* Aqui ficava a PricingSection, com os planos. Saiu a pedido do dono:
          cada site e cada sistema tem preço próprio, então enquadrar em plano
          dava a entender um valor fixo que não existe. Quem fala de valor
          agora é a FAQ ("o investimento varia conforme escopo") e o
          ProjectConfigurator, que monta escopo sem citar número.

          O "Três serviços. Uma equipe." veio ocupar o lugar. */}
      <ServicesFlow />
      <div className="cv-section"><Process /></div>
      <div className="cv-section"><Cases /></div>
      <div className="cv-section"><Testimonials /></div>
      {/* Some sozinha enquanto content/instagram.ts estiver vazio */}
      <div className="cv-section"><InstagramFeed /></div>
      <div className="cv-section"><CareersTeaser /></div>
      {/* Aqui ficava a SocialConnect ("Nos siga / Conecte-se com a Vraxen").
          Saiu: virou duplicata dos botoes de canal que agora vivem no fim da
          secao de Instagram, e as duas ficavam a poucos scrolls uma da outra
          dizendo a mesma coisa. */}
      <FAQ />
      <div className="cv-section"><CTAFinal /></div>
    </>
  );
}
