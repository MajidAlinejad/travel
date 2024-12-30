'use client';
import '@/styles/free-swip.scss';
import { PropsWithChildren, useRef, useState } from 'react';
import Swiper from 'swiper';
import 'swiper/css/free-mode';
import 'swiper/css/scrollbar';
import { FreeMode, Mousewheel, Scrollbar } from 'swiper/modules';
import { Swiper as SwiperProvider } from 'swiper/react';

const ScheduleSwiper = ({ children }: PropsWithChildren) => {
  const swiperRef = useRef<Swiper | null>(null);
  const [active, setActive] = useState(0);

  return (
    <SwiperProvider
      onSlideChange={slide => setActive(slide.activeIndex)}
      style={{
        paddingRight: '32px',
        width: '100%',
        height: '400px',
      }}
      className={'free-swip'}
      onSwiper={swiper => (swiperRef.current = swiper)}
      slidesPerView={4}
      direction={'vertical'}
      scrollbar
      grabCursor
      mousewheel={true}
      pagination={{
        clickable: true,
      }}
      modules={[Mousewheel, Scrollbar, FreeMode]}
      spaceBetween={16}
    >
      {children}
    </SwiperProvider>
  );
};

export default ScheduleSwiper;
