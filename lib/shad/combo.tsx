'use client';

import { MapPin } from 'lucide-react';
import * as React from 'react';

import { Button } from '@/lib/shad/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/lib/shad/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/lib/shad/popover';
import { cn } from '@/lib/utils';
import clsx from 'clsx';

type ICombobox<T> = {
  value?: T;
  label?: string;
  data: T[];
  valueIndex: keyof T;
  altIndex?: keyof T;
  LabelIndex: keyof T;
  onValueChange: (value?: T) => void;
} & React.ComponentProps<typeof Button>;
export function Combobox<T>({
  data,
  LabelIndex,
  valueIndex,
  altIndex,
  onValueChange,
  value,
  label,
  ...props
}: ICombobox<T>) {
  const [open, setOpen] = React.useState(false);

  const setValue = (selected: T) => {
    onValueChange(selected);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          {...props}
          className={clsx(
            ' flex h-full w-full flex-col items-start justify-center gap-2 text-ellipsis text-wrap  px-6 ',
            props.className
          )}
        >
          <small className="text-base-primary-8 ">{label}</small>
          <h5 className="text-ellipsis text-wrap">
            {value ? String(value?.[LabelIndex]) : ''}
          </h5>
        </Button>
      </PopoverTrigger>
      <PopoverContent className=" p-0">
        <Command>
          <CommandInput className="px-2" placeholder="جستجو" />
          <CommandList>
            <CommandEmpty>موردی یافت نشد</CommandEmpty>
            <CommandGroup>
              {data.map(item => (
                <CommandItem
                  key={String(item?.[valueIndex])}
                  value={`${item?.[LabelIndex]},
                    ${altIndex ? item?.[altIndex] : ''}
                    `}
                  onSelect={() => setValue(item)}
                  className="flex items-center justify-start gap-2 py-3"
                >
                  <MapPin
                    className={cn(
                      'h-6 w-6',
                      value?.[valueIndex] === item[valueIndex] &&
                        'text-base-primary-6'
                    )}
                  />
                  <p
                    className={clsx(
                      'flex flex-col text-[15px] ',
                      value?.[valueIndex] === item[valueIndex]
                        ? 'text-base-primary-6'
                        : 'text-base-natural-7'
                    )}
                  >
                    {String(item[LabelIndex])}
                    <small>{altIndex ? String(item[altIndex]) : ''}</small>
                  </p>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export default Combobox;
