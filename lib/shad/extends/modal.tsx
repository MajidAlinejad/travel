import clsx from 'clsx';
import { ComponentProps, PropsWithChildren, ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../dialog';

type Props = {
  Trigger: ReactNode;
  title?: ReactNode;
  className?: ComponentProps<typeof DialogContent>['className'];
} & PropsWithChildren &
  ComponentProps<typeof Dialog>;

const Modal = ({
  Trigger,
  children,
  title,
  className = 'px-4 py-4 max-sm:h-full sm:max-w-[425px]',
  ...props
}: Props) => {
  return (
    <Dialog {...props}>
      <DialogTrigger asChild>{Trigger}</DialogTrigger>
      <DialogContent
        className={className}
        hasCloseButton={false}
        aria-describedby="Description"
      >
        <DialogHeader>
          <DialogTitle
            className={clsx('mb-1 pb-2', !title && 'invisible absolute h-0')}
          >
            {title}
          </DialogTitle>
          {children}
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
