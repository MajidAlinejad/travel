'use client';
import DayCard from '@/components/common/cards/day-card';
import date from '@/util/configs/date';
import { Media } from '@/util/configs/responsive';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import Swiper from 'swiper';
import 'swiper/css';
import { Virtual } from 'swiper/modules';
import { Swiper as SwiperProvider, SwiperSlide } from 'swiper/react';
import { Button } from '../../shad/button';
import style from './swiper.module.scss';
type Props = {};

const DAYS_PER_TIME = 15;
const createDays = (number: number, startDay?: string) => {
  const startsDay = startDay
    ? date(startDay).add(1, 'day')
    : date().subtract(3, 'day');
  return Array.from({ length: number }).map((_, inx) =>
    date(startsDay).add(inx, 'day').toString()
  );
};

const DaySlider = ({}: Props) => {
  const swiperRef = useRef<Swiper | null>(null);
  const [data, setData] = useState<string[]>([]);
  useEffect(() => {
    setData(createDays(DAYS_PER_TIME));
  }, []);

  useEffect(() => {
    data.length === DAYS_PER_TIME && swiperRef.current?.slideTo(3);
  }, [data]);

  return (
    <div className={style.layout}>
      <div className={style.right}>
        <Button
          onClick={() => swiperRef.current?.slidePrev()}
          variant={'ghost'}
        >
          <Media greaterThanOrEqual="md">
            <ArrowRight width={15} height={15} />
          </Media>
          <Media lessThan="md">
            <ChevronRight width={15} height={15} />
          </Media>
        </Button>
      </div>
      <div className={style.content}>
        <React.StrictMode>
          <SwiperProvider
            dir="rtl"
            modules={[Virtual]}
            spaceBetween={0}
            initialSlide={3}
            centeredSlides={true}
            style={{ padding: '2px', width: '100%' }}
            onSwiper={swiper => {
              swiperRef.current = swiper;
            }}
            observer
            onReachEnd={() =>
              setData(prev => [
                ...prev,
                ...createDays(DAYS_PER_TIME, prev[prev.length - 1]),
              ])
            }
            virtual
            breakpoints={{
              '@0.00': {
                slidesPerView: 3,
                spaceBetween: 0,
              },
              '@0.75': {
                slidesPerView: 3,
                spaceBetween: 0,
              },
              '@1.00': {
                slidesPerView: 5,
                spaceBetween: 0,
              },
              '@1.50': {
                slidesPerView: 7,
                spaceBetween: 0,
              },
            }}
          >
            {data.map(data => (
              <SwiperSlide
                key={data}
                className=" w-auto border-base-border px-1 py-1 md:border-r"
              >
                <DayCard
                  value={data}
                  price={1500}
                  // isCheap
                  isExpensive
                  isFull={date(data).diff(date(), 'days') < 0}
                />
              </SwiperSlide>
            ))}
          </SwiperProvider>
        </React.StrictMode>
      </div>
      <div className={style.left}>
        <Button
          onClick={() => swiperRef.current?.slideNext()}
          variant={'ghost'}
        >
          <Media greaterThanOrEqual="md">
            <ArrowLeft width={15} height={15} />
          </Media>
          <Media lessThan="md">
            <ChevronLeft width={15} height={15} />
          </Media>
        </Button>
      </div>
    </div>
  );
};

export default DaySlider;
