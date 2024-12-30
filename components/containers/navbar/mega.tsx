import IvanLogo from '@/components/common/brand/logo';
import { Link } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { ROUTES } from '@/next.routes.mjs';
import { IC_User } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import { NavLink } from './nav-links';
import style from './navbar.module.scss';

type Props = {};

export const MegaNavbar = (props: Props) => {
  const t = useTranslations('components.containers.navBar');
  return (
    <nav className={style.root}>
      <IvanLogo.Full />
      {/* <span className="bg-neutral-500">
        {t('links.about')}
        <p>{date().calendar('jalali').format('YYYY-MM-DD dddd')}</p>
        <p>{date().locale('en').format('YYYY-MM-DD dddd')}</p>
      </span> */}
      <section>
        {NavLink.map(link => (
          <Link key={link.name} href={link.link}>
            <Button variant={'ghost'}>{t(`links.${link.i18}` as any)}</Button>
          </Link>
        ))}
      </section>
      <section>
        <Button variant={'outline'}>{t('app')}</Button>

        <Link href={ROUTES.login}>
          <Button variant={'default'} className="gap-2">
            <IC_User />
            {t('login')}
          </Button>
        </Link>
      </section>
    </nav>
  );
};
