import { useState } from 'react';

import piggyImg from '@/assets/photos/piggy-bank.jpg';
import { cta, DISCLAIMER, faq, finalCta, pricing } from '@/shared/content';
import { ButtonLink, cn, container, FaqItem, Photo, PriceTag, Reveal, Section } from '@/shared/design-system';

export function Pricing() {
  return (
    <Section id="price" tone="soft" eyebrow={pricing.eyebrow} title={pricing.title}>
      <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center">
        <Reveal i={2} className="md:w-[21rem] md:shrink-0">
          <PriceTag />
        </Reveal>
        <Reveal i={3} className="max-w-[32rem]">
          <ButtonLink href="/checkout" className="w-full sm:w-auto">
            {cta}
          </ButtonLink>
          <p className="mt-5 text-body-m">{pricing.refund}</p>
          <p className="mt-3 text-body-s text-ink-muted">{DISCLAIMER}</p>
        </Reveal>
        <Reveal i={4} className="md:ml-auto md:w-[18rem] md:shrink-0 lg:w-[22rem]">
          <Photo
            src={piggyImg}
            alt={pricing.photoAlt}
            width={1024}
            height={683}
            className="aspect-[16/9] -rotate-2 md:aspect-[4/5]"
            imgClassName="object-[72%_60%]"
          />
        </Reveal>
      </div>
    </Section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" title={faq.title}>
      <Reveal i={2} className="mt-4 max-w-[48rem]">
        {faq.items.map((it, i) => (
          <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
        ))}
      </Reveal>
    </Section>
  );
}

export function FinalCta() {
  return (
    <section id="final" aria-labelledby="final-title" className="border-t-3 border-ink bg-ink text-lime">
      <div className={cn(container, 'py-16 md:py-24')}>
        <Reveal as="h2" id="final-title" className="max-w-[60rem] display text-display-l lowercase">
          {finalCta.title}
        </Reveal>
        <Reveal i={1} className="mt-8">
          <ButtonLink href="/checkout" variant="inverse">
            {cta}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
