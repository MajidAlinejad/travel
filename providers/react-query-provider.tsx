'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { IS_DEVELOPMENT, IS_QUERY_DEBUG } from '@/next.constants.mjs';
import { queryClientConfig } from '@/util/configs/react-query';

type Props = {
  children: React.ReactNode;
};
const ReactQueryProvider = ({ children }: Props) => {
  const queryClient = new QueryClient(queryClientConfig);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {IS_DEVELOPMENT && IS_QUERY_DEBUG && <ReactQueryDevtools />}
    </QueryClientProvider>
  );
};

export default ReactQueryProvider;
