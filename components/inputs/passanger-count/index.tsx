import { Button } from '@/lib/shad/button';
import { Input, InputProps } from '@/lib/shad/input';
import { MinusIcon, PlusIcon } from 'lucide-react';

type Props = InputProps & {
  setValue: (value: number) => void;
  value: number;
  min?: number;
};
const PassangerCount = ({ setValue, value, min = 0, ...props }: Props) => {
  return (
    <div className="flex items-center gap-1">
      <Button
        onClick={() => setValue(value < 9 ? value + 1 : 9)}
        variant={'ghost'}
        className="aspect-square px-1 py-1 text-base-natural-4"
      >
        <PlusIcon width={18} height={18} />
      </Button>

      <Input
        type="number"
        {...props}
        value={value}
        className="w-[50px] select-none text-center "
        readOnly
      />
      <Button
        onClick={() => setValue(value > min ? value - 1 : min)}
        variant={'ghost'}
        className="aspect-square px-1 py-1 text-base-natural-4"
      >
        <MinusIcon width={18} height={18} />
      </Button>
    </div>
  );
};

export default PassangerCount;
