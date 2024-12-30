'use client';
import {
  CITYS_LIST_MOCK,
  COUPE_OPTIONS,
  WAY_OPTIONS,
} from '@/components/__mocks__/combos.mjs';
import CoupeInput from '@/components/inputs/coupe-input';
import PassengerNumber from '@/components/inputs/passanger-count/passenger-number';
import SourceDestnationInput from '@/components/inputs/source-destnation-input';
import WayInput from '@/components/inputs/way-input';
import { Button } from '@/lib/shad/button';
import { DatePicker } from '@/lib/shad/extends/date-picker';
import { RangePicker } from '@/lib/shad/extends/range-picker';
import { Form, FormField } from '@/lib/shad/form';
import IvFormItem from '@/lib/shad/form-item';
import { TrainSearchSchema } from '@/schemas/search';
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
  onSubmit: (data: z.infer<typeof TrainSearchSchema>) => void;
  defaultValue?: z.infer<typeof TrainSearchSchema>;
};

const Train = ({ onSubmit, defaultValue, hasAction }: Props) => {
  const t = useTranslations('common');
  const form = useForm<z.infer<typeof TrainSearchSchema>>({
    resolver: zodResolver(TrainSearchSchema),
    defaultValues: {
      way: WAY_OPTIONS[0],
      coupe: COUPE_OPTIONS[0],
      range: [],
      passenger: {
        adult: 1,
        baby: 0,
        child: 0,
      },
      ...defaultValue,
    },
  });

  useEffect(() => {
    form.reset(defaultValue);
  }, [defaultValue]);

  const wayInput = form.watch('way');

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
              name="coupe"
              render={({ field }) => (
                <CoupeInput
                  options={COUPE_OPTIONS}
                  value={field.value as (typeof COUPE_OPTIONS)[0]}
                  labelIndex={'name'}
                  valueIndex={'value'}
                  onValueSelected={field.onChange}
                />
              )}
            />
          </div>
          <div className={style.container}>
            <SourceDestnationInput
              data={CITYS_LIST_MOCK}
              LabelIndex={'name'}
              valueIndex={'id'}
              label={t('city')}
            />
            <IvFormItem
              hasLable={false}
              name="range"
              render={({ field }) =>
                wayInput?.value === 'oneWay' ? (
                  <DatePicker
                    onChange={data => field.onChange([data, data])}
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

export default Train;
