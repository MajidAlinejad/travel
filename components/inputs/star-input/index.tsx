import StarsRates from '@/components/common/stars';
import { Label } from '@/lib/shad/label';
import { RadioGroup, RadioGroupItem } from '@/lib/shad/radio-group';
import { ComponentPropsWithoutRef } from 'react';

const StarInput = (props: ComponentPropsWithoutRef<typeof RadioGroup>) => {
  return (
    <div className="flex w-full flex-col gap-4 ">
      <RadioGroup className="flex flex-col-reverse gap-4 " {...props}>
        {Array.from({ length: 5 }).map((_, inx) => (
          <div
            className="flex flex-row-reverse items-center justify-between "
            key={inx}
          >
            <RadioGroupItem value={(inx + 1).toString()} id={'r' + inx} />
            <Label className="hover:cursor-pointer" htmlFor={'r' + inx}>
              <StarsRates till size={22} from={5} rate={inx + 1} />
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default StarInput;
