import { DetailedHTMLProps, HTMLAttributes, ReactNode } from 'react';

type DashCard = {
  action?: ReactNode;
  title: string;
} & DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export default function DashCard({ action, title, ...rest }: DashCard) {
  return (
    <div className=" flex  w-full flex-col  overflow-hidden rounded-2xl border bg-base-wall">
      <nav className="relative mb-2  flex min-h-[40px]  w-full items-stretch justify-end pe-3">
        <p className="absolute start-0 flex  h-10  translate-x-3 skew-x-[40deg] items-center  rounded-bl-2xl bg-slate-200 px-8 pe-14">
          <span className="-skew-x-[40deg]">{title}</span>
        </p>
        {action}
      </nav>
      <div {...rest} />
    </div>
  );
}
