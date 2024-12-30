'use client';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import { Dialog, DialogContent, DialogFooter } from '@/lib/shad/dialog';
import { DialogTitle } from '@radix-ui/react-dialog';
import { useCountDown } from '@reactuses/core';
import { IC_Clock, IC_TimeDelLight } from 'ivan-icons';
import { Home } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

type Props = {
  time?: number;
};

const ExpireResult = ({ time = 9 * 60 }: Props) => {
  const [isExpired, setIsExpired] = useState(false);
  const locale = useCurrentLocale();
  const t = useTranslations('common');
  const ts = useTranslations('page.search');

  const [_, minute, second] = useCountDown(time);
  useEffect(() => {
    if (!+minute && !+second) {
      setIsExpired(true);
    }
  }, [minute, second]);

  return (
    <>
      <Dialog open={isExpired}>
        <span className="flex items-center gap-1">
          <IC_Clock />
          <p>
            {t('validity')} :{' '}
            <span className="text-base-error">
              {(+minute + 1).toLocaleString(locale.hrefLang)} {t('minutes')}{' '}
            </span>
          </p>
        </span>

        <DialogContent className="w-[90%] rounded-2xl text-start  md:rounded-2xl">
          <DialogTitle hidden>title</DialogTitle>
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex h-[124px] w-[124px]  items-center justify-center rounded-full border border-base-primary-1 bg-white">
              <span className="flex h-[109px] w-[109px]  items-center justify-center rounded-full bg-white shadow-2xl">
                <IC_TimeDelLight
                  width={47}
                  height={47}
                  className="text-base-primary-5"
                />
              </span>
            </div>
            <h5 className="text-base-primary-9">{ts('updateResult')}</h5>
            <p className="text-center font-link text-base-natural-4">
              {ts('updateResultDesc')}
            </p>
          </div>
          <DialogFooter>
            <div className="flex w-full items-center justify-evenly gap-2 px-4">
              <Button className="w-1/2" variant={'primary'}>
                به روز رسانی نتایج
              </Button>
              <Button className="w-1/2 gap-2" variant={'outline'}>
                صفحه اصلی
                <Home />
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ExpireResult;
