'use client';

import SlideFastest from '@/components/common/slides/login/slide-fastest';
import SlideSuggest from '@/components/common/slides/login/slide-suggest';
import SlideSupport from '@/components/common/slides/login/slide-support';
import SlideUx from '@/components/common/slides/login/slide-ux';
import { memo, PropsWithChildren, useMemo } from 'react';
import LoginLayout from '../login';

type Props = {};

const LoginWithSlide = ({ children }: PropsWithChildren) => {
  const banners = useMemo(
    () => [<SlideFastest />, <SlideSuggest />, <SlideUx />, <SlideSupport />],
    []
  );
  return <LoginLayout banner={banners}>{children}</LoginLayout>;
};

export default memo(LoginWithSlide);
