import { PropsWithChildren, ReactNode } from 'react';

type Props = {
  side: ReactNode;
} & PropsWithChildren;
const WithSingleSider = ({ side, children }: Props) => {
  return (
    <div className=" flex  flex-col-reverse items-start gap-6 px-6 md:px-4 lg:flex-row">
      <div className="w-full py-4 md:basis-1/2 lg:basis-4/6 xl:basis-3/4 ">
        {children}
      </div>
      <aside className="top-0 w-full py-4 md:basis-1/2 lg:sticky lg:basis-2/6 xl:basis-1/4">
        {side}
      </aside>
    </div>
  );
};

export default WithSingleSider;
