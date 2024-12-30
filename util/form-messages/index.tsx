export type IFormMessages = { key: string; options: object };

export const FormMessages = {
  required: JSON.stringify({ key: 'required', options: {} }),
  phone: JSON.stringify({ key: 'InvalidPhone', options: {} }),
  email: JSON.stringify({ key: 'InvalidEmail', options: {} }),
  date: JSON.stringify({ key: 'InvalidDate', options: {} }),
  sheba: JSON.stringify({ key: 'InvalidSheba', options: {} }),
  min: (value: number) =>
    JSON.stringify({ key: 'min', options: { value: value } }),
  pass: {
    isIncludeSpecialChar: JSON.stringify({
      key: 'isIncludeSpecialChar',
      options: {},
    }),
    hasUpperChar: JSON.stringify({ key: 'hasUpperChar', options: {} }),
    hasLowerChar: JSON.stringify({ key: 'hasLowerChar', options: {} }),
    isAtleast8Char: JSON.stringify({ key: 'isAtleast8Char', options: {} }),
    hasNumberChar: JSON.stringify({ key: 'hasNumberChar', options: {} }),
    passwordsDoNotMatch: JSON.stringify({
      key: 'passwordsDoNotMatch',
      options: {},
    }),
  },
};
