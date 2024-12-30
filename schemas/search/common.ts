import { FormMessages } from '@/util/form-messages';
import { FormTypes } from '@/util/form-validators';
import { object, ZodIssueCode } from 'zod';

export const SourceSchema = object({
  source: object(
    { name: FormTypes.string, id: FormTypes.string },
    { required_error: FormMessages.required }
  ),
});

export const DestnationSchema = object({
  destnation: object(
    {
      name: FormTypes.string,
      id: FormTypes.string,
    },
    { required_error: FormMessages.required }
  ),
});

export const WaySchema = object({
  way: object({
    name: FormTypes.string,
    value: FormTypes.string,
    id: FormTypes.number,
  }).optional(),
});

export const FlightClassTypeSchema = object({
  class: object({
    name: FormTypes.string,
    value: FormTypes.string,
    id: FormTypes.string,
  }).optional(),
});

export const CoupeTypeSchema = object({
  coupe: object({
    name: FormTypes.string,
    value: FormTypes.string,
    id: FormTypes.string,
  }).optional(),
});

export const SourceAndDestnationSchema = object({})
  .merge(SourceSchema)
  .merge(DestnationSchema);

export const DepartAndReturnDateSchema = object({
  range: FormTypes.date.array().length(2, { message: FormMessages.date }),
});

export const DepartDateSchema = object({
  depart: FormTypes.date,
});

export const PassengersSchema = object({
  passenger: object({
    adult: FormTypes.number.min(1),
    child: FormTypes.number,
    baby: FormTypes.number,
  }).superRefine((val, ctx) => {
    if (val.baby > val.adult) {
      ctx.addIssue({
        code: ZodIssueCode.custom,
        message: 'maxBaby',
      });
    }

    if (val.baby + val.child > val.adult * 3) {
      ctx.addIssue({
        code: ZodIssueCode.custom,
        message: 'maxChild',
      });
    }

    if (val.baby + val.adult + val.child > 9) {
      ctx.addIssue({
        code: ZodIssueCode.custom,
        message: 'max',
      });
    }
  }),
});
