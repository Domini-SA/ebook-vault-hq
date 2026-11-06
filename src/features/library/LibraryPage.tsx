import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { clearSession, readSession, writeSession } from '@/features/access/session';
import { library, type LibraryItem } from '@/shared/content';
import { Button, cn, ContentRow, ShortPage } from '@/shared/design-system';
import { duration, easing, libraryItem, libraryList } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

/**
 * /library — downloads. Sem sessão volta para /access. Demonstração: ?order=pending (pagamento ainda
 * confirmando, checa de novo sozinha em 10 s) e ?download=fail.
 */
export function LibraryPage() {
  const { search } = useLocation();
  const [, rerender] = useState(0);
  const session = readSession();
  const pending = search.get('order') === 'pending';

  useEffect(() => {
    if (!session && !pending) navigate('/access', { replace: true });
  }, [session, pending]);

  useEffect(() => {
    if (!pending) return;
    const t = window.setTimeout(() => {
      writeSession(readSession()?.email ?? 'alex@example.com');
      navigate('/library', { replace: true });
    }, 10_000);
    return () => window.clearTimeout(t);
  }, [pending]);

  if (pending) {
    return (
      <ShortPage>
        <div className="max-w-[40rem]">
          <ShortPage.Item as="h1" className="display text-display-l lowercase">
            {library.empty.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-5 text-body-l">
            {library.empty.body}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-4 text-body-s text-ink-muted">
            <span role="status">{library.empty.checking}</span>
          </ShortPage.Item>
        </div>
      </ShortPage>
    );
  }
  if (!session) return null;

  return (
    <ShortPage>
      <div className="max-w-[54rem]">
        <ShortPage.Item as="h1" className="display text-display-l lowercase">
          {library.title}
        </ShortPage.Item>
        <ShortPage.Item className="mt-4 flex flex-wrap items-center gap-x-3 text-body-s text-ink-muted">
          <span>{library.signedIn(session.email)}</span>
          <button
            type="button"
            onClick={() => {
              clearSession();
              rerender((n) => n + 1);
            }}
            className="min-h-11 underline underline-offset-4 hover:text-ink"
          >
            {library.signOut}
          </button>
        </ShortPage.Item>
        <motion.ul variants={libraryList} className="mt-4">
          {library.items.map((it) => (
            <motion.li key={it.title} variants={libraryItem}>
              <ContentRow
                title={it.title}
                sub={it.sub}
                format={it.format}
                action={<Action item={it} fail={search.get('download') === 'fail'} />}
              />
            </motion.li>
          ))}
        </motion.ul>
        <ShortPage.Item as="p" className="mt-6 text-body-s text-ink-muted">
          {library.changelog}
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

function Action({ item, fail }: { item: LibraryItem; fail: boolean }) {
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready' | 'failed'>('idle');
  const label = library.actions[item.action];
  const text = { idle: label, preparing: library.preparing, ready: library.ready, failed: library.failed }[status];

  function run() {
    if (status === 'preparing') return;
    setStatus('preparing');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'ready'), 1100);
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={run}
      aria-label={`${label}: ${item.title}`}
      className={cn('min-w-[9rem] shadow-none', status === 'failed' && 'bg-pink')}
    >
      <span className="sr-only" aria-live="polite">
        {status !== 'idle' ? text : ''}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          aria-hidden
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: duration.fast, ease: easing.out }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}
