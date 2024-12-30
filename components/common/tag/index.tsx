import { ReactNode } from 'react';

export type Tags = {
  icon?: ReactNode;
  title: string;
};

function Tag({ title, icon }: Tags) {
  return (
    <div>
      <i>{icon}</i>
      <p className="text-nowrap">{title}</p>
    </div>
  );
}

export default Tag;
