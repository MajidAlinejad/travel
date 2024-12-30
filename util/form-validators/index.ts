import { number, string, z } from 'zod';
import { FormMessages } from '../form-messages';
import {
  hasLowerChar,
  hasLowerCharRegex,
  hasNumberChar,
  hasNumberCharRegex,
  hasUpperChar,
  hasUpperCharRegex,
  isAtleast8Char,
  isAtleast8CharRegex,
  isIncludeSpecialChar,
  isIncludeSpecialCharRegex,
} from './pass';
import { isPhone } from './phone';
import { isSheba } from './sheba';

const FormValidators = {
  isPhone: isPhone,
  isSheba: isSheba,
  pass: {
    isIncludeSpecialChar,
    hasUpperChar,
    hasLowerChar,
    isAtleast8Char,
    hasNumberChar,
  },
  regex: {
    isIncludeSpecialCharRegex,
    hasUpperCharRegex,
    hasLowerCharRegex,
    isAtleast8CharRegex,
    hasNumberCharRegex,
  },
};

export const FormTypes = {
  string: string({ required_error: FormMessages.required }),
  gender: z.enum(['male', 'female'], { required_error: FormMessages.required }),
  date: string({ required_error: FormMessages.required }).date(
    FormMessages.date
  ),
  number: number(),
  email: string({ required_error: FormMessages.required }).email(
    FormMessages.email
  ),
  phone: string({ required_error: FormMessages.required }).refine(
    FormValidators.isPhone,
    FormMessages.phone
  ),

  sheba: string({ required_error: FormMessages.required }).refine(
    FormValidators.isSheba,
    FormMessages.sheba
  ),
};
export default FormValidators;
