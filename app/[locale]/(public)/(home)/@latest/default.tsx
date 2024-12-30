import HomeSlider from '@/lib/swiper/home-swiper';
import { useTranslations } from 'next-intl';

const Default = (props: any) => {
  const t = useTranslations('page.home.tours');
  return <HomeSlider buttonTitle={t('view')} title={t('latest')} />;
};

export default Default;
