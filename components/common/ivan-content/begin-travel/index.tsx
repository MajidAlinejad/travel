import { Link } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { ROUTES } from '@/next.routes.mjs';
import { IC_User } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import style from './begin.module.scss';
import Globe from './globe';
type Props = {};

const BeginTravel = (props: Props) => {
  const t = useTranslations('page.home.begin');
  const nt = useTranslations('components.containers.navBar');

  return (
    <div className={style.layout}>
      <div className={style.text}>
        <h3>{t('title')}</h3>
        <p>{t('description')}</p>
        <Link href={ROUTES.login}>
          <Button variant={'default'} className="gap-2">
            <IC_User />
            {nt('login')}
          </Button>
        </Link>
      </div>
      <div className={style.image}>
        <Globe />
        {/* <Image
          alt={t('title')}
          src={'/static/images/graphics/begin.png'}
          width={618}
          height={380}
          quality={100}
        /> */}
      </div>
    </div>
  );
};

export default BeginTravel;
