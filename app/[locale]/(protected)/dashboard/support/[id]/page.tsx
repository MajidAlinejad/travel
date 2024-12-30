'use client';
import { USERS_DATA } from '@/components/__mocks__/users';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Button } from '@/lib/shad/button';
import date, { FORMATS } from '@/util/configs/date';
import clsx from 'clsx';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ticket = USERS_DATA(1)[0].ticket[0];
const conversation = ticket.conversation;
export type Conversation = typeof conversation;
export type Ticket = typeof ticket;

const Thread = () => {
  const t = useTranslations('page.dashboard');
  const { calendar, code, hrefLang } = useCurrentLocale();

  return (
    <section className="flex h-full flex-col gap-6">
      <main className="flex h-full flex-col gap-3 px-4 ">
        <div className="grid h-full gap-4" style={{ gridAutoRows: 'auto 1fr' }}>
          <nav className="flex items-center justify-between rounded-2xl border bg-white p-3 px-4 shadow-2xl">
            <h6>{ticket.subject}</h6>
            <Button className="h-[30px] gap-2 bg-base-wall" variant={'outline'}>
              <X className="h-4 w-4" />
              بستن تیکت
            </Button>
          </nav>
          <section className="mt-4 flex h-full  flex-col gap-4 rounded-2xl bg-[#F1F5F9]  p-3 px-4">
            {conversation.map(message => (
              <div
                key={message.text}
                className={clsx(
                  'flex w-2/3 max-w-max flex-col gap-1',
                  message.owner === 'user' ? '  ' : '  place-self-end '
                )}
              >
                <div className="flex items-center justify-between">
                  <small>
                    {date(message.time)
                      .calendar(calendar)
                      .locale(code)
                      .format(FORMATS.dayMonthClockFull)}
                  </small>
                  <p className="capitalize">
                    {message.owner === 'support' ? message.owner : 'You'}
                  </p>
                </div>
                <p
                  className={clsx(
                    'max-w-max   overflow-ellipsis text-wrap break-words rounded-lg p-2 px-4',
                    message.owner === 'user'
                      ? ' rounded-tr-none  bg-slate-700 text-white'
                      : '  rounded-tl-none border bg-white'
                  )}
                >
                  {message.text}
                </p>
              </div>
            ))}
          </section>
          <footer className="mt-2 flex items-center gap-2 rounded-2xl border p-2">
            <textarea className="grow bg-transparent" placeholder="متن پیام" />
            <Button variant={'outline'} className="bg-orange-400 px-4 ">
              ارسال
            </Button>
          </footer>
        </div>
      </main>
    </section>
  );
};

export default Thread;
