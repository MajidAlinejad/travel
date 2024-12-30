'use client';
import { Tags } from '@/components/common/tag';
import { Media } from '@/util/configs/responsive';
import TourCardMega from './mega';
import TourCardMini from './mini';

export type TourCard = {
  id?: number;
  price?: number;
  best?: boolean;
  city?: string;
  tags?: Tags[];
  image?: string;
  title?: string;
  disable?: boolean;
  stars?: number;
  contributers?: number;
};

const TourCard = (props: TourCard) => {
  if (!props.title || !props.image) {
    console.debug(
      ' item not rendered due to lack of not having title or image, please consider title or image.'
    );
    return;
  }
  return (
    <>
      <Media greaterThanOrEqual="lg">
        <TourCardMega {...props} />
      </Media>
      <Media lessThan="lg">
        <TourCardMini {...props} />
      </Media>
    </>
  );
};

export default TourCard;
