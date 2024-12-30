'use client';
import CollapseSearch from '@/components/common/collapse-search';
import Searchbox from '@/components/common/search-box';
import { usePathname, useRouter } from '@/i18n/routing';
import { BusSearchSchema } from '@/schemas/search';
import { getBusSearchParam, setBusSearchParam } from '@/util/search-params/bus';
import { useSearchParams } from 'next/navigation';
import { z } from 'zod';

type Props = {};

const Control = (props: Props) => {
  const { replace } = useRouter();
  const pathName = usePathname();
  const params = useSearchParams();

  //
  const onSubmit = (data: z.infer<typeof BusSearchSchema>) => {
    const params = setBusSearchParam(data);
    replace(`${pathName}?${params.toString()}`);
  };

  const data = getBusSearchParam(params);

  return (
    <CollapseSearch.Bus defaultValue={data}>
      <Searchbox.Mega.Bus
        onSubmit={data => onSubmit(data)}
        defaultValue={data}
      />
    </CollapseSearch.Bus>
  );
};

export default Control;
