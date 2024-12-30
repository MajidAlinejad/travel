'use client';

import { ReactNode, Suspense } from 'react';

import Footer from '@/components/containers/footer';
import FooterLoading from '@/components/containers/footer/loading';
import Navbar from '@/components/containers/navbar';
import NavbarLoading from '@/components/containers/navbar/loading';

import DashSideLoading from '@/components/containers/dash-sider/loading';
import DashSide from '@/components/containers/dash-sider/side';
import styles from './layouts.module.scss';

type Props = {
  children: ReactNode;
};
export default function DashboardLayout({ children }: Props) {
  return (
    <main className={styles.baseLayout}>
      <Suspense fallback={<NavbarLoading />}>
        <Navbar />
      </Suspense>
      <section className={styles.containers}>
        <aside className={styles.side}>
          <Suspense fallback={<DashSideLoading />}>
            <DashSide />
          </Suspense>
        </aside>
        <section className={styles.content}>{children}</section>
      </section>

      <Suspense fallback={<FooterLoading />}>
        <Footer />
      </Suspense>
    </main>
  );
}
