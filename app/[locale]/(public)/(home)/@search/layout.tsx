import HomeSearch from '@/components/common/search-box/search';
import { ReactNode } from 'react';

export default function Layout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <HomeSearch>{children}</HomeSearch>;
}
