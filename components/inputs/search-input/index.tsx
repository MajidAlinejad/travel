import * as React from 'react';

import { cn } from '@/lib/utils';
import clsx from 'clsx';
import { Search } from 'lucide-react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const SearchInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <div
        className={clsx(
          'flex h-11 w-auto items-center gap-2 rounded-[8px] border    border-neutral-200 bg-white px-3 py-1 shadow-sm shadow-gray-100 ring-offset-white  ',
          ' focus-within:outline-none focus-within:ring-2 focus-within:ring-neutral-950 focus-within:ring-offset-2',
          props.disabled &&
            'bg-base-natural-1 opacity-50 disabled:cursor-not-allowed'
        )}
      >
        <input
          type={type}
          className={cn(
            'flex h-full  grow text-sm outline-none file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-neutral-950 placeholder:text-neutral-500 ',
            className
          )}
          ref={ref}
          {...props}
        />
        <div className="flex items-center gap-1 text-neutral-500">
          <Search />
        </div>
      </div>
    );
  }
);
SearchInput.displayName = 'Input';

export default SearchInput;
