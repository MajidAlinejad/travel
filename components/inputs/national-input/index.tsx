'use client';
import FormField from '@/lib/shad/extends/form-item';
import { Input } from '@/lib/shad/input';
import { IFormName } from '@/types/forms';
import { useTranslations } from 'next-intl';

export function NationalInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      name={name}
      label={t('nationalCode')}
      render={({ field }) => (
        <Input className="h-10" onChange={field.onChange} value={field.value} />
      )}
    />
  );
}
