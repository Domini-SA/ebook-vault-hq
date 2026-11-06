import { AnimatePresence, motion } from 'motion/react';
import { useId } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b-3 border-ink">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-11 w-full items-center justify-between gap-6 py-6 text-left text-heading-s font-bold"
        >
          {q}
          <motion.span
            aria-hidden
            className="display text-display-m leading-none"
            initial={false}
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: duration.base, ease: easing.settle }}
          >
            +
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easing.settle }}
          >
            <p className="max-w-[44rem] pb-6 text-body-m text-ink-muted">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
