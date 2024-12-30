'use client';
import date, { FORMATS } from '@/util/configs/date';
import { Media } from '@/util/configs/responsive';
import { Tags } from '../../tag';
import style from './bus-card.module.scss';
import FlightCardMega from './mega';
import FlightCardMini from './mini';

type BusCard = {
  id?: number;
  price?: number;
  best?: boolean;
  capicity?: number;
  source: {
    date?: string;
    location: string;
  };
  destenation: {
    location: string;
  };
  tags?: Tags[];
  air: {
    image: string;
    title: string;
  };
  disable?: boolean;
};

const BusCard = (props: BusCard) => {
  return (
    <>
      <Media greaterThanOrEqual="lg">
        <FlightCardMega {...props} />
      </Media>
      <Media lessThan="lg">
        <FlightCardMini {...props} />
      </Media>
    </>
  );
};

export default BusCard;

export function BusLocationBlock({
  date: value,
  location,
  title,
}: BusCard['source'] & { title: string }) {
  return (
    <span className={style.location}>
      <h6>
        {location}
        {value && <p>{date(value).format(FORMATS.clock)}</p>}
      </h6>
      <small>{title}</small>
    </span>
  );
}
