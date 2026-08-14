'use client';

import { useState, useEffect, useRef } from 'react';
import NextImage from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';
import { loopDecorativoLigado } from '@/lib/motion';

interface TextItem {
  text: string;
  image: string;
}

interface CircularRevealHeadingProps {
  items: TextItem[];
  centerText: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeConfig = {
  sm: { container: 'h-[220px] w-[220px] md:h-[280px] md:w-[280px]', fontSize: 'text-[8px] md:text-[10px]', tracking: 'tracking-[0.25em]', radius: 130, gap: 45, imageSize: 'w-[70%] h-[70%]', textStyle: 'font-medium' },
  md: { container: 'h-[260px] w-[260px] md:h-[380px] md:w-[380px]', fontSize: 'text-[9px] md:text-xs',     tracking: 'tracking-[0.3em]',  radius: 155, gap: 32, imageSize: 'w-[72%] h-[72%]', textStyle: 'font-medium' },
  lg: { container: 'h-[300px] w-[300px] md:h-[480px] md:w-[480px]', fontSize: 'text-[10px] md:text-sm',     tracking: 'tracking-[0.35em]', radius: 180, gap: 22, imageSize: 'w-[74%] h-[74%]', textStyle: 'font-medium' },
};

const imagePx = { sm: 196, md: 274, lg: 355 };

function ImageOverlay({ image, size = 'md' }: { image: string; size?: 'sm' | 'md' | 'lg' }) {
  const px = imagePx[size];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
    >
      <div
        className="relative rounded-full overflow-hidden"
        style={{ width: px, height: px, filter: 'brightness(0.7)' }}
      >
        <NextImage src={image} alt="" fill className="object-cover" />
      </div>
    </motion.div>
  );
}

export function CircularRevealHeading({ items, centerText, className, size = 'md' }: CircularRevealHeadingProps) {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const config = sizeConfig[size];
  const rotatingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rotatingRef.current) return;
    /* O anel gira mesmo com movimento reduzido: é laço decorativo, e parado
       ele não some com informação nenhuma — só fica um círculo de texto
       imóvel. Ver a justificativa em lib/motion.ts. */
    if (!loopDecorativoLigado()) return;
    const tween = gsap.to(rotatingRef.current, {
      rotation: 360,
      duration: 28,
      ease: 'none',
      repeat: -1,
    });
    return () => { tween.kill(); };
  }, []);

  const createTextSegments = () => {
    const totalItems = items.length;
    const totalGapDegrees = config.gap * totalItems;
    const availableDegrees = 360 - totalGapDegrees;
    const segmentDegrees = availableDegrees / totalItems;

    return items.map((item, index) => {
      const startPosition = index * (segmentDegrees + config.gap);
      const startOffset = `${(startPosition / 360) * 100}%`;
      return (
        <g key={index}>
          <text
            className={cn(config.fontSize, config.tracking, config.textStyle, 'uppercase cursor-pointer')}
            onMouseEnter={() => setActiveImage(item.image)}
            onMouseLeave={() => setActiveImage(null)}
          >
            <textPath
              href="#crh-curve"
              fill="url(#crh-textGradient)"
              startOffset={startOffset}
              textLength={`${segmentDegrees * 1.8}`}
              lengthAdjust="spacingAndGlyphs"
            >
              {item.text}
            </textPath>
          </text>
        </g>
      );
    });
  };

  return (
    <div
      className={cn('relative overflow-hidden rounded-full', config.container, className)}
      style={{
        background: 'radial-gradient(circle at 40% 30%, rgb(var(--ink-2)), rgb(var(--ink)))',
        border: '1px solid rgb(255 255 255 / 0.07)',
        boxShadow: '0 0 80px rgb(239 6 6 / 0.06), inset 0 0 40px rgb(0 0 0 / 0.4)',
        animation: 'crh-float 6s ease-in-out infinite',
      }}
    >
      {/* Image overlay on hover */}
      <AnimatePresence>
        {activeImage && <ImageOverlay image={activeImage} size={size} />}
      </AnimatePresence>

      {/* Inner ring */}
      <div
        className="absolute inset-[10px] rounded-full"
        style={{ border: '1px solid rgb(255 255 255 / 0.04)' }}
      />

      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <AnimatePresence>
          {!activeImage && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              {centerText}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Rotating SVG text, GSAP */}
      <div
        ref={rotatingRef}
        className="absolute inset-0"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <defs>
            <linearGradient id="crh-textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(var(--paper))" stopOpacity="1" />
              <stop offset="100%" stopColor="rgb(var(--paper))" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            id="crh-curve"
            fill="none"
            d={`M 200,200 m -${config.radius},0 a ${config.radius},${config.radius} 0 1,1 ${config.radius * 2},0 a ${config.radius},${config.radius} 0 1,1 -${config.radius * 2},0`}
          />
          {createTextSegments()}
        </svg>
      </div>
    </div>
  );
}
