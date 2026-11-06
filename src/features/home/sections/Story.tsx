import { motion } from 'motion/react';

import { audience, inside, method, sample } from '@/shared/content';
import { cn, ContentRow, Pill, Reveal, Section } from '@/shared/design-system';
import { cardVariants } from '@/shared/motion/tokens';

export function Method() {
  return (
    <Section id="method" tone="soft" eyebrow={method.eyebrow} title={method.title}>
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      <Reveal i={3} className="mt-6 overflow-x-auto rounded-sticker bg-paper sticker">
        <table className="w-full min-w-[20rem] text-left">
          <caption className="sr-only">{sample.caption}</caption>
          <thead className="bg-ink text-lime">
            <tr>
              {sample.head.map((h, j) => (
                <th key={h} scope="col" className={cn('px-4 py-3.5 label md:px-6', j === 2 && 'hidden sm:table-cell')}>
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
      <p className="mt-4 text-body-s text-ink-muted">{sample.note}</p>
    </Section>
  );
}

export function Inside() {
  return (
    <Section id="inside" tone="soft" title={inside.title}>
      <ul className="mt-6 max-w-[48rem]">
        {inside.items.map((it, i) => (
          <Reveal as="li" key={it.title} i={i * 0.6}>
            <ContentRow title={it.title} sub={it.sub} format={it.format} />
          </Reveal>
        ))}
      </ul>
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
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {card(audience.yes.title, audience.yes.items, true, 0)}
        {card(audience.no.title, audience.no.items, false, 1)}
      </div>
    </Section>
  );
}
