'use client';

import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { ICalendar } from '@/lib/shad/extends/range-picker';
import date, { FORMATS } from '@/util/configs/date';
import clsx from 'clsx';
import { useLocale } from 'next-intl';
import { ComponentProps, useEffect, useState } from 'react';
import DateObject from 'react-date-object';
import gregorian from 'react-date-object/calendars/gregorian';
import Jalali from 'react-date-object/calendars/jalali';
import en from 'react-date-object/locales/gregorian_en';
import fa from 'react-date-object/locales/persian_fa';
import DatePicker from 'react-multi-date-picker';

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
export function DateInput({
  onChange,
  value,
  ...props
}: {
  value?: string;
  onChange?: (value?: string) => void;
} & ComponentProps<typeof DatePicker>) {
  const locale = useLocale();
  const currentLocale = useCurrentLocale();
  const [calendarObj, setCalendarObj] = useState(faCalendar);
  useEffect(() => {
    if (locale === 'en') {
      setCalendarObj(enCalendar);
    } else {
      setCalendarObj(faCalendar);
    }
  }, [locale]);
  const onValueChanged = (
    value: DateObject | DateObject[] | DateObject[][] | null
  ) => {
    if (value) {
      const day = (value as DateObject | null)
        ?.setCalendar(enCalendar.calendar)
        .setLocale(enCalendar.locale)
        ?.format(FORMATS.simple);
      onChange?.(day);
    } else {
      onChange?.(undefined);
    }
  };
  return (
    <div {...(props as any)}>
      <DatePicker
        calendar={calendarObj.calendar}
        locale={calendarObj.locale}
        {...props}
        weekDays={calendarObj.weekdays}
        onChange={onValueChanged}
        value={
          value
            ? date(value)
                .calendar(currentLocale.calendar)
                .format(FORMATS.simple)
            : undefined
        }
        calendarPosition="bottom-right"
        className="ivan-calendar-single"
        inputClass={clsx('ivan-date-input', props.className)}
      />
    </div>
  );
}
