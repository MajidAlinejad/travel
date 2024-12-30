'use client';
import { TOURS_INFO_MOCK } from '@/components/__mocks__/cards.mjs';
import BetterImage from '@/components/common/fallback-image';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import MatSlider from '@/lib/swiper/mat-swiper';
import clsx from 'clsx';
import { ArrowLeft, Eye } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SwiperSlide } from 'swiper/react';
type TOURS_INFO_MOCK = {
  id: number;
  title: string;
  image: string;
  link: string;
  visit: number;
  tags: string[];
};

export default function Slides() {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    setData(TOURS_INFO_MOCK(8));
  }, []);

  return (
    <MatSlider>
      {data.map(data => (
        <SwiperSlide key={data.id}>
          {({ isActive }) => (
            <div className="swiper-material-wrapper ">
              <div className={clsx('swiper-material-content')}>
                <span
                  className={clsx(
                    'relative h-full w-full transition-all duration-500',
                    isActive ? 'scale-100' : 'scale-110'
                  )}
                >
                  <BetterImage
                    src={data.image}
                    alt=""
                    quality={100}
                    className={'piece-material-image'}
                    data-swiper-material-scale="1"
                    fill
                  />
                  <div className="swiper-material-animate-opacity swiper-material-lable">
                    <SlideCation {...data} />
                  </div>
                </span>
              </div>
            </div>
          )}
        </SwiperSlide>
      ))}
    </MatSlider>
  );
}
function SlideCation({ id, link, tags, title, visit }: TOURS_INFO_MOCK) {
  const { hrefLang } = useCurrentLocale();
  return (
    <div
      dir="rtl"
      className="w-full bg-gradient-to-t from-black to-transparent p-2 px-4 "
    >
      <h4 className="mb-4 border-b border-slate-50/50 py-2 pb-4">{title}</h4>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-4">
          <small className="font-semibold">#{tags}</small>
          <small className="font-semibold">
            <Eye width={16} height={16} className="mx-1 inline" />
            {Number(visit).toLocaleString(hrefLang)} بازدید
          </small>
        </span>
        <Button variant={'link'} className="text-white">
          ادامه مطلب
          <ArrowLeft width={18} height={18} className="inline" />
        </Button>
      </div>
    </div>
  );
}
