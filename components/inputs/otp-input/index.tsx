import { InputOTP, InputOTPSlot } from '@/lib/shad/input-otp';
import { ComponentPropsWithoutRef } from 'react';

type Props = Omit<
  ComponentPropsWithoutRef<typeof InputOTP>,
  'render' | 'maxLength'
>;

const IvOtpInput = (props: Props) => {
  return (
    <div dir="ltr" className="flex items-center justify-center">
      <InputOTP {...props} maxLength={6}>
        <InputOTPSlot
          className="h-[60px] w-[60px] rounded-lg border !text-h4 ring-base-primary-4 md:h-[80px] md:w-[80px]"
          index={0}
        />
        <InputOTPSlot
          className="h-[60px] w-[60px] rounded-lg border !text-h4 ring-base-primary-4 md:h-[80px] md:w-[80px]"
          index={1}
        />
        <InputOTPSlot
          className="h-[60px] w-[60px] rounded-lg border !text-h4 ring-base-primary-4 md:h-[80px] md:w-[80px]"
          index={2}
        />
        <InputOTPSlot
          className="h-[60px] w-[60px] rounded-lg border !text-h4 ring-base-primary-4 md:h-[80px] md:w-[80px]"
          index={3}
        />
        <InputOTPSlot
          className="h-[60px] w-[60px] rounded-lg border !text-h4 ring-base-primary-4 md:h-[80px] md:w-[80px]"
          index={4}
        />
      </InputOTP>
    </div>
  );
};

export default IvOtpInput;
