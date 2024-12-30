'use client';
import { TOURS_INFO_MOCK } from '@/components/__mocks__/cards.mjs';
import BetterImage from '@/components/common/fallback-image';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import ScheduleSwiper from '@/lib/swiper/schedule-swiper';
import '@/styles/free-swip.scss';
import date, { FORMATS } from '@/util/configs/date';
import { Clock } from 'lucide-react';
import { PropsWithChildren, useEffect, useState } from 'react';
import 'swiper/css/free-mode';
import 'swiper/css/scrollbar';
import { SwiperSlide } from 'swiper/react';

type Props = {} & PropsWithChildren;

const Schedule = ({ children }: Props) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    setData(TOURS_INFO_MOCK(10));
  }, []);

  return (
    <div className="h-full rounded-3xl border bg-base-wall p-4 shadow-sm">
      <h4 className="py-4 ps-2">برنامه تور های ایوان ترول</h4>
      <ScheduleSwiper>
        {data.map((data, inx) => (
          <SwiperSlide key={inx}>
            {({ isActive }) => scheduleItem(data)}
          </SwiperSlide>
        ))}
      </ScheduleSwiper>
    </div>
  );
};

export default Schedule;

function scheduleItem(data: any) {
  const { calendar, code } = useCurrentLocale();
  return (
    <div className="flex items-center gap-4 ">
      <BetterImage
        src={data.blur}
        alt=""
        width={100}
        height={70}
        blurDataURL={data.blur}
        className="rounded-lg"
        placeholder="blur"
      />
      <div className="flex w-full flex-col ">
        <p className="font-normal text-base-primary-6">{data.step}</p>
        <div className="flex w-full items-center justify-between">
          <span>
            <Clock className="me-2 inline h-4 w-4" />
            {date().locale(code).calendar(calendar).format(FORMATS.dayMonth)}
          </span>
          <span className="rounded-3xl border border-base-primary-1.5 p-1 px-4 text-btn font-normal">
            #{data.tags}
          </span>
        </div>
      </div>
    </div>
  );
}
