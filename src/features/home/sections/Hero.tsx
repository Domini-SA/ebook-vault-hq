import { cta, DISCLAIMER, hero, PRICE_A11Y, stickyBar } from '@/shared/content';
import { Burst, ButtonLink, cn, container, Dropped, EbookCover, LedgerCard, Pill } from '@/shared/design-system';
import { HERO } from '@/shared/motion/tokens';

// Texto e CTA ficam no HTML desde o primeiro paint (LCP); as figurinhas caem por cima depois.
export function Hero() {
  const s = HERO.stickersStart;
  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden bg-lime">
      <div
        className={cn(
          container,
          'grid gap-10 pt-6 pb-12 md:pt-10 md:pb-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:pb-24',
        )}
      >
        <div>
          <h1 id="hero-title" className="display text-display-xl lowercase">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[34rem] text-body-l">{hero.body}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <ButtonLink href="/checkout" className="w-full sm:w-auto">
              {cta}
            </ButtonLink>
            <p className="text-body-s">{hero.meta}</p>
          </div>
          <p className="mt-5 max-w-[34rem] text-body-s text-ink-muted">{DISCLAIMER}</p>
        </div>

        {/* Arte: posições em % de uma caixa com proporção fixa, para escalar igual em qualquer largura. */}
        <div className="relative mx-auto aspect-[532/560] w-full max-w-[34rem]">
          <Dropped i={0} start={s} rotate={3} className="absolute top-[2%] left-[37%] w-[62%]">
            <LedgerCard />
          </Dropped>
          <Dropped i={1} start={s} rotate={-6} className="absolute top-[34%] left-[5%] w-[46%]">
            <EbookCover />
          </Dropped>
          <Dropped i={2} start={s} rotate={12} className="absolute top-[3%] left-0">
            <Burst color="blue" lines={hero.stickers[0]!.label as string[]} size={118} />
          </Dropped>
          <Dropped i={3} start={s} rotate={-10} className="absolute top-[58%] left-[73%]">
            <Burst color="pink" lines={hero.stickers[1]!.label as string[]} size={124} />
          </Dropped>
          <Dropped i={4} start={s} rotate={-6} className="absolute top-[83%] left-[58%]">
            <Pill color="blue">groceries</Pill>
          </Dropped>
          <Dropped i={5} start={s} rotate={4} className="absolute top-[88%] left-[30%]">
            <Pill color="white">rent</Pill>
          </Dropped>
          <Dropped i={6} start={s} rotate={3} className="absolute top-[73%] left-[48%] hidden sm:block">
            <Pill color="black">card debt</Pill>
          </Dropped>
        </div>
      </div>

      {/* Mobile: CTA no primeiro viewport; a sticky bar assume quando o hero sai da tela. */}
      <div className="border-t-3 border-ink bg-ink text-lime md:hidden">
        <div className={cn(container, 'flex items-center justify-between gap-4 py-2.5')}>
          <p className="display text-[1.75rem] leading-none" aria-label={PRICE_A11Y}>
            {stickyBar.price}
          </p>
          <ButtonLink href="/checkout" variant="inverse" className="min-h-12 px-6 shadow-none">
            {stickyBar.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
