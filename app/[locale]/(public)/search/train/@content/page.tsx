'use client';
import { MOCKS } from '@/components/__mocks__/cards.mjs';
import {
  FLIGHT_ORDER_OPTIONS,
  HOTEL_ORDER_OPTIONS,
} from '@/components/__mocks__/combos.mjs';
import IvAlert from '@/components/common/alert/ivan-alert';
import BetterLink from '@/components/common/better-link';
import FlightCard from '@/components/common/cards/flight-cards';
import Result from '@/components/containers/result';
import SortInput from '@/components/inputs/sort-input';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import DaySlider from '@/lib/swiper/day-swiper';
import { ROUTES } from '@/next.routes.mjs';
import { IC_Money } from 'ivan-icons';
import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';

type Props = {};

const SearchTour = (props: Props) => {
  const locale = useCurrentLocale();
  const [wayType, setWayType] = useState(FLIGHT_ORDER_OPTIONS[0]);
  const flights = useMemo(() => MOCKS.FLIGHT_MOCK(10), []);
  const t = useTranslations('common');

  return (
    <>
      <DaySlider />
      <div className="flex flex-col items-start gap-5 px-6 py-2">
        <IvAlert
          type="Error"
          action={
            <BetterLink
              className="gap-2 text-small"
              variant={'link'}
              href={ROUTES.home}
            >
              {t('moreInfo')}
              <ArrowLeft width={18} height={18} />
            </BetterLink>
          }
        >
          به مبلغ نهایی تمامی تیکت ها
          <strong className="px-1">
            {Number(20).toLocaleString(locale.hrefLang)}%
          </strong>
          مالیات افزوده میشود .
        </IvAlert>
        <div className="flex w-full items-center justify-between gap-2">
          <SortInput
            options={HOTEL_ORDER_OPTIONS}
            value={wayType}
            labelIndex={'name'}
            valueIndex={'value'}
            onValueSelected={value => setWayType(value)}
          />
          <Button variant={'outline'} className="gap-2 rounded-3xl">
            {t('priceComparison')} <IC_Money width={24} height={24} />
          </Button>
        </div>
        <Result
          totalPages={15}
          currentPage={1}
          title="محل اقامت"
          action={
            <BetterLink
              href={ROUTES.home}
              variant={'link'}
              className="text-base-primary-7"
            >
              مشاهده هتل ها
            </BetterLink>
          }
        >
          <div className="flex flex-col gap-2 py-2">
            {flights.map((data, inx) => (
              <FlightCard key={data.id} {...data} />
            ))}
          </div>
        </Result>
      </div>
    </>
  );
};

export default SearchTour;
