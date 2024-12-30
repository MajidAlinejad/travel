import { SwiperModule } from 'swiper/types';
import { setTransition } from './transition';
import { setTranslation } from './translate';
import { SwiperInstance } from './types';

//
//
export const MatPlugin: SwiperModule = ({ swiper, on, extendParams }) => {
  extendParams({
    materialEffect: {
      slideSplitRatio: 0.65,
    },
  });

  on('beforeInit', () => {
    if (swiper.params.effect !== 'material') return;

    (swiper as SwiperInstance).classNames.push(
      `${swiper.params.containerModifierClass}material`
    ),
      (swiper as SwiperInstance).isElement &&
        (swiper as SwiperInstance).hostEl &&
        (swiper as SwiperInstance).hostEl.classList.add(
          `swiper-${swiper.params.direction}`
        );

    const swipOptions = {
      loopAdditionalSlides: 1,
      watchSlidesProgress: true,
      virtualTranslate: !swiper.params.cssMode,
    };
    Object.assign(swiper.params, swipOptions),
      Object.assign(swiper.originalParams, swipOptions);
  });

  on('setTranslate', () => {
    swiper.params.effect === 'material' &&
      setTranslation(swiper as SwiperInstance);
  });

  on('setTransition', (sw, transition) => {
    sw.params.effect === 'material' &&
      setTransition(transition, sw as SwiperInstance);
  });

  on('slidesUpdated', () => {
    if (
      !swiper.params.centeredSlides &&
      (swiper as SwiperInstance).params.slidesPerView > 1 &&
      !swiper.params.loop &&
      (swiper as SwiperInstance).params.materialEffect.slideSplitRatio < 1
    ) {
      const LastSlideSnapSize = swiper.snapGrid[swiper.snapGrid.length - 1];
      swiper.snapGrid.push(
        LastSlideSnapSize +
          (swiper as SwiperInstance).slidesSizesGrid[0] +
          (swiper as SwiperInstance).params.spaceBetween
      );
    }
    ((swiper as SwiperInstance).__preventObserver__ = true),
      swiper.el.style.setProperty(
        '--swiper-material-slide-size',
        `${(swiper as SwiperInstance).slidesSizesGrid[0]}px`
      ),
      requestAnimationFrame(() => {
        (swiper as SwiperInstance).__preventObserver__ = false;
      });
  });
};
