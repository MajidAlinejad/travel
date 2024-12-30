import { FormTypes } from '@/util/form-validators';
import { array, intersection, object, union } from 'zod';
import {
  birthdaySchema,
  foreignSchema,
  genderSchema,
  IraniSchema,
  namesSchema,
} from './common';

const nationalSchema = union([foreignSchema, IraniSchema]);

const PersonSchema = namesSchema.merge(genderSchema).merge(birthdaySchema);

export const FlightsSchemaSingle = intersection(nationalSchema, PersonSchema);

export const FlightsSchema = object({
  persons: array(FlightsSchemaSingle)
    .min(1, 'At least one person is required')
    .max(8, 'You can add up to 8 persons'),
});

export type IFlightPersonType = {
  name: string;
  lastname: string;
  gender: 'male' | 'female';
  birthday: string;
  passportNo: string;
  passportExpire: string;
  nationalCode: string;
  birthCountry: {
    value: string;
    name: string;
  };
  passportCountry: {
    value: string;
    name: string;
  };
};

export const DiscountSchema = object({
  code: FormTypes.string,
});
