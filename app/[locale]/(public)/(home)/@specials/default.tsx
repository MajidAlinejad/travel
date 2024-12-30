'use client';
import HomeSlider from '@/lib/swiper/home-swiper';
import { useTranslations } from 'next-intl';

type Props = {};

const Default = (props: Props) => {
  const t = useTranslations('page.home.tours');

  return <HomeSlider buttonTitle={t('view')} title={t('special')} />;
};

export default Default;
