export const isIncludeSpecialChar: (arg: string) => boolean = arg => {
  const regex = /^(?=.*[@#!$%^&+=*]).*$/;
  return regex.test(arg);
};

export const hasUpperChar: (arg: string) => boolean = arg => {
  const regex = /^(?=.*[A-Z]).*$/;
  return regex.test(arg);
};

export const hasLowerChar: (arg: string) => boolean = arg => {
  const regex = /^(?=.*[a-z]).*$/;
  return regex.test(arg);
};

export const isAtleast8Char: (arg: string) => boolean = arg => {
  const regex = /^(?=.{8,}).*$/;
  return regex.test(arg);
};

export const hasNumberChar: (arg: string) => boolean = arg => {
  const regex = /^(?=.*[1-9]).*$/;
  return regex.test(arg);
};

export const isIncludeSpecialCharRegex = /^(?=.*[@#!$%^&+=*]).*$/;

export const hasUpperCharRegex = /^(?=.*[A-Z]).*$/;

export const hasLowerCharRegex = /^(?=.*[a-z]).*$/;

export const isAtleast8CharRegex = /^(?=.{8,}).*$/;

export const hasNumberCharRegex = /^(?=.*[1-9]).*$/;
