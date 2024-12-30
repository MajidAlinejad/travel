'use client';
import { USER_DATA } from '@/components/__mocks__/user';
import Banners from '@/components/common/banners';
import DashInformationCard from '@/components/common/dash-components';
import DashCard from '@/components/common/dash-components/dash-card';
import DashTourCard from '@/components/common/dash-components/dash-tour-card';
import WalletInformation from '@/components/common/wallet-information';
import { Button } from '@/lib/shad/button';
import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';

const mock = USER_DATA;
const Dashboard = () => {
  const t = useTranslations('page.dashboard');

  const { wallet } = mock;
  const { tours } = mock;

  return (
    <section className="flex flex-col gap-6">
      <Banners.Main.DashBanner />
      <div className="flex w-full flex-col gap-4 xl:flex-row ">
        <DashInformationCard {...mock} />
        <WalletInformation {...wallet} />
      </div>
      <DashCard
        className="flex flex-col gap-2 p-2"
        title={t('travels')}
        action={
          <Button className="mt-2 px-1 py-0.5 text-[13px]" variant={'outline'}>
            همه سفر ها
            <ArrowLeft width={16} />
          </Button>
        }
      >
        {tours.map(tour => (
          <DashTourCard key={tour.id} {...tour} />
        ))}
      </DashCard>
    </section>
  );
};

export default Dashboard;
