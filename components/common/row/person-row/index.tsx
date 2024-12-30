import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { IFlightPersonType } from '@/schemas/ticket';
import date, { FORMATS } from '@/util/configs/date';
import { useTranslations } from 'next-intl';

export default function PersonRowItem(person: IFlightPersonType) {
  const t = useTranslations('common');
  const { calendar, code, hrefLang } = useCurrentLocale();
  return (
    <div className="grid justify-between gap-2 gap-y-4 border-b px-1 py-4 text-link font-link text-base-natural-4 last:border-none lg:grid-cols-3 xl:flex  ">
      <span className="flex  items-center gap-2">
        {t('nameAndSurname')}:
        <span className="text-base-typography">{`${person.name} ${person.lastname}`}</span>
      </span>
      <span className="flex  items-center gap-2">
        {t('gender')}:
        <span className="text-base-typography">{t(person.gender)}</span>
      </span>
      <span className="flex  items-center gap-2">
        {t('age')}:
        <span className="text-base-typography">
          {date().diff(person.birthday, 'years').toLocaleString(hrefLang)}
        </span>
      </span>
      <span className="flex  items-center gap-2">
        {t('birthDay')}:
        <span className="text-base-typography">
          {date(person.birthday)
            .locale(code)
            .calendar(calendar)
            .format(FORMATS.simple)}
        </span>
      </span>
      <span className="flex  items-center gap-2">
        {t('nationalCode')}:
        <span className="text-base-typography">
          {person.nationalCode ? person.nationalCode : t('foreign')}
        </span>
      </span>
    </div>
  );
}
