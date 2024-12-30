import { FormMessages } from '@/util/form-messages';
import { FormTypes } from '@/util/form-validators';
import { object } from 'zod';

export const namesSchema = object({
  name: FormTypes.string.min(1, { message: FormMessages.required }).nullable(),
  lastname: FormTypes.string
    .min(1, { message: FormMessages.required })
    .nullable(),
});

export const AddresSchema = object({
  address: FormTypes.string
    .min(1, { message: FormMessages.required })
    .nullable(),
});

export const genderSchema = object({
  gender: FormTypes.gender,
});

export const birthdaySchema = object({
  birthday: FormTypes.date,
});
export const seatNumberSchema = object({
  seatNumber: FormTypes.number.optional(),
});

export const seatSchema = object({
  seats: FormTypes.number.array().max(10),
});

export const foreignSchema = object({
  birthCountry: object(
    {
      value: FormTypes.string,
      name: FormTypes.string,
    },
    { required_error: FormMessages.required }
  ),
  passportCountry: object(
    {
      value: FormTypes.string,
      name: FormTypes.string,
    },
    { required_error: FormMessages.required }
  ),
  passportNo: FormTypes.string
    .min(1, { message: FormMessages.required })
    .nullable(),
  passportExpire: FormTypes.date,
});

export const IraniSchema = object({
  nationalCode: FormTypes.string.min(1, { message: FormMessages.required }),
});

export const shebaSchema = object({
  sheba: FormTypes.sheba,
});
