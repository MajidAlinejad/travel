'use client';
import FormField from '@/lib/shad/extends/form-item';
import Select from '@/lib/shad/extends/select';
import { IFormName } from '@/types/forms';
import { useTranslations } from 'next-intl';

export function GenderInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      name={name}
      label={t('gender')}
      render={({ field }) => (
        <Select
          options={['male', 'female']}
          onValueSelected={field.onChange}
          value={field.value}
          renderLable={value => t(value as any)}
        />
      )}
    />
  );
}
