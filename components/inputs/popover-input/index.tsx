import { Button } from '@/lib/shad/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/lib/shad/popover';
import SelectBox from '@/lib/shad/select-box';
import clsx from 'clsx';
import { Check, SortDesc } from 'lucide-react';
import { ComponentProps, useState } from 'react';
export type PopOverInput<T> = ComponentProps<typeof SelectBox<T>>;

const PopOverInput = <T,>({
  labelIndex,
  onValueSelected,
  options,
  value,
  valueIndex,
  children,
}: PopOverInput<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const onValueChange = (selected: T) => {
    onValueSelected(selected);
    setIsOpen(false);
  };
  return (
    <Popover onOpenChange={value => setIsOpen(value)} open={isOpen}>
      <PopoverTrigger asChild>
        <Button variant={'outline'} className="select-none rounded-3xl">
          {children}
          <SortDesc />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="flex w-[130px] min-w-max flex-col items-start gap-1 px-3 py-2">
        {options.map(item => (
          <button
            className="flex select-none items-center gap-1 py-1  text-pr"
            key={String(item?.[valueIndex])}
            value={String(item?.[valueIndex])}
            onClick={() => onValueChange(item)}
          >
            <Check
              className={clsx(
                'h-4 w-4 opacity-0',
                value?.[valueIndex] === item[valueIndex] &&
                  'text-base-primary-6 opacity-100'
              )}
            />
            {String(item?.[labelIndex])}
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
};

export default PopOverInput;
