import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { DualRangeSlider } from '@/lib/shad/extends/slider';
import { ComponentPropsWithoutRef } from 'react';

const PriceSlider = (
  props: ComponentPropsWithoutRef<typeof DualRangeSlider>
) => {
  const locale = useCurrentLocale();
  return (
    <div className="flex w-full flex-col gap-4 ">
      <div className="flex justify-between">
        <small>
          {Number(props.value?.[0] || 0).toLocaleString(locale.hrefLang)}
        </small>
        <small>
          {Number(props.value?.[1] || 0).toLocaleString(locale.hrefLang)}
        </small>
      </div>
      <DualRangeSlider min={0} max={100} step={1} {...props} />
      <div className="flex justify-between">
        <p className="font-normal">ارزان ترین</p>
        <p className="font-normal">گران ترین</p>
      </div>
    </div>
  );
};

export default PriceSlider;
