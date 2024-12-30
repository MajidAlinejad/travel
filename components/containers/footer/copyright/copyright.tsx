import { useTranslations } from 'next-intl';

type Props = {};

export const Copyright = (props: Props) => {
  const t = useTranslations('components.containers.footer');
  return <div>{t('copyright')}</div>;
};
