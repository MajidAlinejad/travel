import type { FC, PropsWithChildren } from 'react';
import { Toaster } from 'react-hot-toast';

export const NotificationProvider: FC<PropsWithChildren> = async ({
  children,
}) => {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
};
