'use client';
import Bus from '@/components/common/search-box/bus';
import { useRouter } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import { BusSearchSchema } from '@/schemas/search';
import { onDebug } from '@/util/debug';
import { getBusSearchParam, setBusSearchParam } from '@/util/search-params/bus';
import { useLocalStorage } from '@reactuses/core';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { z } from 'zod';

type Props = {};

const Page = (props: Props) => {
  const { push } = useRouter();
  const [localStorage, setLocalStorage] = useLocalStorage('search-bus', '');

  const onSubmit = (data: z.infer<typeof BusSearchSchema>) => {
    onDebug({ data });
    const params = setBusSearchParam(data);
    setLocalStorage(params.toString());
    push(`${ROUTES.search.bus}?${params.toString()}`);
  };

  const data = useMemo(() => {
    if (localStorage) {
      const params = new ReadonlyURLSearchParams(localStorage as string);
      return getBusSearchParam(params);
    }
  }, [localStorage]);

  return <Bus onSubmit={data => onSubmit(data)} defaultValue={data} />;
};

export default Page;
