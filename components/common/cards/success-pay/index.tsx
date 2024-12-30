'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import { ASSETS } from '@/next.image.mjs';
import style from '@/styles/pay.module.scss';
import date, { FORMATS } from '@/util/configs/date';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { PropsWithChildren } from 'react';

export default function SuccessPay({ children }: PropsWithChildren) {
  const { calendar, hrefLang } = useCurrentLocale();
  const t = useTranslations('common');
  const pt = useTranslations('page.pay');
  return (
    <div className={style.base}>
      <Image
        alt={pt('success')}
        width={100}
        height={100}
        src={ASSETS.paySuccess}
      />
      <h3 className="text-base-success">{pt('success')}</h3>
      <h5 className="text-base-natural-8">{pt('successMessage')}</h5>
      <Button className="ms-auto bg-base-wall" variant={'outline'}>
        {pt('printReceipt')}
      </Button>
      <section className="flex w-full flex-col items-center  justify-between gap-4 rounded-2xl border bg-base-wall p-4">
        <div className="flex w-full items-center justify-between">
          <span className="text-link font-link text-base-natural-5">
            {t('date')}:
          </span>
          <p>{date().calendar(calendar).format(FORMATS.flatFull)}</p>
        </div>
        <div className="flex w-full items-center justify-between">
          <span className="text-link font-link text-base-natural-5">
            {t('amount')}:
          </span>
          <p>{Number(20000000).toLocaleString(hrefLang)} تومان</p>
        </div>
        <div className="flex w-full items-center justify-between">
          <span className="text-link font-link text-base-natural-5">
            {t('trackingNumber')}:
          </span>
          <p>990770189239812118</p>
        </div>
      </section>
      {children}
    </div>
  );
}
