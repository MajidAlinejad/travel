'use client';
import Train from '@/components/common/search-box/train';
import { useRouter } from '@/i18n/routing';
import { ROUTES } from '@/next.routes.mjs';
import { TrainSearchSchema } from '@/schemas/search';
import { onDebug } from '@/util/debug';
import {
  getTrainSearchParam,
  setTrainSearchParam,
} from '@/util/search-params/train';
import { useLocalStorage } from '@reactuses/core';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { z } from 'zod';

type Props = {};

const Page = (props: Props) => {
  const { push } = useRouter();
  const [localStorage, setLocalStorage] = useLocalStorage('search-Train', '');
  const onSubmit = (data: z.infer<typeof TrainSearchSchema>) => {
    onDebug({ data });
    const params = setTrainSearchParam(data);
    setLocalStorage(params.toString());

    push(`${ROUTES.search.train}?${params.toString()}`);
  };
  const data = useMemo(() => {
    if (localStorage) {
      const params = new ReadonlyURLSearchParams(localStorage as string);
      return getTrainSearchParam(params);
    }
  }, [localStorage]);
  return (
    <Train onSubmit={data => onSubmit(data)} hasAction defaultValue={data} />
  );
};

export default Page;
