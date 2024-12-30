'use client';
import { Button } from '@/lib/shad/button';
import { Media } from '@/util/configs/responsive';
import { IC_Download } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import style from './banners.module.scss';

type Props = {};

export const AppBanner = (props: Props) => {
  const t = useTranslations('components.banners.app');

  return (
    <div className={style.app}>
      <div>
        <h4>{t('title')}</h4>
        <p>{t('description')}</p>
        <Button variant={'outline'} className="gap-2">
          {t('download')}
          <IC_Download />
        </Button>
      </div>
      <section>
        <Media greaterThanOrEqual="sm">
          <Image
            src="/static/images/graphics/app.png"
            alt={t('title')}
            width={200}
            height={200}
            quality={90}
          />
        </Media>
        <Media lessThan="sm">
          <Image
            src="/static/images/graphics/app-m.png"
            alt={t('title')}
            width={400}
            height={400}
            quality={90}
          />
        </Media>
      </section>
    </div>
  );
};
