'use client';
import CollapseSearch from '@/components/common/collapse-search';
import Searchbox from '@/components/common/search-box';
import { usePathname, useRouter } from '@/i18n/routing';
import { AccommodationSearchSchema } from '@/schemas/search';
import {
  getAccommodationSearchParam,
  setAccommodationSearchParam,
} from '@/util/search-params/accommodation';
import { useSearchParams } from 'next/navigation';
import { z } from 'zod';

type Props = {};

//
const Control = (props: Props) => {
  const { replace } = useRouter();
  const pathName = usePathname();
  const params = useSearchParams();

  //
  const onSubmit = (data: z.infer<typeof AccommodationSearchSchema>) => {
    const params = setAccommodationSearchParam(data);
    replace(`${pathName}?${params.toString()}`);
  };

  const data = getAccommodationSearchParam(params);

  return (
    <CollapseSearch.Accommodation defaultValue={data}>
      <Searchbox.Mega.Accommodation
        onSubmit={data => onSubmit(data)}
        defaultValue={data}
      />
    </CollapseSearch.Accommodation>
  );
};

export default Control;
