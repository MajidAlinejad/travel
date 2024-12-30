'use client';
import { USER_DATA } from '@/components/__mocks__/user';
import WalletInformation from '@/components/common/wallet-information';
import Result from '@/components/containers/result';
import { DateInput } from '@/components/inputs/date-input';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import FormField from '@/lib/shad/extends/form-item';
import Select from '@/lib/shad/extends/select';
import { Form } from '@/lib/shad/form';
import { Input } from '@/lib/shad/input';
import { ToggleGroup, ToggleGroupItem } from '@/lib/shad/toggle-group';
import { FilterSchema } from '@/schemas/dashboard';
import date, { FORMATS } from '@/util/configs/date';
import { onDebug } from '@/util/debug';
import { zodResolver } from '@hookform/resolvers/zod';
import { Download, Filter } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const mock = USER_DATA;
const Wallet = () => {
  const t = useTranslations('page.dashboard');

  const { wallet } = mock;

  return (
    <section className="flex flex-col gap-6">
      <WalletInformation {...wallet} hideInfo />
      <main className="flex h-full flex-col gap-3 px-4 ">
        <h4>تاریخچه تراکنش ها و درخواست ها</h4>
        <div className="grid h-full gap-2" style={{ gridAutoRows: 'auto 1fr' }}>
          <nav className="flex items-center justify-between pt-4">
            <DashToggle />
            <Button className="gap-2 bg-base-primary-8">
              <Download />
              خروجی اکسل
            </Button>
          </nav>
          {Filters()}
          <Result
            currentPage={1}
            totalPages={5}
            className="grid h-full min-h-[500px]"
            style={{ gridAutoRows: 'auto 1fr auto' }}
          >
            {Array.from({ length: 10 }).map((_, inx) => (
              <TransactionItem key={inx} />
            ))}
          </Result>
        </div>
      </main>
    </section>
  );
};

export default Wallet;

function Filters() {
  const t = useTranslations('common');
  const form = useForm<z.infer<typeof FilterSchema>>({
    resolver: zodResolver(FilterSchema),
    defaultValues: {
      transaction: 'all',
    },
  });

  const onSubmit = (data: any) => {
    onDebug(data);
  };
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex items-end gap-3 p-2 "
      >
        <FormField
          control={form.control}
          label={'نوع تراکنش'}
          name={'transaction'}
          render={({ field }) => (
            <Select
              options={['all', 'in', 'out']}
              onValueSelected={field.onChange}
              value={field.value}
              renderLable={value => t(`transaction.${value}` as any)}
            />
          )}
        />
        <FormField
          label={'از تاریخ'}
          name={'fromDate'}
          render={({ field }) => (
            <DateInput
              onChange={value => {
                field.onChange(value);
              }}
              value={field.value}
            />
          )}
        />

        <FormField
          label={'تا'}
          name={'toDate'}
          render={({ field }) => (
            <DateInput
              onChange={value => {
                field.onChange(value);
              }}
              value={field.value}
            />
          )}
        />

        <FormField
          label={'از مبلغ'}
          name={'fromAmount'}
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
        <FormField
          label={'تا'}
          name={'toAmount'}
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
        <Button variant={'secondary'}>
          <Filter />
        </Button>
      </form>
    </Form>
  );
}

function TransactionItem() {
  const { calendar, code, hrefLang } = useCurrentLocale();
  return (
    <div className="mb-2 flex items-center justify-around rounded-2xl border bg-white px-4 py-3">
      <p>
        {date()
          .calendar(calendar)
          .locale(code)
          .format(FORMATS.dayMonthClockFull)}
      </p>
      <p className="text-base-error">
        {Number('-11606400').toLocaleString(hrefLang)}
      </p>

      <p className="rounded-xl bg-slate-200 p-1 px-3">
        کاهش شارژ / اعتبار بابت خرید خدمات
      </p>

      <p className="font-light">سفارش ۲۹۴۸۹۰۲۸۴۹۰۳۸ - خرید بلیط</p>
    </div>
  );
}

function DashToggle() {
  return (
    <ToggleGroup
      onChange={() => {}}
      type="single"
      className="h-[40px] flex-row-reverse justify-evenly gap-0 rounded-lg bg-base-wall bg-gray-200 px-1 py-1"
    >
      <ToggleGroupItem
        className="h-full text-[13px] font-semibold text-slate-400 data-[state=on]:bg-white data-[state=on]:text-black"
        value={'t'}
      >
        تراکنش ها
      </ToggleGroupItem>
      <ToggleGroupItem
        value={'d'}
        className="h-full text-[13px] font-semibold text-slate-400 data-[state=on]:bg-white data-[state=on]:text-black"
      >
        درخواست‌های انتقال موجودی
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
