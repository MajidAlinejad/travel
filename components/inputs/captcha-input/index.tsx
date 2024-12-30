import * as React from 'react';

import BetterImage from '@/components/common/fallback-image';
import { Button } from '@/lib/shad/button';
import { cn } from '@/lib/utils';
import { RotateCw } from 'lucide-react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const CaptchaInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <div className="flex h-12 w-full items-center gap-2">
        <input
          type={type}
          className={cn(
            'flex h-12  grow rounded-[8px] border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm shadow-gray-100 ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-neutral-950 placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-950 dark:ring-offset-neutral-950 dark:file:text-neutral-50 dark:placeholder:text-neutral-400 dark:focus-visible:ring-neutral-300',
            className
          )}
          minLength={6}
          maxLength={6}
          ref={ref}
          {...props}
        />
        <div className="flex items-center gap-1">
          <BetterImage
            src={'/static/s.jpg'}
            alt=""
            width={106}
            height={48}
            className="aspect-[106/48] h-[48px] rounded-md object-fill"
          />
          <Button variant={'ghost'} type="button" className="h-[48px] p-1 ">
            <RotateCw />
          </Button>
        </div>
      </div>
    );
  }
);
CaptchaInput.displayName = 'Input';

export default CaptchaInput;
