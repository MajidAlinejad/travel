import WithSingleSider from '@/components/containers/single-sider';
import { PropsWithChildren, ReactNode } from 'react';

type Props = {
  gallery: ReactNode;
  content: ReactNode;
  booking: ReactNode;
  schedule: ReactNode;
  suggestion: ReactNode;
  slides: ReactNode;
} & PropsWithChildren;

const Layout = ({
  gallery,
  schedule,
  content,
  booking,
  suggestion,
  slides,
}: Props) => {
  return (
    <section className="container mx-auto flex w-full  flex-col gap-4 lg:gap-12">
      {gallery}
      <WithSingleSider side={booking}>{content}</WithSingleSider>
      <section className="grid   grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-5 lg:col-span-5 xl:col-span-3">
          {schedule}
        </div>
        <div
          className="col-span-12  md:col-span-7 lg:col-span-7 xl:col-span-9"
          id="four"
        >
          {slides}
        </div>
      </section>
      <hr id="five" />
      {suggestion}
    </section>
  );
};
export default Layout;
