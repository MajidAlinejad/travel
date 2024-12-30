import FormField from '@/lib/shad/extends/form-item';
import { Input } from '@/lib/shad/input';
import { Switch } from '@/lib/shad/switch';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function Discount() {
  const t = useTranslations('common');
  const [hasDiscountCode, setHasDiscountCode] = useState(false);

  return (
    <div className="flex flex-col items-start  gap-4">
      <label className=" flex items-center justify-start gap-2 text-btn font-btn hover:cursor-pointer">
        {t('discountCode')}
        <Switch
          checked={hasDiscountCode}
          onCheckedChange={setHasDiscountCode}
        />
      </label>
      <div className={clsx(!hasDiscountCode && 'hidden', 'flex items-start')}>
        <FormField
          hasLable={false}
          name={'code'}
          render={({ field }) => (
            <Input
              className={clsx('h-10')}
              onChange={field.onChange}
              value={field.value}
            />
          )}
        />
      </div>
    </div>
  );
}
