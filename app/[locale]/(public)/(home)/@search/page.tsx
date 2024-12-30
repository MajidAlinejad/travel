'use client';
import FlightOut from '@/components/common/search-box/flight-out';
import { useRouter } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import { FlightOutSearchSchema } from '@/schemas/search';
import { onDebug } from '@/util/debug';
import {
  getFlightOutSearchParam,
  setFlightOutSearchParam,
} from '@/util/search-params/flight-out';
import { useLocalStorage } from '@reactuses/core';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { z } from 'zod';

const Page = () => {
  const { push } = useRouter();
  const [localStorage, setLocalStorage] = useLocalStorage(
    'search-FlightOut',
    ''
  );
  const onSubmit = (data: z.infer<typeof FlightOutSearchSchema>) => {
    onDebug({ data });
    const params = setFlightOutSearchParam(data);
    setLocalStorage(params.toString());

    push(`${ROUTES.search.airOut}?${params.toString()}`);
  };
  const data = useMemo(() => {
    if (localStorage) {
      const params = new ReadonlyURLSearchParams(localStorage as string);
      return getFlightOutSearchParam(params);
    }
  }, [localStorage]);
  return (
    <FlightOut
      hasAction={true}
      onSubmit={data => onSubmit(data)}
      defaultValue={data}
    />
  );
};

export default Page;
