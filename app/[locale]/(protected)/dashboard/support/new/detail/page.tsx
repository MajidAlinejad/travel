'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import FormField from '@/lib/shad/extends/form-item';
import { Form } from '@/lib/shad/form';
import { Input } from '@/lib/shad/input';
import { Textarea } from '@/lib/shad/textarea';
import { onDebug } from '@/util/debug';
import { FormTypes } from '@/util/form-validators';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { object, z } from 'zod';

export const PaymentSchema = object({
  order_no: FormTypes.number,
  desc: FormTypes.string,
});

const Thread = () => {
  const { calendar, code, hrefLang } = useCurrentLocale();
  const t = useTranslations('common');

  const form = useForm<z.infer<typeof PaymentSchema>>({
    resolver: zodResolver(PaymentSchema),
    defaultValues: {
      desc: '',
    },
  });

  const onSubmit = (data: any) => {
    onDebug(data);
  };

  return (
    <section className="flex h-full flex-col gap-6">
      <main className="flex h-full flex-col gap-3 px-4 ">
        <div className="grid h-full gap-4" style={{ gridAutoRows: 'auto 1fr' }}>
          <nav className="flex items-center justify-between   px-4 ">
            <h3>درخواست پشتیبـــانی</h3>
          </nav>
          <section className="mt-4 flex h-full  max-w-[650px] flex-col gap-4 rounded-2xl  p-3 px-4">
            <div className="rounded-lg border border-base-primary-2 bg-base-primary-0.5 p-4">
              <h5>قبل از ارسال درخواست بدانید</h5>
              <ul className="ms-4 list-outside list-disc pt-2">
                <li>درخواست شما به منزله تغییر تاریخ هتل و پرواز میباشد.</li>
                <li>
                  امکان تغییر تاریخ منوط به بررسی با آژانس تامین کننده و بر اساس
                  قوانین تور بوده که در صورت وجود قابلیت تغییر، همراه با جریمه
                  یا مابه التفاوت می باشد.
                </li>
                <li>
                  درخواست شما نهایتا تا یک روز کاری آینده انجام خواهد شد؛ اما با
                  توجه به اینکه این درخواست توسط تامین‌کننده انجام می‌شود، ممکن
                  است مدت‌زمان بیشتری طول بکشد.
                </li>
              </ul>
            </div>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8 p-4"
              >
                <FormField
                  label={'شرح درخواست'}
                  control={form.control}
                  name={'desc'}
                  render={({ field }) => (
                    <Textarea
                      className="h-[80px]"
                      onChange={value => {
                        field.onChange(value);
                      }}
                      value={field.value}
                    />
                  )}
                />

                <FormField
                  label={'شماره سفارش'}
                  control={form.control}
                  name={'order_no'}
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
                <Button className="w-full gap-2 bg-base-primary-8">
                  ثبت درخواست
                </Button>
              </form>
            </Form>
          </section>
        </div>
      </main>
    </section>
  );
};

export default Thread;
