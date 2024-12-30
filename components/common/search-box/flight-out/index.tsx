'use client';
import {
  CLASS_OPTIONS,
  WAY_OPTIONS,
  WORLD_AIRPORTS_LIST_MOCK,
} from '@/components/__mocks__/combos.mjs';
import EconomicInput from '@/components/inputs/economic-input';
import PassengerNumber from '@/components/inputs/passanger-count/passenger-number';
import SourceDestnationInput from '@/components/inputs/source-destnation-input';
import WayInput from '@/components/inputs/way-input';
import { Button } from '@/lib/shad/button';
import { DatePicker } from '@/lib/shad/extends/date-picker';
import { RangePicker } from '@/lib/shad/extends/range-picker';
import { Form, FormField } from '@/lib/shad/form';
import IvFormItem from '@/lib/shad/form-item';
import { FlightOutSearchSchema } from '@/schemas/search';
import { onInvalid } from '@/util/debug';
import { zodResolver } from '@hookform/resolvers/zod';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import style from '../search.module.scss';

type Props = {
  hasAction?: boolean;
  onSubmit: (data: z.infer<typeof FlightOutSearchSchema>) => void;
  defaultValue?: z.infer<typeof FlightOutSearchSchema>;
};

const FlightOut = ({ onSubmit, defaultValue, hasAction }: Props) => {
  const t = useTranslations('common');
  const form = useForm<z.infer<typeof FlightOutSearchSchema>>({
    resolver: zodResolver(FlightOutSearchSchema),
    defaultValues: {
      way: WAY_OPTIONS[0],
      class: CLASS_OPTIONS[0],
      range: [],
      passenger: {
        adult: 1,
        baby: 0,
        child: 0,
      },
      ...defaultValue,
    },
  });

  const wayInput = form.watch('way');

  useEffect(() => {
    form.reset(defaultValue);
  }, [defaultValue]);

  const onError = (err: any) => {
    onInvalid(err);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit, onError)} className="w-full">
        <section className={style.flightOut}>
          <div className={clsx(style.action, !hasAction && '!hidden')}>
            <FormField
              control={form.control}
              name="way"
              render={({ field }) => (
                <WayInput
                  options={WAY_OPTIONS}
                  value={field.value as (typeof WAY_OPTIONS)[0]}
                  labelIndex={'name'}
                  valueIndex={'value'}
                  onValueSelected={field.onChange}
                />
              )}
            />

            <FormField
              control={form.control}
              name="class"
              render={({ field }) => (
                <EconomicInput
                  options={CLASS_OPTIONS}
                  value={field.value as (typeof CLASS_OPTIONS)[0]}
                  labelIndex={'name'}
                  valueIndex={'value'}
                  onValueSelected={field.onChange}
                />
              )}
            />
          </div>
          <div className={style.container}>
            <SourceDestnationInput
              data={WORLD_AIRPORTS_LIST_MOCK}
              LabelIndex={'name'}
              altIndex="country"
              valueIndex={'id'}
              label={t('airport')}
            />
            <IvFormItem
              hasLable={false}
              name="range"
              render={({ field }) =>
                wayInput?.value === 'oneWay' ? (
                  <DatePicker
                    onChange={data => {
                      field.onChange([data, data]);
                    }}
                    value={field.value?.[0]}
                    className="border-none bg-base-zinc"
                  />
                ) : (
                  <RangePicker
                    onChange={field.onChange}
                    value={field.value}
                    className="border-none bg-base-zinc"
                  />
                )
              }
            />

            <PassengerNumber />
            <Button
              className={clsx(
                style.stylishButton,
                ' gap-2 lg:min-h-[110px] lg:max-w-[300px]'
              )}
            >
              <i className="rounded-xl bg-black/20 p-2">
                <MagnifyingGlassIcon width={36} height={36} />
              </i>
              {t('search')}
            </Button>
          </div>
        </section>
      </form>
    </Form>
  );
};

export default FlightOut;
