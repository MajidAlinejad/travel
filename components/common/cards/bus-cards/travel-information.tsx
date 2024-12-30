import { Button } from '@/lib/shad/button';
import { BusFront } from 'lucide-react';

type Props = {};

const TravelInformation = (props: Props) => {
  return (
    <div className="flex items-center gap-2 px-3 py-6">
      <h6>توقف در شهرهای :</h6>
      <Button variant={'outline'} aria-readonly>
        <BusFront />
        تهران جنوب پایانه جنوب
      </Button>
      <Button variant={'outline'} aria-readonly>
        <BusFront />
        تهران جنوب پایانه بیهقی
      </Button>
    </div>
  );
};

export default TravelInformation;
