import { ReactNode } from 'react';

type ListItem = {
  title: string;
  value: ReactNode;
};

export default function ListItem({ title, value }: ListItem) {
  return (
    <div className="flex justify-between">
      <p className="font-small">{title}</p>
      <div>{value}</div>
    </div>
  );
}
