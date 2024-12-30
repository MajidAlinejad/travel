'use client';
import BetterLink from '@/components/common/better-link';
import FailPay from '@/components/common/cards/fail-pay';
import SuccessPay from '@/components/common/cards/success-pay';
import { Button } from '@/lib/shad/button';
import { ROUTES } from '@/next.routes.mjs';
import style from '@/styles/pay.module.scss';
import { useTranslations } from 'next-intl';

type Props = {};

export default function Issue(props: Props) {
  const t = useTranslations('common');
  const pt = useTranslations('page.pay');

  return (
    <div className={style.root}>
      <div className={style.container}>
        <SuccessPay>
          <BetterLink
            href={`${ROUTES.ticket.root.flights}/1/${ROUTES.ticket.tabs.issue}`}
            className="w-full "
            linkProps={{ className: 'w-full' }}
            variant={'default'}
          >
            {t('sendTicket')}
          </BetterLink>
          <Button className="w-full bg-base-wall" variant={'outline'}>
            {pt('details')}
          </Button>
        </SuccessPay>
      </div>
    </div>
  );
  <FailPay />;
}
