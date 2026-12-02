import { motion } from 'motion/react';

import houseImg from '@/assets/photos/house-calculator.jpg';
import notebookImg from '@/assets/photos/notebook-coffee.jpg';
import plannerImg from '@/assets/photos/planner-writing.jpg';
import laptopImg from '@/assets/photos/spreadsheet-laptop.jpg';
import { audience, inside, method, sample } from '@/shared/content';
import { cn, ContentRow, Photo, Pill, Reveal, Section } from '@/shared/design-system';
import { cardVariants } from '@/shared/motion/tokens';

export function Method() {
  return (
    <Section id="method" tone="soft" eyebrow={method.eyebrow} title={method.title}>
      <Reveal i={2} className="mt-10">
        <Photo
          src={plannerImg}
          alt={method.photoAlt}
          width={1024}
          height={683}
          className="aspect-[4/3] sm:aspect-[2/1] lg:aspect-[5/2]"
          imgClassName="object-[40%_55%]"
        />
      </Reveal>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {method.steps.map((st, i) => (
          <motion.li
            key={st.n}
            className="flex flex-col gap-4 rounded-sticker bg-paper p-6 sticker"
            variants={cardVariants}
            custom={i}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.4 }}
          >
            <Pill color={st.color} className="self-start text-[1rem]">
              step {st.n}
            </Pill>
            <h3 className="text-heading-s font-bold">{st.title}</h3>
            <p className="text-body-m text-ink-muted">{st.body}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}

export function Sample() {
  return (
    <Section id="sample" eyebrow={sample.eyebrow} title={sample.title}>
      <Reveal as="p" i={2} className="mt-5 text-body-m">
        {sample.caption}
      </Reveal>
      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        <Reveal i={3} className="overflow-x-auto rounded-sticker bg-paper sticker">
          <table className="w-full min-w-[20rem] text-left">
            <caption className="sr-only">{sample.caption}</caption>
            <thead className="bg-ink text-lime">
              <tr>
                {sample.head.map((h, j) => (
                  <th
                    key={h}
                    scope="col"
                    className={cn('px-4 py-3.5 label md:px-6', j === 2 && 'hidden sm:table-cell')}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sample.rows.map((r) => (
                <tr key={r[0]} className="border-t-2 border-ink">
                  {r.map((c, j) => (
                    <td
                      key={j}
                      className={cn(
                        'px-4 py-3.5 text-data font-medium md:px-6',
                        j > 0 && 'tabular-nums',
                        j === 2 && 'hidden sm:table-cell',
                      )}
                    >
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal i={4}>
          <Photo src={laptopImg} alt={sample.photoAlt} width={1024} height={626} className="aspect-[4/3] lg:rotate-2" />
        </Reveal>
      </div>
      <p className="mt-4 text-body-s text-ink-muted">{sample.note}</p>
    </Section>
  );
}

export function Inside() {
  return (
    <Section id="inside" tone="soft" title={inside.title}>
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,48rem)_minmax(0,1fr)] lg:items-start lg:gap-16">
        <ul>
          {inside.items.map((it, i) => (
            <Reveal as="li" key={it.title} i={i * 0.6}>
              <ContentRow title={it.title} sub={it.sub} format={it.format} />
            </Reveal>
          ))}
        </ul>
        <Reveal i={2} className="lg:mt-5">
          <Photo
            src={notebookImg}
            alt={inside.photoAlt}
            width={1024}
            height={683}
            className="aspect-[4/3] -rotate-1 lg:aspect-[4/5]"
            imgClassName="object-[48%_50%]"
          />
        </Reveal>
      </div>
    </Section>
  );
}

export function Audience() {
  const card = (title: string, items: string[], yes: boolean, i: number) => (
    <motion.div
      className={cn('rounded-sticker p-7 sticker', yes ? 'bg-paper' : 'bg-pink')}
      variants={cardVariants}
      custom={i}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
    >
      <h3 className="text-heading-s font-bold">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((t) => (
          <li key={t} className="text-body-m">
            <span aria-hidden>— </span>
            <span className="sr-only">{yes ? 'Yes: ' : 'No: '}</span>
            {t}
          </li>
        ))}
      </ul>
    </motion.div>
  );
  return (
    <Section id="for" title={audience.title}>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)]">
        {card(audience.yes.title, audience.yes.items, true, 0)}
        {card(audience.no.title, audience.no.items, false, 1)}
        <Reveal i={2} className="md:col-span-2 lg:col-span-1">
          <Photo
            src={houseImg}
            alt={audience.photoAlt}
            width={1024}
            height={683}
            className="aspect-[16/9] rotate-1 lg:aspect-auto lg:h-full"
            imgClassName="object-[40%_50%]"
          />
        </Reveal>
      </div>
    </Section>
  );
}
