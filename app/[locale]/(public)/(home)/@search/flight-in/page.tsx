'use client';
import FlightIn from '@/components/common/search-box/flight-in';
import { useRouter } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import { FlightInSearchSchema } from '@/schemas/search';
import { onDebug } from '@/util/debug';
import {
  getFlightInSearchParam,
  setFlightInSearchParam,
} from '@/util/search-params/flight-in';
import { useLocalStorage } from '@reactuses/core';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { z } from 'zod';

type Props = {};

const Page = (props: Props) => {
  const { push } = useRouter();
  const [localStorage, setLocalStorage] = useLocalStorage(
    'search-flight-in',
    ''
  );
  const onSubmit = (data: z.infer<typeof FlightInSearchSchema>) => {
    onDebug({ data });
    const params = setFlightInSearchParam(data);
    setLocalStorage(params.toString());

    push(`${ROUTES.search.airIn}?${params.toString()}`);
  };
  const data = useMemo(() => {
    if (localStorage) {
      const params = new ReadonlyURLSearchParams(localStorage as string);
      return getFlightInSearchParam(params);
    }
  }, [localStorage]);
  return (
    <FlightIn
      hasAction={true}
      onSubmit={data => onSubmit(data)}
      defaultValue={data}
    />
  );
};

export default Page;
