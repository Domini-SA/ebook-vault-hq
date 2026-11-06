import type { ReactNode } from 'react';

import { cn } from '../cn';
import { Eyebrow } from './Eyebrow';
import { Reveal } from './Reveal';

export const container = 'mx-auto w-full max-w-[90rem] px-5 md:px-10 lg:px-20';

export function Section({
  id,
  tone = 'lime',
  eyebrow,
  title,
  children,
  className,
}: {
  id?: string;
  tone?: 'lime' | 'soft' | 'ink';
  eyebrow?: string;
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        { lime: 'bg-lime', soft: 'bg-lime-soft', ink: 'bg-ink text-lime' }[tone],
        'border-t-3 border-ink py-14 md:py-24',
        className,
      )}
      aria-labelledby={id && title ? `${id}-title` : undefined}
    >
      <div className={container}>
        {eyebrow && (
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        {title && (
          <Reveal
            as="h2"
            i={1}
            id={id ? `${id}-title` : undefined}
            className="mt-4 max-w-[64rem] display text-display-l"
          >
            {title}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
