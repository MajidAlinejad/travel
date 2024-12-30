'use client';
import { WAY_OPTIONS } from '@/components/__mocks__/combos.mjs';
import Curve from '@/components/common/curve';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import { ASSETS } from '@/next.image.mjs';
import { FlightOutSearchSchema } from '@/schemas/search';
import style from '@/styles/control.module.scss';
import date from '@/util/configs/date';
import { CaretDownIcon, CaretUpIcon } from '@radix-ui/react-icons';
import clsx from 'clsx';
import { IC_Calendar, IC_User } from 'ivan-icons';
import { PlaneTakeoff, Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PropsWithChildren, useState } from 'react';
import { z } from 'zod';

const CollapseSearch = ({
  children,
  defaultValue,
}: PropsWithChildren & {
  defaultValue?: z.infer<typeof FlightOutSearchSchema>;
}) => {
  const [isControl, setIsControl] = useState(false);
  const t = useTranslations('common');
  const { hrefLang, calendar, code } = useCurrentLocale();

  const goDate = date(defaultValue?.range[0]).locale(code).calendar(calendar);
  const returnDate = date(defaultValue?.range[1])
    .locale(code)
    .calendar(calendar);
  const passengers =
    Number(defaultValue?.passenger.adult) +
    Number(defaultValue?.passenger.child) +
    Number(defaultValue?.passenger.baby);

  const source = defaultValue?.source;
  const destnation = defaultValue?.destnation;
  const onWay = defaultValue?.way?.value === WAY_OPTIONS[0].value;

  return (
    <main className={clsx(style.main, isControl && 'lg:mb-[100px]')}>
      <div className={style.banner}>
        <div
          className={style.banner}
          style={{ backgroundImage: `url(${ASSETS.headingGraphic})` }}
        ></div>
      </div>
      <div
        className={style.container}
        style={{ backgroundImage: `url(${ASSETS.headingGraphic})` }}
      >
        <section className="relative max-lg:w-full max-lg:px-4 max-md:px-2">
          <div
            onClick={() => {
              setIsControl(true);
            }}
            className={clsx(
              style.searchWrapper,
              isControl ? '!hidden' : 'flex'
            )}
          >
            <section>
              <span className={style.graySpan}>
                <PlaneTakeoff />
                {t('planeTicket')}
              </span>
              <span>
                {source?.name}
                <CaretDownIcon />
              </span>
              <span className={style.graySpan}> {t('to')}</span>
              <span>
                {destnation?.name}
                <CaretDownIcon />
              </span>
            </section>

            <section>
              <span className={style.graySpan}>
                <IC_Calendar />
                {t('date')}:
              </span>
              <span className="flex items-center  gap-1">
                {Number(goDate.format('DD')).toLocaleString(hrefLang)}
                {goDate.format(' MMMM')}
              </span>
              {!onWay && (
                <>
                  <span className={style.graySpan}> {t('till')}</span>
                  <span>
                    {Number(returnDate.format('DD')).toLocaleString(hrefLang)}
                    {returnDate.format(' MMMM')}
                    <CaretDownIcon />
                  </span>
                </>
              )}
            </section>

            <section>
              <span className={style.graySpan}>
                <IC_User />
                {t('PassengerNumber')}:
              </span>
              <span>
                {passengers.toLocaleString(hrefLang)} {t('passenger')}
                <CaretDownIcon />
              </span>
            </section>
            <Button variant={'default'} className={style.button}>
              {t('search')}
              <Search />
            </Button>
          </div>
          <Curve className={clsx(style.curveRight, isControl && 'hidden')} />
          <Curve className={clsx(style.curveLeft, isControl && 'hidden')} />
        </section>
        <div className={clsx(style.div, isControl ? 'flex' : '!hidden')}>
          <CaretUpIcon
            onClick={() => setIsControl(false)}
            width={42}
            height={42}
            className={style.caret}
          />
          {children}
        </div>
      </div>
    </main>
  );
};

export default CollapseSearch;
