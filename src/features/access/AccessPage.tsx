import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useState, type FormEvent } from 'react';

import { access } from '@/shared/content';
import { Button, ButtonLink, cn, ShortPage } from '@/shared/design-system';
import { duration } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { readSession, writeSession } from './session';

/**
 * /access = entrar. Estados de demonstração por URL: ?token=demo (link válido → /library), ?token=expired.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const token = search.get('token');

  // Link mágico válido: abre a sessão e segue para a biblioteca sem deixar o token no histórico.
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? 'alex@example.com');
    navigate('/library', { replace: true });
  }, [token, sentTo]);

  const view = token === 'expired' ? 'expired' : sentTo ? 'sent' : 'signIn';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.reduced } }}
      >
        <ShortPage>
          <div className="max-w-[36rem]">
            <ShortPage.Item as="h1" className="display text-display-l lowercase">
              {view === 'signIn' ? access.title : view === 'sent' ? access.sent.title : access.expired.title}
            </ShortPage.Item>
            {view === 'signIn' && <SignIn onSent={setSentTo} />}
            {view === 'sent' && sentTo && (
              <>
                <ShortPage.Item as="p" className="mt-5 text-body-l">
                  <span role="status">{access.sent.body(sentTo)}</span>
                </ShortPage.Item>
                <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
                  <Button variant="secondary" onClick={() => setSentTo(null)}>
                    {access.sent.other}
                  </Button>
                </ShortPage.Item>
              </>
            )}
            {view === 'expired' && (
              <>
                <ShortPage.Item as="p" className="mt-5 text-body-l">
                  {access.expired.body}
                </ShortPage.Item>
                <ShortPage.Item className="mt-8">
                  <ButtonLink href="/access">{access.expired.cta}</ButtonLink>
                </ShortPage.Item>
              </>
            )}
          </div>
        </ShortPage>
      </motion.div>
    </AnimatePresence>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      return;
    }
    setSending(true);
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <>
      <ShortPage.Item as="p" className="mt-5 text-body-l">
        {access.signIn.body}
      </ShortPage.Item>
      <ShortPage.Item>
        <form noValidate onSubmit={submit} className="mt-8">
          <label htmlFor={id} className="mb-2 block label">
            {access.signIn.label}
          </label>
          <input
            id={id}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={access.signIn.placeholder}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-err` : `${id}-note`}
            disabled={sending}
            className={cn(
              'block min-h-14 w-full rounded-sm border-3 bg-paper px-4 text-body-m transition-shadow duration-(--motion-duration-fast) placeholder:text-ink-muted focus:shadow-sticker focus:outline-none disabled:bg-disabled-bg',
              error ? 'border-error' : 'border-ink',
            )}
          />
          <AnimatePresence>
            {error && (
              <motion.p
                id={`${id}-err`}
                className="mt-2 text-body-s font-bold text-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration.fast }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
          <Button type="submit" disabled={sending} aria-busy={sending} className="mt-6 w-full sm:w-auto">
            {sending ? access.signIn.sending : access.signIn.submit}
          </Button>
          <p id={`${id}-note`} className="mt-4 text-body-s text-ink-muted">
            {access.signIn.note}
          </p>
        </form>
      </ShortPage.Item>
    </>
  );
}
