'use client';
import { ASSETS } from '@/next.image.mjs';
import { IC_ArrowLeft } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import BetterImage from '../fallback-image';
import style from './banners.module.scss';

type Props = {};

const TradeBanner = (props: Props) => {
  const t = useTranslations('components.banners.trade');
  return (
    <div className={style.trade}>
      <div className={style.circle}></div>
      <BetterImage
        className={style.walletImage}
        src={ASSETS.Wallet}
        alt="wallet"
        width={150}
        height={150}
        quality={80}
      />
      <div className={style.content}>
        <h4
          dangerouslySetInnerHTML={{
            __html: t.markup('lookingForCashier', {
              important: chunks => `<b>${chunks}</b>`,
            }),
          }}
        />
        <div className={style.arrow}>
          <IC_ArrowLeft />
        </div>
      </div>
    </div>
  );
};

export default TradeBanner;
