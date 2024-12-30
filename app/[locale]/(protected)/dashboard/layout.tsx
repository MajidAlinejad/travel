import DashboardLayout from '@/layouts/dashboard';
import { metaConfig } from '@/next.meta';

export const metadata = metaConfig;

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
