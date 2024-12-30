'use client';
import Banners from '@/components/common/banners';

type Props = {};

const BannersPage = (props: Props) => {
  return (
    <main className="flex h-full w-full items-center justify-center"></main>
  );
  return (
    <>
      <Banners.Main.PhoneBanner />
      <Banners.Main.AppBanner />
    </>
  );
};

export default BannersPage;
