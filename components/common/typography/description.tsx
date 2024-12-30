import clsx from 'clsx';
import React from 'react';

type Props = {};

const TypographyDecription = (
  props: React.HTMLAttributes<HTMLParagraphElement>
) => {
  return (
    <p
      {...props}
      className={clsx('leading-7 text-base-natural-7', props.className)}
    />
  );
};

export default TypographyDecription;
