'use client';
import { Button } from '@/lib/shad/button';
import { Switch } from '@/lib/shad/switch';
import { IFlightPersonType } from '@/schemas/ticket';
import { CircleX } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ReactNode, useState } from 'react';
import { UseFieldArrayRemove, useFormContext } from 'react-hook-form';
import { BirthCountryInput, BirthDayInput } from '../births-input';
import { GenderInput } from '../gender-input';
import { LastNameInput, NameInput } from '../names-input';
import { NationalInput } from '../national-input';
import {
  PassportCountryInput,
  PassportExpireInput,
  PassportNoInput,
} from '../passport-input';
import { LocalPerson } from './local-persons';

export default function PersonForm({
  index,
  remove,
  infoNode,
}: {
  index: number;
  infoNode?: ReactNode;
  remove?: UseFieldArrayRemove;
}) {
  const t = useTranslations('common');
  const [IsForeign, setIsForeign] = useState(false);
  const { resetField, clearErrors } = useFormContext();

  const setPerson = (person: IFlightPersonType) => {
    if (person.nationalCode) {
      setIsForeign(false);
    }
    if (person.passportNo) {
      setIsForeign(true);
    }
    resetField(`persons.${index}`, {
      defaultValue: person,
    });
  };
  const onCheckForeign = (value: boolean) => {
    if (value) {
      resetField(`persons.${index}.nationalCode`, {
        defaultValue: null as any,
      });
      clearErrors();
    } else {
      resetField(`persons.${index}.nationalCode`, { defaultValue: '' });
      clearErrors();
    }
    setIsForeign(value);
  };
  return (
    <div className=" grid grid-cols-1  gap-x-2  gap-y-4 border-b border-dashed pb-4 last:border-0 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      <div className="col-span-full  row-span-1 flex justify-between">
        {!infoNode ? (
          <label className=" flex items-center justify-start gap-2 text-h6 font-h6 hover:cursor-pointer">
            {t('foreign')}
            <Switch checked={IsForeign} onCheckedChange={onCheckForeign} />
          </label>
        ) : (
          infoNode
        )}
        <div className="flex items-center justify-end">
          <LocalPerson setPerson={setPerson} />
          {!!index && remove && (
            <Button
              onClick={() => remove?.(index)}
              variant={'link'}
              type="button"
              className="text-base-error "
            >
              {t('removePassenger')}
              <CircleX className="ms-2 inline h-[22px] w-[22px] pb-1 align-sub" />
            </Button>
          )}
        </div>
      </div>
      <NameInput name={`persons.${index}.name`} />
      <LastNameInput name={`persons.${index}.lastname`} />
      <GenderInput name={`persons.${index}.gender`} />
      {!IsForeign && <NationalInput name={`persons.${index}.nationalCode`} />}
      <BirthDayInput name={`persons.${index}.birthday`} />
      {IsForeign && (
        <>
          <PassportNoInput name={`persons.${index}.passportNo`} />
          <PassportCountryInput name={`persons.${index}.passportCountry`} />
          <BirthCountryInput name={`persons.${index}.birthCountry`} />
          <PassportExpireInput name={`persons.${index}.passportExpire`} />
        </>
      )}
    </div>
  );
}
