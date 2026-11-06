import type { ReactNode } from 'react';

import { cn } from '../cn';

export function ContentRow({
  title,
  sub,
  format,
  action,
  className,
}: {
  title: string;
  sub: string;
  format: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'group/row flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b-3 border-ink py-5',
        className,
      )}
    >
      <div className="min-w-0 transition-transform duration-(--motion-duration-fast) group-hover/row:translate-x-1">
        <h3 className="text-heading-s font-bold">{title}</h3>
        <p className="mt-1 text-body-s text-ink-muted">{sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="rounded-pill border-2 border-ink bg-paper px-3 py-1.5 label">{format}</span>
        {action}
      </div>
    </div>
  );
}
