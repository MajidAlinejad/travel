'use client';
import { Button } from '@/lib/shad/button';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import style from './airplane.module.scss';
type Props = {};

const AirplaneTicket = (props: Props) => {
  const t = useTranslations('page.home.ticket');
  const tc = useTranslations('common');
  const [clamp, setClamp] = useState(true);
  return (
    <div className="flex flex-col items-start justify-start gap-6">
      <h3>{t('title')}</h3>
      <p
        data-clamp={clamp}
        className="text-justify data-[clamp=true]:line-clamp-2 max-md:data-[clamp=true]:line-clamp-6 max-sm:text-small max-sm:font-small"
      >
        {t('description')}
      </p>
      {clamp && (
        <div className={style.mask}>
          <Button onClick={() => setClamp(false)}>
            {tc('ContinueReading')}
          </Button>
        </div>
      )}
    </div>
  );
};
export default AirplaneTicket;
