'use client';
import CollapseSearch from '@/components/common/collapse-search';
import Searchbox from '@/components/common/search-box';
import { usePathname, useRouter } from '@/i18n/routing';
import { FlightInSearchSchema } from '@/schemas/search';
import {
  getFlightInSearchParam,
  setFlightInSearchParam,
} from '@/util/search-params/flight-in';
import { useSearchParams } from 'next/navigation';
import { z } from 'zod';

type Props = {};
const Control = (props: Props) => {
  const { replace } = useRouter();
  const pathName = usePathname();
  const params = useSearchParams();

  //
  const onSubmit = (data: z.infer<typeof FlightInSearchSchema>) => {
    const params = setFlightInSearchParam(data);
    replace(`${pathName}?${params.toString()}`);
  };

  const data = getFlightInSearchParam(params);

  return (
    <CollapseSearch.FlightIn defaultValue={data}>
      <Searchbox.Mega.FlightIn
        onSubmit={data => onSubmit(data)}
        defaultValue={data}
      />
    </CollapseSearch.FlightIn>
  );
};
export default Control;
