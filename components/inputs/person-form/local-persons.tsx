'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import Modal from '@/lib/shad/extends/modal';
import { IFlightPersonType } from '@/schemas/ticket';
import date, { FORMATS } from '@/util/configs/date';
import { useLocalStorage } from '@reactuses/core';
import { UserCheck } from 'lucide-react';
import { useState } from 'react';

type LocalPerson = {
  setPerson: (person: IFlightPersonType) => void;
};
export function LocalPerson({ setPerson }: LocalPerson) {
  const [isOpen, setOpen] = useState(false);
  const [persons] = useLocalStorage<IFlightPersonType[]>('persons', []);
  const { code, calendar } = useCurrentLocale();
  if (!persons?.length) {
    return;
  }
  return (
    <Modal
      open={isOpen}
      onOpenChange={setOpen}
      title=" انتخاب مسافران سابق"
      Trigger={
        <Button
          variant={'outline'}
          type="button"
          className="text-base-primary-7 "
        >
          <span className="max-md:hidden"> انتخاب مسافران سابق</span>
          <UserCheck className="inline h-[22px] w-[22px] pb-1 align-sub md:ms-2" />
        </Button>
      }
    >
      <div className="my-4 flex flex-col gap-2 border-t py-2 pt-4">
        {persons?.map(person => (
          <Button
            key={JSON.stringify(person)}
            onClick={() => {
              setPerson(person);
              setOpen(false);
            }}
            variant={'ghost'}
            className="flex items-center justify-between"
          >
            <span className="text-pr font-pr text-base-typography">
              {person.name} {person.lastname}
            </span>
            <span>
              متولد :
              {date(person.birthday)
                .calendar(calendar)
                .locale(code)
                .format(FORMATS.dayMonth)}
            </span>
          </Button>
        ))}
      </div>
    </Modal>
  );
}
