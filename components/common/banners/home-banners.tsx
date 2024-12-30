'use client';
import { Video } from '@/lib/video';
import { useTranslations } from 'next-intl';
import { VideoBannerSrc } from 'next.video.mjs';
import Image from 'next/image';
import { useState } from 'react';
import style from './banners.module.scss';

type Props = {};

const HomeBanners = (props: Props) => {
  const t = useTranslations('components.banners.home');
  const [load, setLoad] = useState(false);
  return (
    <div className={style.home}>
      <h2
        dangerouslySetInnerHTML={{
          __html: t.markup('title', {
            important: chunks => `<b>${chunks}</b>`,
          }),
        }}
      />

      <div className="text-btn font-btn">{t('sub')}</div>
      {/* <div className="absolute top-0 h-[350px] w-full overflow-hidden"> */}
      <Video
        src={VideoBannerSrc}
        width={1440}
        autoPlay
        loop
        muted
        onLoadedMetadata={() => {
          console.log('loaded meta');
          setLoad(true);
        }}
        className="   absolute h-[350px] w-full object-cover object-center"
      />
      {/* </div> */}
      {!load && (
        <Image
          src="/static/images/graphics/banner.jpg"
          alt={`t('title')`}
          width={1440}
          height={350}
          quality={90}
        />
      )}
    </div>
  );
};

export default HomeBanners;
