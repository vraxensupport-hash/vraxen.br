/** True quando o sistema pede movimento reduzido. Seguro de chamar no servidor.
 *  O bloco @media do globals.css so alcanca transicoes/animacoes CSS; animacao
 *  em JS (GSAP) escreve transform inline e passa direto por ele, entao os loops
 *  decorativos precisam consultar isto na mao. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ────────────────────────────────────────────────────────────
   EXCEÇÃO: loops decorativos rodam sempre.

   Decisão do dono, pedida cinco vezes ao longo da renovação. A máquina dele
   está com "efeitos de animação" desligado no Windows, o que faz o browser
   reportar prefers-reduced-motion: reduce. O site respeitava isso e desligava
   tudo — inclusive os loops que ele queria ver — então na tela dele o site
   inteiro parecia morto.

   O que passa por aqui: laços puramente decorativos, que se repetem sozinhos
   e não carregam informação nenhuma. O anel de texto que gira, os marquees de
   logo e de serviços, e as colunas de depoimento. Se esses laços forem
   removidos, nenhuma informação some da página: os depoimentos continuam
   legíveis parados, os logos idem.

   O que NÃO passa: entrada de conteúdo, movimento preso ao scroll, parallax e
   qualquer coisa que desloque o que a pessoa está lendo. Essas continuam
   respeitando a preferência, no globals.css e no MotionConfig.

   É uma escolha consciente contra a recomendação de acessibilidade, do mesmo
   tipo que já foi feita para o vídeo de fundo do hero. Está isolada aqui para
   ser uma linha de reverter, não uma caçada por dez arquivos.
   ──────────────────────────────────────────────────────────── */
export function loopDecorativoLigado(): boolean {
  return true;
}

export const ease = [0.22, 1, 0.36, 1] as const;
export const easeIn = [0.64, 0, 0.78, 0] as const;
export const easeOut = [0.16, 1, 0.3, 1] as const;

export const dur = {
  fast: 0.4,
  base: 0.7,
  slow: 1.1,
  xslow: 1.6,
} as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.base, ease: [...ease] },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: dur.base, ease: [...ease] },
  },
};

export const slideLeft = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: dur.base, ease: [...ease] },
  },
};

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: dur.base, ease: [...ease] },
  },
};

export const stagger = (delay = 0.08) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: delay,
      delayChildren: 0.1,
    },
  },
});

export const revealLine = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: dur.slow, ease: [...ease] },
  },
};

export const spring = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
};

export const springMagnetic = {
  type: 'spring' as const,
  stiffness: 150,
  damping: 20,
  mass: 0.1,
};
