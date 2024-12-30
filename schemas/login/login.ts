import { FormTypes } from '@/util/form-validators';
import { object } from 'zod';

export const LoginSchema = object({
  phone: FormTypes.phone,
  password: FormTypes.string,
  captcha: FormTypes.string,
});
