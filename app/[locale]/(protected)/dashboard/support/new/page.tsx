'use client';
import Bus from '@/assets/icons/bus.png';
import Hotel from '@/assets/icons/hotel.png';
import Plane from '@/assets/icons/plane.png';
import Tour from '@/assets/icons/tour.png';
import Train from '@/assets/icons/train.png';
import Villa from '@/assets/icons/villa.png';
import { USERS_DATA } from '@/components/__mocks__/users';
import BetterLink from '@/components/common/better-link';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import SelectBox from '@/lib/shad/select-box';
import { ToggleGroup, ToggleGroupItem } from '@/lib/shad/toggle-group';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';

const ticket = USERS_DATA(1)[0].ticket[0];
const conversation = ticket.conversation;
export type Conversation = typeof conversation;
export type Ticket = typeof ticket;

const Thread = () => {
  const tr = useTranslations('page.dashboard');
  const { calendar, code, hrefLang } = useCurrentLocale();
  const t = useTranslations('common');
  const options = [{ name: 'تغییر تاریخ', value: 'date' }];

  const [dropdown, setDropdown] = useState<(typeof options)[0]>(options[0]);

  const items = [
    { name: 'flight', i18: 'flight', icon: Plane },
    { name: 'train', i18: 'train', icon: Train },
    { name: 'bus', i18: 'bus', icon: Bus },
    { name: 'hotel', i18: 'hotel', icon: Hotel },
    { name: 'tour', i18: 'tour', icon: Tour },
    { name: 'villa', i18: 'villa', icon: Villa },
  ];

  return (
    <section className="flex h-full flex-col gap-6">
      <main className="flex h-full flex-col gap-3 px-4 ">
        <div className="grid h-full gap-4" style={{ gridAutoRows: 'auto 1fr' }}>
          <nav className="flex items-center justify-between   px-4 ">
            <h3>درخواست پشتیبـــانی</h3>
          </nav>
          <section className="mt-4 flex h-full  max-w-[650px] flex-col gap-4 rounded-2xl  p-3 px-4">
            <p className="text-[16px]">
              لطفا برمبنای خدماتی که خریداری کرده‌اید دسته مورد نظرتان را انتخاب
              کنید.
            </p>

            <div className="">
              <ToggleGroup
                // onValueChange={value => setFilter(value as any)}
                type="single"
                className="grid grid-cols-3 gap-2"
              >
                {items.map(item => (
                  <ToggleGroupItem
                    variant={'outline'}
                    value={item.name}
                    className="w-full justify-start gap-2"
                  >
                    <Image
                      src={item.icon}
                      width={24}
                      height={24}
                      quality={80}
                      alt={t(item.i18 as any)}
                    />
                    {t(item.i18 as any)}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
            <div className=" mt-4 flex flex-col gap-2">
              <p>از لیست زیر نوع درخواست خود را برای پرواز انتخاب کنید.</p>
              <SelectBox
                options={options}
                value={dropdown}
                labelIndex={'name'}
                valueIndex={'value'}
                onValueSelected={value => setDropdown(value)}
              />
            </div>
            <BetterLink
              href={'./new/detail'}
              className="w-full gap-2 bg-base-primary-8"
            >
              مرحله بعد
            </BetterLink>
          </section>
        </div>
      </main>
    </section>
  );
};

export default Thread;
