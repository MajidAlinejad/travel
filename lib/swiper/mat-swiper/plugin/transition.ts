import { animateMaterialEffectOnSlides } from './common';
import { SwiperInstance } from './types';

export const setTransition = (transition: number, swiper: SwiperInstance) => {
  const { slides } = swiper;
  const wappers = [];
  for (let index = 0; index < slides.length; index += 1) {
    const slide = slides[index],
      swiperWrapper = slide.querySelector('.swiper-material-wrapper'),
      elWithOpacity = slide.querySelectorAll(
        '.swiper-material-animate-opacity'
      ),
      elWithMaterialScale = slide.querySelectorAll(
        '[data-swiper-material-scale]'
      );
    [swiperWrapper, ...elWithMaterialScale, ...elWithOpacity].forEach(el => {
      (el as HTMLElement).style.transitionDuration = `${transition}ms`;
    }),
      wappers.push(swiperWrapper);
  }
  animateMaterialEffectOnSlides({
    swiper: swiper,
    duration: transition,
    transformElements: wappers as HTMLElement[],
    allSlides: true,
  });
};
