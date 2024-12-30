import { FormMessages } from '@/util/form-messages';
import { FormTypes } from '@/util/form-validators';
import { literal, object } from 'zod';

export const ForgotSchemaWithPhone = object({
  phone: FormTypes.phone.optional(),
  email: literal('').optional(),
  captcha: FormTypes.string.min(4, FormMessages.min(4)),
});

export const ForgotSchemaWithMail = object({
  phone: literal('').optional(),
  email: FormTypes.email.optional(),
  captcha: FormTypes.string.min(4, FormMessages.min(4)),
});
