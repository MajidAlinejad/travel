'use client';
import { MOCKS } from '@/components/__mocks__/cards.mjs';
import SimpleCard from '@/components/common/cards/filter-card';
import FlightTicketCard from '@/components/common/cards/flight-tiket-card';
import PersonRowItem from '@/components/common/row/person-row';
import { Button } from '@/lib/shad/button';
import { IFlightPersonType } from '@/schemas/ticket';
import { useLocalStorage } from '@reactuses/core';
import { IC_Download, IC_Ticket, IC_User } from 'ivan-icons';

type Props = {};

export default function Issue(props: Props) {
  const [persons] = useLocalStorage<IFlightPersonType[]>('persons', []);
  const Action = () => (
    <div className="flex items-center justify-end">
      <Button variant={'link'}>قوانین استرداد</Button>
      <Button variant={'outline'} className="bg-base-wall">
        دانلود بلیط
        <IC_Download className="ms-1 inline h-[18px] w-[18px] align-sub  " />
      </Button>
    </div>
  );

  return (
    <div className="mx-auto flex max-w-[1000px] flex-col items-start gap-4">
      <SimpleCard
        className="grow bg-transparent "
        heading="بلیط"
        icon={<IC_Ticket />}
        action={(<Action />) as any}
      >
        <FlightTicketCard {...MOCKS.FLIGHT_MOCK(1)[0]} disable={false} />
      </SimpleCard>

      <SimpleCard
        className="grow bg-transparent "
        heading="مسافران"
        icon={<IC_User />}
      >
        <div className="rounded-2xl bg-base-wall p-4 shadow-sm">
          {persons?.map((person, inx) => (
            <PersonRowItem {...person} key={inx} />
          ))}
        </div>
      </SimpleCard>
    </div>
  );
}
