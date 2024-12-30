import { object } from 'zod';
import {
  CoupeTypeSchema,
  DepartAndReturnDateSchema,
  DepartDateSchema,
  DestnationSchema,
  FlightClassTypeSchema,
  PassengersSchema,
  SourceAndDestnationSchema,
  SourceSchema,
  WaySchema,
} from './common';

export const TourSearchSchema = object({})
  .merge(DepartAndReturnDateSchema)
  .merge(SourceAndDestnationSchema)
  .merge(PassengersSchema);

export const HotelSearchSchema = object({})
  .merge(DepartAndReturnDateSchema)
  .merge(DestnationSchema)
  .merge(PassengersSchema);

export const FlightOutSearchSchema = object({})
  .merge(DepartAndReturnDateSchema)
  .merge(SourceAndDestnationSchema)
  .merge(PassengersSchema)
  .merge(FlightClassTypeSchema)
  .merge(WaySchema);

export const FlightInSearchSchema = object({})
  .merge(DepartAndReturnDateSchema)
  .merge(SourceAndDestnationSchema)
  .merge(PassengersSchema)
  .merge(WaySchema);

export const AccommodationSearchSchema = object({})
  .merge(DepartAndReturnDateSchema)
  .merge(SourceSchema)
  .merge(PassengersSchema);

export const BusSearchSchema = object({})
  .merge(DepartDateSchema)
  .merge(SourceAndDestnationSchema);

export const TrainSearchSchema = object({})
  .merge(DepartAndReturnDateSchema)
  .merge(SourceAndDestnationSchema)
  .merge(PassengersSchema)
  .merge(CoupeTypeSchema)
  .merge(WaySchema);
