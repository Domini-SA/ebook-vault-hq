import { ORDER_KEY } from '@/features/checkout/api';
import { thanks } from '@/shared/content';
import { ButtonLink, Dropped, Pill, ShortPage } from '@/shared/design-system';
import { useLocation } from '@/shared/router';

function savedOrderId(): string | undefined {
  try {
    return (JSON.parse(window.sessionStorage.getItem(ORDER_KEY) ?? '{}') as { id?: string }).id;
  } catch {
    return undefined;
  }
}

// Só afirma pagamento quando o provedor devolve a referência (`ref` ou `session_id`). A liberação real vem do webhook.
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const paid = Boolean(ref || search.get('session_id'));
  const id = ref || savedOrderId();

  if (!paid) {
    return (
      <ShortPage>
        <div className="max-w-[48rem]">
          <Dropped rotate={-3} start={0.1}>
            <Pill color="white">{thanks.none.sticker}</Pill>
          </Dropped>
          <ShortPage.Item as="h1" className="mt-8 display text-display-l lowercase">
            {thanks.none.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-5 text-body-l">
            <span role="status">{thanks.none.body}</span>
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/access">{thanks.cta}</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              {thanks.none.cta}
            </ButtonLink>
          </ShortPage.Item>
        </div>
      </ShortPage>
    );
  }

  return (
    <ShortPage>
      <div className="max-w-[52rem]">
        <Dropped rotate={-3} start={0.1}>
          <Pill color="pink">{thanks.sticker}</Pill>
        </Dropped>
        <ShortPage.Item as="h1" className="mt-8 display text-display-l lowercase">
          {thanks.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-5 max-w-[40rem] text-body-l">
          <span role="status">{thanks.body}</span>
        </ShortPage.Item>
        {id && (
          <ShortPage.Item as="p" className="mt-2 text-data font-bold tabular-nums">
            {thanks.order(id)}
          </ShortPage.Item>
        )}
        <ShortPage.Item className="mt-8">
          <ButtonLink href="/library">{thanks.cta}</ButtonLink>
        </ShortPage.Item>
        <ShortPage.Item as="ol" className="mt-10 space-y-2 text-body-m">
          {thanks.steps.map((s, i) => (
            <li key={s}>
              <span className="font-bold tabular-nums">{i + 1}.</span> {s}
            </li>
          ))}
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}
