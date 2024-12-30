import { FormMessages } from '@/util/form-messages';
import { FormTypes } from '@/util/form-validators';
import { intersection, object, union, z } from 'zod';
import {
  AddresSchema,
  birthdaySchema,
  foreignSchema,
  genderSchema,
  IraniSchema,
  namesSchema,
  shebaSchema,
} from '../ticket/common';

const nationalSchema = union([foreignSchema, IraniSchema]);

export const limitedPersonSchema = namesSchema
  .merge(genderSchema)
  .merge(birthdaySchema);

export const PersonSchema = intersection(nationalSchema, limitedPersonSchema);
export const UserSchemas = union([
  intersection(nationalSchema, limitedPersonSchema.merge(AddresSchema)),
  shebaSchema,
]);

export const FromDateSchema = object({
  fromDate: FormTypes.date,
});

export const toDateSchema = object({
  toDate: FormTypes.date,
});

export const fromNumberSchema = object({
  fromAmount: FormTypes.number.optional(),
});

export const toNumberSchema = object({
  toAmount: FormTypes.number.optional(),
});

export const transactionTypeSchema = object({
  transaction: z.enum(['in', 'out', 'all'], {
    required_error: FormMessages.required,
  }),
});

export const FilterSchema = union([
  FromDateSchema,
  toDateSchema,
  fromNumberSchema,
  toNumberSchema,
  transactionTypeSchema,
]);
