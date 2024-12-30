import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/lib/shad/select';
import { ReactNode } from 'react';

export type ISelectBox<T> = {
  value: T;
  options: T[];
  valueIndex: keyof T;
  labelIndex: keyof T;
  children?: ReactNode;
  onValueSelected: (value: T) => void;
};

const SelectBox = <T,>({
  children,
  labelIndex,
  options,
  value,
  valueIndex,
  onValueSelected,
  ...props
}: ISelectBox<T>) => {
  const onValueChange = (selected: any) => {
    onValueSelected(options.find(item => item[valueIndex] === selected) as T);
  };
  return (
    <Select
      value={String(value?.[valueIndex])}
      onValueChange={value => onValueChange(value)}
    >
      <SelectTrigger
        {...props}
        className="ring-base-error aria-invalid:ring-1"
        dir="rtl"
      >
        {children ? children : <SelectValue placeholder="انتخاب کنید" />}
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map(item => (
            <SelectItem
              key={String(item?.[valueIndex])}
              value={String(item?.[valueIndex])}
            >
              {String(item?.[labelIndex])}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default SelectBox;
