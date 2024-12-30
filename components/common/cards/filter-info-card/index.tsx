import { PropsWithChildren } from 'react';

type FilterCard = {
  title: string;
  value: string;
} & PropsWithChildren;

const FilterInfoCard = ({ children, title, value }: FilterCard) => {
  return (
    <div className="flex w-full flex-col items-start justify-start gap-2 rounded-2xl bg-base-wall p-4 shadow-xl md:p-6">
      <small className="text-base-primary-8">{title}</small>
      <h5 className="w-full">{value}</h5>
    </div>
  );
};

export default FilterInfoCard;
