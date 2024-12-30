'use client';
import FormField from '@/lib/shad/extends/form-item';
import { Input } from '@/lib/shad/input';
import { IFormName } from '@/types/forms';
import { useTranslations } from 'next-intl';

export function NameInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      label={t('name')}
      name={name}
      render={({ field }) => (
        <Input
          className=" h-10"
          onChange={field.onChange}
          value={field.value}
        />
      )}
    />
  );
}

export function LastNameInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      label={t('lastName')}
      name={name}
      render={({ field }) => (
        <Input className="h-10" onChange={field.onChange} value={field.value} />
      )}
    />
  );
}
