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

const DisplayCards = dynamic(
  () => import('@/components/ui/display-cards').then(m => ({ default: m.default })),
  { ssr: false, loading: () => null }
);

const CircularRevealHeading = dynamic(
  () => import('@/components/ui/circular-reveal-heading').then(m => ({ default: m.CircularRevealHeading })),
  { ssr: false, loading: () => null }
);



export const metadata: Metadata = {
  title: 'Vraxen | Sites, Sistemas e Automação',
  description:
    'Creative studio de tecnologia em Boa Vista–RR. Sites em 1–5 dias, sistemas web e automação WhatsApp sob medida.',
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
          Fica de fora quem esta na dobra (HeroVideo), quem tem sticky dentro
          (ProjectConfigurator, FAQ) e quem e scroll-linked e precisa medir a
          propria altura (SistemasShowcase, Manifesto, ServicesFlow). */}
      <HeroVideo />
      <SistemasShowcase />
      <div className="cv-section"><LogoStrip /></div>
      <div className="cv-section"><ServicesRibbon /></div>

      {/* DisplayCards, serviços em destaque */}
      <section className="cv-section section border-b border-white/[0.06] overflow-hidden">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

            {/* Texto */}
            <div className="flex-1 max-w-[42ch]">
              <p className="section-label mb-4">O QUE ENTREGAMOS</p>
              <h2
                className="font-display font-light text-paper leading-tight mb-6"
                style={{ fontSize: 'var(--fs-h2)' }}
              >
                Três serviços.<br />
                <span style={{ color: 'rgb(var(--red))' }}>Um studio.</span>
              </h2>
              <p className="font-sans text-paper-dim leading-relaxed" style={{ fontSize: 'var(--fs-lead)' }}>
                Sites do zero, automação WhatsApp e sistemas web, tudo sob medida, entregue com velocidade e sem enrolação.
              </p>
              <div className="flex flex-col gap-3 mt-8">
                {[
                  { num: '01', label: 'Sites & Landing Pages sob medida' },
                  { num: '02', label: 'Sistemas web, ERPs & dashboards' },
                  { num: '03', label: 'Automação de WhatsApp & processos' },
                ].map((item) => (
                  <div key={item.num} className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-red/60 w-6 shrink-0">{item.num}</span>
                    <span className="font-sans text-sm text-paper-dim">{item.label}</span>
                  </div>
                ))}
              </div>
              <a
                href={waLink('Olá! Quero falar com um especialista da Vraxen sobre o meu projeto.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar com um especialista pelo WhatsApp"
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest bg-red text-paper px-8 py-4 mt-10 hover:bg-red-deep transition-colors duration-300 active:scale-[0.98]"
              >
                Falar com um especialista →
              </a>
            </div>

            {/* Cards empilhados */}
            <div className="flex-1 flex items-center justify-center py-20 lg:py-10">
              <DisplayCards />
            </div>

          </div>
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
      <div className="cv-section"><PricingSection /></div>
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
