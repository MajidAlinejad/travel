import { Button } from '@/lib/shad/button';
import Modal from '@/lib/shad/extends/modal';
import clsx from 'clsx';
import { ChevronDown, ChevronUp, Edit2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Deposit from './deposit';

export default function WalletInformation(wallet: {
  total: number;
  sheba: string;
  cardNumber: string;
  hideInfo?: boolean;
}) {
  const tc = useTranslations('common');
  const td = useTranslations('page.dashboard');

  return (
    <div
      className={clsx(
        'flex w-full flex-col  gap-3 rounded-2xl border bg-slate-950 p-2',
        wallet.hideInfo && 'py-6'
      )}
    >
      <nav className="flex items-center justify-between px-2 pt-4">
        <div className="text-gray-400">
          <small className="text-pr">{td('wallet')}</small>
          <div className="flex items-center gap-1">
            <h5 className="font-bold text-white ">
              {wallet.total.toLocaleString('fa-IR')}
            </h5>
            <strong className="text-pr">{tc('currency')}</strong>
          </div>
        </div>
        <div className="flex h-auto gap-2">
          <Button
            variant={'outline'}
            className="gap-2 border-slate-500 text-white"
          >
            <ChevronUp />
            {tc('withdrawal')}
          </Button>
          <Modal
            Trigger={
              <Button className="gap-2" variant={'default'}>
                <ChevronDown />
                {tc('deposit')}
              </Button>
            }
          >
            <Deposit />
          </Modal>
        </div>
      </nav>
      {!wallet.hideInfo && (
        <section className=" grow rounded-2xl bg-white  px-4">
          <nav className="flex items-center justify-between py-2">
            <small> {tc('bankAccountInformation')}</small>
            <Button className="rounded-2xl text-sm" variant={'outline'}>
              <Edit2 className="mx-2 h-4 w-4" />
              {tc('editInformation')}
            </Button>
          </nav>
          <div className="py-2 pb-4">
            <div className="flex items-center justify-between pt-2">
              <span> {tc('shebaNumber')}</span>
              <strong> {wallet.sheba}</strong>
            </div>
            <div className="flex items-center justify-between">
              <span> {tc('cardNumber')}</span>
              <strong> {wallet.cardNumber}</strong>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
