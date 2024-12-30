'use client';

import type { FC, PropsWithChildren } from 'react';

const ErrorPage: FC<PropsWithChildren> = ({ children }) => {
  return <div>error :{children}</div>;
};

export default ErrorPage;
