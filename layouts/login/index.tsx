'use client';
import type { FC, PropsWithChildren, ReactNode, SVGProps } from 'react';

import IvanLogo from '@/components/common/brand/logo';
import { Button } from '@/lib/shad/button';
import LoginSlider from '@/lib/swiper/login-swiper';
import { Media } from '@/util/configs/responsive';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import styles from './layout.module.scss';

const LoginLayout: FC<PropsWithChildren & { banner: ReactNode[] }> = ({
  children,
  banner,
}) => {
  const t = useTranslations('common');
  return (
    <>
      <Media greaterThanOrEqual="md" className="h-full w-full">
        <main className={styles.baseLayout}>
          <section className={styles.content}>
            <Link href={'/'}>
              <Button variant={'outline'}>
                <ArrowRight />
                {t('back')}
              </Button>
            </Link>
            <div className={styles.contentWapper}>{children}</div>
          </section>
          <section className={styles.graphic}>
            <div className={styles.top}>
              <Curve className={styles.curve} />
              <div className={styles.logo}>
                <IvanLogo.Schema />
                <IvanLogo.Simple />
              </div>
            </div>
            <LoginSlider slides={banner} />
          </section>
        </main>
      </Media>
      <Media lessThan="md" className="h-full w-full">
        <section className={styles.mdContent}>
          <Link href={'/'}>
            <Button variant={'outline'}>
              <ArrowRight />
              {t('back')}
            </Button>
          </Link>
          <div className={styles.mdContentWapper}>{children}</div>
        </section>
      </Media>
    </>
  );
};

export default LoginLayout;
function Curve(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="570"
      height="150"
      {...props}
      viewBox="0 0 570 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M148.155 115.807L75.4186 33.693C56.4388 12.2662 29.187 0 0.562859 0H569.65C540.893 0 513.527 12.3804 494.542 33.9798L422.868 115.52C403.882 137.12 376.517 149.5 347.759 149.5H223.011C194.386 149.5 167.135 137.234 148.155 115.807Z"
        fill="white"
      />
    </svg>
  );
}
