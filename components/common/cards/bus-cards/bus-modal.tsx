import { Button } from '@/lib/shad/button';
import Modal from '@/lib/shad/extends/modal';
import IvTabs from '@/lib/shad/extends/tabs';
import { BusFront } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ComponentProps, useMemo } from 'react';
import BusMap from './bus-map';
import RefundRules from './refund-rule';
import TravelInformation from './travel-information';

type Props = {};

const BusModal = (props: Props) => {
  const tf = useTranslations('page.flights');

  const tabs = useMemo<ComponentProps<typeof IvTabs>['tabs']>(
    () => [
      {
        title: 'seatsMaps',
        content: <BusMap />,
        i18n: tf('seatsMaps'),
      },
      {
        title: 'refundRules',
        content: <RefundRules />,
        i18n: tf('refundRules'),
      },
      {
        title: 'travelInformation',
        content: <TravelInformation />,
        i18n: tf('travelInformation'),
      },
    ],
    []
  );
  return (
    <div>
      <Modal
        className="max-w-[800px] p-4"
        Trigger={
          <Button
            variant={'outline'}
            type="button"
            className="text-base-primary-7 "
          >
            <span className="max-md:hidden"> انتخاب صندلی</span>
            <BusFront className="inline h-[22px] w-[22px] pb-1 align-sub md:ms-2" />
          </Button>
        }
      >
        <IvTabs tabs={tabs} defaultValue={tabs[0].title} />
      </Modal>
    </div>
  );
};

export default BusModal;
