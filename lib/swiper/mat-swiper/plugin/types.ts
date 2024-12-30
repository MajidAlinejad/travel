import { Swiper, SwiperModule, SwiperOptions } from 'swiper/types/index';
export interface MutationObserverConfig {
  attributes?: boolean;
  childList?: boolean;
  characterData?: boolean;
}
// MutationObserverInit;

export interface SwiperInstance extends Swiper {
  extendParams: Parameters<SwiperModule>['0']['extendParams'];
  initialized: boolean;
  params: SwiperOptions & {
    slidesPerView: number;
    spaceBetween: number;
    materialEffect: {
      slideSplitRatio: number;
    };
  };
  slides: (HTMLElement & {
    progress: number;
    swiperSlideOffset: number;
  })[];
  __preventObserver__: boolean;
  getSlideIndex: (el: Element) => number;
  on: (event: string, listener: (...args: any[]) => void) => void;
  emit: (event: string, ...args: any[]) => void;
  hostEl: Element;
  observerInstances: MutationObserver[];
  classNames: string[];
  isElement: boolean;
  slidesSizesGrid: number[];
  size: number;
}
