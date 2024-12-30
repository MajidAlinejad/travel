'use client';
import { TOURS_MOCK } from '@/components/__mocks__/cards.mjs';
import TourCardMini from '@/components/common/cards/tour-cards/mini';
import { Link } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import Swiper from 'swiper';
import 'swiper/css';
import { Swiper as SwiperProvider, SwiperSlide } from 'swiper/react';
import { Button } from '../../shad/button';
import style from './swiper.module.scss';
type Props = {
  title: string;
  buttonTitle?: string;
};

const HomeSlider = ({ title, buttonTitle }: Props) => {
  const swiperRef = useRef<Swiper | null>(null);
  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    setData(TOURS_MOCK(12));
  }, []);

  return (
    <div className={style.layout}>
      <div className={style.control}>
        <h4>{title}</h4>
        <div className="flex items-center justify-center gap-2">
          <Button
            onClick={() => swiperRef.current?.slideNext()}
            variant={'outline'}
            className="px-2 py-2"
          >
            <ChevronRight width={24} height={24} />
          </Button>

          <Button
            onClick={() => swiperRef.current?.slidePrev()}
            variant={'outline'}
            className="px-2 py-2"
          >
            <ChevronLeft width={24} height={24} />
          </Button>
          {!!buttonTitle && (
            <Link href={ROUTES.tour}>
              <Button variant={'default'}>{buttonTitle}</Button>
            </Link>
          )}
        </div>
      </div>
      <React.StrictMode>
        <SwiperProvider
          spaceBetween={10}
          style={{ padding: '10px', width: '100%' }}
          slidesPerView={4}
          onSwiper={swiper => (swiperRef.current = swiper)}
          breakpoints={{
            '@0.00': {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            '@0.75': {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            '@1.00': {
              slidesPerView: 3,
              spaceBetween: 10,
            },
            '@1.50': {
              slidesPerView: 4,
              spaceBetween: 10,
            },
          }}
        >
          {data.map(data => (
            <SwiperSlide key={data.id} className="p-1 ">
              <TourCardMini {...data} stars={data.rate} id={data.id} />
            </SwiperSlide>
          ))}
        </SwiperProvider>
      </React.StrictMode>
    </div>
  );
};

export default HomeSlider;
