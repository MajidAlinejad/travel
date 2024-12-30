import { TOURS_MOCK } from '@/components/__mocks__/cards.mjs';
import BetterImage from '@/components/common/fallback-image';
import { Button } from '@/lib/shad/button';

export default function Gallery() {
  const tour = TOURS_MOCK(1)[0];
  return (
    <div className="relative flex h-[350px] items-center justify-between">
      <div className="relative z-10 flex w-full flex-col items-center justify-between gap-2 text-white">
        <h3>
          تور های <span className="text-base-primary-5">استــــــانبول</span>
        </h3>
        <p className="text-[28px] font-small">سفر به یادماندنی آغاز می‌شود</p>
        <Button>مشاهده تور ها</Button>
      </div>
      <BetterImage src={tour.header} fill alt="" className="z-0 object-cover" />
    </div>
  );
}
