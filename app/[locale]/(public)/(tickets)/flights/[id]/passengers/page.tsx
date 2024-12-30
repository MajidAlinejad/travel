'use client';
import { MOCKS } from '@/components/__mocks__/cards.mjs';
import SimpleCard from '@/components/common/cards/filter-card';
import FlightCardSimple from '@/components/common/cards/flight-cards/simple';
import PersonForm from '@/components/inputs/person-form';
import { useRouter } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { Form } from '@/lib/shad/form';
import { ROUTES } from '@/next.routes.mjs';
import { FlightsSchema } from '@/schemas/ticket';
import { onDebug, onInvalid } from '@/util/debug';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalStorage } from '@reactuses/core';
import { IC_Edit } from 'ivan-icons';
import { UserPlus2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';

type Props = {};

export default function Passenger(props: Props) {
  const t = useTranslations('common');
  const { push } = useRouter();
  const flightData = useMemo(() => MOCKS.FLIGHT_MOCK(1)[0], []);
  const [_, setLocalStorage] = useLocalStorage<
    z.infer<typeof FlightsSchema>['persons']
  >('persons', []);

  const form = useForm<z.infer<typeof FlightsSchema>>({
    resolver: zodResolver(FlightsSchema),
    defaultValues: {
      persons: [
        {
          lastname: '',
          name: '',
          passportNo: '',
          nationalCode: '',
        },
      ],
    },
  });
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'persons',
  });

  const onSubmit = (data: z.infer<typeof FlightsSchema>) => {
    onDebug(data);
    setLocalStorage(data.persons);
    push(`${ROUTES.ticket.root.flights}/1${ROUTES.ticket.tabs.confirm}`);
  };
  const onInvalidData = (data: any) => {
    onInvalid(data);
  };

  const addPerson = () => {
    append({ lastname: '', name: '', passportNo: '', nationalCode: '' } as any);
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
            <div className="flex flex-col gap-4">
              {fields.map((field, index) => (
                <PersonForm key={index} index={index} remove={remove} />
              ))}
            </div>
            <div className="flex justify-between py-4">
              {fields.length < 8 && (
                <Button
                  onClick={addPerson}
                  variant={'secondary'}
                  type="button"
                  className="text-base-primary-8 "
                >
                  {t('addPassengerList')}

                  <UserPlus2 className="ms-2 inline  align-middle" />
                </Button>
              )}
            </div>
            <Button type="submit" className="w-full">
              {t('continue')}
            </Button>
          </form>
        </Form>
      </SimpleCard>
      <span className="w-full min-w-[330px] lg:max-w-[330px]">
        <FlightCardSimple {...flightData} disable={false} />
      </span>
    </div>
  );
}
