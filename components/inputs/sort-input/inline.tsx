import { ToggleGroup, ToggleGroupItem } from '@/lib/shad/toggle-group';
import { SortDesc } from 'lucide-react';
import { SortInput } from '.';

const InlineSort = <T,>({
  labelIndex,
  onValueSelected,
  options,
  value,
  valueIndex,
  children,
}: SortInput<T>) => {
  const onValueChange = (selected: T) => {
    onValueSelected(selected);
  };
  return (
    <div className="flex items-center justify-start gap-2">
      <div className="flex items-center gap-1 text-link font-link">
        <SortDesc width={16} height={16} />
        {children}
      </div>

      <ToggleGroup
        type="single"
        className="flex-row-reverse justify-evenly gap-0 rounded-full bg-base-wall px-6 py-1 shadow-sm"
      >
        {options.map(item => (
          <ToggleGroupItem
            className="flex select-none items-center gap-1 rounded-none  border-l py-0 text-link  font-normal last:border-none "
            key={String(item?.[valueIndex])}
            value={String(item?.[valueIndex])}
            onClick={() => onValueChange(item)}
          >
            {String(item?.[labelIndex])}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
};

export default InlineSort;
