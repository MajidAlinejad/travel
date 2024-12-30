'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { ROUTES } from '@/next.routes.mjs';
import clsx from 'clsx';
import { Bus, PlusCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';
import BusCard, { BusLocationBlock } from '.';
import BetterLink from '../../better-link';
import BetterImage from '../../fallback-image';
import Tag from '../../tag';
import style from './bus-card.module.scss';
import BusModal from './bus-modal';
type Tags = {
  icon?: ReactNode;
  title: string;
};

const BusCardMega = ({
  best,
  id,
  price,
  destenation,
  source,
  disable,
  tags,
  capicity,
  air,
}: BusCard) => {
  const t = useTranslations('common');
  const locale = useCurrentLocale();
  if (!air) {
    console.debug(
      ' item not rendered due to lack of not having air object, please consider air object.'
    );
    return;
  }
  return (
    <div className={clsx(style.card, disable && 'opacity-60 grayscale')}>
      <div className={style.wrapper}>
        <section className={style.air}>
          <div className={style.icon}>
            <BetterImage
              src={air.image}
              alt={''}
              width={45}
              height={45}
              className={style.img}
            />
          </div>
          <div className="font-semibold">{air.title}</div>
        </section>
        <section className={style.content}>
          <Tags tags={tags} />

          <div className="flex w-full items-end gap-3">
            <BusLocationBlock {...source} title="پایانه صفه" />
            <span className={style.airplan}>
              <Bus className="-scale-x-100" />
            </span>
            <BusLocationBlock {...destenation} title="پایانه جنوب" />
          </div>
          <small>اتوبوسMANسوپرویژه کلاسیک جدید-صندلی راحت همراه باشارژر</small>

          <div className="flex gap-2">
            <BusModal />

            <BetterLink disabled={disable} variant={'link'} href={ROUTES.home}>
              قوانین استرداد
            </BetterLink>
          </div>
        </section>
      </div>
      <div className={style.curve}>
        <span />
      </div>
      <section className={style.price}>
        <div>
          {disable ? (
            <h4 className={clsx(best && 'text-base-green')}>ناموجود</h4>
          ) : (
            <>
              <h4 className={clsx(best && 'text-base-green')}>
                {Number(price).toLocaleString(locale?.hrefLang)}
              </h4>
              <h4 className="text-base-natural-5">{t('currency')}</h4>
            </>
          )}
        </div>
        {disable ? (
          <small className="font-medium text-base-natural-4">
            ظرفیت {Number(0).toLocaleString(locale.hrefLang)} نفر
          </small>
        ) : (
          <>
            <small className="font-medium text-base-natural-4">
              ظرفیت {Number(capicity).toLocaleString(locale.hrefLang)} نفر
            </small>
          </>
        )}

        <BetterLink
          href={`${ROUTES.ticket.root.bus}/${id}${ROUTES.ticket.tabs.passengers}`}
          variant={'green'}
          disabled={disable}
          className="flex items-center gap-2"
        >
          {disable ? (
            <>تکمیل ظرفیت</>
          ) : (
            <>
              <PlusCircle />
              خرید آنلاین
            </>
          )}
        </BetterLink>
      </section>
    </div>
  );
};

export default BusCardMega;

function Tags({ tags }: Pick<BusCard, 'tags'>) {
  return (
    <section className={style.tag}>
      <section className={style.tags}>
        {tags?.map((tagItem, inx) => <Tag key={inx} {...tagItem} />)}
      </section>
    </section>
  );
}
