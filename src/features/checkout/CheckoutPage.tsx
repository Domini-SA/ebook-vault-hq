import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';

import { checkout, DISCLAIMER, PRICE_CENTS, PRODUCT } from '@/shared/content';
import { Button, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

// O cartão é digitado na página hospedada do provedor; o retorno é /thanks?ref=….
export function CheckoutPage() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const ref = useMemo(() => newOrderRef(), []);
  const reduce = useReducedMotion();

  const pay = async () => {
    if (sending) return;
    setSending(true);
    setError('');
    saveOrder(ref);
    try {
      window.location.href = await startCheckout(ref);
    } catch {
      setError(checkout.error);
      setSending(false);
    }
  };

  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-4rem)] pt-8 pb-20 md:pt-16')}>
      <div className="mx-auto max-w-[35rem]">
        <Link href="/" className="inline-flex min-h-11 items-center text-body-s underline-offset-4 hover:underline">
          {checkout.back}
        </Link>
        <motion.div
          className="mt-3 rounded-sticker bg-paper p-6 sticker md:p-8"
          initial={reduce ? false : { opacity: 0, y: -16, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: duration.drop, ease: easing.drop }}
        >
          <h1 className="label">{checkout.brand}</h1>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <p className="text-heading-s font-bold">{PRODUCT}</p>
            <p className="text-heading-s font-bold whitespace-nowrap">{PRICE_CENTS}</p>
          </div>
          <p className="mt-1 text-data text-ink-muted">
            {checkout.order} <span className="font-bold text-ink tabular-nums">{ref}</span>
          </p>
          <p className="mt-4 text-body-m">{checkout.body}</p>

          <AnimatePresence>
            {error && (
              <motion.p
                role="alert"
                className="mt-5 overflow-hidden rounded-sm border-3 border-ink bg-pink px-4 py-3 text-body-s font-bold"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.base, ease: easing.settle }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <Button
            onClick={pay}
            disabled={sending}
            aria-busy={sending}
            className={cn('mt-6 w-full', sending && 'disabled:bg-ink disabled:text-lime')}
          >
            {sending ? (
              <>
                <motion.span
                  aria-hidden
                  className="size-4 rounded-full border-2 border-lime/30 border-t-lime"
                  animate={reduce ? undefined : { rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                />
                {/* Texto além do spinner: com reduced motion o spinner fica parado. */}
                <span role="status">{checkout.opening}</span>
              </>
            ) : (
              checkout.pay
            )}
          </Button>

          <p className="mt-4 text-body-s text-ink-muted">
            {checkout.terms[0]}
            <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[1]}
            </Link>
            {checkout.terms[2]}
            <Link href="/refunds" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[3]}
            </Link>
            {checkout.terms[4]}
          </p>
          <p className="mt-3 text-body-s text-ink-muted">{DISCLAIMER}</p>
        </motion.div>
      </div>
    </main>
  );
}
