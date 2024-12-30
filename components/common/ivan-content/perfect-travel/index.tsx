import { Link } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { ROUTES } from '@/next.routes.mjs';
import { IC_User } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import style from './perfect.module.scss';
type Props = {};

const items = [
  { name: 'item1', i18: 'item1' },
  { name: 'item2', i18: 'item2' },
  { name: 'item3', i18: 'item3' },
];

const PerfectTravel = (props: Props) => {
  const t = useTranslations('page.home.perfect');
  const nt = useTranslations('components.containers.navBar');

  return (
    <div className={style.layout}>
      <div className={style.text}>
        <h3>{t('title')}</h3>
        <p>{t('description')}</p>
        <section>
          <div>
            {items.map(item => (
              <span key={item.name} className={style.span}>
                <h6>{t(`${item.i18}.title` as any)}</h6>
                <p>{t(`${item.i18}.desc` as any)}</p>
              </span>
            ))}
          </div>
        </section>
        <Link href={ROUTES.login}>
          <Button variant={'default'} className="gap-2">
            <IC_User />
            {nt('login')}
          </Button>
        </Link>
      </div>
      <div className={style.image}>
        <Image
          alt={t('title')}
          src={'/static/images/graphics/perfect.png'}
          width={500}
          height={500}
          quality={100}
        />
      </div>
    </div>
  );
};

export default PerfectTravel;
