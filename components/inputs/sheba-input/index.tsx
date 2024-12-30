import * as React from 'react';

import FormField from '@/lib/shad/extends/form-item';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/lib/shad/input-otp';
import { cn } from '@/lib/utils';
import { IFormName } from '@/types/forms';
import { useTranslations } from 'next-intl';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export function ShebaInput({ name }: IFormName) {
  const t = useTranslations('common');
  return (
    <FormField
      label={t('shebaNumber')}
      name={name}
      render={({ field }) => (
        <div dir="ltr" className="">
          <InputOTP
            dir="ltr"
            minLength={24}
            maxLength={24}
            className={cn(
              ' -mt-0.5 flex h-10 w-full flex-row-reverse rounded-l-none rounded-r-[8px] border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm shadow-gray-100 outline-none focus:outline-none disabled:opacity-50'
            )}
            containerClassName="gap-0 md:gap-3 "
            onChange={value => {
              // console.log(value);
              field.onChange(value);
            }}
            value={field.value}
          >
            <div
              dir="ltr"
              className="-mt-0.5 flex h-10 grow-0 items-center  rounded-[8px] border border-neutral-200 bg-white px-3 py-2 text-sm text-base-natural-6 shadow-sm shadow-gray-100"
            >
              IR
            </div>
            <InputOTPGroup dir="ltr" className="w-1/4 max-w-24">
              <InputOTPSlot
                className=" h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4 "
                index={0}
              />
              <InputOTPSlot
                className=" h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4 "
                index={1}
              />
              <InputOTPSlot
                className=" h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4 "
                index={2}
              />
              <InputOTPSlot
                className=" h-[40px] w-1/4 border-none bg-white  !text-btn !ring-0 ring-base-primary-4 "
                index={3}
              />
            </InputOTPGroup>

            <InputOTPGroup dir="ltr" className="w-1/4 max-w-24">
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={4}
              />

              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={5}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={6}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={7}
              />
            </InputOTPGroup>

            <InputOTPGroup dir="ltr" className="w-1/4 max-w-24">
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={8}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={9}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={10}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={11}
              />
            </InputOTPGroup>

            <InputOTPGroup dir="ltr" className="w-1/4 max-w-24">
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={12}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={13}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={14}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={15}
              />
            </InputOTPGroup>

            <InputOTPGroup dir="ltr" className="w-1/4 max-w-24">
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={16}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={17}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={18}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={19}
              />
            </InputOTPGroup>
            <InputOTPGroup dir="ltr" className="w-1/4 max-w-24">
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={20}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={21}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={22}
              />
              <InputOTPSlot
                className="h-[40px] w-1/4 border-none bg-white  !text-btn ring-base-primary-4  "
                index={23}
              />
            </InputOTPGroup>
          </InputOTP>
        </div>
      )}
    />
  );
}

export default ShebaInput;
