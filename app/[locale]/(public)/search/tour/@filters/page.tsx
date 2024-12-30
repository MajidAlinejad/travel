'use client';
import {
  CITYS_LOCATION_MOCK,
  HOTEL_CLASS_OPTIONS,
} from '@/components/__mocks__/combos.mjs';
import ActiveFilters from '@/components/common/active-filters';
import Badge from '@/components/common/badge';
import FilterCard from '@/components/common/cards/filter-card';
import FilterInfoCard from '@/components/common/cards/filter-info-card';
import CheckInput from '@/components/inputs/check-input';
import MapInput from '@/components/inputs/map-input';
import SearchCombo from '@/components/inputs/search-combo';
import PriceSlider from '@/components/inputs/slider-input';
import StarInput from '@/components/inputs/star-input';
import { IC_Search, IC_Star } from 'ivan-icons';
import { DollarSign, Hotel, MapPin } from 'lucide-react';
import { useState } from 'react';

type Props = {};

const Filters = (props: Props) => {
  const [hotelClassType, setHotelClassType] = useState([
    HOTEL_CLASS_OPTIONS[0],
  ]);
  const [location, setLocation] = useState(CITYS_LOCATION_MOCK[0]);

  const [value, setValue] = useState([2, 6]);
  const [star, setStar] = useState('5');
  return (
    <>
      <FilterInfoCard
        title="تور های مسافرتی یافت شده برای"
        value="مقصد تهران به ترکیه"
      />

      <ActiveFilters count={23} total={124}>
        <Badge
          title="منطقه: آکسارای، فاتیح"
          onRemove={() => console.log('remove')}
        />
        <Badge
          title="تعداد ستاره: پنج ستاره"
          onRemove={() => console.log('remove')}
        />
      </ActiveFilters>

      <FilterCard heading="جستجو نام هتل" icon={<IC_Search />}>
        <SearchCombo></SearchCombo>
      </FilterCard>

      <FilterCard heading="رنج قیمت هتل" icon={<DollarSign />}>
        <PriceSlider value={value} onValueChange={setValue} />
      </FilterCard>

      <FilterCard heading="ستاره های هتل" icon={<IC_Star />}>
        <StarInput value={star} onValueChange={setStar} />
      </FilterCard>

      <FilterCard heading="نوع هتل محل اقامت" icon={<Hotel />}>
        <CheckInput
          options={HOTEL_CLASS_OPTIONS}
          value={hotelClassType}
          labelIndex={'name'}
          valueIndex={'value'}
          descIndex="desc"
          imageIndex="image"
          onValueSelected={value => setHotelClassType(value)}
        />
      </FilterCard>

      <FilterCard heading="محدوده مکانی" icon={<MapPin />}>
        <MapInput
          value={location}
          options={CITYS_LOCATION_MOCK}
          labelIndex={'name'}
          latitude="lat"
          longitude="long"
          valueIndex={'id'}
          onValueSelected={value => setLocation(value)}
        />
      </FilterCard>
    </>
  );
};

export default Filters;
