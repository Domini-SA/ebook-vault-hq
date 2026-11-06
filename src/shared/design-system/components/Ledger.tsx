import { hero, PRODUCT } from '@/shared/content';

import { cn } from '../cn';

/** A planilha "one page" do hero: valores fictícios, rotulados para leitor de tela. */
export function LedgerCard({ className }: { className?: string }) {
  return (
    <figure className={cn('rounded-sticker bg-paper px-5 pt-4 pb-5 sticker', className)}>
      <figcaption className="text-heading-s font-bold">{hero.sheetTitle}</figcaption>
      <table className="mt-1 w-full text-data font-medium tabular-nums">
        <caption className="sr-only">{hero.sheetLabel}</caption>
        <tbody>
          {hero.sheet.map(([label, amount]) => (
            <tr key={label} className="border-t-2 border-ink first:border-t-0">
              <th scope="row" className="py-2 text-left font-medium">
                {label}
              </th>
              <td className="py-2 text-right">{amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Capa do ebook em vetor (sem imagem gerada). */
export function EbookCover({ className }: { className?: string }) {
  return (
    <div className={cn('@container relative aspect-[1/1.36]', className)} aria-hidden>
      <div className="absolute inset-0 translate-x-[7%] translate-y-[5%] rounded-sm bg-pink" />
      <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-sm border-3 border-ink bg-ink p-[9%]">
        <p className="display text-[13.5cqw] leading-[0.95] text-lime lowercase">
          the
          <br />
          household
          <br />
          ledger
        </p>
        <span className="grid aspect-square w-[42%] place-items-center self-end rounded-full bg-pink display text-[24cqw] text-ink">
          $
        </span>
      </div>
      <span className="sr-only">{PRODUCT}</span>
    </div>
  );
}
