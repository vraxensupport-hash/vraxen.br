'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { SplitReveal, Reveal } from '@/components/primitives/RevealText';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';
import {
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs,
  SiTailwindcss, SiNodedotjs, SiSupabase, SiPostgresql, SiVercel, SiNetlify,
  SiN8N, SiMake, SiZapier, SiFigma,
} from 'react-icons/si';
import { MessageSquare, Webhook } from 'lucide-react';

interface TechItem {
  name: string;
  icon: React.ReactNode;
  color: string;
}

const allTech: TechItem[] = [
  { name: 'HTML5',       icon: <SiHtml5 />,        color: '#e34f26' },
  { name: 'CSS3',        icon: <SiCss />,           color: '#1572b6' },
  { name: 'JavaScript',  icon: <SiJavascript />,    color: '#f7df1e' },
  { name: 'TypeScript',  icon: <SiTypescript />,     color: '#3178c6' },
  { name: 'React',       icon: <SiReact />,          color: '#61dafb' },
  { name: 'Next.js',     icon: <SiNextdotjs />,      color: '#ffffff' },
  { name: 'Tailwind',    icon: <SiTailwindcss />,    color: '#06b6d4' },
  { name: 'Node.js',     icon: <SiNodedotjs />,      color: '#339933' },
  { name: 'Supabase',    icon: <SiSupabase />,       color: '#3ecf8e' },
  { name: 'PostgreSQL',  icon: <SiPostgresql />,     color: '#4169e1' },
  { name: 'Vercel',      icon: <SiVercel />,          color: '#ffffff' },
  { name: 'Netlify',     icon: <SiNetlify />,        color: '#00c7b7' },
  { name: 'n8n',         icon: <SiN8N />,             color: '#ea4b71' },
  { name: 'Make',        icon: <SiMake />,            color: '#6d4aff' },
  { name: 'WhatsApp',    icon: <MessageSquare size={20} />, color: '#25d366' },
  { name: 'Zapier',      icon: <SiZapier />,          color: '#ff4a00' },
  { name: 'Webhooks',    icon: <Webhook size={20} />, color: '#a0aec0' },
  { name: 'Figma',       icon: <SiFigma />,           color: '#f24e1e' },
];

/* ── Anel rotativo (GSAP) com pop-in em cascata ── */
function RotatingRing({
  items,
  radius,
  cardSize,
  duration,
  reverse,
  baseDelay = 0,
}: {
  items: TechItem[];
  radius: number;
  cardSize: number;
  duration: number;
  reverse?: boolean;
  baseDelay?: number;
}) {
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!ringRef.current) return;
    // Movimento reduzido: anel e cards ficam parados.
    if (prefersReducedMotion()) return;

    const ringTween = gsap.to(ringRef.current, {
      rotation: reverse ? -360 : 360,
      duration,
      ease: 'none',
      repeat: -1,
    });

    const cardTweens = cardRefs.current
      .filter(Boolean)
      .map((card) =>
        gsap.to(card!, {
          rotation: reverse ? 360 : -360,
          duration,
          ease: 'none',
          repeat: -1,
        })
      );

    return () => {
      ringTween.kill();
      cardTweens.forEach((t) => t.kill());
    };
  }, [duration, reverse]);

  const iconSize = Math.max(14, cardSize * 0.4);

  return (
    <div
      ref={ringRef}
      className="absolute"
      style={{
        width: radius * 2,
        height: radius * 2,
        top: '50%',
        left: '50%',
        marginTop: -radius,
        marginLeft: -radius,
      }}
    >
      {items.map((item, i) => {
        const angle = ((360 / items.length) * i - 90) * (Math.PI / 180);
        const halfCard = cardSize / 2;
        const x = Math.cos(angle) * radius + radius - halfCard;
        const y = Math.sin(angle) * radius + radius - halfCard;

        return (
          <div
            key={item.name}
            ref={(el) => { cardRefs.current[i] = el; }}
            className="absolute"
            style={{ left: x, top: y }}
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              whileHover={{ scale: 1.25, zIndex: 50 }}
              transition={{
                delay: baseDelay + i * 0.06,
                type: 'spring',
                stiffness: 220,
                damping: 18,
              }}
              className="group relative flex items-center justify-center rounded-xl md:rounded-2xl border border-white/[0.08] bg-white/[0.03] cursor-pointer transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.08]"
              style={{
                width: cardSize,
                height: cardSize,
                boxShadow: `0 0 20px ${item.color}10`,
              }}
            >
              <span
                className="transition-colors duration-300"
                style={{ color: item.color, fontSize: iconSize }}
              >
                {item.icon}
              </span>
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-widest text-white/0 group-hover:text-white/80 transition-all duration-300 whitespace-nowrap hidden sm:block">
                {item.name}
              </span>
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${item.color}20 0%, transparent 70%)` }}
              />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

/* ── Anel decorativo ── */
function OrbitRing({ radius, delay }: { radius: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <motion.div
      ref={ref}
      className="absolute rounded-full border border-white/[0.05]"
      style={{
        width: radius * 2,
        height: radius * 2,
        top: '50%',
        left: '50%',
        marginTop: -radius,
        marginLeft: -radius,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}

/* ── Varredura tipo radar (animação extra) ── */
function RadarSweep() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 rounded-full pointer-events-none"
      style={{
        background:
          'conic-gradient(from 0deg, transparent 0deg, rgb(var(--red) / 0.10) 25deg, rgb(var(--wine-soft) / 0.06) 45deg, transparent 70deg)',
        animation: 'orbit-cw 14s linear infinite',
      }}
    />
  );
}

/* ── Núcleo central: wordmark v. sobre vermelho/vinho ── */
function CenterCore({ size }: { size: number }) {
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!coreRef.current) return;
    // Movimento reduzido: nucleo nao pulsa.
    if (prefersReducedMotion()) return;
    const t = gsap.to(coreRef.current, {
      scale: 1.06,
      duration: 2.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
    return () => { t.kill(); };
  }, []);

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
      {/* Aura pulsante */}
      <div
        className="absolute rounded-full"
        style={{
          inset: -size * 0.6,
          background:
            'radial-gradient(circle, rgb(var(--red) / 0.28) 0%, rgb(var(--wine) / 0.18) 45%, transparent 72%)',
          animation: 'core-pulse 3s ease-in-out infinite',
        }}
      />
      <div
        ref={coreRef}
        className="relative rounded-full border border-white/15 flex items-center justify-center"
        style={{
          width: size,
          height: size,
          background:
            'radial-gradient(circle at 30% 28%, rgb(var(--red) / 0.95), rgb(var(--wine) / 0.95) 75%)',
          boxShadow:
            '0 0 80px rgb(var(--red) / 0.45), 0 0 30px rgb(var(--wine) / 0.5), inset 0 0 30px rgb(0 0 0 / 0.35)',
        }}
      >
        <span
          className="wordmark font-display font-light text-paper lowercase leading-none select-none"
          style={{ fontSize: size * 0.38 }}
        >
          v<span style={{ color: 'rgb(var(--ink))' }}>.</span>
        </span>
      </div>
    </div>
  );
}

/* Partículas */
const PARTICLES = [
  { x: 12, y: 18, s: 1.5, d: 4.0, dl: 0.0 },
  { x: 75, y:  8, s: 1.0, d: 5.2, dl: 0.9 },
  { x: 42, y: 68, s: 2.0, d: 3.6, dl: 1.5 },
  { x: 88, y: 38, s: 1.2, d: 6.0, dl: 0.3 },
  { x: 28, y: 82, s: 1.8, d: 4.4, dl: 1.8 },
  { x: 60, y: 14, s: 1.0, d: 5.6, dl: 0.6 },
  { x:  8, y: 52, s: 1.5, d: 4.0, dl: 1.2 },
  { x: 82, y: 78, s: 1.2, d: 3.8, dl: 0.4 },
];

function Particles() {
  return (
    <>
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/20"
          style={{
            width: p.s,
            height: p.s,
            left: `${p.x}%`,
            top: `${p.y}%`,
            animation: `particle-float ${p.d}s ease-in-out ${p.dl}s infinite`,
          }}
        />
      ))}
    </>
  );
}

/* ── Stats ── */
function TechCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest: number) => Math.round(latest));
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      // animate() imperativo nao le o MotionConfig, entao o guard vem na mao.
      if (prefersReducedMotion()) {
        setDisplayCount(18);
        return;
      }
      const controls = animate(count, 18, { duration: 2, ease: [0.16, 1, 0.3, 1] });
      const unsub = rounded.on('change', (v: number) => setDisplayCount(v));
      return () => { controls.stop(); unsub(); };
    }
  }, [isInView, count, rounded]);

  const stats = [
    { value: displayCount.toString() + '+', label: 'Tecnologias' },
    { value: '4', label: 'Categorias' },
    { value: '100%', label: 'Modernas' },
  ];

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-3 gap-4 sm:gap-8 mt-14 md:mt-20 pt-8 md:pt-10 border-t border-white/[0.06]"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-paper mb-1">{stat.value}</p>
          <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-paper-soft/50">{stat.label}</p>
        </div>
      ))}
    </motion.div>
  );
}

/* ── Rótulos de categoria ── */
function CategoryLabels() {
  const categories = [
    { name: 'Frontend',  position: 'top-2 left-2 sm:top-4 sm:left-4 md:top-8 md:left-8' },
    { name: 'Backend',   position: 'top-2 right-2 sm:top-4 sm:right-4 md:top-8 md:right-8' },
    { name: 'Automação', position: 'bottom-2 left-2 sm:bottom-4 sm:left-4 md:bottom-8 md:left-8' },
    { name: 'Design',    position: 'bottom-2 right-2 sm:bottom-4 sm:right-4 md:bottom-8 md:right-8' },
  ];

  return (
    <>
      {categories.map((cat, i) => (
        <motion.span
          key={cat.name}
          className={`absolute ${cat.position} font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-white/25`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 + i * 0.15, duration: 0.8 }}
        >
          {cat.name}
        </motion.span>
      ))}
    </>
  );
}

/* ── Componente principal ── */
export function StackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const vizRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-10% 0px' });
  const [vizWidth, setVizWidth] = useState(700);

  /* Medição fluida: as órbitas escalam com a largura real do container */
  useEffect(() => {
    if (!vizRef.current) return;
    const el = vizRef.current;
    const measure = () => setVizWidth(el.clientWidth || 700);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const factor = vizWidth / 700;
  const radii = [140 * factor, 240 * factor, 320 * factor];
  const cardSize = Math.max(32, Math.min(56, 56 * factor));
  const coreSize = Math.max(52, Math.min(84, 84 * factor));

  const ring0 = allTech.slice(0, 6);
  const ring1 = allTech.slice(6, 13);
  const ring2 = allTech.slice(13);

  return (
    <section
      ref={sectionRef}
      className="section border-b border-white/[0.06] overflow-hidden relative"
      aria-labelledby="stack-title"
    >
      {/* Fundo vinotinto sutil da seção */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 45%, rgb(var(--wine) / 0.14) 0%, transparent 65%)',
        }}
      />

      <div className="container relative">
        <div className="mb-10 md:mb-16 text-center">
          <Reveal>
            <p className="section-label mb-4">NOSSA STACK</p>
          </Reveal>
          <SplitReveal
            text="Tecnologia de ponta"
            as="h2"
            delay={0.08}
            stagger={0.04}
            className="font-display font-light text-paper leading-tight justify-center"
            style={{ fontSize: 'var(--fs-h2)' } as React.CSSProperties}
          />
          <SplitReveal
            text="para projetos escaláveis."
            as="h2"
            delay={0.2}
            stagger={0.04}
            className="font-display font-light italic text-paper-dim leading-tight justify-center"
            style={{ fontSize: 'var(--fs-h2)' } as React.CSSProperties}
          />
          <Reveal delay={0.35}>
            <p className="font-sans text-paper-dim mt-6 max-w-[52ch] mx-auto px-4">
              As ferramentas mais modernas do mercado para garantir alta performance, segurança e automação.
            </p>
          </Reveal>
        </div>

        {/* Visualização orbital, fluida em qualquer largura */}
        <motion.div
          ref={vizRef}
          className="relative mx-auto overflow-hidden"
          style={{ width: '100%', maxWidth: 700, aspectRatio: '1 / 1' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Brilho central vermelho/vinho */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, rgb(var(--red) / 0.12) 0%, rgb(var(--wine) / 0.08) 38%, transparent 62%)',
            }}
          />

          <RadarSweep />

          <OrbitRing radius={radii[0]} delay={0.2} />
          <OrbitRing radius={radii[1]} delay={0.4} />
          <OrbitRing radius={radii[2]} delay={0.6} />

          <CategoryLabels />
          <Particles />
          <CenterCore size={coreSize} />

          <RotatingRing items={ring0} radius={radii[0]} cardSize={cardSize} duration={25} baseDelay={0.3} />
          <RotatingRing items={ring1} radius={radii[1]} cardSize={cardSize} duration={35} reverse baseDelay={0.5} />
          <RotatingRing items={ring2} radius={radii[2]} cardSize={cardSize} duration={45} baseDelay={0.7} />
        </motion.div>

        <TechCounter />
      </div>
    </section>
  );
}
