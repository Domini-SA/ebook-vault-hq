import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

import type { StickerColor } from '@/shared/content';
import { dropTransition, dropVariants } from '@/shared/motion/tokens';

import { cn } from '../cn';

const pillColors: Record<StickerColor, string> = {
  blue: 'bg-blue text-paper',
  white: 'bg-paper text-ink',
  black: 'bg-ink text-paper',
  pink: 'bg-pink text-ink',
};

type Drop = { rotate?: number; i?: number; start?: number; onView?: boolean };

/** Envelope de queda: a figurinha cai de cima e assenta na rotação final. Reduced motion: já colada. */
export function Dropped({
  children,
  rotate = 0,
  i = 0,
  start = 0,
  onView,
  className,
}: Drop & { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const trigger = onView ? { whileInView: 'shown', viewport: { once: true, amount: 0.6 } } : { animate: 'shown' };
  return (
    <motion.div
      className={cn('origin-center', className)}
      custom={rotate}
      variants={dropVariants}
      initial={reduce ? false : 'hidden'}
      {...(reduce ? { animate: 'shown' } : trigger)}
      transition={dropTransition(i, start)}
      style={{ rotate }}
    >
      {children}
    </motion.div>
  );
}

/** No hover a figurinha levanta e a ponta descola (peel). */
export function Pill({ color, children, className }: { color: StickerColor; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'group/pill relative inline-flex items-center overflow-hidden rounded-pill px-5 py-2.5 display text-sticker lowercase sticker',
        'transition-transform duration-(--motion-duration-peel) ease-(--motion-ease-settle) hover:-translate-y-1 hover:-rotate-2',
        pillColors[color],
        className,
      )}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 size-4 origin-bottom-right scale-0 rounded-tl-sm bg-[linear-gradient(315deg,transparent_50%,rgb(0_0_0/0.25)_50%)] transition-transform duration-(--motion-duration-peel) group-hover/pill:scale-100"
      />
    </span>
  );
}

const burstFill: Record<'pink' | 'blue', string> = { pink: 'var(--color-pink)', blue: 'var(--color-blue)' };

function burstPoints(n = 16, outer = 50, inner = 40) {
  const pts: string[] = [];
  for (let k = 0; k < n * 2; k++) {
    const r = k % 2 ? inner : outer;
    const a = (Math.PI * k) / n - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
}
const POINTS = burstPoints();

/** Selo estourado (preço, "ebook + sheet"). Decorativo: a informação também existe em texto. */
export function Burst({
  color,
  lines,
  size = 150,
  className,
}: {
  color: 'pink' | 'blue';
  lines: string[];
  size?: number;
  className?: string;
}) {
  return (
    <span className={cn('relative inline-grid place-items-center', className)} style={{ width: size, height: size }}>
      <svg viewBox="-4 -4 112 112" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <polygon points={POINTS} transform="translate(5 5)" fill="var(--color-ink)" />
        <polygon
          points={POINTS}
          fill={burstFill[color]}
          stroke="var(--color-ink)"
          strokeWidth={3}
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          'relative text-center display leading-none lowercase',
          color === 'pink' ? 'text-ink' : 'text-paper',
        )}
        style={{ fontSize: size / 7.5 }}
      >
        {lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </span>
    </span>
  );
}
