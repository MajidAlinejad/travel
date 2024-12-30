'use client';
import Tour from '@/components/common/search-box/tour';
import { useRouter } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import { TourSearchSchema } from '@/schemas/search';
import { onDebug } from '@/util/debug';
import {
  getTourSearchParam,
  setTourSearchParam,
} from '@/util/search-params/tour';
import { useLocalStorage } from '@reactuses/core';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { z } from 'zod';

type Props = {};

const Page = (props: Props) => {
  const { push } = useRouter();
  const [localStorage, setLocalStorage] = useLocalStorage('search-tour', '');
  const onSubmit = (data: z.infer<typeof TourSearchSchema>) => {
    onDebug({ data });
    const params = setTourSearchParam(data);
    setLocalStorage(params.toString());

    push(`${ROUTES.search.tour}?${params.toString()}`);
  };
  const data = useMemo(() => {
    if (localStorage) {
      const params = new ReadonlyURLSearchParams(localStorage as string);
      return getTourSearchParam(params);
    }
  }, [localStorage]);
  return <Tour onSubmit={data => onSubmit(data)} defaultValue={data} />;
};

export default Page;
