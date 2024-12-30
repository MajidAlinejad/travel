'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import date, { FORMATS } from '@/util/configs/date';
import clsx from 'clsx';
import { IC_Calendar, IC_User, IC_Wallet } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';
import FlightCard from '.';
import BetterImage from '../../fallback-image';
import Tag from '../../tag';
import style from './card.simple.module.scss';
import { AirplaneSVG } from './mega';
type Tags = {
  icon?: ReactNode;
  title: string;
};

const FlightCardSimple = ({
  best,
  id,
  price,
  destenation,
  source,
  disable,
  tags,
  air,
}: FlightCard) => {
  const t = useTranslations('common');
  const locale = useCurrentLocale();
  if (!air) {
    console.debug(
      ' item not rendered due to lack of not having air object, please consider air object.'
    );
    return;
  }
  return (
    <div className={clsx(style.simple, disable && 'opacity-60 grayscale')}>
      <div className={style.wrapper}>
        <section className={style.air}>
          <div className={style.icon}>
            <BetterImage
              src={air.image}
              alt={''}
              width={24}
              height={24}
              className={style.img}
            />
          </div>
          <div className="font-semibold">{air.title}</div>
        </section>
        <section>
          <Button>تغییر بلیط</Button>
        </section>
      </div>
      <div className={style.content}>
        <LocationBlock {...source} title="مبدا" />
        <span className={style.airplan}>
          <AirplaneSVG />
        </span>
        <LocationBlock {...destenation} title="مقصد" />
      </div>

      <section className={style.price}>
        <section>
          <Tags tags={tags} />
        </section>
        <p className="text-link font-link text-base-natural-6">
          <IC_Calendar className="me-1 inline align-middle" />
          {date(source.date).calendar('jalali').format(FORMATS.dayMonthFull)}
        </p>
      </section>

      <section className={style.price}>
        <small className=" font-medium text-base-natural-6  ">
          <IC_User className="me-1 inline align-middle" />
          تعداد مسافران
        </small>
        <small className="font-medium text-base-natural-6">15 نفر</small>
      </section>

      <section className={style.price}>
        <small className="font-medium text-base-natural-6">
          <IC_Wallet className="me-1 inline align-middle" />
          مجموع قیمت
        </small>
        <div>
          <h5 className={clsx(best && 'text-base-green')}>
            {Number(price).toLocaleString(locale?.hrefLang)}
          </h5>
          <h4 className="text-link font-link text-base-natural-6">
            {t('currency')}
          </h4>
        </div>
      </section>
    </div>
  );
};

export default FlightCardSimple;

function Tags({ tags }: Pick<FlightCard, 'tags'>) {
  return (
    <section className={style.tags}>
      {/* {tags?.map((tagItem, inx) => <Tag key={inx} {...tagItem} />)} */}
      <Tag title={tags?.[0].title as any} icon={tags?.[0].icon} />
    </section>
  );
}

export function LocationBlock({
  date: value,
  location,
  title,
}: FlightCard['source'] & { title: string }) {
  return (
    <span className={style.location}>
      <small>{title}</small>
      <h6>
        {location}
        <p>{date(value).format(FORMATS.clock)}</p>
      </h6>
    </span>
  );
}
