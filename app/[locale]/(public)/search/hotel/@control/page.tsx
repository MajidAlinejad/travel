'use client';
import CollapseSearch from '@/components/common/collapse-search';
import Searchbox from '@/components/common/search-box';
import { usePathname, useRouter } from '@/i18n/routing';
import { HotelSearchSchema } from '@/schemas/search';
import {
  getHotelSearchParam,
  setHotelSearchParam,
} from '@/util/search-params/hotel';
import { useSearchParams } from 'next/navigation';
import { z } from 'zod';

type Props = {};
const Control = (props: Props) => {
  const { replace } = useRouter();
  const pathName = usePathname();
  const params = useSearchParams();

  //
  const onSubmit = (data: z.infer<typeof HotelSearchSchema>) => {
    const params = setHotelSearchParam(data);
    replace(`${pathName}?${params.toString()}`);
  };

  const data = getHotelSearchParam(params);

  return (
    <CollapseSearch.Hotel defaultValue={data}>
      <Searchbox.Mega.Hotel
        onSubmit={data => onSubmit(data)}
        defaultValue={data}
      />
    </CollapseSearch.Hotel>
  );
};
export default Control;
