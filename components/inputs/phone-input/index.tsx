import * as React from 'react';

import FormField from '@/lib/shad/extends/form-item';
import { Input } from '@/lib/shad/input';
import { cn } from '@/lib/utils';
import { IFormName } from '@/types/forms';
import { useTranslations } from 'next-intl';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export function PhoneFormInput({ name }: IFormName) {
  const t = useTranslations('page.login');
  return (
    <FormField
      label={t('Phone')}
      name={name}
      render={({ field }) => (
        <div className=" flex flex-row-reverse rounded-lg p-0.5 ring-black focus-within:ring-2">
          <div
            dir="ltr"
            className="-mt-0.5 flex h-10 grow-0 items-center  rounded-l-[8px] border border-neutral-200 bg-white px-3 py-2 text-sm text-base-natural-6 shadow-sm shadow-gray-100"
          >
            +{98}
          </div>

          <Input
            type="tel"
            minLength={10}
            maxLength={11}
            className={cn(
              ' -mt-0.5 flex h-10 w-full rounded-l-none rounded-r-[8px] border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm shadow-gray-100 outline-none disabled:opacity-50'
            )}
            dir="ltr"
            onChange={field.onChange}
            value={field.value}
          />
        </div>
      )}
    />
  );
}
const PhoneInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <div className="flex flex-row-reverse rounded-lg p-0.5 ring-black focus-within:ring-2">
        <div
          dir="ltr"
          className="flex h-12 grow-0 items-center  rounded-l-[8px] border border-neutral-200 bg-white px-3 py-2 text-sm text-base-natural-6 shadow-sm shadow-gray-100"
        >
          +{98}
        </div>
        <input
          type={type}
          minLength={10}
          maxLength={11}
          className={cn(
            ' flex h-12 w-full  rounded-r-[8px] border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm shadow-gray-100 outline-none disabled:opacity-50',
            className
          )}
          dir="ltr"
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);
PhoneInput.displayName = 'InPhoneInputput';

export default PhoneInput;
