import { ExclamationTriangleIcon } from '@radix-ui/react-icons';
import clsx from 'clsx';
import { ReactNode } from 'react';
import style from '../alert.module.scss';
type IvAlert = {
  icon?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  type?: 'Warning' | 'Error' | 'Success' | 'Info' | 'Gray';
};

const IvAlert = ({
  icon = <ExclamationTriangleIcon />,
  children,
  type = 'Gray',
  action,
}: IvAlert) => {
  return (
    <div
      className={clsx(
        style.thin,
        type === 'Gray' && 'border-slate-300 bg-slate-200 text-slate-500',
        type === 'Info' && 'border-blue-300 bg-blue-200 text-blue-500',
        type === 'Error' && 'border-red-300 bg-red-200 text-red-500',
        type === 'Warning' && 'border-amber-300 bg-amber-200 text-amber-500',
        type === 'Success' && 'border-green-300 bg-green-200 text-green-500'
      )}
    >
      {icon}
      <small>{children}</small>
      <section className={style.action}>{action}</section>
    </div>
  );
};

export default IvAlert;
