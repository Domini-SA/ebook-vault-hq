import { PRICE, PRICE_A11Y, pricing } from '@/shared/content';

import { cn } from '../cn';

export function PriceTag({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-sticker bg-paper p-7 sticker', className)}>
      <p className="label">{pricing.tagLabel}</p>
      <p className="mt-2 display text-price" aria-label={PRICE_A11Y}>
        {PRICE}
      </p>
      <p className="mt-3 text-body-s text-ink-muted">{pricing.tagSub}</p>
    </div>
  );
}
