export const isSheba: (arg: string) => boolean = arg => {
  const regex = /^(?=.{24}$)[0-9]*$/;
  return regex.test(arg);
};
