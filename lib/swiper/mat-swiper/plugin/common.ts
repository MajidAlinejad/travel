import { SwiperInstance } from './types';
interface RtOptions {
  swiper: SwiperInstance;
  duration: number;
  transformElements: HTMLElement[];
  allSlides: boolean;
}

function addTransitionEndListener<T extends Element>(
  element: T,
  listener: (event: TransitionEvent) => void
) {
  (element as any).addEventListener('transitionend', listener);
  return () => (element as any).removeEventListener('transitionend', listener);
}

function triggerTransitionEndEvent(swiperInstance: SwiperInstance) {
  const event = new CustomEvent('transitionend', {
    bubbles: true,
    cancelable: true,
  });
  swiperInstance.wrapperEl.dispatchEvent(event);
}

export function animateMaterialEffectOnSlides(options: RtOptions) {
  const { swiper, duration, transformElements, allSlides } = options;
  let isTransitionTriggered = false;

  if (swiper.params.virtualTranslate && duration !== 0) {
    transformElements.forEach(element => {
      const onTransitionEnd = addTransitionEndListener(element, () => {
        if (isTransitionTriggered || !swiper || swiper.destroyed) return;
        isTransitionTriggered = true;
        swiper.animating = false;
        triggerTransitionEndEvent(swiper);
      });

      swiper.once('destroy', onTransitionEnd); // Ensure cleanup on destroy
    });
  }
}
