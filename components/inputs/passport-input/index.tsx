'use client';
import { COUNTRIES } from '@/components/__mocks__/combos.mjs';
import FormField from '@/lib/shad/extends/form-item';
import { Input } from '@/lib/shad/input';
import SelectBox from '@/lib/shad/select-box';
import { IFormName } from '@/types/forms';
import { useTranslations } from 'next-intl';
import { DateInput } from '../date-input';
export function PassportNoInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      label={t('passportNo')}
      name={name}
      render={({ field }) => (
        <Input className="h-10" onChange={field.onChange} value={field.value} />
      )}
    />
  );
}

export function PassportCountryInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      name={name}
      label={t('passportCountry')}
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

export function PassportExpireInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      label={t('passportExpiry')}
      name={name}
      render={({ field }) => (
        <DateInput onChange={field.onChange} value={field.value} />
      )}
    />
  );
}
