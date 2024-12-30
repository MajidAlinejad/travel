export const isPhone: (arg: string) => boolean = arg => {
  const regex = /^(?:(?:(?:\\+?|00)(98))|(0))?((?:90|91|92|93|99)[0-9]{8})$/;
  return regex.test(arg);
};
