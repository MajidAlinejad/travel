'use client';
import date, { FORMATS } from '@/util/configs/date';
import { Media } from '@/util/configs/responsive';
import { Tags } from '../../tag';
import style from './flight-card.module.scss';
import FlightCardMega from './mega';
import FlightCardMini from './mini';

type FlightTicketCard = {
  id?: number;
  price?: number;
  best?: boolean;
  capicity?: number;
  source: {
    date: string;
    location: string;
  };
  destenation: {
    date: string;
    location: string;
  };
  tags?: Tags[];
  air: {
    image: string;
    title: string;
  };
  disable?: boolean;
};

const FlightTicketCard = (props: FlightTicketCard) => {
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

export default FlightTicketCard;

export function LocationBlock({
  date: value,
  location,
  title,
}: FlightTicketCard['source'] & { title: string }) {
  return (
    <span className={style.location}>
      <small>{title}</small>
      <h6>
        {location}
        <p>{date(value).format(FORMATS.clock)}</p>
      </h6>
    </span>
  );
}
