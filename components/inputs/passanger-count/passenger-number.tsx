'use client';
type Props = {};

import PassangerCount from '@/components/inputs/passanger-count';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { FormField } from '@/lib/shad/form';
import { PassengersSchema } from '@/schemas/search/common';
import clsx from 'clsx';
import { Info } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../../../lib/shad/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../../lib/shad/popover';
import style from './passanger.module.scss';

function PassengerNumber() {
  const t = useTranslations('common');
  const tps = useTranslations('form.messages.passengers');
  const locale = useCurrentLocale();
  const { watch, formState } =
    useFormContext<z.infer<typeof PassengersSchema>>();
  const passengers = watch('passenger');

  const PassngerSum = () => {
    const sum = Number(passengers.adult + passengers.baby + passengers.child);
    if (sum) {
      return (
        <>
          <span>{sum.toLocaleString(locale?.hrefLang)}</span>
          <span>{t('passenger')}</span>
        </>
      );
    }
  };
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className={clsx(
            style.trigger,
            formState.errors.passenger?.root?.message &&
              'ring-1 ring-base-error '
          )}
        >
          <small className=" text-base-primary-8">{t('PassengerNumber')}</small>
          <p className="flex gap-1">
            <PassngerSum />
          </p>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className={style.layout}>
          <div className={style.row}>
            <p className={style.item}>
              {t('adult')}
              <small>({t('adultHint')})</small>
            </p>
            <FormField
              name="passenger.adult"
              render={({ field }) => (
                <PassangerCount
                  min={1}
                  value={field.value}
                  setValue={value => field.onChange(value)}
                />
              )}
            />
          </div>
          <div className={style.row}>
            <p className={style.item}>
              {t('child')}
              <small>({t('childHint')})</small>
            </p>
            <FormField
              name="passenger.child"
              render={({ field }) => (
                <PassangerCount
                  value={field.value}
                  setValue={value => field.onChange(value)}
                />
              )}
            />
          </div>
          <div className={style.row}>
            <p className={style.item}>
              {t('baby')}
              <small>({t('babyHint')})</small>
            </p>
            <FormField
              name="passenger.baby"
              render={({ field }) => (
                <PassangerCount
                  value={field.value}
                  setValue={value => field.onChange(value)}
                />
              )}
            />
          </div>
          {formState.errors.passenger?.root?.message && (
            <div className="flex items-center justify-between gap-2 text-base-error">
              <Info />
              <small className="font-btn">
                {tps(formState.errors.passenger?.root?.message as any)}
              </small>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default PassengerNumber;
