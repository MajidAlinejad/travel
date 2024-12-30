import { FormTypes } from '@/util/form-validators';
import { object } from 'zod';

export const OtpSchema = object({
  otp: FormTypes.string,
});
