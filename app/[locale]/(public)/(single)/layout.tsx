import { PropsWithChildren } from 'react';
import SingleLayout from '@/layouts/single';

type Props = {};

const Layout = ({ children }: PropsWithChildren) => {
  return <SingleLayout>{children}</SingleLayout>;
};

export default Layout;
