'use client';
import CollapseSearch from '@/components/common/collapse-search';
import Searchbox from '@/components/common/search-box';
import { usePathname, useRouter } from '@/i18n/routing';
import { TourSearchSchema } from '@/schemas/search';
import {
  getTourSearchParam,
  setTourSearchParam,
} from '@/util/search-params/tour';
import { useSearchParams } from 'next/navigation';
import { z } from 'zod';

type Props = {};

//
const Control = (props: Props) => {
  const { replace } = useRouter();
  const pathName = usePathname();
  const params = useSearchParams();

  //
  const onSubmit = (data: z.infer<typeof TourSearchSchema>) => {
    const params = setTourSearchParam(data);
    replace(`${pathName}?${params.toString()}`);
  };

  const data = getTourSearchParam(params);

  return (
    <CollapseSearch.Tour defaultValue={data}>
      <Searchbox.Mega.Tour
        onSubmit={data => onSubmit(data)}
        defaultValue={data}
      />
    </CollapseSearch.Tour>
  );
};

export default Control;
