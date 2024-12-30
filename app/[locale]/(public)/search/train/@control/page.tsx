'use client';
import CollapseSearch from '@/components/common/collapse-search';
import Searchbox from '@/components/common/search-box';
import { usePathname, useRouter } from '@/i18n/routing';
import { TrainSearchSchema } from '@/schemas/search';
import {
  getTrainSearchParam,
  setTrainSearchParam,
} from '@/util/search-params/train';
import { useSearchParams } from 'next/navigation';
import { z } from 'zod';

type Props = {};

const Control = (props: Props) => {
  const { replace } = useRouter();
  const pathName = usePathname();
  const params = useSearchParams();

  //
  const onSubmit = (data: z.infer<typeof TrainSearchSchema>) => {
    const params = setTrainSearchParam(data);
    replace(`${pathName}?${params.toString()}`);
  };

  const data = getTrainSearchParam(params);

  return (
    <CollapseSearch.Train defaultValue={data}>
      <Searchbox.Mega.Train
        onSubmit={data => onSubmit(data)}
        defaultValue={data}
      />
    </CollapseSearch.Train>
  );
};

export default Control;
