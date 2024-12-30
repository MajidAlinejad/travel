import { Link, usePathname } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { SEARCH_ROUTES } from '@/next.routes.mjs';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { PropsWithChildren } from 'react';
import Curve from '../curve';
import style from './search.module.scss';
const searchType = [
  { type: '', i18n: 'flightOut', link: SEARCH_ROUTES.airOut },
  { type: 'airin', i18n: 'flightIn', link: SEARCH_ROUTES.airIn },
  { type: 'train', i18n: 'train', link: SEARCH_ROUTES.train },
  { type: 'bus', i18n: 'bus', link: SEARCH_ROUTES.bus },
  { type: 'tour', i18n: 'tour', link: SEARCH_ROUTES.tour },
  { type: 'hotel', i18n: 'hotel', link: SEARCH_ROUTES.hotel },
  { type: 'accommodation', i18n: 'villa', link: SEARCH_ROUTES.accommodation },
];

const MegaSearch = ({ children }: PropsWithChildren) => {
  const t = useTranslations('common');
  const path = usePathname();
  return (
    <div className={style.mega}>
      <section className={clsx(style.links, 'relative !px-1')}>
        {searchType.map(item => (
          <Link href={item.link} key={item.type}>
            <Button data-active={path === item.link} variant={'search'}>
              {t(item.i18n as any)}
            </Button>
          </Link>
        ))}
        <Curve className="absolute left-1 -translate-x-full" />
        <Curve className="absolute  right-1 translate-x-full -scale-x-100" />
      </section>
      <section className={style.search}>{children}</section>
    </div>
  );
};

export default MegaSearch;
