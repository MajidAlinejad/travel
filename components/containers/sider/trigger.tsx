'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { IC_Filter1 } from 'ivan-icons';
import { useTranslations } from 'next-intl';

export const Trigger = ({ number }: { number?: number }) => {
  const locale = useCurrentLocale();
  const t = useTranslations('common');
  return (
    <div className="flex items-center gap-2 text-nowrap rounded-3xl border px-4 py-2">
      {t('filters')}
      <IC_Filter1 width={24} height={24} />
      {number && (
        <span className="flex aspect-square h-[20px] items-center justify-center rounded-full border border-rose-600 bg-rose-100 leading-[1px] text-rose-600">
          {number.toLocaleString(locale.hrefLang)}
        </span>
      )}
    </div>
  );
};
