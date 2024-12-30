import BetterImage from '@/components/common/fallback-image';
import { GridGallery } from '@/components/common/galleries/grid-gallery';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CSSProperties, useRef, useState } from 'react';
import 'swiper/css';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import { Swiper as SwiperType } from 'swiper/types';
import './swiper.scss';

export const GallerySlider = ({ images }: GridGallery) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<null | SwiperType>(null);
  const mainSliderRef = useRef<SwiperRef | null>(null);
  const handleThumbnailClick = (index: number) => {
    thumbsSwiper?.slideTo(index);
  };

  return (
    <div className="select-none overflow-hidden px-1 py-2">
      <div className="slider_container relative overflow-hidden rounded-xl">
        <Swiper
          ref={mainSliderRef}
          style={
            {
              '--swiper-navigation-color': '#fff',
              '--swiper-pagination-color': '#fff',
            } as CSSProperties
          }
          loop={true}
          lazyPreloadPrevNext={2}
          spaceBetween={10}
          thumbs={{ swiper: thumbsSwiper }}
          modules={[FreeMode, Navigation, Thumbs]}
          className="gallery_slider"
        >
          {images?.map((image, index) => (
            <SwiperSlide key={index}>
              <BetterImage
                blurDataURL={image?.blur}
                width={400}
                height={400}
                src={image?.src}
                alt={image?.alt}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div
          className="slider_next"
          onClick={() => mainSliderRef?.current?.swiper?.slideNext()}
        >
          <ChevronLeft />
        </div>
        <div
          className="slider_prev"
          onClick={() => mainSliderRef?.current?.swiper?.slidePrev()}
        >
          <ChevronRight />
        </div>
      </div>

      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={'auto'}
        centerInsufficientSlides={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="thumbnail_slider mt-4"
      >
        {images?.map((image, index) => (
          <SwiperSlide key={index} onClick={() => handleThumbnailClick(index)}>
            <BetterImage
              className="object-cover"
              width={400}
              height={400}
              src={image?.thumbnail}
              alt={image?.alt}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
