'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import clsx from 'clsx';
import { IC_Money } from 'ivan-icons';
import { TourCard } from '.';
import BetterImage from '../../fallback-image';
import StarsRates from '../../stars';
import style from './tour-card-mini.module.scss';

const TourCardMini = ({
  title,
  best,
  contributers,
  id,
  image,
  price,
  stars,
  tags,
  disable,
}: TourCard) => {
  const locale = useCurrentLocale();
  if (!title || !image) {
    console.debug(
      ' item not rendered due to lack of not having title or image, please consider title or image.'
    );
    return;
  }
  return (
    <div className={clsx(style.card, disable && 'opacity-60 grayscale')}>
      {best && (
        <div className={style.badge}>
          <IC_Money />
          <p>خوش-قیمت</p>
        </div>
      )}
      <BetterImage
        src={image}
        alt={''}
        width={300}
        height={200}
        className={style.img}
      />
      <div className={style.content}>
        <h6>{title}</h6>
        <section className={style.tags}>
          {tags?.map((tagItem, inx) => (
            <div key={inx}>
              <i>{tagItem.icon}</i>
              <small>{tagItem.title}</small>
            </div>
          ))}
        </section>
        <section className={style.row}>
          <span className="text-link font-link  text-base-natural-5 ">
            (بر اساس {contributers?.toLocaleString(locale?.hrefLang)} نظر)
          </span>
          <StarsRates from={5} rate={stars} />
        </section>

        <section className={style.row}>
          <div className={style.price}>
            <h6>
              {price?.toLocaleString(locale?.hrefLang)}
              <p>تومان</p>
            </h6>
            <small>به ازای هر نفر</small>
          </div>
          <Button disabled={disable} variant={'green'}>
            {disable ? <>غیر قابل رزرو</> : <>انتخاب هتل تور</>}
          </Button>
          {/* <Button variant={'outline'}>اطلاعات بیشتر</Button> */}
        </section>
      </div>
    </div>
  );
};

export default TourCardMini;
