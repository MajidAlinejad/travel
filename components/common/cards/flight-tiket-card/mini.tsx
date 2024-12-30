'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { useRouter } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { ROUTES } from '@/next.routes.mjs';
import clsx from 'clsx';
import { IC_User } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';
import Barcode from 'react-barcode';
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
        <div className="grid w-full grid-cols-2 justify-items-center gap-3 gap-y-4 sm:grid-cols-3 ">
          <p className="text-base-natural-5">
            شماره رزرو:
            <span className="font-bold text-base-typography">UPDVP</span>
          </p>
          <p className="text-base-natural-5">
            شماره پرواز:
            <span className="font-bold text-base-typography">ZV4019</span>
          </p>
          <p className="text-base-natural-5">
            کلاس نرخی:
            <span className="font-bold text-base-typography">-</span>
          </p>
          <p className="text-base-natural-5">
            هواپیما:
            <span className="font-bold text-base-typography">Boeing MD</span>
          </p>
          <p className="text-base-natural-5">
            مقدار بار مجاز:
            <span className="font-bold text-base-typography">30 kg</span>
          </p>
          <Button variant={'secondary'} className="col-start-1 block">
            <IC_User className="me-1 inline align-sub" width={18} height={18} />
            3 مسافر
          </Button>
        </div>
      </div>

      <div className={style.curve}>
        <span />
      </div>
      <div className={style.content}>
        <LocationBlock {...source} title="مبدا" />
        <span className={style.airplan}></span>
        <LocationBlock {...destenation} title="مقصد" />
      </div>

      <section className={style.price}>
        <Barcode height={90} width={2} value="5465489816815354131" />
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
