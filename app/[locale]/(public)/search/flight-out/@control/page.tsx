'use client';
import CollapseSearch from '@/components/common/collapse-search';
import Searchbox from '@/components/common/search-box';
import { usePathname, useRouter } from '@/i18n/routing';
import { FlightOutSearchSchema } from '@/schemas/search';
import { onDebug } from '@/util/debug';
import {
  getFlightOutSearchParam,
  setFlightOutSearchParam,
} from '@/util/search-params/flight-out';
import { useSearchParams } from 'next/navigation';
import { z } from 'zod';

type Props = {};

const Control = (props: Props) => {
  const { replace } = useRouter();
  const pathName = usePathname();
  const params = useSearchParams();

  //
  const onSubmit = (data: z.infer<typeof FlightOutSearchSchema>) => {
    const params = setFlightOutSearchParam(data);
    onDebug(params);
    replace(`${pathName}?${params.toString()}`);
  };

  const data = getFlightOutSearchParam(params);

  return (
    <CollapseSearch.FlightOut defaultValue={data}>
      <Searchbox.Mega.FlightOut
        onSubmit={data => onSubmit(data)}
        defaultValue={data}
      />
    </CollapseSearch.FlightOut>
  );
};

export default Control;
