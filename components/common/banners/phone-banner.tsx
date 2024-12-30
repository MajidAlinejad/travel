import { IVAN_PHONE } from '@/next.constants.mjs';
import { IC_PhoneLight1 } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import style from './banners.module.scss';

type Props = {};

export const PhoneBanner = (props: Props) => {
  const t = useTranslations('components.banners.phone');

  return (
    <div className={style.phone}>
      <Image
        src="/static/images/graphics/phone.png"
        alt={t('title')}
        width={200}
        height={500}
        quality={90}
      />
      <section>
        <div>
          <h4>{t('title')}</h4>
          <p className="max-md:text-lg">{t('description')}</p>
        </div>
        <a href={`tel:${IVAN_PHONE}`}>
          {IVAN_PHONE}
          <IC_PhoneLight1 />
        </a>
      </section>
    </div>
  );
};
