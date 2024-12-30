import { USER_DATA } from '@/components/__mocks__/user';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { ROUTES } from '@/next.routes.mjs';
import date, { FORMATS } from '@/util/configs/date';
import { useTranslations } from 'next-intl';
import BetterLink from '../better-link';
import Badge from './badge';

const mock = USER_DATA;

export default function DashTourCard(tour: (typeof mock.tours)[0]) {
  const t = useTranslations('page.flights');
  const tc = useTranslations('common');
  const { calendar, code } = useCurrentLocale();
  return (
    <div className="min-h-[147px]  rounded-2xl border p-4">
      <nav className="flex justify-between pb-4">
        <div>
          <small>نوع سفر</small>
          <h6>{tour.title}</h6>
          <p className="mt-2">
            {date(tour.departureDate)
              .calendar(calendar)
              .format(FORMATS.dayMonthFull)}
            {' - '}
            {date(tour.returnDate)
              .calendar(calendar)
              .format(FORMATS.dayMonthFull)}
          </p>
        </div>
        <div>
          <Badge>نهایی شده</Badge>
        </div>
      </nav>
      <section className="flex items-center justify-between border-t py-2">
        <div>
          {tc('trackingNumber')}{' '}
          <h6 className="inline px-4 align-sub">{tour.trakingNumber}</h6>
        </div>
        <div>
          {tc('amount')}{' '}
          <h6 className="inline px-4">
            {Number(tour.price).toLocaleString(code)}
            <small>{tc('currency')}</small>
          </h6>
        </div>
        <BetterLink
          href={ROUTES.home}
          variant={'link'}
          className="text-base-primary-8"
        >
          {t('refundRules')}
        </BetterLink>
      </section>
    </div>
  );
}
