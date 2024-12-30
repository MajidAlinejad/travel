'use client';
import {
  FLIGHT_CLASS_OPTIONS,
  IRAN_AIRPORTS_LIST_MOCK,
  TICKET_OPTIONS,
} from '@/components/__mocks__/combos.mjs';
import ActiveFilters from '@/components/common/active-filters';
import Badge from '@/components/common/badge';
import FilterCard from '@/components/common/cards/filter-card';
import FilterInfoCard from '@/components/common/cards/filter-info-card';
import AirInput from '@/components/inputs/air-input';
import CheckInput from '@/components/inputs/check-input';
import PriceSlider from '@/components/inputs/slider-input';
import SelectBox from '@/lib/shad/select-box';
import { IC_Search } from 'ivan-icons';
import { DollarSign, Plane, Ticket } from 'lucide-react';
import { useState } from 'react';

type Props = {};

const Filters = (props: Props) => {
  const [ticket, setTicket] = useState(TICKET_OPTIONS[0]);
  const [flightType, setFlightType] = useState([IRAN_AIRPORTS_LIST_MOCK[0]]);
  const [classType, setClassType] = useState([FLIGHT_CLASS_OPTIONS[0]]);
  const [value, setValue] = useState([2, 6]);
  return (
    <>
      <FilterInfoCard
        title="انواع بلیط های یافت شده برای"
        value="مقصد تهران به رشت"
      />

      <ActiveFilters count={23} total={124}>
        <Badge
          title="نوع بلیط: سیستمی"
          onRemove={() => console.log('remove')}
        />
        <Badge
          title="شرکت‌های هواپیمایی: ایران ایر"
          onRemove={() => console.log('remove')}
        />
      </ActiveFilters>

      <FilterCard heading="رنج قیمت بلیط" icon={<DollarSign />}>
        <PriceSlider value={value} onValueChange={setValue} />
      </FilterCard>

      <FilterCard heading="کلاس پروازی" icon={<IC_Search />}>
        <CheckInput
          options={FLIGHT_CLASS_OPTIONS}
          value={classType}
          labelIndex={'name'}
          valueIndex={'value'}
          descIndex="desc"
          imageIndex="image"
          onValueSelected={value => setClassType(value)}
        />
      </FilterCard>

      <FilterCard heading="نوع بلیط" icon={<Ticket />}>
        <SelectBox
          options={TICKET_OPTIONS}
          value={ticket}
          labelIndex={'name'}
          valueIndex={'id'}
          onValueSelected={value => setTicket(value)}
        />
      </FilterCard>
      <FilterCard heading="شرکت های هواپیمایی" icon={<Plane />}>
        <AirInput
          options={IRAN_AIRPORTS_LIST_MOCK}
          value={flightType}
          labelIndex={'name'}
          valueIndex={'id'}
          rateIndex="rate"
          imageIndex="image"
          onValueSelected={value => setFlightType(value)}
        />
      </FilterCard>
    </>
  );
};

export default Filters;
