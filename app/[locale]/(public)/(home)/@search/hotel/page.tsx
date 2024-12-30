'use client';
import Hotel from '@/components/common/search-box/hotel';
import { useRouter } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import { HotelSearchSchema } from '@/schemas/search';
import { onDebug } from '@/util/debug';
import {
  getHotelSearchParam,
  setHotelSearchParam,
} from '@/util/search-params/hotel';
import { useLocalStorage } from '@reactuses/core';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { z } from 'zod';

type Props = {};

const Page = (props: Props) => {
  const { push } = useRouter();
  const [localStorage, setLocalStorage] = useLocalStorage('search-hotel', '');
  const onSubmit = (data: z.infer<typeof HotelSearchSchema>) => {
    onDebug({ data });
    const params = setHotelSearchParam(data);
    setLocalStorage(params.toString());

    push(`${ROUTES.search.hotel}?${params.toString()}`);
  };
  const data = useMemo(() => {
    if (localStorage) {
      const params = new ReadonlyURLSearchParams(localStorage as string);
      return getHotelSearchParam(params);
    }
  }, [localStorage]);
  return <Hotel onSubmit={data => onSubmit(data)} defaultValue={data} />;
};
export default Page;
