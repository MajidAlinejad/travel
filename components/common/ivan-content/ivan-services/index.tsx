import { useTranslations } from 'next-intl';
import {
  CallCenterAgentIcon,
  ConfirmIcon,
  SmartphoneIcon,
  SunEnergyIcon,
} from './icons';
import style from './services.module.scss';

type Props = {};
const IvanService = (props: Props) => {
  const t = useTranslations('page.home.service');
  const services = [
    { name: 'reservation', i18: 'reservation', icon: <SmartphoneIcon /> },
    { name: 'TrackOrders', i18: 'TrackOrders', icon: <ConfirmIcon /> },
    { name: 'support', i18: 'support', icon: <CallCenterAgentIcon /> },
    { name: 'application', i18: 'application', icon: <SunEnergyIcon /> },
  ];
  return (
    <div className={style.layout}>
      {services.map(service => (
        <section key={service.name}>
          {service.icon}
          <div>
            <h6>{t(`${service.i18}.title` as any)}</h6>
            <small className="text-base-primary-8 dark:text-base-primary-5">
              {t(`${service.i18}.desc` as any)}
            </small>
          </div>
        </section>
      ))}
    </div>
  );
};

export default IvanService;
