import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos.
export const duration = {
  fast: 0.15,
  base: 0.26,
  drop: 0.42,
  peel: 0.2,
  reduced: 0.12,
  stagger: 0.09,
} as const;

export const easing = {
  drop: [0.34, 1.56, 0.64, 1],
  settle: [0.2, 0.8, 0.2, 1],
  out: 'easeOut',
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

/*
 * "Figurinhas que caem": o texto do hero já está pronto no primeiro paint; depois as figurinhas caem
 * de cima, com leve exagero, uma a cada 90 ms, e assentam na rotação final.
 */
export const HERO = { stickersStart: 0.2 } as const;

export const dropTransition = (i = 0, start = 0): Transition => ({
  duration: duration.drop,
  ease: easing.drop,
  delay: start + i * duration.stagger,
  opacity: { duration: 0.12, delay: start + i * duration.stagger },
});

export const dropVariants: Variants = {
  hidden: (rot: number = 0) => ({ opacity: 0, y: -36, rotate: rot - 8, scale: 1.04 }),
  shown: (rot: number = 0) => ({ opacity: 1, y: 0, rotate: rot, scale: 1 }),
};

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: easing.settle, delay: i * 0.07 },
  }),
};

export const cardVariants: Variants = {
  hidden: { opacity: 0, y: -24, rotate: -3 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: duration.drop, ease: easing.drop, delay: i * duration.stagger },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.settle } },
  exit: { opacity: 0, transition: { duration: duration.reduced, ease: easing.linear } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.base, ease: easing.settle } },
};

export const libraryList: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: duration.stagger } },
};
export const libraryItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.base, ease: easing.settle } },
};
