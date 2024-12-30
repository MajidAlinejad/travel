'use client';
import BetterLink from '@/components/common/better-link';
import BetterImage from '@/components/common/fallback-image';
import StarsRates from '@/components/common/stars';
import Tag from '@/components/common/tag';
import { Button } from '@/lib/shad/button';
import { availableLocales } from '@/next.locales.mjs';
import { ROUTES } from '@/next.routes.mjs';
import clsx from 'clsx';
import { IC_Money } from 'ivan-icons';
import { useLocale, useTranslations } from 'next-intl';
import { ReactNode } from 'react';
import { TourCard } from '.';
import style from './tour-card.module.scss';
type Tags = {
  icon?: ReactNode;
  title: string;
};

const TourCardMega = ({
  best,
  id,
  price,
  tags,
  contributers,
  disable,
  city,
  stars,
  image,
  title,
}: TourCard) => {
  const t = useTranslations('common');
  const locale = useLocale();
  const currentLocale = availableLocales.find(
    locales => locales.code === locale
  );

  return (
    <div className={clsx(style.card, disable && 'opacity-60 grayscale')}>
      <div className={style.wrapper}>
        <section className={style.img}>
          {best && (
            <div className={style.badge}>
              <IC_Money />
              <p>خوش-قیمت</p>
            </div>
          )}
          <BetterImage
            src={image as string}
            alt={title as string}
            width={280}
            height={180}
            className={style.img}
          />
          <div className={style.flagContainer}>
            <BetterImage
              src={image as string}
              alt={title as string}
              width={42}
              height={30}
              className={style.flag}
            />
            <strong>{city}</strong> - {city}
          </div>
        </section>
        <section className={style.content}>
          <div className="font-semibold">{title}</div>

          <section className={style.row}>
            <span className="text-link font-link  text-base-natural-5 ">
              (بر اساس {contributers?.toLocaleString(currentLocale?.hrefLang)}{' '}
              نظر)
            </span>
            <StarsRates from={5} rate={stars} />
          </section>
          <Tags tags={tags} />

          <div className="flex gap-2">
            <BetterLink
              disabled={disable}
              variant={'secondary'}
              href={ROUTES.home}
            >
              امکانات هتل
            </BetterLink>
            <BetterLink disabled={disable} variant={'link'} href={ROUTES.home}>
              نظرات کاربران
            </BetterLink>
          </div>
        </section>
      </div>
      <div className={style.curve}>
        <span />
      </div>
      <section className={style.price}>
        <small className="font-medium text-base-natural-4">قیمت از</small>
        {disable ? (
          <h4 className="mx-auto text-base-natural-5">عدم ظرفیت</h4>
        ) : (
          <>
            <div>
              <h4 className={clsx(best && 'text-base-green')}>
                {Number(price).toLocaleString(currentLocale?.hrefLang)}
              </h4>
              <h4 className="text-base-natural-5">{t('currency')}</h4>
            </div>
          </>
        )}
        <Button
          disabled={disable}
          variant={'green'}
          className="flex w-full items-center gap-2 "
        >
          {disable ? <>غیر قابل رزرو</> : <>انتخاب هتل تور</>}
        </Button>
      </section>
    </div>
  );
};

export default TourCardMega;

function Tags({ tags }: Pick<TourCard, 'tags'>) {
  return (
    <section className={style.tag}>
      <section className={style.tags}>
        {tags?.map((tagItem, inx) => <Tag key={inx} {...tagItem} />)}
      </section>
    </section>
  );
}
