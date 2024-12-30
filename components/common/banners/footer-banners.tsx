import { IVAN_PHONE } from '@/next.constants.mjs';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import IvanLogo from '../brand/logo';
import style from './banners.module.scss';
type Props = {};

export const Smile = (props: Props) => {
  const t = useTranslations('components.banners.smile');
  return (
    <div className={style.smile}>
      <IvanLogo.Bright width={180} />
      <div>
        <h4>{t('title')}</h4>
        <small className="text-justify">{t('description')}</small>
      </div>
    </div>
  );
};

export const Guid = (props: Props) => {
  const t = useTranslations('components.banners.guid');

  return (
    <div className={style.guid}>
      <div>
        <h4>{t('title')}</h4>
        <small>{t('description')}</small>

        <h3>
          <a href={`tel:${IVAN_PHONE}`}>{IVAN_PHONE}</a>
        </h3>
      </div>
      <Image
        src="/static/images/graphics/customer.png"
        alt={t('title')}
        width={200}
        height={200}
        quality={90}
      />
    </div>
  );
};
