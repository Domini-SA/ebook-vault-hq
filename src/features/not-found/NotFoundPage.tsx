import { notFound } from '@/shared/content';
import { Burst, ButtonLink, Dropped, ShortPage } from '@/shared/design-system';

export function NotFoundPage() {
  return (
    <ShortPage>
      <Dropped rotate={8} start={0.1} className="inline-block">
        <Burst color="blue" lines={[notFound.sticker]} size={132} />
      </Dropped>
      <ShortPage.Item as="h1" className="mt-6 max-w-[52rem] display text-display-l lowercase">
        {notFound.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 text-body-l">
        {notFound.body}
      </ShortPage.Item>
      <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row">
        <ButtonLink href="/">{notFound.home}</ButtonLink>
        <ButtonLink href="/library" variant="secondary">
          {notFound.library}
        </ButtonLink>
      </ShortPage.Item>
    </ShortPage>
  );
}
