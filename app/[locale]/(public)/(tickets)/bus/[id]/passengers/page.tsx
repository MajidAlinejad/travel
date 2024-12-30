'use client';
import { MOCKS } from '@/components/__mocks__/cards.mjs';
import BusMap from '@/components/common/cards/bus-cards/bus-map';
import BusCardSimple from '@/components/common/cards/bus-cards/simple';
import SimpleCard from '@/components/common/cards/filter-card';
import PersonForm from '@/components/inputs/person-form';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { useRouter } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { Form, FormField } from '@/lib/shad/form';
import { ROUTES } from '@/next.routes.mjs';
import { BusSchema } from '@/schemas/ticket';
import { onDebug, onInvalid } from '@/util/debug';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalStorage } from '@reactuses/core';
import { IC_Edit } from 'ivan-icons';
import { Info } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { useFieldArray, UseFieldArrayRemove, useForm } from 'react-hook-form';
import { z } from 'zod';

type Props = {};

export default function Passenger(props: Props) {
  const t = useTranslations('common');
  const { hrefLang } = useCurrentLocale();
  const { push } = useRouter();
  const busData = useMemo(() => MOCKS.BUS_MOCK(1)[0], []);
  const [_, setLocalStorage] = useLocalStorage<
    z.infer<typeof BusSchema>['persons']
  >('persons', []);

  const form = useForm<z.infer<typeof BusSchema>>({
    resolver: zodResolver(BusSchema),
    defaultValues: {
      seats: [],
      persons: [],
    },
  });
  const { fields, append, replace, remove } = useFieldArray({
    control: form.control,
    name: 'persons',
  });

  const onSubmit = (data: z.infer<typeof BusSchema>) => {
    onDebug(data);
    setLocalStorage(data.persons);
    push(`${ROUTES.ticket.root.flights}/1${ROUTES.ticket.tabs.confirm}`);
  };
  const onInvalidData = (data: any) => {
    onInvalid(data);
  };

  const removerPerson: UseFieldArrayRemove = index => {
    const persons = form.getValues('persons');
    const seatNumber = persons[index as number].seatNumber;
    const busSeat = form.getValues('seats');
    const filtered = busSeat.filter(item => item !== seatNumber);
    form.setValue('seats', filtered);
    remove(index);
  };

  const addPerson = (seats: number[]) => {
    replace(
      seats.map((seatNumber, inx) => {
        const persons = form.getValues('persons');
        const prevData = persons[seatNumber];
        return prevData
          ? {
              ...prevData,
              seatNumber: seatNumber,
            }
          : {
              lastname: '',
              name: '',
              passportNo: '',
              nationalCode: '',
              seatNumber: seatNumber,
            };
      }) as any
    );
    console.log(fields);
  };

  return (
    <div className="flex flex-col-reverse items-start gap-4 lg:flex-row">
      <SimpleCard
        className="grow border border-base-border shadow-sm"
        heading={t('passengerInformationEntry')}
        icon={<IC_Edit />}
      >
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit, onInvalidData)}
            className="flex flex-col gap-2 p-4"
          >
            <div className="mb-10 flex flex-col border-b pb-10 md:flex-row lg:flex-col xl:flex-row">
              <div className="flex basis-1/3 flex-col justify-start gap-10 py-6">
                <p className="px-3 text-justify text-base-natural-6">
                  <Info className="me-1 inline " />
                  صندلی‌های موردنظر خود را انتخاب نمایید. صندلی‌ها با اولین کلیک
                  انتخاب و با کلیک بعدی از انتخاب خارج می‌شوند.
                </p>
                {!!Number(form.watch('seats').length) && (
                  <div className="px-3 text-btn text-base-primary-7">
                    <strong className="px-2">
                      {Number(form.watch('seats').length).toLocaleString(
                        hrefLang
                      )}
                    </strong>
                    صندلی انتخاب شده است
                  </div>
                )}
              </div>
              <FormField
                name={'seats'}
                render={({ field }) => (
                  <BusMap
                    value={field.value}
                    onChange={value => {
                      addPerson(value);
                      field.onChange(value);
                    }}
                  />
                )}
              />
            </div>
            <div className="flex flex-col gap-4">
              {fields.map((field, index) => (
                <PersonForm
                  infoNode={
                    <div className="flex items-center justify-center rounded-2xl   px-4 text-base-primary-7">
                      صندلی شماره :
                      <strong>
                        {Number(field.seatNumber).toLocaleString(hrefLang)}
                      </strong>
                    </div>
                  }
                  key={index}
                  index={index}
                  remove={removerPerson}
                />
              ))}
            </div>

            <Button type="submit" className="w-full">
              {t('continue')}
            </Button>
          </form>
        </Form>
      </SimpleCard>
      <span className="w-full min-w-[330px] lg:max-w-[330px]">
        <BusCardSimple {...busData} disable={false} />
      </span>
    </div>
  );
}
