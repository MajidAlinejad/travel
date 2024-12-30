import IvanLogo from '@/components/common/brand/logo';
import { Link } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/lib/shad/drawer';
import { ROUTES } from '@/next.routes.mjs';
import { IC_Menu, IC_User } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import { NavLink } from './nav-links';
import style from './navbar.module.scss';

type Props = {};

export const MicroNavbar = (props: Props) => {
  const t = useTranslations('components.containers.navBar');
  return (
    <>
      <Drawer direction="top">
        <nav className={style.micro}>
          <IvanLogo.Simple />
          <section>
            <Link href={ROUTES.login}>
              <Button variant={'default'} className="gap-2">
                <IC_User />
                {t('login')}
              </Button>
            </Link>
            <DrawerTrigger asChild>
              <Button variant="ghost" className="px-2">
                <IC_Menu />
              </Button>
            </DrawerTrigger>
          </section>
        </nav>

        <DrawerContent className={style.top}>
          <nav>
            <DrawerHeader>
              <DrawerTitle>
                <IvanLogo.Simple />
              </DrawerTitle>
            </DrawerHeader>
            <section>
              {NavLink.map(link => (
                <Link key={link.name} href={link.link}>
                  <Button variant={'ghost'}>
                    {t(`links.${link.i18}` as any)}
                  </Button>
                </Link>
              ))}
            </section>
          </nav>
        </DrawerContent>
      </Drawer>
    </>
  );
};
