import BaseLayout from '@/layouts/base';
import style from '@/styles/home.module.scss';
import { ReactNode } from 'react';

export default function Layout({
  children,
  head,
  services,
  latest,
  specials,
  ticket,
  questions,
  begin,
  perfect,
  banners,
  search,
}: Readonly<{
  children: ReactNode;
  services: ReactNode;
  head: ReactNode;
  latest: ReactNode;
  specials: ReactNode;
  ticket: ReactNode;
  questions: ReactNode;
  begin: ReactNode;
  perfect: ReactNode;
  banners: ReactNode;
  search: ReactNode;
}>) {
  return (
    <BaseLayout>
      <main className={style.main}>
        {head}
        {search}
        <section className={style.layout}>
          {services}
          {begin}
          {perfect}
          {latest}
          <div className={style.banner}>{banners}</div>
          {specials}
          {ticket}
          {questions}
        </section>
      </main>
    </BaseLayout>
  );
}
