// import { getServerSession } from 'next-auth';

import { metaConfig } from '@/next.meta';
// import AuthProvider from '@/providers/authProvider';
import ErrorBoundary from '@/providers/error-boundary';
import { LocaleProvider } from '@/providers/locale-provider';
import { NotificationProvider } from '@/providers/notification-provider';
import ReactQueryProvider from '@/providers/react-query-provider';
import ResponsiveProvider from '@/providers/responsive-provider';
import RootProvider from '@/providers/root-provider';
import ThemeProvider from '@/providers/theme-provider';
import type { PropsWithChildren } from 'react';
//
type withLocale = { params: { locale: string } };
export const metadata = metaConfig;
// ssr
// export function generateStaticParams() {
//   return routing.locales.map(locale => ({ locale }));
// }

// csr
export default async function LocaleLayout({
  children,
  params: { locale },
}: withLocale & PropsWithChildren & {}) {
  // const session = await getServerSession();
  return (
    <RootProvider locale={locale}>
      <ResponsiveProvider>
        {/* <AuthProvider session={session}> */}
        <NotificationProvider>
          <ReactQueryProvider>
            <LocaleProvider>
              <ErrorBoundary>
                <ThemeProvider>{children}</ThemeProvider>
              </ErrorBoundary>
            </LocaleProvider>
          </ReactQueryProvider>
        </NotificationProvider>
        {/* </AuthProvider> */}
      </ResponsiveProvider>
    </RootProvider>
  );
}
