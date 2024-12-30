import { Button } from '@/lib/shad/button';
import Modal from '@/lib/shad/extends/modal';
import IvTabs from '@/lib/shad/extends/tabs';
import { useTranslations } from 'next-intl';
import { ComponentProps, useMemo } from 'react';
import RefundRules from './refund-rule';
import TravelInformation from './travel-information';

type Props = {};

const FlightModal = (props: Props) => {
  const tf = useTranslations('page.flights');

  const tabs = useMemo<ComponentProps<typeof IvTabs>['tabs']>(
    () => [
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
          <Button variant={'secondary'} type="button">
            <span className="max-md:hidden"> اطلاعات پرواز</span>
          </Button>
        }
      >
        <IvTabs tabs={tabs} defaultValue={tabs[0].title} />
      </Modal>
    </div>
  );
};

export default FlightModal;
