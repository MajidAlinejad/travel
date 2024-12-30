import { PropsWithChildren, useRef, useState } from 'react';
import Swiper from 'swiper';
import { Swiper as SwiperProvider } from 'swiper/react';
import { MatPlugin } from './plugin/module';
type Props = {} & PropsWithChildren;

const MatSlider = ({ children }: Props) => {
  const swiperRef = useRef<Swiper | null>(null);
  const [active, setActive] = useState(0);

  return (
    <div dir="ltr">
      <SwiperProvider
        modules={[MatPlugin]}
        onSlideChange={slide => setActive(slide.activeIndex)}
        style={{
          width: '100%',
          height: 500,
        }}
        onSwiper={swiper => (swiperRef.current = swiper)}
        slidesPerView={1}
        grabCursor={true}
        virtualTranslate
        // centeredSlides={true}
        spaceBetween={16}
        speed={600}
        loop
        effect="material"
        breakpoints={{
          400: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          800: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          1000: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          1300: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          1534: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
        }}
      >
        {children}
      </SwiperProvider>
    </div>
  );
};

export default MatSlider;
