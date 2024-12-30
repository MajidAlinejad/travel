'use client';
type Props = {};
import { USER_DATA } from '@/components/__mocks__/user';
import BetterLink from '@/components/common/better-link';
import { usePathname } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import {
  BaggageClaimIcon,
  LifeBuoy,
  LogOut,
  Star,
  User2,
  Users,
  Wallet2,
} from 'lucide-react';
import { useTranslations } from 'use-intl';
import { ProfileInfo } from './profile-info';
import style from './side.module.scss';

const links = [
  {
    icon: <User2 />,
    link: ROUTES.dashboard.root,
    i18n: 'dashboard',
  },
  {
    icon: <BaggageClaimIcon />,
    link: ROUTES.dashboard.travels,
    i18n: 'travels',
  },
  {
    icon: <Users />,
    link: ROUTES.dashboard.passengers,
    i18n: 'passengers',
  },
  {
    icon: <Star />,
    link: ROUTES.dashboard.favorites,
    i18n: 'favorites',
  },
  {
    icon: <LifeBuoy />,
    link: ROUTES.dashboard.support,
    i18n: 'support',
  },
  {
    icon: <Wallet2 />,
    link: ROUTES.dashboard.wallet,
    i18n: 'wallet',
  },
  {
    icon: <LogOut />,
    link: ROUTES.home,
    i18n: 'logout',
  },
];

const DashSide = (props: Props) => {
  const mock = USER_DATA;
  const path = usePathname();
  const t = useTranslations('page.dashboard');

  return (
    <div className={style.side}>
      <ProfileInfo {...mock} />

      <div className={style.links}>
        {links.map((data, inx) => (
          <BetterLink
            className="w-full justify-start"
            data-selected={path === data.link}
            variant={'ghost'}
            href={data.link}
            key={data.i18n}
          >
            {data.icon}
            {t(data.i18n as any)}
          </BetterLink>
        ))}
      </div>
    </div>
  );
};

export default DashSide;
