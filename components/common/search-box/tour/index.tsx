'use client';
import { CITYS_LIST_MOCK } from '@/components/__mocks__/combos.mjs';
import PassengerNumber from '@/components/inputs/passanger-count/passenger-number';
import SourceDestnationInput from '@/components/inputs/source-destnation-input';
import { Button } from '@/lib/shad/button';
import { RangePicker } from '@/lib/shad/extends/range-picker';
import { Form } from '@/lib/shad/form';
import IvFormItem from '@/lib/shad/form-item';
import { TourSearchSchema } from '@/schemas/search';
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
  onSubmit: (data: z.infer<typeof TourSearchSchema>) => void;
  defaultValue?: z.infer<typeof TourSearchSchema>;
};
//
const Tour = ({ onSubmit, defaultValue }: Props) => {
  const t = useTranslations('common');
  const form = useForm<z.infer<typeof TourSearchSchema>>({
    resolver: zodResolver(TourSearchSchema),
    defaultValues: {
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

  const onError = (err: any) => {
    onInvalid(err);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit, onError)} className="w-full">
        <section className={style.flightOut}>
          {/* <div className={style.action}>
        <Button variant={'outline'}>
          {t('oneWay')}
          <ChevronLeft />
        </Button>
        <Button variant={'outline'}>
          {t('economy')}
          <ChevronLeft />
        </Button>
      </div> */}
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
              render={({ field }) => (
                <RangePicker
                  onChange={field.onChange}
                  value={field.value}
                  className="border-none bg-base-zinc"
                />
              )}
            />

            <PassengerNumber />
            <Button
              className={clsx(
                style.stylishButton,
                ' gap-2 lg:min-h-[110px] lg:max-w-[300px]'
              )}
              type="submit"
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

export default Tour;
