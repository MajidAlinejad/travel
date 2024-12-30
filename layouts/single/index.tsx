'use client';

import { Suspense, type PropsWithChildren } from 'react';

import Footer from '@/components/containers/footer';
import FooterLoading from '@/components/containers/footer/loading';
import Navbar from '@/components/containers/navbar';
import NavbarLoading from '@/components/containers/navbar/loading';

import styles from './layouts.module.scss';

export default function SingleLayout({ children }: PropsWithChildren) {
  return (
    <main className={styles.baseLayout}>
      <Suspense fallback={<NavbarLoading />}>
        <Navbar />
      </Suspense>
      <section className="w-full ">{children}</section>
      <Suspense fallback={<FooterLoading />}>
        <Footer />
      </Suspense>
    </main>
  );
}
