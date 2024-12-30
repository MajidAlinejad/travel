'use client';

import { usePathname } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import { Slot } from '@radix-ui/react-slot';
import clsx from 'clsx';
import { IC_Done, IC_Ticket, IC_Wallet } from 'ivan-icons';
import { IdCard, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import style from './style.module.scss';

type Props = {};

const steps = [
  {
    order: 1,
    i18: 'chooseFlight',
    icon: <IC_Done />,
    routes: '-',
  },
  {
    order: 2,
    i18: 'passengerInfo',
    icon: <IdCard />,
    routes: ROUTES.ticket.tabs.passengers,
  },
  {
    order: 3,
    i18: 'confirm',
    icon: <Send />,
    routes: ROUTES.ticket.tabs.confirm,
  },
  {
    order: 4,
    i18: 'pay',
    icon: <IC_Wallet />,
    routes: ROUTES.ticket.tabs.pay,
  },
  {
    order: 5,
    i18: 'issue',
    icon: <IC_Ticket />,
    routes: ROUTES.ticket.tabs.issue,
  },
];

const FlightStepper = (props: Props) => {
  const t = useTranslations('page.flights');
  const paths = usePathname();

  const current = useMemo(
    () => steps.find(item => paths.includes(item.routes)),
    [paths]
  );

  return (
    <div className={style.root}>
      {steps.map(step => (
        <span
          className={clsx(
            style.span,
            step.order < (current?.order || 0) && 'after:border-base-primary-5'
          )}
          key={step.order}
        >
          {step.order < (current?.order || 0) ? (
            <IC_Done className="rounded-full bg-base-primary-5 p-0.5 text-white shadow-xl" />
          ) : (
            <Slot
              className={clsx(
                step.order <= (current?.order || 0)
                  ? 'text-base-primary-5'
                  : 'text-base-natural-4'
              )}
            >
              {step.icon}
            </Slot>
          )}

          <small
            className={clsx(
              'text-center text-base-natural-4 lg:text-link lg:font-link',
              step.order === current?.order && ' text-base-typography ',
              step.order < (current?.order || 0) && 'font-bold  lg:font-bold'
            )}
          >
            {t(step.i18 as any)}
          </small>
        </span>
      ))}
    </div>
  );
};

export default FlightStepper;
