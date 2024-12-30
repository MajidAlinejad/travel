'use client';
import { TOURS_MOCK } from '@/components/__mocks__/cards.mjs';
import DashTourCard from '@/components/common/dash-components/dash-tour-card';
import Result from '@/components/containers/result';
import { useTranslations } from 'next-intl';
const tours = TOURS_MOCK(6);
const Travels = () => {
  const t = useTranslations('page.dashboard');

  return (
    <main className="p-4">
      <h4>{t('travels')}</h4>

      <Result totalPages={15} currentPage={1}>
        <section className="flex flex-col gap-4 py-2">
          {tours.map(tour => (
            <DashTourCard key={tour.id} {...tour} />
          ))}
        </section>
      </Result>
    </main>
  );
};

export default Travels;
