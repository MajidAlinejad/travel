'use client';
import { CLASS_OPTIONS, WAY_OPTIONS } from '@/components/__mocks__/combos.mjs';
import PassengerNumber from '@/components/inputs/passanger-count/passenger-number';
import { useRouter } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { RangePicker } from '@/lib/shad/extends/range-picker';
import { Form } from '@/lib/shad/form';
import IvFormItem from '@/lib/shad/form-item';
import { ROUTES } from '@/next.routes.mjs';
import { FlightOutSearchSchema } from '@/schemas/search';
import { onDebug, onInvalid } from '@/util/debug';
import { zodResolver } from '@hookform/resolvers/zod';
import clsx from 'clsx';
import { IC_Calendar, IC_StatusList } from 'ivan-icons';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const Booking = () => {
  const { replace } = useRouter();
  const form = useForm<z.infer<typeof FlightOutSearchSchema>>({
    resolver: zodResolver(FlightOutSearchSchema),
    defaultValues: {
      way: WAY_OPTIONS[0],
      class: CLASS_OPTIONS[0],
      range: [],
      destnation: { name: 'name', id: 'id' },
      source: { name: 'name', id: 'id' },
      passenger: {
        adult: 1,
        baby: 0,
        child: 0,
      },
    },
  });

  const onSubmit = (data: any) => {
    onDebug(data);
    replace(`${ROUTES.ticket.root.flights}/1${ROUTES.ticket.tabs.passengers}`);
  };
  const onErr = (data: any) => {
    onInvalid(data);
  };

  return (
    <div className="border-neutral rounded-[15px] border-2 bg-white p-[30px] shadow-sm">
      <Form {...form}>
        <form
          className="flex flex-col gap-6"
          onSubmit={form.handleSubmit(onSubmit, onErr)}
        >
          <div className="flex gap-2.5">
            <IC_Calendar className="size-5 text-base-primary-5" />
            تاریخ تور
          </div>
          <IvFormItem
            hasLable={false}
            name="range"
            render={({ field }) => (
              <RangePicker
                onChange={field.onChange}
                value={field.value}
                className="px-4 py-6"
              />
            )}
          />
          <div className="flex flex-col gap-3">
            <div className="flex gap-2.5">
              <IC_Calendar className="size-5 text-base-primary-5" />
              تاریخ تور
            </div>
            <PassengerNumber />
          </div>
          <Button className={clsx(' max-h-12 gap-2 lg:max-w-[300px]')}>
            رزور هتل
            <IC_StatusList />
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default Booking;
