import ExpireResult from '@/components/common/expire-result';
import WithSider from '@/components/containers/sider';
import { PropsWithChildren, ReactNode } from 'react';

type Props = {
  filters: ReactNode;
  content: ReactNode;
  questions: ReactNode;
  info: ReactNode;
  tags: ReactNode;
  relative: ReactNode;
  control: ReactNode;
} & PropsWithChildren;

const Layout = ({
  content,
  filters,
  info,
  questions,
  tags,
  relative,
  control,
}: Props) => {
  return (
    <section className="relative flex w-full flex-col gap-y-2">
      {control}
      <main className="mx-auto flex w-full max-w-[1440px]  flex-col gap-y-16 p-0 sm:p-5 lg:px-[62px]  lg:pb-16">
        <WithSider side={filters} number={2} action={<ExpireResult />}>
          {content}
        </WithSider>
        {info}
        {tags}
        {questions}
        {relative}
      </main>
    </section>
  );
};

export default Layout;
