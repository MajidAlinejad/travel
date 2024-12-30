import { Button } from '@/lib/shad/button';
import Image from 'next/image';

type Props = {};

export const AIRA = (props: Props) => {
  return (
    <Button variant={'outline'} className="aspect-square h-[74] p-1">
      <Image
        src={'/static/images/licenses/aira.png'}
        alt="AIRA"
        width={55}
        height={55}
      />
    </Button>
  );
};
