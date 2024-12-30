import { SwiperInstance } from './types';

export function setTranslation(swiper: SwiperInstance) {
  const { slides, slidesSizesGrid, params, size, translate } = swiper;
  const { slidesPerView, spaceBetween, cssMode, centeredSlides } = params;
  const { slideSplitRatio } = params.materialEffect;

  // Determine fractional slides and scale factors
  const isFractionalSlides =
    centeredSlides && parseInt(slidesPerView as any, 10) !== slidesPerView;
  const initialScaleFactor = centeredSlides
    ? isFractionalSlides
      ? (slidesPerView - Math.floor(slidesPerView)) / 2
      : 0.5
    : Math.min(Math.max(slideSplitRatio, 0), 1);
  const finalScaleFactor = centeredSlides
    ? isFractionalSlides
      ? (slidesPerView - Math.floor(slidesPerView)) / 2
      : 0.5
    : 1 - Math.min(Math.max(slideSplitRatio, 0), 1);
  const scaleFactorAdjustment = isFractionalSlides
    ? 0.5 + (0.5 - finalScaleFactor)
    : finalScaleFactor;

  // Loop through slides to calculate transformations
  for (let slideIndex = 0; slideIndex < slides.length; slideIndex += 1) {
    const slideElement = slides[slideIndex];
    const wrapperElement = slideElement.querySelector(
      '.swiper-material-wrapper'
    ) as unknown as HTMLElement;
    const opacityElements = slideElement.querySelectorAll(
      '.swiper-material-animate-opacity'
    ) as unknown as HTMLElement[];
    const scaleElements = slideElement.querySelectorAll(
      '[data-swiper-material-scale]'
    ) as unknown as HTMLElement[];
    const slideElementProgress = -slideElement.progress;
    const slideElementOffset = slideElement.swiperSlideOffset;

    let scaleValue: number = 0;
    let translateValue = 0;
    let opacityValue = 0;

    const slideSize = slidesSizesGrid[slideIndex];
    const spacingRatio =
      finalScaleFactor === 0 && !centeredSlides ? 0 : spaceBetween / slideSize;
    const cssOffset = cssMode ? translate : 0;
    const slidesPerViewCeil = centeredSlides
      ? Math.ceil(slidesPerView)
      : slidesPerView;
    const isOddSlides = centeredSlides && slidesPerViewCeil % 2 === 1;
    const isEvenSlides = centeredSlides && slidesPerViewCeil % 2 === 0;

    if (slideElementProgress <= 0)
      if (centeredSlides && slidesPerView > 1) {
        if (
          (slideElementProgress <= 0 &&
            slideElementProgress >= -(slidesPerViewCeil - 2) &&
            ((translateValue = translate),
            (scaleValue = 1),
            (opacityValue = 1)),
          isOddSlides &&
            slideElementProgress <
              -(slidesPerViewCeil - Math.ceil(slidesPerViewCeil / 2)))
        ) {
          const A =
            Math.ceil(slidesPerViewCeil / 2) - Math.abs(slideElementProgress);
          (scaleValue = A),
            (opacityValue = scaleValue ** 4),
            (translateValue =
              translate + slideSize * (1 - A) * (1 + spacingRatio * 2));
        }
        if (
          isEvenSlides &&
          slideElementProgress < -(slidesPerViewCeil / 2 - 1) &&
          slideElementProgress >= -(slidesPerViewCeil / 2)
        ) {
          const A = slidesPerViewCeil / 2 - Math.abs(slideElementProgress);
          (scaleValue =
            initialScaleFactor -
            spacingRatio +
            (scaleFactorAdjustment + spacingRatio * 2) *
              (slidesPerViewCeil / 2 - Math.abs(slideElementProgress))),
            (opacityValue =
              ((scaleValue - initialScaleFactor) / (1 - initialScaleFactor)) **
              4),
            (translateValue =
              translate +
              slideSize * (scaleFactorAdjustment + spacingRatio) * (1 - A));
        }
        if (isEvenSlides && slideElementProgress < -slidesPerViewCeil / 2) {
          let A = slidesPerViewCeil / 2 + 1 - Math.abs(slideElementProgress);
          (scaleValue = 0),
            A >= 0 &&
              ((A = -spacingRatio * 2 + A * (1 + spacingRatio * 2)),
              (A = Math.max(Math.min(A, 1), 0)),
              (scaleValue = (finalScaleFactor - spacingRatio) * A)),
            (translateValue =
              translate +
              slideSize * (scaleFactorAdjustment + spacingRatio) * (2 - A) +
              slideSize * (finalScaleFactor - spacingRatio) * (1 - A));
        }
      } else
        (scaleValue = 1 + slideElementProgress),
          (translateValue = -slideElementOffset),
          (opacityValue = scaleValue ** 4);
    if (slidesPerView === 1)
      slideElementProgress > 0 &&
        ((scaleValue = 1 - slideElementProgress),
        (translateValue =
          -slideElementOffset + size * Math.min(slideElementProgress, 1)),
        (opacityValue = scaleValue ** 4));
    else {
      if (
        (slideElementProgress > 0 &&
          slideElementProgress <= slidesPerView - 2 &&
          ((translateValue = translate), (scaleValue = 1), (opacityValue = 1)),
        isEvenSlides
          ? slideElementProgress > slidesPerViewCeil / 2 - 1 &&
            slideElementProgress <= slidesPerViewCeil / 2
          : slideElementProgress > slidesPerViewCeil - 2 &&
            slideElementProgress <= slidesPerViewCeil - 1)
      ) {
        const z = isEvenSlides ? Math.floor(slidesPerViewCeil / 2) : 1;
        (scaleValue =
          initialScaleFactor -
          spacingRatio +
          (scaleFactorAdjustment + spacingRatio * 2) *
            (slidesPerViewCeil - z - Math.abs(slideElementProgress))),
          (translateValue = translate),
          initialScaleFactor === 1
            ? (opacityValue = scaleValue ** 4)
            : (opacityValue =
                ((scaleValue - initialScaleFactor) /
                  (1 - initialScaleFactor)) **
                4);
      }
      if (
        isOddSlides &&
        slideElementProgress > slidesPerView - Math.ceil(slidesPerView / 2)
      ) {
        const z =
          Math.ceil(slidesPerView / 2) -
          (slidesPerView - Math.abs(slideElementProgress));
        (translateValue = translate - slideSize * (spacingRatio * 2) * z),
          (scaleValue = 1 - z),
          (opacityValue = scaleValue ** 4);
      }
      if (
        slideElementProgress > slidesPerView - 1 &&
        slideElementProgress <= slidesPerView &&
        !centeredSlides
      ) {
        const z = slidesPerView - Math.abs(slideElementProgress),
          R = initialScaleFactor - spacingRatio,
          j = finalScaleFactor - spacingRatio;
        (scaleValue = j + (R - j) * z),
          (translateValue =
            translate -
            slideSize * (finalScaleFactor + spacingRatio) * (1 - z)),
          finalScaleFactor === 0 && (opacityValue = scaleValue ** 4);
      }
      if (
        slideElementProgress >
          (centeredSlides ? slidesPerViewCeil / 2 : slidesPerViewCeil) &&
        !isOddSlides
      ) {
        let fractionalOffset =
            (centeredSlides
              ? slidesPerViewCeil / 2 + 1
              : slidesPerViewCeil + 1) - Math.abs(slideElementProgress),
          temp = 0;
        scaleValue = 0;
        fractionalOffset >= 0 &&
          ((fractionalOffset =
            -spacingRatio * 2 + fractionalOffset * (1 + spacingRatio * 2)),
          (fractionalOffset = Math.max(Math.min(fractionalOffset, 1), 0)),
          (scaleValue = (finalScaleFactor - spacingRatio) * fractionalOffset),
          (temp =
            -fractionalOffset * (finalScaleFactor + spacingRatio) * slideSize +
            fractionalOffset * spaceBetween * (isFractionalSlides ? 2 : 1))),
          (translateValue =
            -slideElementOffset +
            size * Math.min(slideElementProgress, 1) +
            temp),
          (opacityValue = 0);
      }
    }
    scaleValue < 0 && (scaleValue = 0),
      scaleValue > 1 && (scaleValue = 1),
      scaleValue === 0 && (scaleValue = 1e-5),
      slideElement.style.setProperty(
        '--swiper-material-scale',
        String(scaleValue)
      ),
      opacityElements.forEach(el => {
        el.style.opacity = String(opacityValue);
      }),
      scaleElements.forEach(el => {
        let scaleAttr = parseFloat(
          el.getAttribute('data-swiper-material-scale') as string
        );
        (Number.isNaN(scaleAttr) || (!scaleAttr && scaleAttr !== 0)) &&
          (scaleAttr = 1),
          (el.style.transform = `scale(${1 + (scaleAttr - 1) * (1 - scaleValue)})`);
      }),
      swiper.isHorizontal()
        ? ((wrapperElement.style.width = `${100 * scaleValue}%`),
          (wrapperElement.style.transform = `translate3d(${translateValue - cssOffset}px, 0, 0)`))
        : ((wrapperElement.style.height = `${100 * scaleValue}%`),
          (wrapperElement.style.transform = `translate3d(0, ${translateValue - cssOffset}px, 0)`));
  }
}
