import { FormMessages } from '@/util/form-messages';
import FormValidators, { FormTypes } from '@/util/form-validators';
import { object } from 'zod';

export const RegisterSchema = object({
  firstName: FormTypes.string,
  lastName: FormTypes.string,
  email: FormTypes.email,
  confirmPassword: FormTypes.string,
  password: FormTypes.string
    .refine(FormValidators.pass.hasLowerChar, FormMessages.pass.hasLowerChar)
    .refine(FormValidators.pass.hasNumberChar, FormMessages.pass.hasNumberChar)
    .refine(FormValidators.pass.hasUpperChar, FormMessages.pass.hasUpperChar)
    .refine(
      FormValidators.pass.isIncludeSpecialChar,
      FormMessages.pass.isIncludeSpecialChar
    )
    .refine(
      FormValidators.pass.isAtleast8Char,
      FormMessages.pass.isAtleast8Char
    ),
}).refine(data => data.password === data.confirmPassword, {
  message: FormMessages.pass.passwordsDoNotMatch,
  path: ['confirmPassword'],
});
