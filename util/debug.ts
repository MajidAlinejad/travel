export const onDebug = (error: any) => {
  const recognizer = '%c' + `[Debug]`;
  const style = `color: white; background: #ffc107; padding:1px 3px; border-radius:2px`;

  console.trace(recognizer, style, error);
};

export const onInvalid = (error: any) => {
  const recognizer = '%c' + `[Invalid Form]`;
  const style = `color: white; background: #f55656; padding:1px 3px; border-radius:2px`;
  console.trace(recognizer, style, error);
};
