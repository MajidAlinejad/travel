import FlightStepper from '@/components/common/flight-stepper';
import SearchLayout from '@/layouts/search';
import { ASSETS } from '@/next.image.mjs';
import { PropsWithChildren } from 'react';

type Props = {} & PropsWithChildren;

export default function Layout({ children }: Props) {
  return (
    <SearchLayout>
      <Banner />
      <div className="flex justify-center px-8">
        <div className=" h-[90px] w-full max-w-[1000px] -translate-y-10 rounded-2xl border bg-base-wall shadow-2xl ">
          <FlightStepper />
        </div>
      </div>
      <section className="px-4 max-md:pb-8 md:px-8 md:py-2 lg:px-16">
        {children}
      </section>
    </SearchLayout>
  );
}

export function Banner() {
  return (
    <div className=" h-[66px] w-full  bg-gradient-to-l from-[#134557] to-[#2996BD]">
      <div
        className="h-full"
        style={{ backgroundImage: `url(${ASSETS.headingGraphic})` }}
      ></div>
    </div>
  );
}
