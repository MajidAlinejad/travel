'use client';
import Accommodation from '@/components/common/search-box/accommodation';
import { useRouter } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import { AccommodationSearchSchema } from '@/schemas/search';
import { onDebug } from '@/util/debug';
import {
  getAccommodationSearchParam,
  setAccommodationSearchParam,
} from '@/util/search-params/accommodation';
import { useLocalStorage } from '@reactuses/core';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { z } from 'zod';

type Props = {};

const Page = (props: Props) => {
  const { push } = useRouter();
  const [localStorage, setLocalStorage] = useLocalStorage(
    'search-accommodation',
    ''
  );
  const onSubmit = (data: z.infer<typeof AccommodationSearchSchema>) => {
    onDebug({ data });
    const params = setAccommodationSearchParam(data);
    setLocalStorage(params.toString());

    push(`${ROUTES.search.accommodation}?${params.toString()}`);
  };
  const data = useMemo(() => {
    if (localStorage) {
      const params = new ReadonlyURLSearchParams(localStorage as string);
      return getAccommodationSearchParam(params);
    }
  }, [localStorage]);
  return (
    <Accommodation onSubmit={data => onSubmit(data)} defaultValue={data} />
  );
};

export default Page;
