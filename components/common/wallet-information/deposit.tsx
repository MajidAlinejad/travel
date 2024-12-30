'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import FormField from '@/lib/shad/extends/form-item';
import { Form } from '@/lib/shad/form';
import { Input } from '@/lib/shad/input';
import { onDebug } from '@/util/debug';
import { FormTypes } from '@/util/form-validators';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { object, z } from 'zod';

type Props = {};

export const PaymentSchema = object({
  deposit: FormTypes.number,
});

const Deposit = (props: Props) => {
  const t = useTranslations('common');
  const { hrefLang } = useCurrentLocale();
  const form = useForm<z.infer<typeof PaymentSchema>>({
    resolver: zodResolver(PaymentSchema),
    defaultValues: {
      deposit: 0,
    },
  });

  const onSubmit = (data: any) => {
    onDebug(data);
  };

  const setValue = (value: number) => {
    form.setValue('deposit', value);
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 p-4">
        <h5>افزایش موجودی</h5>

        <FormField
          label={'مبلغ مورد نظر'}
          control={form.control}
          name={'deposit'}
          render={({ field }) => (
            <Input
              className="h-[40px]"
              onChange={value => {
                field.onChange(value);
              }}
              value={field.value}
            />
          )}
        />
        <section className="grid grid-cols-2 gap-2">
          <Button
            onClick={() => setValue(1000000)}
            variant={'outline'}
            type="button"
            className="basis-1/2 gap-2"
          >
            <strong>{Number(1000000).toLocaleString(hrefLang)}</strong>
            <small>{t('currency')}</small>
            <Plus width={14} height={14} className="text-purple-500" />
          </Button>
          <Button
            onClick={() => setValue(5000000)}
            variant={'outline'}
            type="button"
            className="basis-1/2 gap-2"
          >
            <strong>{Number(5000000).toLocaleString(hrefLang)}</strong>
            <small>{t('currency')}</small>
            <Plus width={14} height={14} className="text-purple-500" />
          </Button>
          <Button
            onClick={() => setValue(10000000)}
            variant={'outline'}
            type="button"
            className="basis-1/2 gap-2"
          >
            <strong>{Number(10000000).toLocaleString(hrefLang)}</strong>
            <small>{t('currency')}</small>
            <Plus width={14} height={14} className="text-purple-500" />
          </Button>
          <Button
            onClick={() => setValue(50000000)}
            variant={'outline'}
            type="button"
            className="basis-1/2 gap-2"
          >
            <strong>{Number(50000000).toLocaleString(hrefLang)}</strong>
            <small>{t('currency')}</small>
            <Plus width={14} height={14} className="text-purple-500" />
          </Button>
        </section>
        <footer className="flex w-full gap-2">
          <Button variant={'outline'} type="button" className="basis-1/2">
            {t('cancel')}
          </Button>
          <Button className="basis-1/2">{t('submit')}</Button>
        </footer>
      </form>
    </Form>
  );
};

export default Deposit;
