'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const LETTERS = ['v', 'r', 'a', 'x', 'e', 'n'];
const EASE = [0.16, 1, 0.3, 1] as const;
const KEY = 'vraxen-intro-seen';

/* Duracao da intro. Era 2600ms e custava esse tempo inteiro de LCP, porque o
   overlay cobre a tela e o body fica travado ate ele sair. Em 1200ms a
   coreografia ainda respira e o conteudo aparece logo. */
const INTRO_MS = 1200;

export function IntroCinematic() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Uma vez por sessao, nunca com movimento reduzido e NUNCA no celular:
    // no mobile o visitante vai direto pro conteudo (era o maior custo de LCP).
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
    } catch {}
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    if (seen || reduced || !isDesktop) return;

    setShow(true);
    document.body.style.overflow = 'hidden';

    const done = () => {
      setShow(false);
      document.body.style.overflow = '';
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {}
    };
    const t = setTimeout(done, INTRO_MS);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
    };
  }, []);

  const skip = () => {
    setShow(false);
    document.body.style.overflow = '';
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {}
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          onClick={skip}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[rgb(8_8_9)] cursor-pointer overflow-hidden"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          {/* Brilho vinho ao fundo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="absolute w-[60vmin] h-[60vmin] rounded-full blur-[100px]"
            style={{ background: 'radial-gradient(circle, rgb(122 18 34 / 0.55), transparent 70%)' }}
          />

          <div className="relative flex flex-col items-center">
            {/* Linha que abre */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="block h-px w-[42vmin] max-w-[420px] origin-center bg-[rgb(239_6_6)] mb-8"
            />

            {/* Wordmark se montando */}
            <div className="flex items-end overflow-hidden">
              {LETTERS.map((ch, i) => (
                <motion.span
                  key={ch + i}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.05 }}
                  className="font-display font-light lowercase text-[rgb(239_238_232)] leading-none"
                  style={{ fontSize: 'clamp(3.5rem, 14vw, 9rem)', fontVariationSettings: '"SOFT" 60, "opsz" 144' }}
                >
                  {ch}
                </motion.span>
              ))}
              {/* Ponto vermelho com pop */}
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 14, delay: 0.1 + LETTERS.length * 0.05 }}
                className="font-display font-light leading-none text-[rgb(239_6_6)]"
                style={{ fontSize: 'clamp(3.5rem, 14vw, 9rem)' }}
              >
                .
              </motion.span>
            </div>

            {/* Assinatura */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.55 }}
              className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[rgb(162_160_152)] mt-6"
            >
              engenharia de software
            </motion.p>
          </div>

          {/* A dica "toque para pular" saiu: aparecia em 1.6s, depois da intro
              inteira acabar, e a intro agora e so desktop (nao ha toque).
              O clique para pular continua ativo no overlay. */}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
