'use client';
import { Button } from '@/lib/shad/button';
import { Media } from '@/util/configs/responsive';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight } from 'lucide-react';
import { PropsWithChildren, ReactNode } from 'react';
import { Trigger } from './trigger';

type Props = {
  side: ReactNode;
  number?: number;
  action?: ReactNode;
} & PropsWithChildren;

const WithSider = ({ side, action, number, children }: Props) => {
  return (
    <>
      <Media greaterThanOrEqual="md" className="w-full ">
        <main className="flex flex-col gap-3 ">
          <main className="flex items-start gap-2 max-md:flex-col">
            <section className="flex min-w-full flex-col items-start gap-5   md:min-w-[316px]">
              <Trigger number={number} />
            </section>
            <section className="flex w-full grow items-center justify-end px-6">
              {action}
            </section>
          </main>
          <main className="flex items-start gap-2 max-md:flex-col">
            <section className="flex min-w-full flex-col gap-5 rounded-2xl bg-[#f4f4f4] px-4 py-4 md:min-w-[316px]">
              {side}
            </section>

            <section className="w-full grow">{children}</section>
          </main>
        </main>
      </Media>
      <Media lessThan="md" className="w-full ">
        <main className="flex flex-col gap-4 ">
          <Dialog.Root>
            <main className="flex  items-center  gap-4">
              <section className="flex items-start gap-5 px-6">
                <Dialog.Trigger>
                  <Trigger number={number} />
                </Dialog.Trigger>
              </section>
              <section className="flex w-full grow items-center justify-end px-6">
                {action}
              </section>
            </main>
            <main className="flex items-start gap-2 max-md:flex-col">
              <Dialog.Portal>
                <Dialog.Content
                  className="fixed inset-0 z-10  flex  h-screen w-screen  flex-col gap-2 bg-[#f4f4f4] p-[25px] focus:outline-none"
                  aria-describedby={'contents'}
                >
                  <Dialog.Title hidden>title</Dialog.Title>
                  <div
                    className="flex items-center justify-between border-b border-base-border py-2"
                    aria-describedby={'contents'}
                  >
                    <Dialog.Close asChild>
                      <Button className="flex" variant={'link'}>
                        <ArrowRight />
                        بازگشت
                      </Button>
                    </Dialog.Close>
                  </div>
                  <section
                    className="flex min-w-full flex-col gap-5 overflow-y-auto rounded-2xl  px-4 py-4 md:min-w-[316px]"
                    aria-describedby={'contents'}
                  >
                    {side}
                  </section>
                </Dialog.Content>
              </Dialog.Portal>
              <section className="w-full grow">{children}</section>
            </main>
          </Dialog.Root>
        </main>
      </Media>
    </>
  );
};

export default WithSider;
