'use client';
import { COUNTRIES } from '@/components/__mocks__/combos.mjs';
import { DateInput } from '@/components/inputs/date-input';
import FormField from '@/lib/shad/extends/form-item';
import SelectBox from '@/lib/shad/select-box';
import { IFormName } from '@/types/forms';
import { useTranslations } from 'next-intl';

export function BirthDayInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      label={t('birthDay')}
      name={name}
      render={({ field }) => (
        <DateInput
          onChange={value => {
            field.onChange(value);
          }}
          value={field.value}
        />
      )}
    />
  );
}

export function BirthCountryInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      name={name}
      label={t('birthCountry')}
      render={({ field }) => (
        <SelectBox
          options={COUNTRIES}
          labelIndex="name"
          valueIndex="value"
          onValueSelected={field.onChange}
          value={field.value as (typeof COUNTRIES)[0]}
        />
      )}
    />
  );
}
