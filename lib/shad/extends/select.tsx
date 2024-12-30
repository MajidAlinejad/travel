import {
  Select as Sel,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/lib/shad/select';
import { ReactNode } from 'react';

export type ISelect<T extends string> = {
  value: T;
  options: T[];
  children?: ReactNode;
  onValueSelected: (value: T) => void;
  renderLable?: (value: string) => ReactNode;
};

const Select = <T extends string>({
  children,
  options,
  value,
  onValueSelected,
  renderLable,
  ...props
}: ISelect<T>) => {
  const onValueChange = (selected: T) => {
    onValueSelected(selected);
  };
  return (
    <Sel
      value={String(value)}
      onValueChange={value => onValueChange(value as T)}
    >
      <SelectTrigger className="aria-invalid:ring-1 ring-base-error" {...props}>
        {children ? children : <SelectValue placeholder="انتخاب کنید" />}
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map(item => (
            <SelectItem key={String(item)} value={String(item)}>
              {renderLable ? renderLable(item) : String(item)}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Sel>
  );
};

export default Select;
