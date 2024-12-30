'use client';
import { ASSETS } from '@/next.image.mjs';
import style from '@/styles/pay.module.scss';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { PropsWithChildren } from 'react';

type Props = {};

export default function FailPay({ children }: PropsWithChildren) {
  const t = useTranslations('common');
  const pt = useTranslations('page.pay');
  return (
    <div className={style.base}>
      <Image alt={pt('failed')} width={100} height={100} src={ASSETS.payFail} />
      <h3 className="text-base-error">{pt('failed')}</h3>
      <h5 className="text-base-natural-8">{pt('failedMessage')}</h5>

      <p className="font-semibold">{pt('failDesc')}</p>
      {children}
    </div>
  );
}
