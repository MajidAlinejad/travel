'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';

import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/lib/shad/popover';
import { cn } from '@/lib/utils';
import date, { FORMATS } from '@/util/configs/date';
import { Media } from '@/util/configs/responsive';
import { Close } from '@radix-ui/react-dialog';
import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import { ComponentProps, useEffect, useState } from 'react';
import gregorian from 'react-date-object/calendars/gregorian';
import Jalali from 'react-date-object/calendars/jalali';
import en from 'react-date-object/locales/gregorian_en';
import fa from 'react-date-object/locales/persian_fa';
import { Calendar, DateObject } from 'react-multi-date-picker';
import { Dialog, DialogContent, DialogTrigger } from '../dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../tooltip';
import { ICalendar } from './range-picker';
const faWeekDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];
const faCalendar: ICalendar = {
  type: 'fa',
  calendar: Jalali,
  locale: fa,
  weekdays: faWeekDays,
};

const enCalendar: ICalendar = {
  type: 'en',
  calendar: gregorian,
  locale: en,
  weekdays: undefined,
};
export function DatePicker({
  onChange,
  value,
  ...props
}: {
  value?: string;
  onChange?: (value: string) => void;
} & ComponentProps<typeof Button>) {
  const t = useTranslations('common');
  const [valueObj, setValueObj] = useState<DateObject | undefined>();
  const locale = useLocale();
  const { calendar, code } = useCurrentLocale();
  const [calendarObj, setCalendarObj] = useState(faCalendar);

  useEffect(() => {
    if (locale === 'en') {
      setCalendarObj(enCalendar);
    } else {
      setCalendarObj(faCalendar);
    }
  }, [locale]);

  useEffect(() => {
    const stringDate = valueObj
      ? date(valueObj.toDate()).format(FORMATS.simple)
      : '';
    onChange?.(stringDate);
  }, [JSON.stringify(valueObj)]);

  useEffect(() => {
    if (value) {
      const dateObj = value ? new DateObject(value || '') : undefined;
      setValueObj(dateObj);
    }
  }, [JSON.stringify(value)]);

  const Core = (
    <main className="flex w-auto flex-col gap-2 p-0">
      <div className="flex justify-between border-b border-base-border px-4 py-2">
        <div className="flex gap-2">
          {/* <Button variant={'outline'} onClick={() => setValueObj(undefined)}>
      {t('reset')}
    </Button> */}

          <Button
            variant={'outline'}
            onClick={() => setValueObj(new DateObject())}
          >
            {t('today')}
          </Button>
        </div>

        <Button
          variant={'primary'}
          onClick={() =>
            setCalendarObj(prev =>
              prev.type === 'en' ? faCalendar : (enCalendar as any)
            )
          }
        >
          {calendarObj.type === 'en' ? t('jalali') : t('gregorian')}
        </Button>
      </div>
      <Media greaterThanOrEqual="md">
        <SingleCalendar col={2} />
      </Media>
      <Media lessThan="md">
        <SingleCalendar col={1} />
      </Media>

      <div className="flex items-center justify-between border-t border-base-border px-4 py-2 text-base-typography">
        <small className="flex items-center gap-1 text-base-primary-8">
          {t('departureDate')} :
          <p className="text-base-typography">
            {value ? (
              <>
                {date(valueObj?.toDate())
                  .calendar('jalali')
                  .format(FORMATS.dayMonthFull)}
              </>
            ) : (
              <span>{t('pleaseSelect')}</span>
            )}
          </p>
        </small>
      </div>
    </main>
  );
  const Trigger = (
    <Button
      variant={'outline'}
      {...props}
      className={cn(
        'flex h-full w-full flex-col gap-2 ',
        !value && 'text-muted-foreground',
        props.className
      )}
    >
      <small className="text-base-primary-8">{t('departureDate')}</small>
      <span>
        {valueObj ? (
          date(valueObj?.toDate())
            .locale(code)
            .calendar(calendar)
            .format(FORMATS.dayMonth)
        ) : (
          <></>
        )}
      </span>
    </Button>
  );
  return (
    <>
      <Media greaterThanOrEqual="md" className="h-full">
        <Popover>
          <PopoverTrigger asChild>{Trigger}</PopoverTrigger>
          <PopoverContent className=" flex w-auto bg-base-wall">
            {Core}
          </PopoverContent>
        </Popover>
      </Media>
      <Media lessThan="md" className="!m-0">
        <Dialog>
          <DialogTrigger asChild>{Trigger}</DialogTrigger>
          <DialogContent
            className="h-screen w-screen rounded-lg p-4 md:max-h-[520px]  md:max-w-[374px] "
            hasCloseButton={false}
          >
            {Core}
            <Close asChild>
              <Button variant={'outline'} className="mt-auto h-[40px]">
                <X className="h-5 w-5 " />
                {t('close')}
              </Button>
            </Close>
          </DialogContent>
        </Dialog>
      </Media>
    </>
  );

  function SingleCalendar({ col }: { col: number }) {
    return (
      <Calendar
        className="ivan-calendar"
        weekDays={calendarObj.weekdays}
        value={valueObj}
        onChange={setValueObj as any}
        calendar={calendarObj.calendar}
        monthYearSeparator={` `}
        numberOfMonths={col}
        locale={calendarObj.locale}
        minDate={new Date()}
        mapDays={({ date }) => {
          const isWeekend = date.weekDay.index === 6;
          return {
            children: (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <p
                      className={clsx(
                        'font-normal duration-0',
                        isWeekend && 'text-base-error'
                      )}
                    >
                      {date.format('D')}
                    </p>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{t('departureDate')}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ),
          };
        }}
        renderButton={(direction: any, handleClick: any) => (
          <Button
            className="aspect-square p-1"
            variant={'ghost'}
            onClick={handleClick}
          >
            {direction === 'right' ? (
              <ChevronRight
                className={calendarObj.type === 'fa' ? 'rotate-180' : ''}
              />
            ) : (
              <ChevronLeft
                className={calendarObj.type === 'fa' ? 'rotate-180' : ''}
              />
            )}
          </Button>
        )}
      ></Calendar>
    );
  }
}
