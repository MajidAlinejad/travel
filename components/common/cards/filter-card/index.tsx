import clsx from 'clsx';
import { HTMLProps, PropsWithChildren, ReactNode } from 'react';

type SimpleCard = {
  heading: string;
  icon: ReactNode;
  action?: ReactNode;
} & PropsWithChildren &
  HTMLProps<HTMLDivElement>;

const SimpleCard = ({
  children,
  action,
  heading,
  icon,
  ...props
}: SimpleCard) => {
  return (
    <div
      {...props}
      className={clsx(
        'flex w-full flex-col items-start justify-start gap-6 rounded-2xl bg-base-wall p-4',
        props.className
      )}
    >
      <section className="flex w-full items-center justify-between gap-4">
        <div className="flex items-center justify-start gap-4">
          <span className="flex h-[40px] w-[40px] items-center justify-center rounded-lg border border-neutral-200 bg-base-wall text-base-primary-5 shadow-md">
            {icon}
          </span>
          <h5>{heading}</h5>
        </div>
        {action}
      </section>
      <section className="w-full">{children}</section>
    </div>
  );
};

export default SimpleCard;
