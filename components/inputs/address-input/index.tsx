'use client';
import FormField from '@/lib/shad/extends/form-item';
import { Textarea } from '@/lib/shad/textarea';
import { IFormName } from '@/types/forms';
import { useTranslations } from 'next-intl';

export function AddressInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      label={t('address')}
      name={name}
      render={({ field }) => (
        <Textarea
          className=" h-10"
          onChange={field.onChange}
          value={field.value}
        />
      )}
    />
  );
}
