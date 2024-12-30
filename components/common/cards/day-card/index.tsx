'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import date, { FORMATS } from '@/util/configs/date';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';
import style from './day-card.module.scss';
type Tags = {
  icon?: ReactNode;
  title: string;
};
type Props = {
  value: string;
  price?: number;
  isFull?: boolean;
  isCheap?: boolean;
  isExpensive?: boolean;
};

const DayCard = ({ value, isFull, isCheap, isExpensive, price = 0 }: Props) => {
  const t = useTranslations('common');
  const locale = useCurrentLocale();

  if (!value) {
    console.debug(
      ' item not rendered due to lack of not having title or image, please consider title or image.'
    );
    return;
  }

  const day = date(value);
  return (
    <button
      className={style.layout}
      disabled={isFull}
      data-select={day.format(FORMATS.simple) === date().format(FORMATS.simple)}
    >
      <small>{day.format(FORMATS.daymonthDAY)}</small>
      <div>
        {isFull ? (
          <span>تکمیل ظرفیت</span>
        ) : (
          <>
            <span
              className={clsx(
                isCheap && 'text-base-success',
                isExpensive && 'text-base-error'
              )}
            >
              {price.toLocaleString(locale?.hrefLang)}
            </span>
            <p>{t('currency')}</p>
          </>
        )}
      </div>
    </button>
  );
};

export default DayCard;
