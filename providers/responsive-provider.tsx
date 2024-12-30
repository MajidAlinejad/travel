'use client';
import { MediaContextProvider } from '@/util/configs/responsive';
import { PropsWithChildren } from 'react';

const ResponsiveProvider = ({ children }: PropsWithChildren) => {
  return <MediaContextProvider>{children}</MediaContextProvider>;
};

export default ResponsiveProvider;
