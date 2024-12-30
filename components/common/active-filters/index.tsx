import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { useTranslations } from 'next-intl';
import { PropsWithChildren } from 'react';

type Props = {
  count: number;
  total: number;
} & PropsWithChildren;

const ActiveFilters = ({ count, total, children }: Props) => {
  const t = useTranslations('common');
  const locale = useCurrentLocale();
  return (
    <div className="flex flex-col items-start justify-start gap-2">
      <h6
        className="font-medium"
        dangerouslySetInnerHTML={{
          __html: t.markup('showItem', {
            important: chunks => `<strong>${chunks}</strong>`,
            value: count.toLocaleString(locale.hrefLang),
            total: total.toLocaleString(locale.hrefLang),
          }),
        }}
      />
      <div className="flex flex-col items-start justify-start gap-2">
        {children}
      </div>
    </div>
  );
};

export default ActiveFilters;
