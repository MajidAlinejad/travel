'use client';
import { MOCKS } from '@/components/__mocks__/cards.mjs';
import BlockCollapsable from '@/components/common/block-collapsable';
import SimpleCard from '@/components/common/cards/filter-card';
import FlightCardSimple from '@/components/common/cards/flight-cards/simple';
import Discount from '@/components/common/discount';
import PersonRowItem from '@/components/common/row/person-row';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { useRouter } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { Form } from '@/lib/shad/form';
import { ROUTES } from '@/next.routes.mjs';
import { DiscountSchema, IFlightPersonType } from '@/schemas/ticket';
import date, { FORMATS } from '@/util/configs/date';
import { onDebug, onInvalid } from '@/util/debug';
import { formatPhoneNumber } from '@/util/formatter/phone';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalStorage } from '@reactuses/core';
import { IC_CreditCard, IC_FileDock, IC_RefundBackLight } from 'ivan-icons';
import { FileCheck2, PhoneCallIcon, UserCircle2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

type Props = {};

export default function Confirm(props: Props) {
  const { push } = useRouter();
  const flightData = useMemo(() => MOCKS.FLIGHT_MOCK(1)[0], []);
  const [persons] = useLocalStorage<IFlightPersonType[]>('persons', []);
  const { code, calendar, hrefLang } = useCurrentLocale();

  const t = useTranslations('common');
  const form = useForm<z.infer<typeof DiscountSchema>>({
    resolver: zodResolver(DiscountSchema),
    defaultValues: {
      code: '',
    },
  });
  const onBack = () => {
    push(`${ROUTES.ticket.root.flights}/1${ROUTES.ticket.tabs.passengers}`);
  };
  const onSubmit = (data: z.infer<typeof DiscountSchema>) => {
    onDebug(data);
    push(`${ROUTES.ticket.root.flights}/1${ROUTES.ticket.tabs.pay}`);
  };
  const onInvalidData = (data: any) => {
    onInvalid(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit, onInvalidData)}>
        <div className="flex flex-col-reverse items-start gap-4 lg:flex-row">
          <SimpleCard
            className="grow border border-base-border shadow-sm"
            heading={t('confirmflightInformation')}
            icon={<FileCheck2 />}
          >
            <section className="flex flex-col gap-4">
              <BlockCollapsable
                title={
                  <>
                    <IC_FileDock className="me-1 inline h-[18px] w-[18px] align-middle" />
                    {t('reservationInformation')}
                  </>
                }
              >
                <div className="flex px-1  text-link font-link text-base-natural-4 max-md:flex-col">
                  <span className="flex basis-1/3  items-center gap-2">
                    {t('trackingNumber')}:
                    <span className="text-base-typography">
                      {Number(73654622)
                        .toLocaleString(hrefLang)
                        .replaceAll('٬', '')}
                    </span>
                  </span>
                  <span className="flex basis-1/3  items-center gap-2">
                    {t('temporaryReservationCredit')}:
                    <span className="text-base-typography">
                      {date()
                        .calendar(calendar)
                        .locale(code)
                        .format(FORMATS.simple)}
                    </span>
                    |
                    <span className="text-base-typography">
                      {date()
                        .calendar(calendar)
                        .locale(code)
                        .format(FORMATS.clock)}
                    </span>
                  </span>
                </div>
              </BlockCollapsable>
              <BlockCollapsable
                title={
                  <>
                    <UserCircle2 className="me-1 inline h-[18px] w-[18px] align-middle" />
                    {t('passengerInformationEntry')}
                  </>
                }
              >
                <div>
                  {persons?.map((person, inx) => (
                    <PersonRowItem {...person} key={inx} />
                  ))}
                </div>
              </BlockCollapsable>
              <BlockCollapsable
                title={
                  <>
                    <PhoneCallIcon className="me-1 inline h-[18px] w-[18px] align-middle" />
                    {t('contactInformation')}
                  </>
                }
              >
                <div className="flex  px-1 text-link font-link text-base-natural-4">
                  <span className="flex basis-1/3 items-center gap-2">
                    {t('contactNumber')}:
                    <span className="text-base-typography">
                      {formatPhoneNumber('09142728408', code)}
                    </span>
                  </span>
                  <span className="flex basis-1/3 items-center gap-2">
                    {t('email')}:
                    <span className="text-base-typography">
                      aaa@a.gmail.com
                    </span>
                  </span>
                </div>
              </BlockCollapsable>
              <Discount />
              <div className="flex gap-4">
                <Button className="basis-1/2 gap-2" variant={'default'}>
                  {t('confirmPayment')}
                  <IC_CreditCard />
                </Button>
                <Button
                  className="basis-1/2 gap-2"
                  variant={'outline'}
                  onClick={onBack}
                >
                  {t('return')}
                  <IC_RefundBackLight />
                </Button>
              </div>
            </section>
          </SimpleCard>
          <span className="w-full min-w-[330px] lg:max-w-[330px]">
            <FlightCardSimple {...flightData} disable={false} />
          </span>
        </div>
      </form>
    </Form>
  );
}
