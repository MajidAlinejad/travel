import clsx from 'clsx';
import { HTMLProps, PropsWithChildren, ReactNode } from 'react';

type FilterCard = {
  heading: string;
  icon: ReactNode;
} & PropsWithChildren &
  HTMLProps<HTMLDivElement>;

const FilterCard = ({ children, heading, icon, ...props }: FilterCard) => {
  return (
    <div
      {...props}
      className={clsx(
        'flex w-full flex-col items-start justify-start gap-6 rounded-2xl bg-base-wall p-4',
        props.className
      )}
    >
      <section className="flex items-center justify-start gap-4">
        <span className="flex h-[40px] w-[40px] items-center justify-center rounded-lg border border-neutral-200 bg-base-wall text-base-primary-5 shadow-md">
          {icon}
        </span>
        <p className="font-semibold">{heading}</p>
      </section>
      <section className="w-full">{children}</section>
    </div>
  );
};

export default FilterCard;
