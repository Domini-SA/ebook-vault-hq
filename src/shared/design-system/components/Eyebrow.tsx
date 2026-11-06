import type { ReactNode } from 'react';

import { cn } from '../cn';

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('label', className)}>{children}</p>;
}
