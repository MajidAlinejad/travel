'use client';
import { IVAN_PHONE } from '@/next.constants.mjs';
import { ASSETS } from '@/next.image.mjs';
import { IC_PhoneLight1 } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

type Props = {};

export const DashBanner = (props: Props) => {
  const t = useTranslations('components.banners.phone');

  return (
    <div className="relative flex h-[147px] items-center overflow-hidden rounded-2xl  bg-[#3755C3] ps-10">
      <Image
        src={ASSETS.Dash}
        alt={t('title')}
        width={400}
        height={400}
        quality={90}
        className="absolute left-0 -z-[0] w-[300px] max-lg:hidden"
      />
      <section className="z-10 flex items-center gap-4 text-white ">
        <div>
          <h4>{t('title')}</h4>
          <p className="max-md:text-lg">{t('description')}</p>
        </div>
        <a
          href={`tel:${IVAN_PHONE}`}
          className="rounded-2xl bg-white px-4 py-2 text-black shadow-2xl "
        >
          {IVAN_PHONE}
          <IC_PhoneLight1 className="inline text-[#3755C3]" />
        </a>
      </section>
    </div>
  );
};
