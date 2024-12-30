import { array, intersection, object, union } from 'zod';
import {
  birthdaySchema,
  foreignSchema,
  genderSchema,
  IraniSchema,
  namesSchema,
  seatNumberSchema,
  seatSchema,
} from './common';

const nationalSchema = union([foreignSchema, IraniSchema]);

const PersonSchema = namesSchema
  .merge(genderSchema)
  .merge(birthdaySchema)
  .merge(seatNumberSchema);

const BusSchemaSingle = intersection(nationalSchema, PersonSchema);

export const BusSchema = object({
  persons: array(BusSchemaSingle)
    .min(1, 'At least one person is required')
    .max(10, 'You can add up to 8 persons'),
}).merge(seatSchema);

export type IBusPersonType = {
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
