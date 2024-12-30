import SearchLayout from '@/layouts/search';
import { PropsWithChildren } from 'react';

type Props = {};

const Layout = ({ children }: PropsWithChildren) => {
  return <SearchLayout>{children}</SearchLayout>;
};

export default Layout;
