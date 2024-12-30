import { Button } from '@/lib/shad/button';
import homeStyle from '@/styles/home.module.scss';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import style from './feed.module.scss';
export const Feeds = () => {
  const t = useTranslations('components.containers.footer.feed');
  return (
    <div className={style.feed}>
      <p>{t('info')}</p>
      <div className={style.gray}>
        <div>
          <small>{t('emailAddress')}</small>
          <input className="text-h5 font-h5" />
        </div>
        <Button
          variant={'default'}
          className={clsx(homeStyle.stylishButton, '!w-[150px]')}
        >
          {t('register')}
        </Button>
      </div>
    </div>
  );
};
