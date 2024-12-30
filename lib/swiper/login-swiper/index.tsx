'use client';
import React, { memo, ReactNode, useRef } from 'react';
import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper as SwiperProvider, SwiperSlide } from 'swiper/react';
import style from './swiper.module.scss';

type Props = {
  slides: ReactNode[];
};

const LoginSlider = ({ slides }: Props) => {
  const swiperRef = useRef<Swiper | null>(null);

  return (
    <div className={style.layout}>
      <React.StrictMode>
        <SwiperProvider
          className={'login-swiper'}
          pagination={true}
          modules={[Autoplay, Pagination]}
          spaceBetween={0}
          style={{ width: '100%', height: '100%' }}
          slidesPerView={1}
          autoplay={{
            delay: 5 * 1000,
            disableOnInteraction: false,
          }}
          loop={true}
          freeMode={false}
          onSwiper={swiper => (swiperRef.current = swiper)}
        >
          {slides.map((slide, inx) => (
            <SwiperSlide key={inx}>{slide}</SwiperSlide>
          ))}
        </SwiperProvider>
      </React.StrictMode>
    </div>
  );
};

export default memo(LoginSlider);
