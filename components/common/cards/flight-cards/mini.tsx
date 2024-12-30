'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { useRouter } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';
import FlightCard, { LocationBlock } from '.';
import BetterImage from '../../fallback-image';
import Tag from '../../tag';
import style from './flight-card.module.scss';
type Tags = {
  icon?: ReactNode;
  title: string;
};

const FlightCardMini = ({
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
  const { push } = useRouter();
  const locale = useCurrentLocale();
  if (!air) {
    console.debug(
      ' item not rendered due to lack of not having air object, please consider air object.'
    );
    return;
  }
  return (
    <div
      className={clsx(style.mini, disable && 'opacity-60 grayscale')}
      onClick={() =>
        push(
          `${ROUTES.ticket.root.flights}/${id}${ROUTES.ticket.tabs.passengers}`
        )
      }
    >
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
          <Tags tags={tags} />
        </section>
      </div>
      <div className={style.content}>
        <LocationBlock {...source} title="مبدا" />
        <span className={style.airplan}></span>
        <LocationBlock {...destenation} title="مقصد" />
      </div>

      <div className={style.curve}>
        <span />
      </div>
      <section className={style.price}>
        <div>
          <h4 className={clsx(best && 'text-base-green')}>
            {Number(price).toLocaleString(locale?.hrefLang)}
          </h4>
          <h4 className="text-base-natural-5">{t('currency')}</h4>
        </div>
        <small className="font-medium text-base-natural-4">ظرفیت 15 نفر</small>
      </section>
    </div>
  );
};

export default FlightCardMini;

function Tags({ tags }: Pick<FlightCard, 'tags'>) {
  return (
    <section className={style.tags}>
      {/* {tags?.map((tagItem, inx) => <Tag key={inx} {...tagItem} />)} */}
      <Tag title={tags?.[0].title as any} icon={tags?.[0].icon} />
    </section>
  );
}
